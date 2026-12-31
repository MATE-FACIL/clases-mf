// Genera public/og.png y public/og-preuniversitario.png desde las páginas compiladas. Requiere Chrome.
import { preview } from 'astro';
import { chromium } from 'playwright-core';

const servidor = await preview({ logLevel: 'error', server: { port: 4399 } });
let navegador;
try {
  navegador = await chromium.launch({ channel: 'chrome' });
  const p = await navegador.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  const paginas = [
    { ruta: '/', archivo: 'og.png', foto: '.familia', bajada: 'De primaria a la universidad. Empieza con un diagnóstico gratuito.' },
    { ruta: '/preuniversitario', archivo: 'og-preuniversitario.png', foto: '.familia', bajada: 'Clases online en vivo, uno a uno. Nivélate o refuerza lo que ves en tu academia.' },
  ];
  for (const { ruta, archivo, foto, bajada } of paginas) {
    if (process.argv.includes('--preuniversitario') && ruta === '/') continue;
    await p.goto(`http://localhost:${servidor.port}${ruta}`, { waitUntil: 'load' });
    await p.evaluate(({ foto, bajada }) => {
      document.querySelector('.hero__texto').prepend(document.querySelector('.logo'));
      document.querySelector('#formulario').replaceWith(document.querySelector(foto));
      document.querySelector('.bajada').textContent = bajada;
    }, { foto, bajada });
    await p.addStyleTag({ content: `
      .cabecera, .prueba, .onda, .saltar, .migas, .retrato, .caminos, .flotante { display: none !important }
      * { animation: none !important }
      .hero__fila { width: 1090px; height: 630px; padding: 0; gap: 0; grid-template-columns: 55% 45%; }
      .hero__apoyo { display: block; }
      .logo { display: block; width: fit-content; padding: 10px 17px; background: white; border-radius: 18px; margin-bottom: 24px; }
      .logo img { height: 90px; }
      .hero h1 { font-size: ${ruta === '/' ? 61 : 55}px !important; }
      .bajada { max-width: 490px; font-size: 25px; }
      .familia { aspect-ratio: 1.12; }
    ` });
    await p.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(Array.from(document.querySelectorAll('.hero img'), (img) => img.decode()));
    });
    await p.screenshot({ path: `public/${archivo}` });
  }
} finally {
  await navegador?.close();
  await servidor.stop();
}
