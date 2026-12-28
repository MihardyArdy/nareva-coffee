import { mkdir, writeFile } from 'node:fs/promises';
import { setTimeout as delay } from 'node:timers/promises';
import { gzipSync } from 'node:zlib';
import { chromium } from '@playwright/test';
import { swipeUp } from './touch-input.mjs';

const root = process.env.NAREVA_PREVIEW_URL ?? 'http://127.0.0.1:4178/';
const baseline = process.env.NAREVA_BASELINE_URL;
const reference = process.env.NAREVA_REFERENCE_URL;
const folder = process.env.NAREVA_TRACE_DIR ?? 'qa/scroll-traces';
await mkdir(folder, { recursive: true });

const categories = [
  'devtools.timeline', 'disabled-by-default-devtools.timeline', 'disabled-by-default-devtools.timeline.frame',
  'disabled-by-default-devtools.timeline.layers', 'blink.user_timing', 'toplevel', 'benchmark', 'cc',
];
const displayFrameNames = ['BeginFrame', 'DrawFrame', 'DroppedFrame'];

async function readTrace(cdp) {
  const stopped = new Promise((resolve) => cdp.once('Tracing.tracingComplete', resolve));
  await cdp.send('Tracing.end');
  const { stream } = await stopped;
  let json = '';
  while (true) {
    const chunk = await cdp.send('IO.read', { handle: stream });
    json += chunk.base64Encoded ? Buffer.from(chunk.data, 'base64').toString('utf8') : chunk.data;
    if (chunk.eof) break;
  }
  await cdp.send('IO.close', { handle: stream });
  return json;
}

function stats(trace) {
  const { traceEvents } = JSON.parse(trace);
  const renderer = traceEvents.find((event) => event.name === 'nareva-scroll-sample');
  const main = traceEvents.filter((event) => event.pid === renderer?.pid && event.tid === renderer?.tid && event.ph === 'X');
  const tasks = main.filter((event) => event.name === 'RunTask' && event.dur >= 50_000);
  const names = ['Layout', 'UpdateLayoutTree', 'Paint', 'PrePaint', 'Commit'];
  const mainThread = Object.fromEntries(names.map((name) => {
    const events = main.filter((event) => event.name === name);
    return [name, { count: events.length, ms: +(events.reduce((total, event) => total + event.dur, 0) / 1000).toFixed(2) }];
  }));
  const forced = main.filter((event) => event.name === 'Layout' && event.args?.beginData?.stackTrace?.length);
  const frames = Object.fromEntries(displayFrameNames.map((name) => [
    name, traceEvents.filter((event) => event.name === name && event.pid === renderer?.pid).length,
  ]));
  const layerActivations = traceEvents.filter((event) =>
    event.name === 'LayerTreeHostImpl::ActivateSyncTree' && event.pid === renderer?.pid).length;
  return {
    mainThread, frames, layerActivations, layoutsWithJavaScriptStack: forced.length,
    longTaskMs: tasks.map((task) => +(task.dur / 1000).toFixed(2)),
  };
}

async function sample(page, act, settledMs) {
  await page.evaluate(() => {
    const start = performance.now();
    const initial = scrollY;
    const samples = [];
    window.narevaSample = { samples, start, initial };
    function frame(time) {
      if (window.narevaSample.samples !== samples) return;
      samples.push({ ms: time - start, y: scrollY - initial });
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  });
  await act();
  await delay(settledMs);
  return page.evaluate(() => {
    const { samples } = window.narevaSample;
    window.narevaSample = {};
    const total = samples.at(-1)?.y ?? 0;
    const changes = samples.filter((sample, index) => index > 0 && samples[index - 1].y !== sample.y).length;
    const first = samples.find((sample) => sample.y !== 0)?.ms ?? 0;
    const reached = samples.find((sample) => total > 0 && sample.y >= total * .95)?.ms ?? 0;
    const oppositeFrames = samples.filter((sample, index) => index > 0 && sample.y < samples[index - 1].y).length;
    const active = samples.filter((sample) => sample.ms >= first && sample.ms <= reached);
    const intervals = active.slice(1).map((sample, index) => sample.ms - active[index].ms);
    return {
      totalPx: total, frameChanges: changes, oppositeFrames,
      onsetTo95Ms: Math.round(reached - first),
      largestActiveFrameGapMs: +Math.max(0, ...intervals).toFixed(1),
    };
  });
}

const browser = await chromium.launch({ channel: 'chrome' });
const summary = {};
try {
  const targets = [
    ['nareva-desktop', root, false],
    ['nareva-touch', root, true],
    ...(baseline ? [['nareva-before', baseline, false]] : []),
    ...(reference ? [['veyra', reference, false]] : []),
  ];
  for (const [label, url, mobile] of targets) {
    const context = await browser.newContext({
      viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 },
      deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile, reducedMotion: 'no-preference',
    });
    try {
      const page = await context.newPage();
      const response = await page.goto(url, { waitUntil: 'load', timeout: 30_000 });
      if (!response?.ok()) throw new Error(`HTTP ${response?.status()}`);
      await page.evaluate(() => document.fonts.ready);
      if (label === 'nareva-desktop' || label === 'veyra') {
        await page.waitForFunction(() => document.documentElement.classList.contains('lenis'), undefined, { timeout: 5000 });
      }
      await delay(1100);

      const cdp = await context.newCDPSession(page);
      await cdp.send('Tracing.start', { categories: categories.join(','), transferMode: 'ReturnAsStream' });
      await page.evaluate(() => performance.mark('nareva-scroll-sample'));
      const result = { url, engine: (await page.locator('html').getAttribute('class'))?.split(' ').includes('lenis') ? 'Lenis' : 'native' };
      if (mobile) {
        result.touch = await sample(page, () => swipeUp(cdp), 600);
      } else {
        await page.mouse.move(825, 530);
        result.wheel = await sample(page, () => page.mouse.wheel(0, 560), 1250);
        result.trackpadLike = await sample(page, async () => {
          for (const delta of [12, 24, 42, 70, 82, 76, 58, 44, 34, 24, 18, 14, 12, 8, 5]) {
            await page.mouse.wheel(.25, delta);
            await delay(12);
          }
        }, 1250);
        if (label === 'nareva-desktop') {
          result.anchor = await sample(page, () => page.getByRole('navigation', { name: 'Navigasi utama' })
            .getByRole('link', { name: 'Pengalaman' }).click(), 1350);
        }
      }
      const trace = await readTrace(cdp);
      await writeFile(`${folder}/${label}.json.gz`, gzipSync(trace, { level: 4 }));
      summary[label] = { ...result, ...stats(trace) };
      console.log(label, summary[label]);
    } catch (error) {
      summary[label] = { error: error.message };
      console.error(label, error.message);
      process.exitCode = 1;
    } finally {
      await context.close();
    }
  }
} finally {
  await browser.close();
  await writeFile(`${folder}/summary.json`, JSON.stringify(summary, null, 2) + '\n');
}
