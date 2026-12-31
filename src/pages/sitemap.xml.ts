import { casos, pre } from '../data/preuniversitario';
import { servicios, sitio } from '../data/sitio';

const xml = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Imágenes con contenido propio de la página (los iconos y decorativos no van).
const imagenes = ['/clases/padre-e-hijo.webp', ...servicios.map((s) => `/clases/${s.id}.webp`), '/clases/clase-online.webp', '/clases/docente.webp'];
const videos = servicios.flatMap((s) => s.ejercicio.video ?? []);

export const GET = () =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
  <url>
    <loc>${sitio.url}/</loc>
    <lastmod>${sitio.actualizado}</lastmod>
${imagenes.map((i) => `    <image:image><image:loc>${sitio.url}${i}</image:loc></image:image>`).join('\n')}
${videos.map((v) => `    <video:video>
      <video:thumbnail_loc>${sitio.url}${v.portada}</video:thumbnail_loc>
      <video:title>${xml(v.titulo)}</video:title>
      <video:description>${xml(v.descripcion)}</video:description>
      <video:content_loc>${sitio.url}${v.archivo}</video:content_loc>
      <video:duration>${Math.round(v.segundos)}</video:duration>
      <video:publication_date>${v.fecha}</video:publication_date>
    </video:video>`).join('\n')}
  </url>
  <url>
    <loc>${sitio.url}${pre.ruta}</loc>
    <lastmod>${sitio.actualizado}</lastmod>
${[pre.foto, ...casos.map((c) => `/preuniversitario/${c.id}.webp`), '/preuniversitario/familia.webp'].map((i) => `    <image:image><image:loc>${sitio.url}${i}</image:loc></image:image>`).join('\n')}
  </url>
</urlset>
`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
