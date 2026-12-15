import { defineConfig } from 'astro/config';
import { contactFormUrl } from './src/data/content.js';

export default defineConfig({
  site: 'https://aymatotonoe.github.io',
  base: '/site',
  // 廃止したページのURLを開いた人を、代わりのページへ移動させる。
  redirects: {
    '/contact': contactFormUrl,
    '/links': '/site/',
    '/journal': '/site/portfolio/',
    '/service/read': '/site/portfolio/',
  },
});
