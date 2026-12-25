import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

function ghPagesOutput() {
  return {
    name: 'gh-pages-output',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const root = fileURLToPath(dir);
        const marker = path.join(root, '.nojekyll');
        if (!fs.existsSync(marker)) fs.writeFileSync(marker, '');
      },
    },
  };
}

export default defineConfig({
  site: 'https://betapandereta.github.io',
  base: '/',
  trailingSlash: 'always',
  integrations: [mdx(), ghPagesOutput()],
  i18n: {
    locales: ['en', 'zh'],
    defaultLocale: 'en',
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
