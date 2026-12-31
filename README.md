# Clases particulares de matemáticas · Mate Fácil Academy

Portada con cinco servicios (primaria, secundaria, preuniversitario, Bachillerato Internacional y universidad) y una página para postulantes. Astro estático, preparada para Cloudflare. Un solo proyecto publica las dos direcciones:

- https://clases.matefacilacademy.org
- https://pre.matefacilacademy.org (`clases.matefacilacademy.org/preuniversitario` redirige aquí)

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
- Página de pre.matefacilacademy.org (en desarrollo, `/preuniversitario`): textos, horas, preguntas y mensajes de WhatsApp en `src/data/preuniversitario.ts`; diseño en `src/pages/preuniversitario.astro`. El nivel se enlaza desde la portada con `pagina` en `sitio.ts`. Su `robots.txt`, `sitemap.xml`, `llms.txt` y `llms-full.txt` salen de `src/pages/preuniversitario/`.
- Video de un ejercicio: poner el `.mp4` y su portada `.webp` en `public/videos/` y completar `video` en el ejercicio de ese nivel (`src/data/sitio.ts`). Sin `video` se muestra el dibujo.
- Imágenes para redes: `pnpm build && pnpm og && pnpm build`.
- Cabeceras y CSP: `public/_headers`. Si se agrega Google Ads, Analytics o Meta Pixel, hay que permitir su dominio ahí.

## Para publicar

1. Si cambia el dominio, actualizar `url` o `preUrl` en `src/data/sitio.ts` y `routes` en `wrangler.jsonc`.
2. `pnpm build && pnpm verificar && pnpm dlx wrangler@4 deploy`
3. Enviar `sitemap.xml` en Google Search Console y Bing Webmaster Tools.
4. Enlazar la landing desde matefacilacademy.org.
