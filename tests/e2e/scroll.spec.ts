import { test, expect, type Page } from '@playwright/test';
import { swipeUp } from '../touch-input.mjs';

async function offset(page: Page, selector: string) {
  return page.locator(selector).evaluate((target) =>
    Math.round(target.getBoundingClientRect().top - document.querySelector('header')!.getBoundingClientRect().bottom));
}

test('desktop wheel and anchor share Lenis, preserving focus and browser history', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const root = page.locator('html');
  await expect(root).toHaveClass(/\blenis\b/);
  await expect(root).toHaveCSS('scroll-behavior', 'auto');
  await page.mouse.move(800, 500);
  await page.mouse.wheel(0, 420);
  await expect(root).toHaveClass(/\blenis-smooth\b/);
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(420);
  await expect(root).not.toHaveClass(/\blenis-smooth\b/);

  const nav = page.getByRole('navigation', { name: 'Navigasi utama' });
  await nav.getByRole('link', { name: 'Filosofi' }).focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#filosofi$/);
  await expect(page.locator('#filosofi')).toBeFocused();
  await expect(root).toHaveClass(/\blenis-smooth\b/);
  await expect.poll(async () => Math.abs(await offset(page, '#filosofi') - 12)).toBeLessThanOrEqual(1);

  await nav.getByRole('link', { name: 'Pengalaman' }).click();
  await expect(page).toHaveURL(/#ruang$/);
  await expect.poll(async () => Math.abs(await offset(page, '#ruang') - 12)).toBeLessThanOrEqual(1);
  await page.goBack();
  await expect(page).toHaveURL(/#filosofi$/);
  await expect.poll(async () => Math.abs(await offset(page, '#filosofi') - 12)).toBeLessThanOrEqual(1);
  await page.goForward();
  await expect(page).toHaveURL(/#ruang$/);
  await expect.poll(async () => Math.abs(await offset(page, '#ruang') - 12)).toBeLessThanOrEqual(1);

  await nav.getByRole('link', { name: 'Filosofi' }).click();
  await expect(root).toHaveClass(/\blenis-smooth\b/);
  await page.keyboard.press('Home');
  await expect(root).not.toHaveClass(/\blenis-smooth\b/);
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);

  await page.setViewportSize({ width: 820, height: 1000 });
  await expect(root).toHaveClass(/\blenis\b/);
  await page.setViewportSize({ width: 700, height: 1000 });
  await expect(root).not.toHaveClass(/\blenis\b/);
  await expect(page.getByRole('button', { name: 'Buka menu' })).toBeVisible();
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(root).toHaveClass(/\blenis\b/);
});

test('native mobile gestures, anchor menu and reduced motion', async ({ browser, baseURL }) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true,
  });
  try {
    const page = await context.newPage();
    const cdp = await context.newCDPSession(page);
    const requests: string[] = [];
    page.on('request', (request) => requests.push(request.url()));
    await page.goto(baseURL!);
    await swipeUp(cdp);
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(250);
    await expect(page.locator('html')).not.toHaveClass(/\blenis\b/);
    expect(requests.some((url) => /smooth-scroll\.[\w-]+\.js$/.test(url))).toBe(false);
    await expect.poll(() => requests.some((url) => /\/motion\.[\w-]+\.js$/.test(url))).toBe(true);
    await page.getByRole('button', { name: 'Buka menu' }).tap();
    await page.getByRole('dialog').getByRole('link', { name: 'Pengalaman' }).tap();
    await expect(page).toHaveURL(/#ruang$/);
    await expect(page.locator('#ruang')).toBeFocused();
    await expect(page.locator('#experience-title')).not.toHaveCSS('transform', 'none');
    await expect.poll(async () => Math.abs(await offset(page, '#ruang') - 12)).toBeLessThanOrEqual(1);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(page.locator('#experience-title')).toHaveCSS('transform', 'none');
    await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto');
  } finally {
    await context.close();
  }
});
