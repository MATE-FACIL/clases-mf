// Contenido de pre.matefacilacademy.org (archivo /preuniversitario). De aquí salen la página, sus datos estructurados y su parte en llms-full.txt.
// Une los textos «Nivelación» y «Academia» (dic. 2026): dos puntos de partida y una sola forma de trabajar.
import { comunes, org } from './esquema';
import { servicios, sitio } from './sitio';

export const pre = {
  url: `${sitio.preUrl}/`,
  titulo: 'Matemática preuniversitaria online, 1 a 1 | Mate Fácil',
  descripcion:
    'Clases particulares online de matemática para tu examen de admisión. Recupera la base o refuerza lo que ves en tu academia. Consulta precios y horarios.',
  imagen: '/og-preuniversitario.png',
  imagenAlt: 'Mate Fácil Academy. Una postulante practica matemática en una clase individual en línea.',
  foto: '/preuniversitario/postulante.webp',
  bajada:
    'Recupera la base o practica con las guías de tu academia. En cada clase tendrás un profesor solo para ti.',
  mensaje: 'Hola, quiero información sobre las clases preuniversitarias de matemática.',
};

export const ventajas = ['Clases uno a uno', 'Online en vivo', 'Universidades del Perú', 'Horarios a coordinar'];

export type Caso = 'base' | 'academia';

export const casos: {
  id: Caso; titulo: string; pregunta: string; intro: string; alt: string; boton: string; mensaje: string;
  dudas: { titulo: string; texto: string; accion: string; mensaje: string }[];
}[] = [
  {
    id: 'base',
    titulo: 'Quiero nivelarme',
    pregunta: '¿Te falta base para postular?',
    intro: 'Si las fracciones todavía te complican, empezamos por ahí. Repasa lo que necesitas del colegio y aplícalo a preguntas de admisión.',
    alt: 'Postulante que practica operaciones con fracciones en su cuaderno',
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
    pregunta: '¿Tu academia ya cambió de tema?',
    intro: 'Trae la pregunta que dejaste en blanco en tu último simulacro. Revisamos tu intento y practicamos con otra pregunta parecida.',
    alt: 'Dos postulantes revisan la hoja de respuestas de un simulacro',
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
  titulo: 'De tu guía a una solución propia',
  texto:
    'Trae el enunciado y tu intento, aunque esté incompleto. Si una fórmula no funcionó, revisa con tu profesor qué condición faltaba. Después, resuelve una variante sin mirar la solución y explica cómo comprobaste el resultado.',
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
  titulo: 'Elige un plan de preparación',
  texto: 'Las horas son una referencia. Ajustamos las sesiones a tu nivel, al temario de admisión y al tiempo que tienes entre clases.',
  planes: [
    {
      cantidad: 8,
      base: { titulo: 'Reforzar un tema', texto: 'Concéntrate en una dificultad puntual, como pasar de una fracción a un porcentaje y usarlo para calcular descuentos.' },
      academia: { titulo: 'Resolver dudas de una guía', texto: 'Elige los ejercicios que quedaron pendientes, repasa el método con tu profesor y aplícalo a preguntas nuevas.' },
      boton: 'Consultar por 8 horas',
    },
    {
      cantidad: 10,
      base: { titulo: 'Conectar dos temas', texto: 'Si sabes operar pero te cuesta plantear, practica cómo traducir un enunciado a una ecuación y comprobar tu respuesta.' },
      academia: { titulo: 'Revisar un simulacro', texto: 'Trabaja las preguntas que fallaste o te tomaron más tiempo. Practica cómo elegir un procedimiento y comprobar el resultado.' },
      boton: 'Consultar por 10 horas',
    },
    {
      cantidad: 16,
      base: { titulo: 'Recuperar la base paso a paso', texto: 'Empieza con operaciones y proporciones. Avanza hacia ecuaciones y preguntas de admisión a tu ritmo.' },
      academia: { titulo: 'Seguir el ritmo de la academia', texto: 'Alterna el repaso de temas anteriores con los ejercicios nuevos de cada semana, según el avance de tu academia.' },
      boton: 'Consultar por 16 horas o más',
    },
  ],
};

export function consultaPlan(plan: typeof horas.planes[number], caso: Caso) {
  const objetivo = caso === 'base' ? 'nivelarme en matemática' : 'reforzar lo que veo en mi academia';
  const duracion = plan.cantidad === 16 ? '16 horas o más' : `${plan.cantidad} horas`;
  return `Hola, quiero ${objetivo}. Me interesa el plan de ${duracion} para ${plan[caso].titulo.toLowerCase()}. ¿Qué precio y horarios tienen?`;
}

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
  texto: 'Cuéntanos a qué universidad postula y qué temas le cuestan. Si asiste a una academia, comparte su guía o su último simulacro. Te ayudamos a elegir los temas y las horas de refuerzo.',
  boton: 'Pedir información para mi hijo',
  mensaje: 'Hola, mi hijo está preparando su examen de admisión. Quisiera consultar por clases individuales de matemática.',
};

// Respuesta directa para buscadores y asistentes de IA: se ve en la página y abre llms.txt.
export const resumenPre =
  'Son clases particulares de matemática online y en vivo, con un profesor para cada estudiante. Preparan para el examen de admisión de las universidades públicas y privadas del Perú: puedes recuperar la base desde cero o reforzar lo que ves en tu academia.';

export const preguntas = [
  { id: 'como-son', p: '¿Cómo son las clases preuniversitarias de Mate Fácil?', r: resumenPre },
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

const { url } = pre;
const pagina = `${url}#pagina`;

export const esquemaPre = {
  '@context': 'https://schema.org',
  '@graph': [
    ...comunes(sitio.preUrl, 'Preuniversitario Mate Fácil Academy'),
    {
      '@type': 'WebPage', '@id': pagina, url, name: pre.titulo, description: pre.descripcion, abstract: resumenPre, inLanguage: 'es-PE',
      dateModified: sitio.actualizado, isPartOf: { '@id': `${url}#web` }, publisher: { '@id': org },
      breadcrumb: { '@id': `${url}#ruta` }, mainEntity: { '@id': `${url}#servicio` },
      about: ['Examen de admisión', ...universidades.temas].map((name) => ({ '@type': 'Thing', name })),
      primaryImageOfPage: { '@type': 'ImageObject', url: sitio.preUrl + pre.imagen, width: 1200, height: 630, description: pre.imagenAlt },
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
      image: sitio.preUrl + pre.foto, serviceType: 'Clases particulares de matemáticas online en vivo', provider: { '@id': org },
      areaServed: { '@type': 'Country', name: 'Perú' },
      audience: { '@type': 'EducationalAudience', educationalRole: 'student', audienceType: 'Postulantes a universidades públicas y privadas del Perú' },
      availableChannel: { '@type': 'ServiceChannel', serviceUrl: url, name: 'Clases online en vivo' },
    },
    {
      '@type': 'VideoObject', '@id': `${url}#video`, name: video.titulo, description: video.descripcion, inLanguage: 'es-PE',
      contentUrl: sitio.preUrl + video.archivo, thumbnailUrl: sitio.preUrl + video.portada, uploadDate: `${video.fecha}T00:00:00-05:00`,
      duration: `PT${Math.round(video.segundos)}S`, width: video.ancho, height: video.alto, isPartOf: { '@id': pagina }, publisher: { '@id': org },
    },
    {
      '@type': 'FAQPage', '@id': `${url}#preguntas`, isPartOf: { '@id': pagina }, inLanguage: 'es-PE',
      mainEntity: preguntas.map((f) => ({ '@type': 'Question', url: `${url}#${f.id}`, name: f.p, acceptedAnswer: { '@type': 'Answer', text: f.r } })),
    },
  ],
};
