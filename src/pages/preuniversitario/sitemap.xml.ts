import { mapa } from '../../data/mapa';
import { casos, pre, video } from '../../data/preuniversitario';
import { sitio } from '../../data/sitio';

const imagenes = [pre.foto, ...casos.map((c) => `/preuniversitario/${c.id}.webp`), '/preuniversitario/familia.webp', '/clases/clase-online.webp', '/clases/preuniversitario.webp'];

export const GET = () => mapa(sitio.preUrl, imagenes, [video]);
