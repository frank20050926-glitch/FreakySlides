import { defineConfig } from 'astro/config';

// FreakySlides — static, no backend, no API. Deployed to GitHub Pages.
export default defineConfig({
  site: 'https://frank20050926-glitch.github.io',
  base: '/FreakySlides',
  output: 'static',
  compressHTML: true,
  build: { inlineStylesheets: 'auto' },
  devToolbar: { enabled: false },
});
