// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Static site (default output): the workbench is a client-side React island, so
// no SSR adapter is needed.
export default defineConfig({
  site: 'https://violintab.creativeranges.org',
  integrations: [react(), sitemap()],
  vite: {
    // Cast: astro's bundled rolldown-vite and the standalone vite expose
    // structurally-different Plugin types; the plugin works at runtime.
    plugins: [/** @type {any} */ (tailwindcss())],
  },
});
