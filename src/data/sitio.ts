// Toda la información editable de la landing. De aquí salen la página, los datos estructurados,
// llms.txt, llms-full.txt, robots.txt y sitemap.xml: se cambia una vez y queda igual en todos.

export const sitio = {
  nombre: 'Mate Fácil Academy',
  url: 'https://clases.matefacilacademy.org', // debe coincidir con `routes` en wrangler.jsonc
  preUrl: 'https://pre.matefacilacademy.org', // página para postulantes; también en `routes`
  academiaUrl: 'https://matefacilacademy.org',
  zonaMateUrl: 'https://matefacilacademy.org/zona-mate',
  diagnosticoUrl: 'https://aula.matefacilacademy.org/prueba-de-entrada',
  whatsapp: '51992005096', // internacional, sin "+" ni espacios
  whatsappVisible: '+51 992 005 096',
  facebook: 'https://www.facebook.com/mimatefacilperu',
  tiktok: 'https://www.tiktok.com/@mate_facil',
  actualizado: '2026-12-31',
  titulo: 'Clases particulares de matemáticas online | Mate Fácil',
  descripcion:
    'Clases de matemáticas online en vivo para primaria, secundaria, admisión, IB y universidad. Haz tu diagnóstico gratuito en Mate Fácil Academy.',
  imagen: '/og.png',
  imagenAlt: 'Mate Fácil Academy. Un padre y su hijo siguen una clase de matemáticas en línea.',
};

export const wa = (texto = 'Hola, vengo de la web de clases de Mate Fácil y quiero información.') =>
  `https://wa.me/${sitio.whatsapp}?text=${encodeURIComponent(texto)}`;

export const resumen =
  'Mate Fácil Academy ofrece clases particulares de matemáticas online y en vivo para primaria, secundaria, preuniversitario, Bachillerato Internacional y universidad. El diagnóstico gratuito permite adaptar el plan de clases a cada estudiante.';

// Aviso bajo la portada. `icono` es la celda de public/iconos.webp (3 × 3 dibujos).
export const recuperacion = {
  titulo: '¿Matemática es lo único que te falta para cerrar el año?',
  texto: 'Identificamos los temas que necesitas reforzar y te ayudamos a preparar tu examen de recuperación con clases online en vivo.',
  casos: [
    { titulo: 'Recuperación escolar', texto: 'Repasa los temas de tu examen y practica con un profesor.', icono: '50% 100%' },
    { titulo: 'Reforzamiento vacacional', texto: 'Ponte al día en vacaciones y empieza el siguiente grado con mejores bases.', icono: '100% 100%' },
  ],
  mensaje: 'Hola, quiero información sobre las clases de recuperación y reforzamiento vacacional de matemáticas.',
  boton: 'Consultar por recuperación',
};

export type Figura = 'fraccion' | 'terreno' | 'tanque' | 'cubica' | 'area';

export type Video = { archivo: string; portada: string; titulo: string; descripcion: string; segundos: number; fecha: string; ancho: number; alto: number };

export type Servicio = {
  id: string;
  corto: string;
  titulo: string;
  respuesta: string;
  para: string;
  meta: string;
  temas: string[];
  trabajo: string[];
  // Con `video`, la tarjeta muestra el video en lugar del dibujo. Los archivos van en public/videos/.
  ejercicio: { enunciado: string; pasos: string[]; respuesta: string; figura: Figura; alt: string; video?: Video };
  mensaje: string;
  boton: string;
  pagina?: { href: string; texto: string }; // página propia del nivel, si la tiene
};

export const servicios: Servicio[] = [
  {
    id: 'primaria',
    corto: 'Primaria',
    titulo: 'Clases de matemáticas para primaria',
    respuesta:
      'Las clases para primaria refuerzan números, operaciones, fracciones y problemas con dibujos y material visual, de 1.º a 6.º grado. El niño primero entiende qué está haciendo y después practica el procedimiento.',
    para: 'Niños de 1.º a 6.º grado',
    meta: 'Que resuelva sus tareas con seguridad y llegue a secundaria sin vacíos',
    temas: ['Suma, resta, multiplicación y división', 'Tablas y cálculo mental', 'Fracciones y decimales', 'Problemas con enunciado', 'Figuras, medidas y perímetros', 'Tablas y gráficos'],
    trabajo: ['Apoyo con los temas que ve en el colegio', 'Repaso de lo que quedó pendiente de grados anteriores', 'Explicaciones con dibujos antes que con reglas'],
    ejercicio: {
      enunciado: 'Rosa comió 3/8 de una torta y Luis comió 1/4. ¿Qué parte de la torta queda?',
      pasos: ['Pasamos 1/4 a octavos: 1/4 = 2/8.', 'Juntos comieron 3/8 + 2/8 = 5/8.', 'La torta entera es 8/8, así que queda 8/8 − 5/8.'],
      respuesta: 'Quedan 3/8 de la torta.',
      figura: 'fraccion',
      alt: 'Barra dividida en ocho partes: tres de Rosa, dos de Luis y tres que quedan',
      video: {
        archivo: '/videos/fracciones-primaria.mp4',
        portada: '/videos/fracciones-primaria.webp',
        titulo: 'Ejercicio de fracciones para primaria: ¿cuánta torta queda?',
        descripcion: 'Rosa comió 3/8 de una torta y Luis comió 1/4. El video convierte un cuarto a octavos, suma lo que comieron y resta de la torta completa hasta llegar a 3/8.',
        segundos: 35, fecha: '2026-12-24', ancho: 720, alto: 900,
      },
    },
    mensaje: 'Hola, quiero información sobre las clases de matemáticas para primaria.',
    boton: 'Consultar por clases para primaria',
  },
  {
    id: 'secundaria',
    corto: 'Secundaria',
    titulo: 'Clases de matemáticas para secundaria',
    respuesta:
      'Las clases para secundaria cubren aritmética, álgebra, geometría, trigonometría y estadística, de 1.º a 5.º año. Sirven para seguir el ritmo del colegio, preparar exámenes y recuperar temas que no quedaron claros.',
    para: 'Estudiantes de 1.º a 5.º de secundaria',
    meta: 'Que entienda el álgebra y la use para resolver problemas, también en los exámenes',
    temas: ['Ecuaciones y sistemas', 'Factorización y productos notables', 'Funciones y gráficas', 'Geometría plana y del espacio', 'Trigonometría', 'Estadística y probabilidad'],
    trabajo: ['Preparación para prácticas y exámenes bimestrales', 'Corrección de errores frecuentes de signo y despeje', 'Del enunciado a la ecuación, paso a paso'],
    ejercicio: {
      enunciado: 'Un terreno rectangular mide 3 m más de largo que de ancho y su área es 40 m². ¿Cuánto mide cada lado?',
      pasos: ['Si el ancho es x, el largo es x + 3.', 'El área da x(x + 3) = 40, es decir, x² + 3x − 40 = 0.', 'Factorizamos: (x + 8)(x − 5) = 0. Como x es una longitud, x = 5.'],
      respuesta: 'Mide 5 m de ancho y 8 m de largo.',
      figura: 'terreno',
      alt: 'Rectángulo de ancho x y largo x más 3, con área de 40 metros cuadrados',
      video: {
        archivo: '/videos/terreno-secundaria-sonido.mp4',
        portada: '/videos/terreno-secundaria.webp',
        titulo: '¿Cuánto mide cada lado del terreno?',
        descripcion: 'Planteamos y factorizamos la ecuación del área para hallar los lados de 5 y 8 metros.',
        segundos: 25, fecha: '2026-12-30', ancho: 640, alto: 800,
      },
    },
    mensaje: 'Hola, quiero información sobre las clases de matemáticas para secundaria.',
    boton: 'Consultar por secundaria',
  },
  {
    id: 'preuniversitario',
    corto: 'Preuniversitario',
    titulo: 'Clases preuniversitarias de matemáticas',
    respuesta:
      'Las clases preuniversitarias preparan la parte de matemáticas del examen de admisión: aritmética, álgebra, geometría, trigonometría y razonamiento matemático. El plan se ordena según la universidad a la que postulas y el tiempo que falta.',
    para: 'Alumnos de 4.º y 5.º de secundaria, egresados y postulantes',
    meta: 'Que resuelva más preguntas correctas en el tiempo del examen',
    temas: ['Razonamiento matemático', 'Aritmética', 'Álgebra', 'Geometría', 'Trigonometría', 'Planteo de ecuaciones'],
    trabajo: ['Práctica con preguntas tipo admisión', 'Simulacros con tiempo y revisión de errores', 'Cuándo conviene resolver y cuándo pasar a la siguiente'],
    ejercicio: {
      enunciado: 'Un caño llena un tanque en 6 horas y otro lo llena en 3 horas. Si se abren juntos, ¿en cuánto tiempo lo llenan?',
      pasos: ['En una hora, el primero llena 1/6 del tanque y el segundo, 1/3.', 'Juntos llenan 1/6 + 1/3 = 1/2 del tanque por hora.', 'Si cada hora llenan la mitad, necesitan dos horas.'],
      respuesta: 'Lo llenan en 2 horas.',
      figura: 'tanque',
      alt: 'Tanque con dos caños: en una hora uno llena un sexto y el otro un tercio, la mitad en total',
      video: {
        archivo: '/videos/tanque-preuniversitario.mp4',
        portada: '/videos/tanque-preuniversitario.webp',
        titulo: 'Dos caños, un solo tanque',
        descripcion: 'Sumamos las fracciones del tanque que llena cada caño por hora para calcular el tiempo total.',
        segundos: 45, fecha: '2026-12-28', ancho: 1080, alto: 1350,
      },
    },
    mensaje: 'Hola, quiero información sobre las clases preuniversitarias de matemáticas.',
    boton: 'Consultar por preuniversitario',
    pagina: { href: `${sitio.preUrl}/`, texto: 'Ver la preparación preuniversitaria' },
  },
  {
    id: 'bachillerato-internacional',
    corto: 'Bachillerato Internacional',
    titulo: 'Clases de matemáticas para el Bachillerato Internacional',
    respuesta:
      'Las clases de matemáticas IB preparan los dos cursos del Programa del Diploma, Análisis y Enfoques (AA) y Aplicaciones e Interpretación (AI), en Nivel Medio (SL) y Nivel Superior (HL). Se trabaja el temario, las pruebas escritas y la evaluación interna.',
    para: 'Estudiantes del Programa del Diploma y de los años previos',
    meta: 'Que llegue a cada prueba sabiendo qué le piden y cómo se puntúa',
    temas: ['Números y álgebra', 'Funciones', 'Geometría y trigonometría', 'Estadística y probabilidad', 'Cálculo', 'Calculadora gráfica'],
    trabajo: ['Práctica por prueba: Paper 1, Paper 2 y Paper 3 en HL', 'Desarrollo escrito que muestre el método, no solo el resultado', 'Orientación en la evaluación interna: tema, matemática y criterios. El trabajo lo escribe el alumno'],
    ejercicio: {
      enunciado: 'Halla y clasifica los puntos estacionarios de f(x) = x³ − 3x + 1.',
      pasos: ['Derivamos: f′(x) = 3x² − 3. Es cero cuando x = −1 o x = 1.', 'La segunda derivada es f″(x) = 6x. En x = −1 es negativa y en x = 1 es positiva.', 'Evaluamos: f(−1) = 3 y f(1) = −1.'],
      respuesta: 'Máximo local en (−1, 3) y mínimo local en (1, −1).',
      figura: 'cubica',
      alt: 'Gráfica de x al cubo menos 3x más 1, con un máximo local en (−1, 3) y un mínimo local en (1, −1)',
      video: {
        archivo: '/videos/curva-ib.mp4',
        portada: '/videos/curva-ib.webp',
        titulo: '¿Dónde se queda plana la curva?',
        descripcion: 'Localizamos y clasificamos los puntos estacionarios de la función cúbica mediante derivadas.',
        segundos: 49.667, fecha: '2026-12-28', ancho: 1080, alto: 1350,
      },
    },
    mensaje: 'Hola, quiero información sobre las clases de matemáticas para el Bachillerato Internacional (IB).',
    boton: 'Consultar por IB',
  },
  {
    id: 'universitarios',
    corto: 'Universidad',
    titulo: 'Clases de matemáticas para universitarios',
    respuesta:
      'Las clases para universitarios apoyan los cursos de matemáticas de los primeros ciclos: matemática básica, cálculo, álgebra lineal, ecuaciones diferenciales y estadística. Se trabaja con el sílabo y las prácticas de tu propia universidad.',
    para: 'Estudiantes de ingeniería, ciencias, economía, negocios y otras carreras',
    meta: 'Que apruebe el curso entendiendo lo que hace y llegue preparado al siguiente',
    temas: ['Matemática básica y precálculo', 'Cálculo diferencial', 'Cálculo integral', 'Álgebra lineal', 'Ecuaciones diferenciales', 'Estadística'],
    trabajo: ['Repaso antes de prácticas, parciales y finales', 'Bases del colegio que el curso da por sabidas', 'Resolución de ejercicios de tu sílabo'],
    ejercicio: {
      enunciado: 'Calcula el área de la región encerrada entre y = x² e y = x + 2.',
      pasos: ['Las curvas se cortan cuando x² = x + 2, es decir, en x = −1 y x = 2.', 'Entre esos puntos la recta está arriba: integramos (x + 2 − x²) desde −1 hasta 2.', 'La primitiva es x²/2 + 2x − x³/3. Al evaluar queda 10/3 − (−7/6).'],
      respuesta: 'El área es 9/2 unidades cuadradas.',
      figura: 'area',
      alt: 'Región sombreada entre la parábola y = x² y la recta y = x + 2, de x = −1 a x = 2',
      video: {
        archivo: '/videos/area-universidad-sonido.mp4',
        portada: '/videos/area-universidad.webp',
        titulo: 'Área entre una recta y una parábola',
        descripcion: 'Hallamos las intersecciones e integramos la diferencia de las funciones entre −1 y 2.',
        segundos: 25, fecha: '2026-12-30', ancho: 640, alto: 800,
      },
    },
    mensaje: 'Hola, quiero información sobre las clases de matemáticas para universitarios.',
    boton: 'Consultar por universidad',
  },
];

// Fuente: guías y fichas de asignatura del IB (ibo.org). Revisado en diciembre de 2026.
export const ib = {
  cursos: [
    { nombre: 'Análisis y Enfoques (AA)', texto: 'Más álgebra, demostración y cálculo. Suele convenir a quien piensa en ingeniería, física, matemáticas o economía cuantitativa.' },
    { nombre: 'Aplicaciones e Interpretación (AI)', texto: 'Más modelización, estadística y uso de tecnología. Suele convenir a quien piensa en ciencias sociales, negocios, diseño o ciencias de la vida.' },
  ],
  evaluacion: [
    { prueba: 'Paper 1', sl: '40 %', hl: '30 %' },
    { prueba: 'Paper 2', sl: '40 %', hl: '30 %' },
    { prueba: 'Paper 3', sl: 'No se rinde', hl: '20 %' },
    { prueba: 'Evaluación interna', sl: '20 %', hl: '20 %' },
  ],
  nota: 'Pesos de los cursos vigentes, con primera evaluación en 2021. El IB empieza a enseñar los cursos renovados en agosto de 2027, con primera evaluación en mayo de 2029. Si tu hijo empieza el Diploma en esa fecha, confirma la guía con su colegio.',
};

export const pasos = [
  { titulo: 'Nos escribes', texto: 'Cuéntanos por WhatsApp el nivel, el tema y si hay un examen cerca.' },
  { titulo: 'Diagnóstico gratuito', texto: 'Vemos qué domina el alumno y desde dónde conviene empezar.' },
  { titulo: 'Plan y horario', texto: 'Te proponemos temas, frecuencia y precio antes de que decidas.' },
  { titulo: 'Clases en vivo', texto: 'El alumno resuelve con el profesor, pregunta y corrige en el momento.' },
];

export const faqs = [
  { id: 'como-pedir', p: '¿Cómo pido el diagnóstico gratuito de matemáticas?', r: 'Pulsa «Hacer diagnóstico gratuito» para abrir la prueba de entrada. La primera vez puede tardar hasta 40 segundos en cargar. Si necesitas ayuda, escríbenos por WhatsApp.' },
  { id: 'modalidad', p: '¿Las clases son online o presenciales?', r: 'Las clases son online y en vivo, con un profesor. No son videos grabados: el alumno pregunta y resuelve durante la sesión. Solo necesita internet y una computadora, tablet o laptop.' },
  { id: 'precio', p: '¿Cuánto cuestan las clases particulares de matemáticas?', r: 'El precio depende del nivel, la cantidad de clases y la frecuencia. Escríbenos por WhatsApp con esos datos y te enviamos el precio antes de que tomes una decisión.' },
  { id: 'diagnostico', p: '¿Cómo sé en qué nivel está mi hijo?', r: 'Empezamos con un diagnóstico gratuito que ubica al alumno en uno de cuatro niveles: Prebásico, Básico, Intermedio o Avanzado. El plan parte de ese resultado, aunque no coincida con su grado.' },
  { id: 'examen-recuperacion', p: '¿Ayudan a preparar el examen de recuperación de matemática?', r: 'Sí. Identificamos los temas que necesitas reforzar y preparamos el examen con clases online en vivo. Escríbenos con la fecha de tu examen y los temas que te dio el colegio, y te diremos si hay horario disponible.' },
  { id: 'ib-aa-ai', p: '¿Qué diferencia hay entre IB Matemáticas AA y AI?', r: 'Análisis y Enfoques (AA) da más peso al álgebra, la demostración y el cálculo. Aplicaciones e Interpretación (AI) da más peso a la modelización, la estadística y la tecnología. Ambos se ofrecen en Nivel Medio (SL) y Nivel Superior (HL). Antes de elegir, revisa qué pide la universidad a la que quieres postular.' },
  { id: 'evaluacion-interna', p: '¿Ayudan con la evaluación interna (IA) del IB?', r: 'Sí, con orientación: elegir un tema viable, revisar la matemática y entender los criterios. No escribimos el trabajo, porque el IB exige que sea del propio alumno.' },
  { id: 'examenes', p: 'Tengo un examen en pocos días, ¿me pueden ayudar?', r: 'Escríbenos con la fecha, los temas y, si la tienes, una práctica anterior. Te diremos si hay horario disponible y qué es realista repasar en ese tiempo.' },
  { id: 'admision', p: '¿Preparan para el examen de admisión de cualquier universidad?', r: 'Preparamos la parte de matemáticas y razonamiento matemático. Cada universidad tiene su propio temario, así que dinos a cuál postulas y para qué fecha, y ordenamos el plan según eso.' },
  { id: 'fuera-del-peru', p: '¿Atienden a alumnos fuera del Perú?', r: 'Sí. Al ser online, el alumno puede conectarse desde otro país. Al coordinar el horario, indícanos tu ciudad para considerar la diferencia de hora.' },
];
