import { spawnSync } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import { readFileSync } from 'node:fs';

const fixture = '12025550142'; // NANP reserved fictional subscriber number, for local URL assertions only.
const build = spawnSync(process.execPath, ['node_modules/astro/bin/astro.mjs', 'build', '--outDir', 'dist-contact'], {
  env: { ...process.env, NAREVA_WHATSAPP: fixture },
  stdio: 'inherit',
});
if (build.status !== 0) process.exit(build.status ?? 1);

const config = JSON.parse(readFileSync('wrangler.jsonc', 'utf8'));
config.assets.directory = '../dist-contact';
delete config.$schema;
await mkdir('qa', { recursive: true });
await writeFile('qa/wrangler-contact.json', JSON.stringify(config));

const preview = spawnSync(process.execPath, [
  'node_modules/wrangler/bin/wrangler.js', 'dev', '--local', '--config', 'qa/wrangler-contact.json',
  '--ip', '127.0.0.1', '--port', '4179',
], { stdio: 'inherit' });
process.exitCode = preview.status ?? 1;
