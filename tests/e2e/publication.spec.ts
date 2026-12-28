import { spawnSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { test, expect } from '@playwright/test';
import { resolvePublication } from '../../src/config/publication.mjs';

test('indexing is opt-in and static production metadata uses the configured origin', async ({ request }) => {
  const origin = 'https://nareva.example/';
  const policy = {
    NAREVA_SITE_MODE: 'production', NAREVA_INDEXING_APPROVED: 'true', NAREVA_PRODUCTION_URL: origin,
  };
  const root = pathToFileURL(`${process.cwd()}/`);
  expect(resolvePublication(root, 'dev', policy).indexable).toBe(false);
  expect(resolvePublication(root, 'build', { ...policy, NAREVA_SITE_MODE: 'staging' }).indexable).toBe(false);
  expect(resolvePublication(root, 'build', { ...policy, NAREVA_INDEXING_APPROVED: 'false' }).indexable).toBe(false);
  expect(() => resolvePublication(root, 'build', { ...policy, NAREVA_PRODUCTION_URL: '' })).toThrow();
  expect(() => resolvePublication(root, 'build', { ...policy, NAREVA_PRODUCTION_URL: `${origin}path` })).toThrow();
  expect((await request.get('/sitemap.xml')).status()).toBe(404);
  expect(await (await request.get('/robots.txt')).text()).toBe('User-agent: *\nAllow: /\n');

  const fixture = 'qa/seo-fixture';
  const build = spawnSync(process.execPath, ['node_modules/astro/bin/astro.mjs', 'build', '--outDir', fixture], {
    env: { ...process.env, ...policy, NAREVA_WHATSAPP: '' }, encoding: 'utf8',
  });
  expect(build.status, `${build.stdout}\n${build.stderr}`).toBe(0);
  const [html, notFound, headers, robots, sitemap] = await Promise.all(
    ['index.html', '404.html', '_headers', 'robots.txt', 'sitemap.xml'].map((file) => readFile(`${fixture}/${file}`, 'utf8')),
  );
  expect(html).toContain('name="robots" content="index, follow"');
  expect(html).toContain(`rel="canonical" href="${origin}"`);
  expect(html).toContain(`property="og:image" content="${origin}social/nareva-coffee.jpg"`);
  expect(html).toContain('name="twitter:card" content="summary_large_image"');
  const schema = JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1] ?? '{}');
  expect(schema).toMatchObject({ '@type': 'WebSite', url: origin, creator: { name: 'Alurnova' } });
  expect(headers.split('/_astro/*')[0]).not.toContain('X-Robots-Tag');
  expect(notFound).toContain('name="robots" content="noindex, follow"');
  expect(robots).toContain(`Sitemap: ${origin}sitemap.xml`);
  expect(sitemap).toContain(`<loc>${origin}</loc>`);
});
