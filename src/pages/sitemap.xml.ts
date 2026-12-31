import { mapa } from '../data/mapa';
import { servicios, sitio } from '../data/sitio';

// Imágenes con contenido propio de la página (los iconos y decorativos no van).
const imagenes = ['/clases/padre-e-hijo.webp', ...servicios.map((s) => `/clases/${s.id}.webp`), '/clases/clase-online.webp', '/clases/docente.webp'];

export const GET = () => mapa(sitio.url, imagenes, servicios.flatMap((s) => s.ejercicio.video ?? []));
