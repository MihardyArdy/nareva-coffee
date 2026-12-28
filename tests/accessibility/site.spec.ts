import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { chromium, test, expect } from '@playwright/test';
import { closing } from '../../src/data/content';
import { resolveWhatsApp } from '../../src/utils/whatsapp';

const standards = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

test('axe: desktop, mobile and modal with accessible headings and names', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  expect((await new AxeBuilder({ page }).withTags(standards).analyze()).violations).toEqual([]);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('#ritual summary').last().click();
  expect((await new AxeBuilder({ page }).withTags(standards).analyze()).violations).toEqual([]);
  await page.getByRole('button', { name: 'Buka menu' }).click();
  await expect(page.getByRole('dialog', { name: 'Menu navigasi' })).toBeVisible();
  expect((await new AxeBuilder({ page }).withTags(standards).analyze()).violations).toEqual([]);

  const session = await page.context().newCDPSession(page);
  const { nodes } = await session.send('Accessibility.getFullAXTree');
  const exposed = nodes.filter((node) => !node.ignored);
  expect(exposed.some((node) => node.role?.value === 'dialog' && node.name?.value === 'Menu navigasi')).toBe(true);
  expect(exposed.some((node) => node.role?.value === 'heading' && node.name?.value === 'Kopi, untuk jeda yang berarti.')).toBe(false);
});

test('keyboard skip, menu trap, Escape, anchor focus, and live viewport switch', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Lewati ke konten utama' });
  await expect(skip).toBeFocused();
  expect(await skip.evaluate((link) => getComputedStyle(link).outlineStyle)).toBe('solid');
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();

  await page.reload();
  const trigger = page.getByRole('button', { name: 'Buka menu' });
  await trigger.focus();
  await page.keyboard.press('Enter');
  const modal = page.getByRole('dialog');
  await expect(page.locator('[data-menu-open]')).toHaveAttribute('aria-expanded', 'true');
  await expect(modal.getByRole('button', { name: 'Tutup menu' })).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(modal.getByRole('link', { name: /kembali ke beranda/ })).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(modal.getByRole('link', { name: 'Kontak' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(modal).not.toBeVisible();
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');

  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  await expect(modal.getByRole('link', { name: 'Filosofi' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#filosofi$/);
  await expect(page.locator('#filosofi')).toBeFocused();
  const header = await page.locator('header').boundingBox();
  const heading = await page.getByRole('heading', { name: 'Perhatian pada setiap seduhan.' }).boundingBox();
  expect(heading!.y).toBeGreaterThan(header!.height);

  await trigger.click();
  await page.setViewportSize({ width: 1024, height: 768 });
  await expect(modal).not.toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Navigasi utama' }).getByRole('link', { name: 'Filosofi' })).toBeFocused();
});

test('without JavaScript the mobile disclosure, anchors and contact status are available', async ({ browser, baseURL }) => {
  const context = await browser.newContext({
    javaScriptEnabled: false, viewport: { width: 390, height: 844 }, reducedMotion: 'reduce',
  });
  const page = await context.newPage();
  await page.goto(baseURL!);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.locator('header summary').press('Enter');
  await page.getByRole('navigation', { name: 'Navigasi utama' }).getByRole('link', { name: 'Kopi' }).click();
  await expect(page).toHaveURL(/#kopi$/);
  await page.getByRole('link', { name: 'Bantu saya memilih' }).click();
  await expect(page).toHaveURL(/#ritual$/);
  const espresso = page.locator('#ritual summary').filter({ hasText: 'Saya suka kopi yang pekat' });
  await espresso.press('Enter');
  await expect(page.getByRole('link', { name: 'Lihat Espresso' })).toBeVisible();
  const filter = page.locator('#ritual summary').filter({ hasText: 'Saya ingin mencoba seduh dengan filter' });
  await filter.press('Space');
  await expect(page.getByRole('link', { name: 'Lihat Espresso' })).not.toBeVisible();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Lihat Manual brew' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#manual-brew$/);
  await expect(page.locator('#manual-brew')).toBeFocused();
  await page.getByRole('link', { name: 'Tanya & pesan', exact: true }).click();
  await expect(page).toHaveURL(/#pesan$/);
  await expect(page.getByText(closing.inactiveMessage)).toBeVisible();
  await context.close();
});

test('reduced motion, narrow layout reflow and WCAG text spacing', async ({ browser, baseURL }) => {
  const context = await browser.newContext({
    viewport: { width: 320, height: 450 }, deviceScaleFactor: 2, reducedMotion: 'reduce',
  });
  const page = await context.newPage();
  const motion: string[] = [];
  page.on('request', (request) => {
    if (/\/_astro\/motion\.[^/]+\.js$/.test(request.url())) motion.push(request.url());
  });
  await page.goto(baseURL!);
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto');
  expect(motion).toEqual([]);
  await page.addStyleTag({ content: `
    * { line-height: 1.5 !important; letter-spacing: .12em !important; word-spacing: .16em !important; }
    p { margin-block-end: 2em !important; }` });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await page.getByRole('button', { name: 'Buka menu' }).click();
  await page.getByRole('dialog').getByRole('link', { name: 'Pengalaman' }).click();
  await expect(page).toHaveURL(/#ruang$/);
  await context.close();
});

test('Chrome at 200% page zoom in an isolated profile', async ({ baseURL }, testInfo) => {
  const profile = testInfo.outputPath('chrome-zoom');
  const defaults = join(profile, 'Default');
  await mkdir(defaults, { recursive: true });
  await writeFile(join(defaults, 'Preferences'), JSON.stringify({
    partition: { default_zoom_level: { x: Math.log(2) / Math.log(1.2) } },
  }));
  const context = await chromium.launchPersistentContext(profile, {
    channel: 'chrome',
    viewport: null,
    args: ['--window-size=640,900', '--force-device-scale-factor=1'],
    reducedMotion: 'reduce',
  });
  try {
    const page = context.pages()[0];
    await page.goto(baseURL!);
    const layout = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth, content: document.documentElement.scrollWidth,
      zoom: devicePixelRatio, pinch: visualViewport?.scale,
    }));
    expect(layout.zoom).toBeCloseTo(2);
    expect(layout.pinch).toBe(1);
    expect(layout.content).toBe(layout.viewport);
    await page.getByRole('button', { name: 'Buka menu' }).click();
    await page.getByRole('dialog').getByRole('link', { name: 'Kopi' }).click();
    await expect(page).toHaveURL(/#kopi$/);
  } finally {
    await context.close();
  }
});

test('forced colors and touch landscape preserve controls and legibility', async ({ browser, baseURL }) => {
  const context = await browser.newContext({
    viewport: { width: 844, height: 390 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true,
    colorScheme: 'light', forcedColors: 'active', reducedMotion: 'reduce',
  });
  const page = await context.newPage();
  await page.goto(baseURL!);
  await expect(page.locator('.header-inner > .wordmark')).toHaveCSS('forced-color-adjust', 'none');
  await expect(page.locator('.header-inner > .wordmark')).toHaveCSS('background-color', 'rgb(28, 25, 22)');
  await page.getByRole('button', { name: 'Buka menu' }).tap();
  await page.getByRole('dialog').getByRole('link', { name: 'Kontak' }).tap();
  await expect(page.getByText(closing.inactiveMessage)).toBeVisible();
  await page.locator('#ritual summary').filter({ hasText: 'Saya ingin tekstur lebih lembut' }).tap();
  await page.getByRole('link', { name: 'Lihat Milk coffee' }).tap();
  await expect(page).toHaveURL(/#milk-coffee$/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(844);
  await context.close();
});

test('invalid optional contact is disabled and never generates a link', () => {
  for (const value of [undefined, '', '+628112345678', ' 628112345678', '00000000000', '62/811234567', '6281']) {
    expect(resolveWhatsApp(value)).toBeNull();
  }
});
