// ============================================================
// HOLY GUAC — La cinta (el plan del curso, en datos)
// La leen hub.html (Israel arma y revisa) y es/libro.html (las paradas
// que juega la alumna). Fuente de texto: agenda/cinta.md.
// status: 'listo' (ya se juega) · 'aprobado' (Israel lo aprobó, falta
// programarlo) · 'propuesta' (borrador de Claude, falta que Israel lo apruebe) · 'por definir' (se define hablando con Israel).
// ============================================================
(function () {
  // Paradas que ya juega la alumna (antes vivían dentro de es/libro.html).
  // href relativo a es/. done = la llave que marca el juego en hg-progress.
  const STOPS = [
    { stop: 'ar-1', href: 'israel.html?id=ar-1',       done: 'ar-1',         name: 'Israel explains', what: 'The ending tells you who', icon: '🧑🏽‍🏫' },
    { stop: 'ar-1', href: 'memoria.html?id=ar-1-memoria', done: 'ar-1-memoria', name: 'Memory',          what: 'Listen and remember the verbs', icon: '🧠' },
    { stop: 'ar-1', href: 'ninja.html?id=ar-1-ninja',  done: 'ar-1-ninja',   name: 'Ninja',           what: 'Rescue the kittens: watch the ending', icon: '🥷' },
    { stop: 'ar-1', href: 'holycow.html?id=ar-1-holycow', done: 'ar-1-holycow', name: 'Holy Cow!',     what: 'Build the phrase, watch the ending', icon: '🐄' },
    { stop: 'ar-1', href: 'memoria.html?id=ar-1-memoria-comp', done: 'ar-1-memoria-comp', name: 'Memory', what: 'Listen and remember: café, en casa, a las 7…', icon: '🧠' },
    { stop: 'ar-1', href: 'ninja.html?id=ar-1-ninja-comp', done: 'ar-1-ninja-comp', name: 'Ninja', what: 'Rescue the kittens: café, en casa, a las 7…', icon: '🥷' },
    { stop: 'ar-1', href: 'spell.html?id=ar-1-spell',  done: 'ar-1-spell',   name: 'Spell the Phrase', what: 'Type short phrases in Spanish', icon: '✏️' },
    { stop: 'ar-1', href: 'darts.html?id=ar-1-darts', done: 'ar-1-darts', name: 'Grammar Darts', what: 'Change the person: watch the ending', icon: '🎯' },
    { stop: 'er-1', href: 'israel.html?id=er-1',       done: 'er-1',         name: 'Israel explains', what: 'The «a» becomes «e»', icon: '🧑🏽‍🏫' },
    { stop: 'er-1', href: 'wordcascade.html?id=er-1-wordcascade', done: 'er-1-wordcascade', name: 'Word Cascade', what: 'Drag each verb to who does it', icon: '🌊' },
    { stop: 'er-1', href: 'carriles.html?id=er-1-carriles', done: 'er-1-carriles', name: 'Lanes', what: 'Race: 10 new -er verbs', icon: '🏎️' },
    { stop: 'er-1', href: 'telasabes.html?id=er-1-telasabes', done: 'er-1-telasabes', name: '¿Te la sabes?', what: 'Game show: everything you know so far', icon: '🎤' },
    { stop: 'er-1', href: 'chat.html?id=er-1-chat', done: 'er-1-chat', name: 'Chat', what: 'Israel invites you to lunch: answer in Spanish', icon: '💬' },
    { stop: 'er-1', href: 'lectura.html?id=er-1-lectura', done: 'er-1-lectura', name: 'Reading', what: "Read Israel's story about Saturday dinner", icon: '📖' }
  ];

  // Combustible: propuesta de Claude APROBADA por Israel el 12-dic-2026, calcada del STARTER de
  // Periplo y pensada al revés: angloparlantes que empiezan español.
  // La alumna lo juega en el cel antes de su primera clase; no usa clase.
  // Frases como bloque, sin explicar la gramática que traen dentro.
  // trap = lo que se le atora a quien habla inglés (de ahí salen los tips).
  const COMBUSTIBLE = [
    { id: 'class', title: 'Frases para sobrevivir en clase', en: 'Survival phrases', phrases: [
      '¿Puede repetir, por favor?', 'Más despacio, por favor', 'No entiendo',
      '¿Cómo se dice … en español?', '¿Qué significa …?', '¿Me escuchas? — No te escucho'
    ], trap: 'Por favor al final, no al principio; los signos ¿ ¡ también abren.' },
    { id: 'personal', title: 'Saludos y presentarse (pregunta + respuesta)', en: 'Hi, I\'m…', phrases: [
      '¿Cómo estás? — Bien, gracias. ¿Y tú?',
      '¿Cómo te llamas? — Me llamo …',
      '¿De dónde eres? — Soy de …',
      '¿Cuántos años tienes? — Tengo … años',
      '¿A qué te dedicas? — Soy …',
      'Mucho gusto'
    ], trap: 'La edad se TIENE (tengo 30 años), no se ES (*soy 30). ¿Cómo te llamas? no es "how do you call yourself".' },
    { id: 'pronouns', title: 'Pronombres personales', en: 'I, you, she…', words: [
      'yo', 'tú', 'usted', 'él', 'ella', 'nosotros', 'nosotras', 'ustedes', 'ellos', 'ellas'
    ], trap: 'Hay dos "you": tú (amigos) y usted (respeto). Nosotras / ellas cuando son puras mujeres. Sin vosotros (español de México).' },
    { id: 'numbers', title: 'Números: 0–20, decenas, 100 y cómo se arman (treinta y uno, cuarenta y cinco). Sin centenas ni miles', en: 'Numbers', words: [
      'cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez',
      'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte',
      'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa', 'cien'
    ], trap: 'Del 16 al 29 van en una sola palabra (dieciséis, veintidós); del 31 en adelante con "y" (treinta y uno). Sesenta / setenta se confunden.' },
    { id: 'time', title: 'La hora (sin "y cuarto" / "y media" por ahora)', en: 'What time is it?', phrases: [
      '¿Qué hora es? — Es la una. / Son las siete.', 'a las siete',
      'siete y quince · siete y treinta · siete y cuarenta y cinco',
      'de la mañana · de la tarde · de la noche'
    ], trap: 'Es la una pero SON las dos. "At seven" es "a las siete".' },
    { id: 'days', title: 'Días', en: 'Days', words: [
      'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo', 'hoy', 'mañana', 'el fin de semana'
    ], trap: 'Van con minúscula. "El sábado" = on Saturday (sin "en"). Mañana = tomorrow y también morning.' },
    { id: 'family', title: 'Familia', en: 'Family', words: [
      'mamá', 'papá', 'padres', 'hijo', 'hija', 'hermano', 'hermana', 'esposo', 'esposa', 'familia'
    ], trap: 'Padres = parents (no solo "fathers"); parientes = relatives, no parents.' },
    { id: 'jobs', title: 'Profesiones (la de la alumna, si no está, va a su Libreta)', en: 'Jobs', words: [
      'maestro / maestra', 'doctor / doctora', 'enfermero / enfermera', 'abogado / abogada', 'contador / contadora',
      'ingeniero / ingeniera', 'cocinero / cocinera', 'policía', 'estudiante', 'jubilado / jubilada'
    ], trap: 'Soy maestra, sin "una" (*soy una maestra). La -o / -a se ve aquí de pasada; el género se enseña en la cinta.' }
  ];

  // Las rondas de cada capítulo: las mismas 3 del Combustible de Periplo
  // (moldes/fichas/combustible-guion.md). No es mecánica nueva.
  const COMBUSTIBLE_RONDAS = [
    { n: 1, name: 'Te enseña', does: 'Gancho → reto (se califica al final) → corrige lo que fallaste → la tabla (se guarda en su Libreta).' },
    { n: 2, name: '¿Te acuerdas?', does: 'Siempre con audio. Corrección ítem por ítem; lo que falla regresa al final.' },
    { n: 3, name: 'El reto', does: 'Con maldad del personaje: lluvia de objetos o normal, 4 vidas.' }
  ];

  const BLOCKS = [
    { id: 'combustible', n: 0, emoji: '⛽', title: 'Combustible', where: 'Solo en la app, antes de la primera clase', status: 'aprobado',
      pending: ['Personaje: Brayan, en Tijuana, con más inglés que español (Israel, 12-dic). Falta: sus víctimas'] },
    { id: 'sonidos', n: 1, emoji: '🔊', title: 'Sonidos', where: 'Clase + app', status: 'aprobado',
      topics: ['3 semanas, una parada por semana; vocab del Combustible', 'Detalle, vocab y trampas de cada semana: agenda/cinta.md § 1', 'La tilde diacrítica (el/él…) abre Componentes'],
      stops: [
        { id: 'son-1', title: 'Sem 1 · Vocales, sílabas y deletrear (tu correo)', status: 'aprobado' },
        { id: 'son-2', title: 'Sem 2 · La tónica y su nombre (agudas · graves · esdrújulas)', status: 'aprobado' },
        { id: 'son-3', title: 'Sem 3 · La tilde (reglas, diptongo e hiato)', status: 'aprobado' }
      ],
      pending: ['Qué juego va en cada peldaño de cada semana'] },
    { id: 'componentes', n: 2, emoji: '🧩', title: 'Componentes de la palabra', where: 'Clase + app', status: 'aprobado',
      topics: ['4 semanas, una parada por semana; género, número y artículo van dentro', 'La palabra = raíz + terminación (puente a la conjugación)', 'Lo que importa son las excepciones: tienen su semana y regresan en cada parada después', 'Detalle, vocab y trampas de cada semana: agenda/cinta.md § 2'],
      stops: [
        { id: 'comp-1', title: 'Sem 1 · La diacrítica y el artículo (el/él, tu/tú, mi/tu/su, al/del)', status: 'aprobado' },
        { id: 'comp-2', title: 'Sem 2 · La regla rápida del género + adjetivos (nacionalidades)', status: 'aprobado' },
        { id: 'comp-3', title: 'Sem 3 · Las excepciones (el problema, la mano, el agua, actor/actriz…)', status: 'aprobado' },
        { id: 'comp-4', title: 'Sem 4 · El número y la concordancia (país/países, joven/jóvenes)', status: 'aprobado' }
      ],
      pending: ['Qué juego va en cada peldaño de cada semana'] },
    { id: 'funcion', n: 3, emoji: '⚙️', title: 'La palabra en función', where: 'Clase + app · aquí arrancó el curso de los sábados', status: 'listo',
      stops: [
        { id: 'ar-1', title: 'Sem 1 · Regulares -ar', status: 'listo' },
        { id: 'er-1', title: 'Sem 2 · Regulares -er + -ir (falta pegarle -ir)', status: 'listo' },
        { id: 'est-1', title: 'Sem 3 · Estar + gerundio (-ando / -iendo con los mismos verbos)', status: 'aprobado' },
        { id: 'bota-1', title: 'Sem 4 · Los de bota 1: e → ie (cambia donde cae la tónica)', status: 'aprobado' },
        { id: 'bota-2', title: 'Sem 5 · Los de bota 2: o → ue + e → i (durmiendo, pidiendo)', status: 'aprobado' },
        { id: 'yo-1', title: 'Sem 6 · Yo-go / yo-zco (tener de jefe final)', status: 'por definir' },
        { id: 'refl-1', title: 'Sem 7 · Pronominales y reflexivos', status: 'por definir' }
      ],
      topics: ['Orden aprobado el 12-dic; detalle y trampas: agenda/cinta.md § 3', 'Un cambio a la vez; los verbos salen de las listas de Israel'],
      pending: ['Detalle de las semanas 6 y 7', 'Dónde caen gustar, ir a + inf y tener que + inf (A1-A2)', 'Los verbos de cada parada y qué juego va en cada peldaño'] }
  ];

  window.HG_CINTA = { BLOCKS, STOPS, COMBUSTIBLE, COMBUSTIBLE_RONDAS };
})();
