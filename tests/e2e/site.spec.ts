import { mkdir, readFile } from 'node:fs/promises';
import { test, expect, type Page } from '@playwright/test';
import { hero, coffee, philosophy, roastery, experience, ritual, closing } from '../../src/data/content';

const sections = ['beranda', 'filosofi', 'kopi', 'roastery', 'ruang', 'ritual', 'pesan'];
const widths = [320, 360, 375, 390, 430, 768, 820, 900, 1024, 1199, 1200, 1280, 1440, 1568, 1920];

async function loadPhotos(page: Page) {
  for (const image of await page.locator('main picture img').all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
  }
}

test('hero type stays stable while the general fonts are still loading', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  let releaseFonts!: () => void;
  const holdFonts = new Promise<void>((resolve) => { releaseFonts = resolve; });
  await page.route(/\/fonts\/(bodoni-moda|manrope)-latin\.woff2$/, async (route) => {
    await holdFonts;
    await route.continue();
  });
  const measureText = () => page.locator('[data-hero-line], [data-hero-lead]').evaluateAll((elements) =>
    elements.map((element) => {
      const range = document.createRange();
      range.selectNodeContents(element);
      const { x, y, width, height } = range.getBoundingClientRect();
      return { x, y, width, height };
    }));
  try {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect.poll(() => page.evaluate(() => [...document.fonts]
      .filter((face) => face.family.startsWith('Nareva Hero') && face.status === 'loaded')
      .map((face) => face.family).sort())).toEqual(['Nareva Hero Display', 'Nareva Hero Sans']);
    const initialLayout = await measureText();
    releaseFonts();
    await page.evaluate(() => document.fonts.ready);
    expect(await measureText()).toEqual(initialLayout);
  } finally {
    releaseFonts();
  }
});

test('static structure, approved content, image markup, offline anchors and metadata', async ({ page, request }) => {
  const response = await page.goto('/');
  expect(response?.status()).toBe(200);
  expect(response?.headers()['x-robots-tag']).toBe('noindex');
  await expect(page.locator('html')).toHaveAttribute('lang', 'id');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow');
  await expect(page.locator('link[rel=canonical], meta[property="og:url"]')).toHaveCount(0);
  await expect(page).toHaveTitle('Nareva Coffee — Specialty Coffee Concept | Alurnova');
  await expect(page.locator('h1')).toHaveAccessibleName(hero.titleLines.join(' '));
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('#beranda .lead')).toHaveText(hero.body);
  await expect(page.locator('#beranda .cta')).toHaveText([hero.explore, hero.contact]);
  await expect(page.getByRole('link', { name: hero.explore })).toHaveAttribute('href', '#kopi');
  await expect(page.getByRole('link', { name: hero.contact, exact: true })).toHaveAttribute('href', '#pesan');
  expect(await page.locator('main > section').evaluateAll((items) => items.map((item) => item.id))).toEqual(sections);
  await expect(page.locator('main h2')).toHaveText([
    philosophy.title, coffee.title, roastery.title, experience.title, ritual.title, closing.title,
  ]);
  await expect(page.locator('main h3')).toHaveText(coffee.products.map((product) => product.title));
  for (const disclosure of [hero.disclosure, coffee.disclosure, roastery.disclosure, experience.disclosure, closing.disclosure]) {
    await expect(page.getByText(disclosure, { exact: true })).toBeVisible();
  }
  await expect(page.locator('footer')).toContainText('Nareva Coffee adalah brand fiktif.');
  await expect(page.getByText(closing.inactiveMessage)).toBeVisible();
  await expect(page.locator('a[href*="wa.me"], #ritual img, #pesan img')).toHaveCount(0);

  const candidates = await page.locator('a[href^="#"]').evaluateAll((links) =>
    links.filter((link) => !document.getElementById((link as HTMLAnchorElement).hash.slice(1))).length);
  expect(candidates).toBe(0);
  await expect(page.locator('main picture img[alt]:not([alt=""])[width][height][sizes]')).toHaveCount(8);
  await expect(page.locator('main img[loading="lazy"]')).toHaveCount(7);
  await expect(page.locator('.hero-photo img')).toHaveAttribute('fetchpriority', 'high');
  await loadPhotos(page);

  const error = await request.get('/uji/rute-tidak-ada');
  expect(error.status()).toBe(404);
  expect(error.headers()['x-robots-tag']).toBe('noindex');
  expect(await error.text()).toContain('Halaman tidak ditemukan.');
  expect((await request.get('/assets-original/01-hero-espresso.png.png')).status()).toBe(404);
  expect((await request.get('/assets-original/01-hero-coffee-beans.png')).status()).toBe(404);
  expect((await request.get('/brand/favicon.svg')).status()).toBe(200);
  expect((await request.get('/_headers')).status()).toBe(404);

  const image = await page.locator('.hero-photo img').evaluate((img: HTMLImageElement) => img.currentSrc);
  expect((await request.get(image)).headers()['cache-control']).toContain('immutable');
});

test('width matrix, CTA hit areas, photo sources, and full screenshot review', async ({ page }) => {
  await mkdir('qa/uiux-screenshots', { recursive: true });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const width of widths) {
    const height = width === 820 ? 1180 : width >= 1024 ? 900 : 844;
    await page.setViewportSize({ width, height });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    expect(await page.locator('main').evaluate((main) => {
      const width = document.documentElement.clientWidth;
      return [...main.querySelectorAll('img, h1, h2, h3, p, a')].every((el) => {
        const rect = el.getBoundingClientRect();
        return rect.left >= -1 && rect.right <= width + 1 && el.scrollWidth <= el.clientWidth + 1;
      });
    })).toBe(true);
    const cta = page.getByRole('link', { name: hero.explore });
    expect((await cta.boundingBox())?.height).toBeGreaterThanOrEqual(52);
    const gap = await page.locator('.experience-interior').evaluate((image) =>
      image.getBoundingClientRect().top - document.querySelector('.experience-life')!.getBoundingClientRect().bottom);
    expect(gap).toBeGreaterThanOrEqual(width >= 1024 ? 48 : 24);
    expect(gap).toBeLessThanOrEqual(width < 768 ? 120 : 64);
    if (width === 390) {
      expect((await page.locator('#kopi').boundingBox())!.height).toBeLessThanOrEqual(1200);
      for (const id of ['milk-coffee', 'manual-brew']) {
        expect((await page.locator(`#${id} img`).boundingBox())!.width).toBe(96);
      }
    }
    expect(await page.locator('main .editorial-grid').evaluateAll((groups) => groups.every((group) => {
      const boxes = [...group.children].map((child) => child.getBoundingClientRect());
      return boxes.every((a, i) => boxes.slice(i + 1).every((b) =>
        Math.min(a.right, b.right) - Math.max(a.left, b.left) <= 1 ||
        Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) <= 1));
    }))).toBe(true);
    await expect(page.locator('.hero-photo img')).toHaveJSProperty('complete', true);
    const src = await page.locator('.hero-photo img').evaluate((img: HTMLImageElement) => img.currentSrc);
    expect(src).toContain(width < 768 && width / height <= .75 ? '/hero-portrait-' : '/hero-wide-');
    expect(await page.locator('.hero-photo').boundingBox()).toEqual(await page.locator('#beranda').boundingBox());
    expect((await page.locator('#beranda').boundingBox())?.height).toBeGreaterThanOrEqual(height);
    expect((await page.locator('.hero-copy').boundingBox())!.y).toBeGreaterThan((await page.locator('header').boundingBox())!.height);
    const headingSize = await page.locator('h1').evaluate((heading) => parseFloat(getComputedStyle(heading).fontSize));
    expect(headingSize).toBeGreaterThanOrEqual(width >= 1024 ? 88 : width >= 768 ? 56 : 40);
    expect(headingSize).toBeLessThanOrEqual(width >= 1024 ? 104 : width >= 768 ? 84 : 48);
    const lines = await page.locator('[data-hero-line]').evaluateAll((items) =>
      items.map((item) => Math.round(item.getBoundingClientRect().height)));
    expect(lines).toEqual([Math.round(headingSize), Math.round(headingSize)]);
    if (width < 1024) {
      const toggle = page.getByRole('button', { name: 'Buka menu' });
      await expect(toggle).toBeVisible();
      expect(await toggle.boundingBox()).toMatchObject({ width: 44, height: 44 });
    }
    if ([320, 390, 820, 1024, 1440, 1920].includes(width)) {
      await page.screenshot({ path: `qa/uiux-screenshots/hero-${width}.png` });
    }
    if ([390, 820, 1440].includes(width)) {
      await loadPhotos(page);
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({ fullPage: true, path: `qa/uiux-screenshots/page-${width}.png` });
      for (const section of sections.slice(1)) {
        await page.locator(`#${section}`).screenshot({
          path: `qa/uiux-screenshots/${section}-${width}.png`,
          style: '.site-header { visibility: hidden !important; }',
        });
      }
    }
  }
});

test('all permitted surfaces and public paths stay independent of motion failure', async ({ page }) => {
  const failed: string[] = [];
  const faults: string[] = [];
  page.on('pageerror', (error) => faults.push(error.message));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.route(/\/_astro\/motion\.[^/]+\.js$/, (route) => {
    failed.push(route.request().url());
    return route.abort('failed');
  });
  await page.goto('/');
  await expect.poll(() => failed.length).toBeGreaterThan(0);
  await expect(page.locator('[data-hero-line]').first()).toHaveCSS('animation-name', 'hero-line-in');
  await expect(page.locator('[data-hero-line]').last()).toHaveCSS('animation-delay', '0.18s');
  await page.getByRole('button', { name: 'Buka menu' }).click();
  await page.getByRole('dialog').getByRole('link', { name: 'Kontak' }).click();
  await expect(page).toHaveURL(/#pesan$/);
  await expect(page.getByText(closing.inactiveMessage)).toBeVisible();
  expect(faults).toEqual([]);
});

test('motion enhances visible layout and cleans up on a reduced-motion change', async ({ page }) => {
  const faults: string[] = [];
  page.on('pageerror', (error) => faults.push(error.message));
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'hardwareConcurrency', { get: () => 8 });
  });
  const motion = page.waitForResponse(/\/_astro\/motion\.[^/]+\.js$/);
  await page.goto('/');
  expect((await motion).ok()).toBe(true);
  const layout = await page.locator('#beranda').boundingBox();
  const header = page.locator('.site-header');
  await expect(header).toHaveAttribute('data-hero-top', '');
  await expect(header).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await expect(page.locator('html')).toHaveClass(/\blenis\b/);
  await expect(page.locator('.hero-photo img')).not.toHaveCSS('transform', 'none');
  expect(await page.locator('.hero-photo img').evaluate((img) => {
    const transform = new DOMMatrixReadOnly(getComputedStyle(img).transform);
    return transform.a > 1 && Math.abs(transform.a - transform.d) < .001;
  })).toBe(true);
  await expect(page.locator('[data-hero-line]').first()).toHaveCSS('animation-name', 'hero-line-in');
  await expect(page.locator('h1')).toHaveCSS('opacity', '1');
  await page.evaluate(() => window.scrollTo({ top: 200, behavior: 'instant' }));
  await expect(header).not.toHaveAttribute('data-hero-top');
  await expect(header).toHaveCSS('background-color', 'rgb(28, 25, 22)');
  await expect(page.locator('.hero-photo > picture')).not.toHaveCSS('transform', 'none');
  expect((await page.locator('#beranda').boundingBox())?.height).toBe(layout?.height);
  await page.evaluate(() => {
    window.scrollTo({ top: scrollY + document.querySelector('#filosofi')!.getBoundingClientRect().top - 700, behavior: 'instant' });
  });
  await expect(page.locator('#philosophy-title')).toBeInViewport();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('html')).not.toHaveClass(/\blenis\b/);
  await expect(page.locator('.hero-photo img')).toHaveCSS('transform', 'none');
  await expect(page.locator('.hero-photo > picture')).toHaveCSS('transform', 'none');
  await expect(page.locator('[data-hero-line]').first()).toHaveCSS('transform', 'none');
  await expect(page.locator('#philosophy-title > span')).toHaveCSS('transform', 'none');
  await expect(page.locator('#philosophy-title')).toHaveCSS('opacity', '1');
  expect(faults).toEqual([]);
});

test('isolated configured contact output provides a default and safe contextual links', async ({ page, request }) => {
  const origin = 'http://127.0.0.1:4179';
  const contact = '12025550142'; // NANP reserved fictional test fixture; never navigated or published.
  const general = 'Halo Nareva Coffee, saya ingin bertanya atau mengajukan pesanan. Pilihan kopi: … Jumlah: …';
  const beans = 'Halo Nareva Coffee, saya ingin bertanya tentang pilihan biji kopi untuk seduhan di rumah.';
  const wa = (message: string) => `https://wa.me/${contact}?text=${encodeURIComponent(message)}`;
  await page.route('https://wa.me/**', (route) => route.abort());
  await page.goto(origin);
  await expect(page.getByRole('link', { name: 'WhatsApp' }).first()).toHaveAttribute('href', wa(general));
  await expect(page.locator('#beranda').getByRole('link', { name: hero.contact })).toHaveAttribute('href', wa(general));
  const final = page.locator('#pesan').getByRole('link', { name: 'Ajukan pesanan via WhatsApp' });
  await expect(page.getByText(closing.orderNote)).toBeVisible();
  await expect(final).toHaveAttribute('href', wa(general));
  await page.getByRole('link', { name: 'Tanya biji kopi' }).click();
  await expect(page).toHaveURL(/#pesan$/);
  await expect(final).toHaveAttribute('href', wa(beans));
  await page.goto(origin);
  await expect(final).toHaveAttribute('href', wa(general));
  const staticHtml = await (await request.get(origin)).text();
  expect(staticHtml).toContain(`href="${wa(general)}"`);
  expect((await readFile('dist/index.html', 'utf8')).includes(contact)).toBe(false);
});

test('short landscape hero can grow and both actions remain reachable', async ({ page }) => {
  await page.setViewportSize({ width: 667, height: 330 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const heroRegion = page.locator('#beranda');
  await expect(heroRegion.getByRole('heading')).toBeVisible();
  await expect(heroRegion.locator('img')).toHaveJSProperty('complete', true);
  expect(await heroRegion.locator('img').evaluate((img: HTMLImageElement) => img.currentSrc)).toContain('/hero-wide-');
  const first = await heroRegion.getByRole('heading').boundingBox();
  const header = await page.locator('header').boundingBox();
  expect(first!.y).toBeGreaterThan(header!.height);
  await heroRegion.getByRole('link', { name: hero.explore }).click();
  await expect(page).toHaveURL(/#kopi$/);
  await expect(page.locator('#kopi')).toBeFocused();
});
