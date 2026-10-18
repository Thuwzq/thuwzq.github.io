import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://thuwzq.github.io',
  base: '/',
  redirects: {
    '/about': '/#about',
    '/projects': '/#projects',
    '/publications': '/#publications',
    '/blog': '/',
  },
});
