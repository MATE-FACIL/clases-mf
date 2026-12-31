import { sitio } from '../src/data/sitio.ts';

/**
 * Solo atiende las rutas de run_worker_first (wrangler.jsonc); el resto lo sirve Cloudflare directo.
 *
 * Los dos dominios comparten archivos: la portada, robots.txt, sitemap.xml y los llms de
 * pre.matefacilacademy.org están en /preuniversitario. Esa ruta redirige al subdominio por los
 * enlaces ya compartidos.
 *
 * Videos: los archivos estáticos de Workers ignoran la cabecera Range y responden 200 completo, pero
 * Safari (iPhone, iPad y Mac) exige respuestas parciales 206 para reproducir un video.
 */
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/preuniversitario') return Response.redirect(`${sitio.preUrl}/${url.search}`, 301);
    if (!url.pathname.startsWith('/videos/')) {
      if (url.host === new URL(sitio.preUrl).host) url.pathname = '/preuniversitario' + url.pathname.replace(/\/$/, '');
      return env.ASSETS.fetch(new Request(url, request));
    }

    const pedido = request.headers.get('range')?.match(/^bytes=(\d*)-(\d*)$/);
    const respuesta = await env.ASSETS.fetch(request);
    if (respuesta.status !== 200) return respuesta;

    const headers = new Headers(respuesta.headers);
    headers.set('accept-ranges', 'bytes');
    if (request.method !== 'GET' || !pedido || (!pedido[1] && !pedido[2])) return new Response(respuesta.body, { headers });

    const datos = await respuesta.arrayBuffer();
    const total = datos.byteLength;
    // "bytes=-500" pide los últimos 500 bytes
    const inicio = pedido[1] ? Number(pedido[1]) : Math.max(0, total - Number(pedido[2]));
    const fin = pedido[1] && pedido[2] ? Math.min(Number(pedido[2]), total - 1) : total - 1;
    if (inicio > fin) return new Response(null, { status: 416, headers: { 'content-range': `bytes */${total}` } });

    headers.set('content-range', `bytes ${inicio}-${fin}/${total}`);
    headers.set('content-length', String(fin - inicio + 1));
    return new Response(datos.slice(inicio, fin + 1), { status: 206, headers });
  },
};
