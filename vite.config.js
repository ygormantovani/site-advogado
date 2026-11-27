import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { site } from './src/data/site.js';
import { isSet } from './src/lib/helpers.js';

// Injeta title, description e Open Graph no index.html a partir de src/data/site.js
// (crawlers e pré-visualizações de link não executam JavaScript).
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const base = isSet(site.seo.url) ? site.seo.url.replace(/\/$/, '') : '';
const vars = {
  titulo: site.seo.titulo,
  descricao: site.seo.descricao,
  nome: site.nome,
  url: base,
  imagem: base ? base + site.seo.imagem : '',
};

const seo = () => ({
  name: 'seo-from-site-data',
  transformIndexHtml: {
    order: 'pre',
    handler: (html) =>
      html
        .replace(/\{\{(\w+)\}\}/g, (_, k) => esc(vars[k] ?? ''))
        .replace(/\s*<meta[^>]*content=""[^>]*>/g, ''), // remove tags sem valor (og:url/og:image)
  },
});

export default defineConfig({ plugins: [react(), seo()] });
