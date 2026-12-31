// @ts-check
import { defineConfig } from 'astro/config';
import { sitio } from './src/data/sitio.ts';

export default defineConfig({
  site: sitio.url,
  output: 'static',
  // El CSS va dentro del HTML: así se ahorra una petición que bloquea el pintado.
  // `file` publica /preuniversitario sin barra final ni redirección.
  build: { inlineStylesheets: 'always', format: 'file' },
  // Los scripts salen como archivo aparte: la CSP de public/_headers no permite scripts en línea.
  vite: { build: { assetsInlineLimit: 0 } },
});
