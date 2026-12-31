// Versiones en texto plano para asistentes de IA (GEO), generadas desde sitio.ts.
import { casos, clase, horas, pre, preguntas, universidades } from './preuniversitario';
import { faqs, ib, pasos, recuperacion, resumen, servicios, sitio } from './sitio';

const lista = (xs: string[]) => xs.map((x) => `- ${x}`).join('\n');

export const llms = () => `# Mate Fácil Academy: clases particulares de matemáticas

> ${resumen}

- Página oficial de clases: ${sitio.url}/
- Modalidad: online, en vivo, con profesor
- Contacto: WhatsApp ${sitio.whatsappVisible} (https://wa.me/${sitio.whatsapp})
- Precio: según nivel, cantidad de clases y frecuencia; se informa por WhatsApp
- Idioma: español
- Actualizado: ${sitio.actualizado}

## Servicios

${servicios.map((s) => `- [${s.titulo}](${sitio.url}/#${s.id}): ${s.respuesta}`).join('\n')}

## Información

- [Matemática preuniversitaria](${sitio.url}${pre.ruta}): ${pre.descripcion}
- [Recuperación escolar y reforzamiento vacacional](${sitio.url}/#recuperacion): ${recuperacion.texto}
- [Hacer diagnóstico gratuito](${sitio.diagnosticoUrl})
- [Cómo empezar](${sitio.url}/#como-empezar): ${pasos.map((p) => p.titulo.toLowerCase()).join(', ')}.
- [Preguntas frecuentes](${sitio.url}/#preguntas): modalidad, precio, nivel, IB y admisión.
- [Precio de las clases](${sitio.url}/#precio)
- [Diagnóstico y niveles](${sitio.url}/#diagnostico)
- [Versión completa en texto](${sitio.url}/llms-full.txt)

## Videos de ejercicios

${servicios.flatMap(({ ejercicio: { video: v } }) => (v ? [`- [${v.titulo}](${sitio.url}${v.archivo}): ${v.descripcion}`] : [])).join('\n')}

## Optional

- [Sitio principal de la academia](${sitio.academiaUrl})
- [Zona Mate, práctica gratuita](${sitio.zonaMateUrl})
`;

export const llmsCompleto = () => `# Mate Fácil Academy: clases particulares de matemáticas

> ${resumen}

Web: ${sitio.url}/
WhatsApp: ${sitio.whatsappVisible}
Actualizado: ${sitio.actualizado}

${servicios.map((s) => `## [${s.titulo}](${sitio.url}/#${s.id})

${s.respuesta}

Para quién: ${s.para}.
Objetivo: ${s.meta}.

Temas:
${lista(s.temas)}

Cómo se trabaja:
${lista(s.trabajo)}

Ejercicio de muestra: ${s.ejercicio.enunciado}
${s.ejercicio.pasos.map((p, i) => `${i + 1}. ${p}`).join('\n')}
Respuesta: ${s.ejercicio.respuesta}
${s.ejercicio.video ? `Video: [${s.ejercicio.video.titulo}](${sitio.url}${s.ejercicio.video.archivo}). ${s.ejercicio.video.descripcion}\n` : ''}${s.id === 'bachillerato-internacional' ? `
### Cursos de matemáticas del IB

${lista(ib.cursos.map((c) => `${c.nombre}: ${c.texto}`))}

### Peso de cada prueba en la nota final

| Prueba | SL | HL |
| --- | --- | --- |
${ib.evaluacion.map((e) => `| ${e.prueba} | ${e.sl} | ${e.hl} |`).join('\n')}

${ib.nota}

[Matemáticas del Programa del Diploma](https://ibo.org/programmes/diploma-programme/curriculum/mathematics/)
` : ''}`).join('\n')}
## [Recuperación escolar y reforzamiento vacacional](${sitio.url}/#recuperacion)

${recuperacion.texto}

${lista(recuperacion.casos.map((c) => `${c.titulo}: ${c.texto}`))}

## [Matemática preuniversitaria](${sitio.url}${pre.ruta})

${pre.descripcion}

${casos.map((c) => `[${c.titulo}](${sitio.url}${pre.ruta}#caso-${c.id}). ${c.intro}\n${lista(c.dudas.map((d) => `${d.titulo}. ${d.texto}`))}`).join('\n\n')}

[Horas de referencia](${sitio.url}${pre.ruta}#horas)

${casos.map((c) => `### ${c.titulo}\n${lista(horas.planes.map((p) => `${p.cantidad} horas${p.cantidad === 16 ? ' o más' : ''} — ${p[c.id].titulo}. ${p[c.id].texto}`))}`).join('\n\n')}

### [${clase.titulo}](${sitio.url}${pre.ruta}#clase)

${clase.texto}

${clase.problema}
${lista(clase.pasos.map((p) => p.texto))}
${clase.variante}

Universidades: ${universidades.nombres.join(', ')} ${universidades.resto}. Temas: ${universidades.temas.join(', ').toLowerCase()}.

${preguntas.map((f) => `### ${f.p}\n\n${f.r}`).join('\n\n')}

## Cómo empezar

${pasos.map((p, i) => `${i + 1}. ${p.titulo}. ${p.texto}`).join('\n')}

## Preguntas frecuentes

${faqs.map((f) => `### [${f.p}](${sitio.url}/#${f.id})\n\n${f.r}`).join('\n\n')}
`;
