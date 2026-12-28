import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  timeout: 45_000,
  use: { channel: 'chrome', baseURL: 'http://127.0.0.1:4178' },
  webServer: [
    {
      command: 'npm run preview:workers -- --ip 127.0.0.1 --port 4178',
      url: 'http://127.0.0.1:4178/',
      timeout: 60_000,
      reuseExistingServer: true,
    },
    {
      command: 'node tests/contact-preview.mjs',
      url: 'http://127.0.0.1:4179/',
      timeout: 60_000,
      reuseExistingServer: true,
    },
  ],
});
