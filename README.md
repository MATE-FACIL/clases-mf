# Clases particulares de matemáticas · Mate Fácil Academy

Landing de una sola página con cinco servicios: primaria, secundaria, preuniversitario, Bachillerato Internacional y universidad. Astro estático, preparada para Cloudflare. Publicada de forma provisional en https://clases-mf.mimatefacil2015.workers.dev

## Uso

```
pnpm install
pnpm dev          # desarrollo
pnpm build        # genera dist/
pnpm verificar    # revisa dist/: enlaces, SEO, datos estructurados, CSP
pnpm cf:dev       # dist/ servido como en Cloudflare, en local
pnpm cf:simular   # simula la publicación, no sube nada
```

## Dónde se cambia cada cosa

- Textos, servicios, preguntas y WhatsApp: `src/data/sitio.ts`. De ahí salen la página, los datos estructurados, `llms.txt`, `llms-full.txt`, `robots.txt` y `sitemap.xml`. Al editar, actualizar también la fecha `actualizado`.
- Video de un ejercicio: poner el `.mp4` y su portada `.webp` en `public/videos/` y completar `video` en el ejercicio de ese nivel (`src/data/sitio.ts`). Sin `video` se muestra el dibujo.
- Imagen para redes: `pnpm build && pnpm og && pnpm build`.
- Cabeceras y CSP: `public/_headers`. Si se agrega Google Ads, Analytics o Meta Pixel, hay que permitir su dominio ahí.

## Para pasar a un dominio propio

1. Cambiar `url` en `src/data/sitio.ts`; en `wrangler.jsonc`, descomentar `routes` y poner `workers_dev` en `false`.
2. `pnpm build && pnpm verificar && pnpm dlx wrangler@4 deploy`
3. Enviar `sitemap.xml` en Google Search Console y Bing Webmaster Tools.
4. Enlazar la landing desde matefacilacademy.org.
