// Revisión rápida de dist/ antes de publicar. Uso: pnpm build && pnpm verificar
import { existsSync, readFileSync } from 'node:fs';

const leer = (f) => readFileSync(`dist/${f}`, 'utf8');
const html = leer('index.html');
const fallos = [];
const exige = (ok, texto) => { if (!ok) fallos.push(texto); };

for (const f of ['404.html', '_headers', 'llms.txt', 'llms-full.txt', 'robots.txt', 'sitemap.xml', 'og.png']) exige(existsSync(`dist/${f}`), `falta ${f}`);
exige((html.match(/<h1/g) ?? []).length === 1, 'debe haber un solo h1');
const titulo = html.match(/<title>(.*?)<\/title>/)[1];
const descripcion = html.match(/name="description" content="(.*?)"/)[1];
exige(titulo.length <= 60, `title de ${titulo.length} caracteres`);
exige(descripcion.length <= 160, `description de ${descripcion.length} caracteres`);

const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
exige(new Set(ids).size === ids.length, 'hay id repetidos');
for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) exige(ids.includes(id), `enlace roto #${id}`);
const existe = (ruta) => existsSync(`dist/${ruta}`) || existsSync(`dist/${ruta}.html`);
for (const [, ruta] of html.matchAll(/(?:src|href)="(\/[^"#]+)"/g)) exige(existe(ruta), `no existe ${ruta}`);

const esquema = JSON.parse(html.match(/application\/ld\+json">(.*?)<\/script>/s)[1]);
exige(esquema['@graph'].filter((n) => n['@type'] === 'Service').length === 5, 'deben ser 5 servicios');
const meta = (nombre) => html.match(new RegExp(`(?:property|name)="${nombre}" content="([^"]+)"`))?.[1];
const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
exige(canonical?.startsWith('https://') && canonical === meta('og:url'), 'revisar canonical y og:url');
exige(leer('sitemap.xml').includes(`<loc>${canonical}</loc>`), 'canonical ausente del sitemap');
exige(leer('robots.txt').includes(`Sitemap: ${canonical}sitemap.xml`), 'sitemap ausente de robots.txt');
const pre = 'https://pre.matefacilacademy.org/';
// Todo archivo propio citado en las páginas, sus sitemap y sus llms debe existir en dist/
const mapa = leer('sitemap.xml');
exige((mapa.match(/<video:video>/g) ?? []).length === esquema['@graph'].filter((n) => n['@type'] === 'VideoObject').length, 'los videos del sitemap no coinciden con los datos estructurados');
const textos = ['sitemap.xml', 'llms.txt', 'llms-full.txt'].flatMap((f) => [leer(f), leer(`preuniversitario/${f}`)]);
for (const texto of [...textos, html, leer('preuniversitario.html')]) {
  for (const [, ruta] of texto.matchAll(new RegExp(`(?:${canonical}|${pre})([\\w/.-]+\\.\\w+)`, 'g'))) exige(existsSync(`dist/${ruta}`), `no existe /${ruta}`);
}
for (const red of ['og', 'twitter']) {
  exige(meta(red + ':title') === titulo, `título de ${red}`);
  exige(meta(red + ':description') === descripcion, `descripción de ${red}`);
  exige(meta(red + ':image') === canonical + 'og.png' && meta(red + ':image:alt'), `imagen de ${red}`);
}
const png = readFileSync('dist/og.png');
exige(png.readUInt32BE(16) === 1200 && png.readUInt32BE(20) === 630, 'og.png debe medir 1200 × 630');
const preguntas = esquema['@graph'].find((n) => n['@type'] === 'FAQPage')?.mainEntity ?? [];
exige(preguntas.length > 0, 'faltan preguntas frecuentes');
for (const pregunta of preguntas) {
  const id = new URL(pregunta.url).hash.slice(1);
  exige(ids.includes(id) && html.includes(pregunta.name) && html.includes(pregunta.acceptedAnswer.text), `revisar pregunta #${id}`);
}
const enLlms = (base) => textos.flatMap((t) => [...t.matchAll(/\]\((https:\/\/[^/]+\/)#([\w-]+)\)/g)]).filter((m) => m[1] === base).map((m) => m[2]);
for (const id of enLlms(canonical)) exige(ids.includes(id), `enlace roto #${id} en llms`);
// La CSP bloquea scripts en línea
exige(!/<script(?![^>]*(src=|ld\+json))/.test(html), 'hay un script en línea');

// Páginas con dominio propio: lo mismo, más los enlaces de vuelta a secciones de la portada
for (const [nombre, direccion] of [['preuniversitario', pre]]) {
  const sub = leer(`${nombre}.html`);
  const dato = (n) => sub.match(new RegExp(`(?:property|name)="${n}" content="([^"]+)"`))?.[1];
  const avisa = (ok, texto) => exige(ok, `${nombre}: ${texto}`);
  const suTitulo = sub.match(/<title>(.*?)<\/title>/)[1];
  avisa((sub.match(/<h1/g) ?? []).length === 1, 'debe haber un solo h1');
  avisa(suTitulo.length <= 60, `title de ${suTitulo.length} caracteres`);
  avisa(dato('description').length <= 160, `description de ${dato('description').length} caracteres`);
  avisa(sub.includes(`rel="canonical" href="${direccion}"`) && dato('og:url') === direccion, 'revisar canonical y og:url');
  avisa(leer(`${nombre}/sitemap.xml`).includes(`<loc>${direccion}</loc>`), 'ausente de su sitemap');
  avisa(leer(`${nombre}/robots.txt`).includes(`Sitemap: ${direccion}sitemap.xml`), 'sitemap ausente de su robots.txt');
  avisa(leer(`${nombre}/llms.txt`).includes(`${direccion}llms-full.txt`), 'llms.txt no enlaza la versión completa');
  avisa(dato('og:title') === suTitulo && dato('og:image').startsWith(direccion) && existe(new URL(dato('og:image')).pathname), 'revisar og:title y og:image');
  avisa(html.includes(`href="${direccion}"`), 'la portada no la enlaza');
  avisa(!/<script(?![^>]*(src=|ld\+json))/.test(sub), 'hay un script en línea');
  const suyos = [...sub.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  avisa(new Set(suyos).size === suyos.length, 'hay id repetidos');
  for (const [, id] of sub.matchAll(/href="#([^"]+)"/g)) avisa(suyos.includes(id), `enlace roto #${id}`);
  for (const [, id] of sub.matchAll(new RegExp(`href="${canonical}#([^"]+)"`, 'g'))) avisa(ids.includes(id), `enlace roto en la portada #${id}`);
  for (const id of enLlms(direccion)) avisa(suyos.includes(id), `enlace roto #${id} en llms`);
  for (const [, ruta] of sub.matchAll(/(?:src|href|poster)="(\/[^"#]+)"/g)) avisa(existe(ruta), `no existe ${ruta}`);
  const suEsquema = JSON.parse(sub.match(/application\/ld\+json">(.*?)<\/script>/s)[1]);
  for (const q of suEsquema['@graph'].find((n) => n['@type'] === 'FAQPage').mainEntity) {
    avisa(suyos.includes(new URL(q.url).hash.slice(1)) && sub.includes(q.name) && sub.includes(q.acceptedAnswer.text), `revisar pregunta «${q.name}»`);
  }
}

console.log(fallos.length ? `Fallos:\n- ${fallos.join('\n- ')}` : `Todo bien. title ${titulo.length}, description ${descripcion.length}, HTML ${(html.length / 1024).toFixed(0)} KB`);
process.exit(fallos.length ? 1 : 0);
