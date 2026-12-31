// Contenido de /preuniversitario. De aquí salen la página, sus datos estructurados y su parte en llms-full.txt.
// Une los textos «Nivelación» y «Academia» (dic. 2026): dos puntos de partida y una sola forma de trabajar.
import { comunes, org } from './esquema';
import { servicios, sitio } from './sitio';

export const pre = {
  ruta: '/preuniversitario',
  titulo: 'Matemática preuniversitaria online, 1 a 1 | Mate Fácil',
  descripcion:
    'Clases particulares online de matemática para tu examen de admisión. Recupera la base o refuerza lo que ves en tu academia. Consulta precios y horarios.',
  imagen: '/og-preuniversitario.png',
  imagenAlt: 'Mate Fácil Academy. Una postulante resuelve ejercicios de matemática en su cuaderno.',
  bajada:
    'Empieza por lo que te cuesta, aunque sean las fracciones, o trae el ejercicio que no pudiste resolver en clase. Un profesor lo trabaja contigo, paso a paso.',
  mensaje: 'Hola, quiero información sobre las clases preuniversitarias de matemática.',
};

// Celda de cada dibujo en public/iconos.webp (3 × 3) o public/niveles.webp (3 × 2)
const icono = (pos: string) => `background: url("/iconos.webp") ${pos} / 300% 300% no-repeat`;
const nivel = (pos: string) => `background: url("/niveles.webp") ${pos} / 300% 200% no-repeat`;

export const ventajas = [
  { texto: 'Profesor individual', dibujo: icono('100% 0') },
  { texto: 'Todas las universidades', dibujo: nivel('50% 100%') },
  { texto: 'Desde casa', dibujo: icono('0 0') },
  { texto: 'Horarios a coordinar', dibujo: icono('50% 100%') },
];

export type Caso = 'base' | 'academia';

export const casos: {
  id: Caso; titulo: string; dibujo: string; boton: string; mensaje: string;
  dudas: { titulo: string; texto: string; accion: string; mensaje: string }[];
}[] = [
  {
    id: 'base',
    titulo: 'Me falta base',
    dibujo: icono('50% 0'),
    boton: 'Quiero nivelarme en matemática',
    mensaje: 'Hola, quiero recuperar mi base matemática para postular. ¿Cuánto cuestan las clases y qué horarios tienen?',
    dudas: [
      {
        titulo: 'Me cuestan las fracciones', texto: 'Retoma operaciones, proporciones y porcentajes para entender los problemas que aparecen en admisión.',
        accion: 'Empezar desde cero', mensaje: 'Hola, quiero empezar desde cero para mi examen de admisión. ¿Me orientan?',
      },
      {
        titulo: 'No sé plantear ecuaciones', texto: 'Aprende a separar los datos del enunciado, elegir la incógnita y comprobar tu respuesta.',
        accion: 'Reforzar álgebra', mensaje: 'Hola, quiero reforzar álgebra para mi examen de admisión. ¿Me orientan?',
      },
      {
        titulo: 'Ya postulé y quiero mejorar', texto: 'Trae las preguntas que dejaste en blanco. Las usamos para decidir por dónde retomar tu preparación.',
        accion: 'Preparar mi siguiente intento', mensaje: 'Hola, quiero preparar mi siguiente intento para el examen de admisión. ¿Me orientan?',
      },
    ],
  },
  {
    id: 'academia',
    titulo: 'Voy a una academia',
    dibujo: icono('0 50%'),
    boton: 'Quiero reforzar lo de mi academia',
    mensaje: 'Hola, estoy en una academia y quiero reforzar los temas que me cuestan. ¿Qué horarios tienen?',
    dudas: [
      {
        titulo: 'Me perdí en clase', texto: 'Trae tus apuntes. Volvemos al paso que quedó sin explicar y lo practicamos juntos.',
        accion: 'Repasar mi clase', mensaje: 'Hola, quiero repasar una clase de mi academia que no entendí. ¿Me orientan?',
      },
      {
        titulo: 'Entiendo cuando lo veo', texto: 'Si te bloqueas al hacerlo por tu cuenta, practicamos cómo elegir el primer paso sin mirar la solución.',
        accion: 'Practicar por mi cuenta', mensaje: 'Hola, entiendo los ejercicios cuando los explican, pero me bloqueo al resolverlos por mi cuenta. ¿Me orientan?',
      },
      {
        titulo: 'Me falta tiempo en el simulacro', texto: 'Revisamos qué ejercicios te demoran y practicamos cómo reconocer el camino más corto.',
        accion: 'Revisar mi simulacro', mensaje: 'Hola, quiero revisar mi último simulacro de matemática. ¿Me orientan?',
      },
    ],
  },
];

export const video = servicios.find((s) => s.id === 'preuniversitario')!.ejercicio.video!;

export const ejercicio = {
  titulo: '¿Por qué se suman las fracciones y no las horas?',
  enunciado: 'Un caño llena un tanque en 6 horas y otro en 3. Si se abren juntos, ¿en cuánto tiempo lo llenan?',
  opciones: [
    { texto: '2 horas', correcta: true, comentario: '¡Correcto! Juntos llenan la mitad del tanque en una hora.' },
    { texto: '3 horas', correcta: false, comentario: 'El segundo caño tarda 3 horas solo. Con ayuda del primero, tardará menos.' },
    { texto: '4,5 horas', correcta: false, comentario: 'El promedio de los tiempos no sirve aquí. Suma lo que llena cada caño en una hora.' },
  ],
  explicacion:
    'La clave está en cuánto llena cada caño en una hora. El primero llena 1/6 del tanque y el segundo, 1/3. Juntos llenan 1/2 por hora. Por eso tardan 2 horas.',
  boton: 'Quiero practicar con un profesor',
  mensaje: 'Hola, quiero practicar problemas de admisión en clases individuales. ¿Cómo puedo empezar?',
};

export const clase = {
  titulo: 'De «entendí en clase» a «puedo resolverlo por mi cuenta»',
  texto:
    'En la pizarra todo parecía claro. Luego cambió un dato y ya no supiste cómo empezar. En tu clase individual vuelves justo a ese paso. Mira cómo lo trabajamos con este problema:',
  problema: 'Una mochila cuesta S/ 100. Le aplican un descuento del 20 % y luego otro del 10 %. ¿Pagas S/ 70 o S/ 72?',
  // `precio` y `resta` dibujan la barra de cada paso
  pasos: [
    { titulo: 'Empieza con lo que sabes', precio: 80, resta: 20, texto: 'El primer descuento es de S/ 20. Quedan S/ 80. Si calcular ese porcentaje te cuesta, tu profesor se detiene ahí y lo practica contigo.' },
    { titulo: 'Encuentra el paso que te faltó', precio: 72, resta: 8, texto: 'El segundo descuento se calcula sobre S/ 80. El 10 % son S/ 8, así que pagas S/ 72. La clave es reconocer sobre qué cantidad se aplica cada porcentaje.' },
    { titulo: 'Prueba con otra pregunta', precio: 0, resta: 0, texto: '¿Y si la mochila costara S/ 150? Resuelves una variante sin mirar la solución y tu profesor te ayuda a comprobar cada paso.' },
  ],
  variante: 'S/ 108. El primer descuento es de S/ 30 y quedan S/ 120. El segundo es de S/ 12 y quedan S/ 108.',
};

export const horas = {
  titulo: '¿Cuánto tiempo necesitas?',
  texto: 'Son referencias para organizar tus clases. Puedes pedir otra cantidad de horas según tu temario y tu disponibilidad.',
  planes: [
    {
      cantidad: 8,
      base: { titulo: 'Reforzar un tema', texto: 'Concéntrate en una dificultad puntual, como pasar de una fracción a un porcentaje y usarlo para calcular descuentos.' },
      academia: { titulo: 'Resolver dudas de una guía', texto: 'Elige los ejercicios que quedaron pendientes, repasa el método con tu profesor y aplícalo a preguntas nuevas.' },
      boton: 'Consultar por 8 horas', mensaje: 'Hola, quisiera saber el precio y los horarios para 8 horas de matemática preuniversitaria.',
    },
    {
      cantidad: 10,
      base: { titulo: 'Conectar dos temas', texto: 'Si sabes operar pero te cuesta plantear, practica cómo traducir un enunciado a una ecuación y comprobar tu respuesta.' },
      academia: { titulo: 'Revisar un simulacro', texto: 'Trabaja las preguntas que fallaste o te tomaron más tiempo. Practica cómo elegir un procedimiento y comprobar el resultado.' },
      boton: 'Consultar por 10 horas', mensaje: 'Hola, quisiera saber el precio y los horarios para 10 horas de matemática preuniversitaria.',
    },
    {
      cantidad: 16,
      base: { titulo: 'Recuperar la base paso a paso', texto: 'Empieza con operaciones y proporciones. Avanza hacia ecuaciones y preguntas de admisión a tu ritmo.' },
      academia: { titulo: 'Acompañarte durante la academia', texto: 'Alterna el repaso de temas anteriores con los ejercicios nuevos de cada semana, según el avance de tu academia.' },
      boton: 'Consultar por 16 horas o más', mensaje: 'Hola, quisiera saber el precio y los horarios para 16 horas o más de matemática preuniversitaria.',
    },
  ],
};

export const universidades = {
  titulo: 'Preparamos según la universidad a la que postulas',
  texto: 'Cuéntanos a dónde postulas, en qué modalidad de admisión, y comparte tu temario. Así elegimos los ejercicios que te conviene practicar primero.',
  nombres: ['San Marcos', 'UNI', 'PUCP', 'Universidad de Lima'],
  resto: 'y todas las universidades públicas y privadas del Perú',
  temas: ['Aritmética', 'Álgebra', 'Geometría', 'Trigonometría', 'Razonamiento matemático'],
  boton: 'Consultar por mi universidad',
  mensaje: 'Hola, voy a postular a una universidad y quiero reforzar matemática según mi temario. ¿Puedo enviárselo?',
};

export const padres = {
  titulo: '¿Tu hijo estudia, pero sigue con dudas?',
  texto: 'En una clase individual puede detenerse, preguntar y volver a intentar el ejercicio con su profesor. Cuéntanos qué le cuesta y a qué universidad postula, y te ayudamos a elegir cuántas horas dedicar.',
  boton: 'Pedir información para mi hijo',
  mensaje: 'Hola, mi hijo está preparando su examen de admisión. Quisiera consultar por clases individuales de matemática.',
};

export const preguntas = [
  { id: 'desde-cero', p: '¿Puedo empezar desde cero?', r: 'Sí. Empezamos con los conocimientos que necesitas recuperar, aunque correspondan a cursos del colegio, y avanzamos hacia preguntas de admisión.' },
  { id: 'mi-academia', p: '¿Tengo que dejar mi academia?', r: 'No. Coordinamos el refuerzo individual según tu horario y los temas que estés viendo. Comparte tu guía o los ejercicios que quedaron pendientes para aprovechar mejor la clase.' },
  { id: 'universidades-pre', p: '¿Para qué universidades preparan?', r: 'Para todas las universidades públicas y privadas del Perú. Indícanos a cuál postulas y qué modalidad de admisión elegiste.' },
  { id: 'temas-pre', p: '¿Qué temas puedo consultar?', r: 'Aritmética, álgebra, geometría, trigonometría y razonamiento matemático. Envíanos tu temario para confirmar que cubrimos los temas que necesitas.' },
  { id: 'precio-pre', p: '¿Cuánto cuesta y cómo coordino los horarios?', r: 'Escríbenos por WhatsApp con tu disponibilidad, los temas y las horas que te interesan. Te confirmamos el precio y los horarios antes de reservar.' },
];

export const cierre = {
  titulo: '¿Qué ejercicio se te quedó pendiente?',
  texto: 'Cuéntanos a qué universidad postulas y qué te cuesta. En el chat puedes adjuntar una foto de tu guía.',
  boton: 'Enviar mi ejercicio por WhatsApp',
  mensaje: 'Hola, quiero coordinar una clase para revisar un ejercicio que se me quedó pendiente. Les envío la foto.',
};

const url = sitio.url + pre.ruta;
const pagina = `${url}#pagina`;

export const esquemaPre = {
  '@context': 'https://schema.org',
  '@graph': [
    ...comunes,
    {
      '@type': 'WebPage', '@id': pagina, url, name: pre.titulo, description: pre.descripcion, inLanguage: 'es-PE',
      dateModified: sitio.actualizado, isPartOf: { '@id': `${sitio.url}/#web` }, publisher: { '@id': org },
      breadcrumb: { '@id': `${url}#ruta` }, mainEntity: { '@id': `${url}#servicio` },
      primaryImageOfPage: { '@type': 'ImageObject', url: sitio.url + pre.imagen, width: 1200, height: 630, description: pre.imagenAlt },
    },
    {
      '@type': 'BreadcrumbList', '@id': `${url}#ruta`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Clases', item: `${sitio.url}/` },
        { '@type': 'ListItem', position: 2, name: 'Preuniversitario', item: url },
      ],
    },
    {
      '@type': 'Service', '@id': `${url}#servicio`, url, name: 'Clases particulares de matemática preuniversitaria', description: pre.descripcion,
      image: `${sitio.url}/clases/preuniversitario.webp`, serviceType: 'Clases particulares de matemáticas online en vivo', provider: { '@id': org },
      areaServed: { '@type': 'Country', name: 'Perú' },
      audience: { '@type': 'EducationalAudience', educationalRole: 'student', audienceType: 'Postulantes a universidades públicas y privadas del Perú' },
      availableChannel: { '@type': 'ServiceChannel', serviceUrl: url, name: 'Clases online en vivo' },
    },
    {
      '@type': 'VideoObject', '@id': `${url}#video`, name: video.titulo, description: video.descripcion, inLanguage: 'es-PE',
      contentUrl: sitio.url + video.archivo, thumbnailUrl: sitio.url + video.portada, uploadDate: `${video.fecha}T00:00:00-05:00`,
      duration: `PT${Math.round(video.segundos)}S`, width: video.ancho, height: video.alto, isPartOf: { '@id': pagina }, publisher: { '@id': org },
    },
    {
      '@type': 'FAQPage', '@id': `${url}#preguntas`, isPartOf: { '@id': pagina }, inLanguage: 'es-PE',
      mainEntity: preguntas.map((f) => ({ '@type': 'Question', url: `${url}#${f.id}`, name: f.p, acceptedAnswer: { '@type': 'Answer', text: f.r } })),
    },
  ],
};
