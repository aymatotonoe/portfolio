import { defineConfig } from 'astro/config';
import { contactFormUrl } from './src/data/content.js';

export default defineConfig({
  site: 'https://aymatotonoe.github.io',
  base: '/site',
  // 以前のContactページのURLを開いた人も、フォームへ移動させる。
  redirects: { '/contact': contactFormUrl },
});
