// Datos estructurados (schema.org). Solo repiten lo que se ve en la página.
import { faqs, resumen, servicios, sitio } from './sitio';

export const org = `${sitio.academiaUrl}/#organizacion`;
const pagina = `${sitio.url}/#pagina`;

// Academia (igual en todas las páginas) y sitio (uno por dominio)
export const comunes = (url: string, nombre: string) => [
  {
    '@type': 'EducationalOrganization', '@id': org, name: sitio.nombre, url: sitio.academiaUrl,
    logo: `${sitio.url}/logo-matefacil.webp`, sameAs: [sitio.facebook, sitio.tiktok],
    contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', telephone: `+${sitio.whatsapp}`, availableLanguage: 'es' },
  },
  { '@type': 'WebSite', '@id': `${url}/#web`, url: `${url}/`, name: nombre, inLanguage: 'es-PE', publisher: { '@id': org } },
];

export const esquema = {
  '@context': 'https://schema.org',
  '@graph': [
    ...comunes(sitio.url, 'Clases de Mate Fácil Academy'),
    {
      '@type': 'WebPage', '@id': pagina, url: `${sitio.url}/`, name: sitio.titulo, description: sitio.descripcion, abstract: resumen,
      inLanguage: 'es-PE', dateModified: sitio.actualizado, isPartOf: { '@id': `${sitio.url}/#web` }, publisher: { '@id': org },
      primaryImageOfPage: {
        '@type': 'ImageObject', url: new URL(sitio.imagen, sitio.url).href,
        width: 1200, height: 630, description: sitio.imagenAlt,
      },
      hasPart: { '@id': `${sitio.url}/#preguntas` },
      mainEntity: servicios.map((s) => ({ '@id': `${sitio.url}/#${s.id}` })),
    },
    ...servicios.map((s) => ({
      '@type': 'Service', '@id': `${sitio.url}/#${s.id}`, url: `${sitio.url}/#${s.id}`, name: s.titulo, description: s.respuesta,
      image: `${sitio.url}/clases/${s.id}.webp`,
      serviceType: 'Clases particulares de matemáticas online en vivo', provider: { '@id': org },
      audience: { '@type': 'EducationalAudience', educationalRole: 'student', audienceType: s.para },
      availableChannel: { '@type': 'ServiceChannel', serviceUrl: `${sitio.url}/#${s.id}`, name: 'Clases online en vivo' },
    })),
    ...servicios.flatMap(({ id, ejercicio: { video: v } }) => (v ? [{
      '@type': 'VideoObject', '@id': `${sitio.url}/#video-${id}`, name: v.titulo, description: v.descripcion, inLanguage: 'es-PE',
      contentUrl: sitio.url + v.archivo, thumbnailUrl: sitio.url + v.portada, uploadDate: `${v.fecha}T00:00:00-05:00`,
      duration: `PT${Math.round(v.segundos)}S`, width: v.ancho, height: v.alto, isPartOf: { '@id': pagina }, publisher: { '@id': org },
    }] : [])),
    {
      '@type': 'FAQPage', '@id': `${sitio.url}/#preguntas`, isPartOf: { '@id': pagina }, inLanguage: 'es-PE',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', url: `${sitio.url}/#${f.id}`, name: f.p, acceptedAnswer: { '@type': 'Answer', text: f.r } })),
    },
  ],
};
