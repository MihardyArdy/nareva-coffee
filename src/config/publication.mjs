import { readFileSync } from 'node:fs';
import { rm, writeFile } from 'node:fs/promises';
import { parseEnv } from 'node:util';

function readDotEnv(path) {
  try {
    return parseEnv(readFileSync(path, 'utf8'));
  } catch (error) {
    if (error?.code === 'ENOENT') return {};
    throw error;
  }
}

export function resolvePublication(root, command, environment = process.env) {
  const shared = readDotEnv(new URL('.env', root));
  const mode = command === 'dev' ? 'development' : environment.NAREVA_SITE_MODE ?? shared.NAREVA_SITE_MODE ?? 'staging';
  if (!['development', 'staging', 'production'].includes(mode)) {
    throw new Error('NAREVA_SITE_MODE harus development, staging, atau production.');
  }
  if (mode !== 'production') return { mode, indexable: false, canonical: undefined };

  const values = { ...shared, ...readDotEnv(new URL('.env.production', root)), ...environment };
  const configuredUrl = values.NAREVA_PRODUCTION_URL?.trim();
  const canonical = configuredUrl ? new URL(configuredUrl) : undefined;
  if (canonical && (canonical.protocol !== 'https:' || canonical.username || canonical.password ||
      canonical.pathname !== '/' || canonical.search || canonical.hash)) {
    throw new Error('NAREVA_PRODUCTION_URL harus berupa origin HTTPS tanpa kredensial, path, query, atau hash.');
  }
  const indexable = values.NAREVA_INDEXING_APPROVED === 'true';
  if (indexable && !canonical) throw new Error('Indexing production memerlukan NAREVA_PRODUCTION_URL.');
  return { mode, indexable, canonical };
}

export function publication() {
  let settings;
  return {
    name: 'nareva-publication',
    hooks: {
      'astro:config:setup': ({ config, command, updateConfig }) => {
        settings = resolvePublication(config.root, command);
        updateConfig({
          site: settings.canonical?.href,
          vite: { define: { __NAREVA_INDEXABLE__: JSON.stringify(settings.indexable) } },
        });
      },
      'astro:build:done': async ({ dir }) => {
        const sitemap = new URL('sitemap.xml', dir);
        if (!settings?.indexable) {
          await rm(sitemap, { force: true });
          return;
        }
        const { canonical } = settings;
        const headers = new URL('_headers', dir);
        const robots = new URL('robots.txt', dir);
        const defaultHeaders = readFileSync(headers, 'utf8');
        const defaultRobots = readFileSync(robots, 'utf8');
        await Promise.all([
          writeFile(headers, defaultHeaders.replace(/^  X-Robots-Tag: noindex\r?\n/m, '') +
            '\n/404\n  X-Robots-Tag: noindex\n\n/404.html\n  X-Robots-Tag: noindex\n'),
          writeFile(robots, `${defaultRobots.trimEnd()}\n\nSitemap: ${new URL('sitemap.xml', canonical).href}\n`),
          writeFile(sitemap, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${canonical.href}</loc></url>\n</urlset>\n`),
        ]);
      },
    },
  };
}
