// Genera public/og.png desde la portada compilada. Requiere Chrome.
import { preview } from 'astro';
import { chromium } from 'playwright-core';

const servidor = await preview({ logLevel: 'error', server: { port: 4399 } });
let navegador;
try {
  navegador = await chromium.launch({ channel: 'chrome' });
  const p = await navegador.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await p.goto(`http://localhost:${servidor.port}/`, { waitUntil: 'networkidle' });
  await p.evaluate(() => {
    const texto = document.querySelector('.hero__texto');
    texto.prepend(document.querySelector('.logo'));
    // En la imagen va la calculadora grande en lugar del formulario
    document.querySelector('#formulario').replaceWith(document.querySelector('.mascota'));
    document.querySelector('.bajada').textContent = 'De primaria a la universidad. Empieza con un diagnóstico gratuito.';
  });
  await p.addStyleTag({ content: `
    .cabecera, .hero .secundario, .flotante, .onda, .saltar { display: none !important }
    .hero__fila { width: 1100px; height: 630px; padding: 0; gap: 0; grid-template-columns: 54% 46%; }
    .hero__apoyo { display: block; }
    .logo img { height: 106px; margin-bottom: 32px; }
    .hero h1 { font-size: 61px; }
    .bajada { max-width: 490px; font-size: 25px; }
  ` });
  await p.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(Array.from(document.images, (img) => img.decode()));
  });
  await p.screenshot({ path: 'public/og.png' });
} finally {
  await navegador?.close();
  await servidor.stop();
}
