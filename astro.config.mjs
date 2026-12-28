import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { publication } from './src/config/publication.mjs';

export default defineConfig({
  output: 'static',
  compressHTML: true,
  build: { format: 'directory', inlineStylesheets: 'never' },
  devToolbar: { enabled: false },
  integrations: [publication()],
  vite: { plugins: [tailwindcss()], build: { assetsInlineLimit: 0 } },
});
