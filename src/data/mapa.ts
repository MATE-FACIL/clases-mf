// sitemap.xml y robots.txt: cada dominio publica los suyos.
import type { Video } from './sitio';
import { sitio } from './sitio';

const xml = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const mapa = (base: string, imagenes: string[], videos: Video[]) =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
  <url>
    <loc>${base}/</loc>
    <lastmod>${sitio.actualizado}</lastmod>
${imagenes.map((i) => `    <image:image><image:loc>${base}${i}</image:loc></image:image>`).join('\n')}
${videos.map((v) => `    <video:video>
      <video:thumbnail_loc>${base}${v.portada}</video:thumbnail_loc>
      <video:title>${xml(v.titulo)}</video:title>
      <video:description>${xml(v.descripcion)}</video:description>
      <video:content_loc>${base}${v.archivo}</video:content_loc>
      <video:duration>${Math.round(v.segundos)}</video:duration>
      <video:publication_date>${v.fecha}</video:publication_date>
    </video:video>`).join('\n')}
  </url>
</urlset>
`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );

// Buscadores y asistentes de IA con acceso completo (SEO, AEO y GEO).
const bots = ['*', 'Googlebot', 'Bingbot', 'Google-Extended', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Applebot-Extended'];

export const robots = (base: string) =>
  new Response(`${bots.map((b) => `User-agent: ${b}`).join('\n')}\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
