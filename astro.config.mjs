import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://clashhome.blog',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  compressHTML: true,
  devToolbar: { enabled: false },
  markdown: { shikiConfig: { theme: 'github-dark-dimmed', wrap: false } },
});
