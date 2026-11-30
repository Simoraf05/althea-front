import { defineConfig } from 'vite';
import { resolve } from 'node:path';

const pages = ['index', 'categorie', 'produit', 'recherche', 'panier', 'inscription', 'connexion'];

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: Object.fromEntries(pages.map((page) => [page, resolve(import.meta.dirname, `${page}.html`)])),
    },
  },
  server: { port: 5173, strictPort: true },
  preview: { port: 4173, strictPort: true },
});
