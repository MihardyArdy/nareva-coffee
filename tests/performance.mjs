import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { launch } from 'chrome-launcher';
import lighthouse from 'lighthouse';
import { chromium } from '@playwright/test';

const url = process.env.NAREVA_PREVIEW_URL ?? 'http://127.0.0.1:4178/';
const out = process.env.NAREVA_PERFORMANCE_DIR ?? 'qa/performance';
const results = { lighthouse: { mobile: [], desktop: [] }, transfers: {} };
await mkdir(out, { recursive: true });

function summarize(run) {
  const { audits, categories, configSettings, environment, lighthouseVersion } = run.lhr;
  return {
    performance: Math.round(categories.performance.score * 100),
    accessibility: Math.round(categories.accessibility.score * 100),
    bestPractices: Math.round(categories['best-practices'].score * 100),
    seo: Math.round(categories.seo.score * 100),
    indexable: audits['is-crawlable'].score === 1,
    lcpMs: Math.round(audits['largest-contentful-paint'].numericValue),
    cls: audits['cumulative-layout-shift'].numericValue,
    tbtMs: Math.round(audits['total-blocking-time'].numericValue),
    screen: configSettings.screenEmulation,
    throttling: configSettings.throttling,
    throttlingMethod: configSettings.throttlingMethod,
    chrome: environment.hostUserAgent,
    benchmarkIndex: environment.benchmarkIndex,
    lighthouseVersion,
  };
}

for (const formFactor of ['mobile', 'desktop']) {
  const repeat = 3;
  for (let run = 1; run <= repeat; run++) {
    const chrome = await launch({ chromeFlags: ['--headless=new', '--disable-background-networking'] });
    try {
      const result = await lighthouse(url, {
        port: chrome.port, output: 'json', logLevel: 'error',
        onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
      }, formFactor === 'desktop' ? { extends: 'lighthouse:default', settings: {
        formFactor: 'desktop',
        screenEmulation: { mobile: false, width: 1440, height: 900, deviceScaleFactor: 1, disabled: false },
        throttling: { rttMs: 40, throughputKbps: 10240, cpuSlowdownMultiplier: 1 },
      } } : undefined);
      if (!result) throw new Error('Lighthouse tidak menghasilkan laporan.');
      const metrics = summarize(result);
      results.lighthouse[formFactor].push(metrics);
      await writeFile(`${out}/lighthouse-${formFactor}-${run}.json`, result.report);
      console.log(formFactor, run, { performance: metrics.performance, accessibility: metrics.accessibility,
        bestPractices: metrics.bestPractices, seo: metrics.seo, lcpMs: metrics.lcpMs, cls: metrics.cls, tbtMs: metrics.tbtMs });
    } finally {
      await chrome.kill();
    }
  }
}

const browser = await chromium.launch({ channel: 'chrome' });
try {
  for (const mobile of [true, false]) {
    const profile = mobile ? 'mobile' : 'desktop';
    const context = await browser.newContext({
      viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 },
      deviceScaleFactor: 2, hasTouch: mobile, isMobile: mobile,
    });
    const page = await context.newPage();
    const session = await context.newCDPSession(page);
    if (mobile) {
      await session.send('Network.enable');
      await session.send('Network.emulateNetworkConditions', {
        offline: false, latency: 150, downloadThroughput: 200_000, uploadThroughput: 93_750,
        connectionType: 'cellular3g',
      });
    }
    const pageErrors = [];
    const remoteRequests = [];
    page.on('pageerror', (error) => pageErrors.push(error.message));
    page.on('request', (request) => {
      if (new URL(request.url()).origin !== new URL(url).origin) remoteRequests.push(request.url());
    });
    await page.goto(url, { waitUntil: 'networkidle' });
    const countResources = () => page.evaluate(() => {
      const nav = performance.getEntriesByType('navigation')[0];
      return [nav, ...performance.getEntriesByType('resource')].map((entry) => ({
        path: new URL(entry.name).pathname, transferred: entry.transferSize, body: entry.encodedBodySize,
        initiator: entry.initiatorType, startMs: Math.round(entry.startTime),
      }));
    });
    const before = await countResources();
    const hero = await page.locator('.hero-photo img').evaluate((img) => new URL(img.currentSrc).pathname);
    assert.equal(before.filter((entry) => entry.path.startsWith('/images/hero/')).length, 1);
    assert.ok(hero.endsWith('.avif') && hero.includes(mobile ? 'hero-portrait-' : 'hero-wide-'));
    const requestedHero = before.find((entry) => entry.path === hero);
    assert.equal(requestedHero?.initiator, 'link');
    if (mobile) assert.ok(!before.some((entry) => entry.path.includes('/smooth-scroll.')));
    if (mobile) {
      await page.getByRole('button', { name: 'Buka menu' }).tap();
      await page.getByRole('dialog').getByRole('link', { name: 'Kopi' }).tap();
      assert.match(page.url(), /#kopi$/);
    }
    for (const photo of await page.locator('main img').all()) {
      await photo.scrollIntoViewIfNeeded();
      await photo.evaluate((img) => img.decode());
    }
    const after = await countResources();
    const image = (entry) => entry.path.startsWith('/images/');
    const sum = (list) => list.reduce((total, entry) => total + entry.transferred, 0);
    const metrics = {
      hero, heroBytes: requestedHero.body, heroInitiator: requestedHero.initiator, heroStartMs: requestedHero.startMs,
      initialBytes: sum(before), initialNonImageBytes: sum(before.filter((entry) => !image(entry))),
      fullImageBytes: sum(after.filter(image)), sources: after.filter(image),
    };
    results.transfers[profile] = metrics;
    console.log(profile, 'transfer', { ...metrics, sources: metrics.sources.length });
    assert.ok(metrics.heroBytes <= (mobile ? 200_000 : 350_000));
    assert.ok(metrics.initialBytes <= (mobile ? 500_000 : 750_000));
    assert.ok(metrics.initialNonImageBytes <= 250_000);
    assert.ok(metrics.fullImageBytes <= (mobile ? 2_500_000 : 3_500_000));
    assert.equal(metrics.sources.length, 8);
    assert.deepEqual(pageErrors, []);
    assert.deepEqual(remoteRequests, []);
    await context.close();
  }
} finally {
  await browser.close();
  await writeFile(`${out}/summary.json`, JSON.stringify(results, null, 2) + '\n');
}

for (const [profile, runs] of Object.entries(results.lighthouse)) {
  const median = (key) => runs.map((run) => run[key]).sort((a, b) => a - b)[1];
  assert.ok(median('performance') >= 95, `Lighthouse Performance ${profile} di bawah 95`);
  assert.equal(median('accessibility'), 100, `Lighthouse Accessibility ${profile}`);
  assert.equal(median('bestPractices'), 100, `Lighthouse Best Practices ${profile}`);
  assert.ok(median('lcpMs') <= 2500, `LCP ${profile} di atas 2,5 detik`);
  assert.ok(median('cls') < .05, `CLS ${profile} di atas 0,05`);
  if (process.env.NAREVA_EXPECT_INDEXABLE === 'true') {
    assert.equal(median('seo'), 100, `Lighthouse SEO ${profile}`);
    assert.ok(runs.every((run) => run.indexable), 'Lighthouse masih mendeteksi noindex');
  } else {
    assert.ok(runs.every((run) => !run.indexable), 'Build preview harus noindex');
  }
}
