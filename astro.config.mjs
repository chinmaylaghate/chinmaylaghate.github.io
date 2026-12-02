import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://chinmaylaghate.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
