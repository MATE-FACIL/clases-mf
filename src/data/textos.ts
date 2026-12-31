// Versiones en texto plano para asistentes de IA (GEO), generadas desde los datos de cada página.
import { casos, clase, ejercicio, horas, padres, pre, preguntas, resumenPre, universidades, video } from './preuniversitario';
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

- [Matemática preuniversitaria](${pre.url}): ${pre.descripcion}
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

## [Matemática preuniversitaria](${pre.url})

${resumenPre}

${lista(casos.map((c) => `[${c.titulo}](${pre.url}#caso-${c.id}): ${c.intro}`))}
- [Versión completa en texto](${pre.url}llms-full.txt)

## Cómo empezar

${pasos.map((p, i) => `${i + 1}. ${p.titulo}. ${p.texto}`).join('\n')}

## Preguntas frecuentes

${faqs.map((f) => `### [${f.p}](${sitio.url}/#${f.id})\n\n${f.r}`).join('\n\n')}
`;

// pre.matefacilacademy.org
const cantidad = (n: number) => (n === 16 ? '16 horas o más' : `${n} horas`);
const datosPre = `- Página oficial: ${pre.url}
- Modalidad: online, en vivo, un profesor para cada estudiante
- Para quién: postulantes a universidades públicas y privadas del Perú
- Universidades: ${universidades.nombres.join(', ')} ${universidades.resto}
- Temas: ${universidades.temas.join(', ').toLowerCase()}
- Horas de referencia: ${horas.planes.map((p) => cantidad(p.cantidad)).join(', ')}
- Precio: según los temas y las horas; se confirma por WhatsApp antes de reservar
- Contacto: WhatsApp ${sitio.whatsappVisible} (https://wa.me/${sitio.whatsapp})
- Idioma: español
- Actualizado: ${sitio.actualizado}`;
const tituloPre = 'Mate Fácil Academy: clases de matemática preuniversitaria';

export const llmsPre = () => `# ${tituloPre}

> ${resumenPre}

${datosPre}

## Qué puedes trabajar

${lista(casos.map((c) => `[${c.titulo}](${pre.url}#caso-${c.id}): ${c.intro}`))}
- [Horas de clase](${pre.url}#horas): ${horas.texto}
- [Cómo es una clase](${pre.url}#clase): ${clase.texto}
- [Ejercicio de admisión resuelto](${pre.url}#ejercicio): ${ejercicio.enunciado}
- [Información para padres](${pre.url}#padres): ${padres.texto}

## Preguntas frecuentes

${lista(preguntas.map((f) => `[${f.p}](${pre.url}#${f.id}): ${f.r}`))}

## Versión completa

- [Todo el contenido en texto](${pre.url}llms-full.txt)

## Optional

- [Clases de matemáticas para todos los niveles](${sitio.url}/)
- [Sitio principal de la academia](${sitio.academiaUrl})
- [Zona Mate, práctica gratuita](${sitio.zonaMateUrl})
`;

export const llmsPreCompleto = () => `# ${tituloPre}

> ${resumenPre}

${datosPre}

${casos.map((c) => `## [${c.titulo}](${pre.url}#caso-${c.id})

${c.pregunta} ${c.intro}

${lista(c.dudas.map((d) => `${d.titulo}. ${d.texto}`))}

Horas de referencia:
${lista(horas.planes.map((p) => `${cantidad(p.cantidad)}, ${p[c.id].titulo.toLowerCase()}. ${p[c.id].texto}`))}`).join('\n\n')}

## [${horas.titulo}](${pre.url}#horas)

${horas.texto}

## [${ejercicio.titulo}](${pre.url}#ejercicio)

Problema: ${ejercicio.enunciado}
Respuesta: ${ejercicio.opciones.find((o) => o.correcta)!.texto}. ${ejercicio.explicacion}
Video: [${video.titulo}](${sitio.preUrl}${video.archivo}). ${video.descripcion}

## [${clase.titulo}](${pre.url}#clase)

${clase.texto}

Problema: ${clase.problema}
${clase.pasos.map((p, i) => `${i + 1}. ${p.titulo}. ${p.texto}`).join('\n')}
Respuesta de la variante: ${clase.variante}

## [${universidades.titulo}](${pre.url}#universidades)

${universidades.texto}

Universidades: ${universidades.nombres.join(', ')} ${universidades.resto}.
Temas: ${universidades.temas.join(', ').toLowerCase()}.

## [${padres.titulo}](${pre.url}#padres)

${padres.texto}

## Preguntas frecuentes

${preguntas.map((f) => `### [${f.p}](${pre.url}#${f.id})\n\n${f.r}`).join('\n\n')}

Mate Fácil Academy no está afiliada a las universidades mencionadas ni representa a ninguna de ellas.
`;
