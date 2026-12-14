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
      'maestro', 'maestra', 'doctor', 'doctora', 'enfermero', 'enfermera', 'abogado', 'abogada', 'contador', 'contadora',
      'ingeniero', 'ingeniera', 'cocinero', 'cocinera', 'policía', 'estudiante', 'jubilado', 'jubilada'
    ], trap: 'Soy maestra, sin "una" (*soy una maestra). La -o / -a se ve aquí de pasada; el género se enseña en la cinta.' }
  ];

  // Las rondas de cada capítulo: las mismas 3 del Combustible de Periplo
  // (moldes/fichas/combustible-guion.md). No es mecánica nueva.
  const COMBUSTIBLE_RONDAS = [
    { n: 1, name: 'Te enseña', does: 'Gancho → reto (se califica al final) → corrige lo que fallaste → la tabla (se guarda en su Libreta).' },
    { n: 2, name: '¿Te acuerdas?', does: 'Siempre con audio. Corrección ítem por ítem; lo que falla regresa al final.' },
    { n: 3, name: 'El reto', does: 'Con maldad del personaje: lluvia de objetos o normal, 4 vidas.' }
  ];

  // LEVELS: A1 + A2 = 24 semanas, 12 por nivel en 3 bloques de 4, como periplo-cinta.js
  // (aprobado por Israel el 13-dic; texto en agenda/cinta.md § Los niveles).
  const LEVELS = [
    { id: 'A1', label: 'A1', weeks: '1–12', hours: '~95 h (clase + app)' },
    { id: 'A2', label: 'A2', weeks: '13–24', hours: '~190 h acumuladas' }
  ];

  // BLOCKS: el Combustible (sin nivel) y los 6 bloques de 4 semanas.
  // Cada semana (stops) = una parada: n = número de semana en la cinta,
  // escenario = en qué parte de la vida se usa (de ahí sale su cajón de vocab),
  // viaje = el estado de la semana (1 semana = 1 estado; 1 bloque = 1 región con su guía; vuelta2 del último bloque de cada nivel = las 4 semanas que siguen al cerrar el nivel, cada una con id, vocab, repaso y trampa como una semana (aprobado 13-dic; la del A1 va antes de la S13, por eso estrena palabras que el A2 repasa) (3 clases por semana, sin plan de 2: Israel, 13-dic), una por grupo de gramática de la oración, cada una en su estado y con otro escenario; si faltan estados, otra ciudad del mismo estado (agenda/ruta.md, agenda/cinta.md § La vuelta 2),
  // peso = 🟢 ligera · 🟡 media · 🔴 pesada. vocab = el cajón cerrado de la semana, UNA palabra o frase por casilla (= un audio de ElevenLabs; nada de "+ esto" ni pares juntos). repaso = lo que la semana reutiliza, escrito completo: [{ de: id del Combustible o de otra semana, w?: solo esas }]. falta = lo que todavía no está (A1 aprobado el 13-dic: si la gramática pesa, el vocab se aligera; el vocab personal de cada alumna va a su Libreta y no cuenta aquí). Las paradas 'listo' ya tienen casillas en STOPS.
  const BLOCKS = [
    { id: 'combustible', level: null, n: 0, emoji: '⛽', tone: '#f6b26b', title: 'Combustible', where: 'Solo en la app, antes de la primera clase', status: 'aprobado',
      pending: ['Personaje: Brayan, en Tijuana, con más inglés que español (Israel, 12-dic). Falta: sus víctimas'] },

    { id: 'a1-suena', region: 'Frontera norte', guia: 'por definir', level: 'A1', n: 1, emoji: '🔊', tone: '#6fa8dc', title: 'Cómo suena', where: 'Clase + app · semanas 1–4', status: 'aprobado',
      topics: ['Sonidos (3 semanas) + la diacrítica, que cierra el arco de la tilde', 'Vocab del Combustible: semana de concepto = vocab conocido', 'Detalle, vocab y trampas: agenda/cinta.md § 1 y § 2'],
      stops: [
        { id: 'son-1', n: 1, viaje: 'Sonora', title: 'Vocales, sílabas y deletrear', escenario: 'Mis datos (nombre, correo)', peso: '🟡', vocab: ['nombre','apellido','correo','arroba','punto','guion bajo','teléfono','¿Cómo se escribe?','¿Me lo deletreas?'], repaso: [{ de: 'numbers' }], status: 'aprobado' },
        { id: 'son-2', n: 2, viaje: 'Chihuahua', title: 'La tónica: agudas, graves, esdrújulas', escenario: 'Profesiones (cognados)', peso: '🟡', vocab: ['profesor','profesora','hotel','hospital','animal','chocolate','música','café'], repaso: [{ de: 'jobs' }], status: 'aprobado' },
        { id: 'son-3', n: 3, viaje: 'Coahuila', title: 'La tilde, diptongo e hiato', escenario: 'Fechas y números', peso: '🔴', vocab: ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre','¿Cuándo es tu cumpleaños?','el 16 de mayo'], repaso: [{ de: 'numbers' }, { de: 'days' }], status: 'aprobado' },
        { id: 'comp-1', n: 4, viaje: 'Nuevo León', title: 'La diacrítica y el artículo (el/él, mi/tu/su, al/del)', escenario: 'Mi familia', peso: '🟢', vocab: ['abuelo','abuela','tío','tía','primo','prima','novio','novia','amigo','amiga'], repaso: [{ de: 'family' }, { de: 'pronouns' }], status: 'aprobado' }
      ],
      pending: ['Qué juego va en cada peldaño de cada semana'] },

    { id: 'a1-raiz', region: 'Golfo norte y altiplano', guia: 'por definir', level: 'A1', n: 2, emoji: '🧩', tone: '#c27ba0', title: 'Raíz + terminación', where: 'Clase + app · semanas 5–8 · aquí arrancó el curso de los sábados (-ar)', status: 'aprobado',
      topics: ['La palabra = raíz + terminación: herman-os → habl-amos, la misma idea', 'Las excepciones tienen su semana y regresan en cada parada después', 'Detalle: agenda/cinta.md § 2 y § 3'],
      stops: [
        { id: 'comp-2', n: 5, viaje: 'Tamaulipas', title: 'Regla rápida del género + adjetivos', escenario: 'Describir personas, nacionalidades', peso: '🟢', vocab: ['canadiense','mexicano','mexicana','español','española','inglés','inglesa','alto','bajo','simpático','interesante','fácil','difícil','joven','mayor','inteligente','trabajador','trabajadora'], repaso: [{ de: 'jobs' }, { de: 'son-2', w: ['profesor','profesora'] }], status: 'aprobado' },
        { id: 'comp-3', n: 6, viaje: 'San Luis Potosí', title: 'Las excepciones (el problema, la mano, el agua…)', escenario: 'Cosas de todos los días', peso: '🔴', vocab: ['el problema','el tema','el día','el mapa','la foto','la moto','la radio','la mano','el hombre','la mujer','el padre','la madre','el príncipe','la princesa','el actor','la actriz','el rey','la reina','el naranja','el rosa','el agua','el aula','la información','la ciudad','la casa','el carro','el libro','la mesa','la llave','la computadora'], status: 'aprobado' },
        { id: 'comp-4', n: 7, viaje: 'Zacatecas', title: 'Número y concordancia (país/países, lápiz/lápices)', escenario: 'La familia y la gente', peso: '🟡', vocab: ['la gente','la persona','el niño','la niña','el vecino','la vecina','muchos','pocos','todos','el país','el lápiz','la luz','la vez'], repaso: [{ de: 'family' }, { de: 'comp-1' }, { de: 'days' }, { de: 'comp-3', w: ['el problema','la mano','la ciudad','la foto'] }], status: 'aprobado' },
        { id: 'ar-1', n: 8, viaje: 'Durango', title: 'Regulares -ar + negación y pregunta', escenario: 'El trabajo y la escuela', peso: '🔴', vocab: ['hablar','trabajar','estudiar','comprar','necesitar','escuchar','mirar','cocinar','caminar','tomar','viajar','pagar','pan','en casa','con tarjeta','a las 7','la cena','la tele','mucho','a México','mi mamá','mis amigos','la oficina','la escuela','la tarea','el jefe','la jefa'], repaso: [{ de: 'son-2', w: ['café','música'] }, { de: 'comp-3', w: ['el agua'] }, { de: 'comp-2', w: ['inglés','español'] }], status: 'listo' }
      ],
      pending: ['Qué juego va en cada peldaño de cada semana'] },

    { id: 'a1-dia', region: 'Pacífico y occidente', guia: 'por definir', vuelta2: [
        { id: 'a1-v1', n: 1, viaje: 'Guanajuato', repasa: 'Presente -ar / -er / -ir (S8-S9)', escenario: 'El celular y las redes (mando, escribo, leo, comparto, subo fotos)', vocab: ['mandar','llamar','buscar','descargar','el celular','el mensaje','el video','la contraseña','la app','las redes','la batería','el wifi'], repaso: [{ de: 'er-1', w: ['escribir','leer','compartir','subir','recibir','abrir','responder'] }, { de: 'ar-1', w: ['mirar','escuchar','pagar'] }, { de: 'comp-3', w: ['la foto'] }, { de: 'son-1', w: ['correo','arroba','punto'] }], trampa: 'Llamar entra aquí; en la S16 llamarse es llamarse a uno mismo.' },
        { id: 'a1-v2', n: 2, viaje: 'Querétaro', repasa: 'Ser / estar + gerundio (S10)', escenario: 'La casa: ¿dónde está? (la cocina, el baño; es grande, está en…)', vocab: ['la cocina','el baño','la recámara','la sala','el jardín','la cama','grande','pequeño','la puerta','la ventana','el sillón','el departamento','arriba','abajo','al lado de','enfrente de','cerca de','lejos de'], repaso: [{ de: 'comp-3', w: ['la casa','la mesa','la llave','la computadora'] }, { de: 'ar-1', w: ['en casa'] }, { de: 'est-1' }], trampa: 'Es grande pero está en la sala: ser y estar en la misma frase. Las piezas de la casa y grande / pequeño se estrenan aquí; en la S15 y la S19 son repaso.' },
        { id: 'a1-v3', n: 3, viaje: 'Hidalgo', repasa: 'Gustar (S11)', escenario: 'Ropa y colores (me gustan los zapatos rojos: vuelve a cobrar la concordancia)', vocab: ['rojo','roja','blanco','blanca','negro','negra','amarillo','amarilla','azul','verde','gris','la ropa','la camisa','los zapatos','los pantalones','la falda','el vestido','la chamarra','la playera','me encanta','me encantan'], repaso: [{ de: 'comp-3', w: ['el naranja','el rosa'] }, { de: 'son-2', w: ['café'] }, { de: 'gus-1' }, { de: 'comp-4', w: ['muchos','todos'] }], trampa: 'Los zapatos café: café, naranja y rosa no cambian. Me encanta funciona igual que gustar. Semana concreta, se dibuja (como la comida).' },
        { id: 'a1-v4', n: 4, viaje: 'Veracruz', repasa: 'Ir a (S12) + todo el A1', escenario: 'El camión y la hora (¿a qué hora sale?, voy a tomar…)', vocab: ['el camión','la parada','la central de autobuses','el chofer','el asiento','el horario','llegar','esperar','bajar','¿A qué hora sale?','¿A qué hora llega?','y media','y cuarto','el centro'], repaso: [{ de: 'time' }, { de: 'days' }, { de: 'ira-1', w: ['el boleto','la maleta','las vacaciones','el próximo fin de semana'] }, { de: 'er-1', w: ['subir'] }, { de: 'ar-1', w: ['tomar','viajar','pagar'] }], trampa: '¿A qué hora sale? va de frase hecha: salir (salgo) es de la S15. Camión = bus en México. Entran y media / y cuarto, que el Combustible dejó pendientes.' }
      ], level: 'A1', n: 3, emoji: '☀️', tone: '#6fcf97', title: 'Mi día', where: 'Clase + app · semanas 9–12', status: 'aprobado',
      topics: ['-er + -ir, estar + gerundio (con ser / estar); gustar e ir a cierran el A1', 'Detalle y trampas: agenda/cinta.md § 3'],
      stops: [
        { id: 'er-1', n: 9, viaje: 'Sinaloa', title: 'Regulares -er + -ir + y / pero / porque (falta pegarle -ir)', escenario: 'Comida y bebida', peso: '🟡', vocab: ['comer','beber','leer','aprender','comprender','correr','vender','creer','romper','responder','el desayuno','la comida','la leche','el huevo','la fruta','el pollo','la tortilla','los frijoles','vivir','escribir','abrir','recibir','compartir','subir'], falta: 'Los juegos de er-1 todavía no traen los -ir', repaso: [{ de: 'son-2', w: ['café'] }, { de: 'comp-3', w: ['el agua'] }, { de: 'ar-1', w: ['pan','la cena','cocinar','tomar'] }], status: 'listo' },
        { id: 'est-1', n: 10, viaje: 'Nayarit', title: 'Estar + gerundio y el contraste ser / estar', escenario: '¿Dónde estás y qué haces? El clima', peso: '🔴', repaso: [{ de: 'ar-1', w: ['en casa'] }], vocab: ['en el trabajo','en el súper','en el parque','cansado','cansada','enfermo','enferma','ocupado','ocupada','contento','contenta','hace calor','hace frío','llueve','nieva'], status: 'aprobado' },
        { id: 'gus-1', n: 11, viaje: 'Jalisco', title: 'Gustar: me gusta / me gustan', escenario: 'Tiempo libre', peso: '🟡', repaso: [{ de: 'ar-1', w: ['cocinar','viajar'] }, { de: 'son-2', w: ['música'] }], vocab: ['bailar','cantar','nadar','el cine','las películas','el fútbol','el hockey','los perros','los gatos'], status: 'aprobado' },
        { id: 'ira-1', n: 12, viaje: 'Aguascalientes', title: 'Ir a + infinitivo (voy, vas, va)', escenario: 'Planes y vacaciones', peso: '🟡', vocab: ['la playa','la montaña','el avión','la maleta','el boleto','las vacaciones','el próximo fin de semana','este verano'], repaso: [{ de: 'days', w: ['mañana','el fin de semana'] }, { de: 'ar-1', w: ['viajar'] }], status: 'aprobado' }
      ],
      pending: ['Pegarle los -ir a los juegos de er-1', 'Qué juego va en cada peldaño'] },

    { id: 'a2-cambian', region: 'Centro', guia: 'por definir', level: 'A2', n: 4, emoji: '🥾', tone: '#e06666', title: 'Los que cambian', where: 'Clase + app · semanas 13–16', status: 'aprobado',
      topics: ['La bota: la raíz cambia solo cuando la tónica cae en ella', 'Un cambio a la vez; detalle: agenda/cinta.md § 3'],
      stops: [
        { id: 'bota-1', n: 13, viaje: 'Puebla', title: 'Bota e → ie (el mecanismo)', escenario: 'Tiendas y compras', peso: '🔴', vocab: ['querer','preferir','pensar','entender','cerrar','empezar','perder','sentir','la tienda','el mercado','el precio','caro','barato','¿Cuánto cuesta?','abierto','cerrado','ciento','doscientos','trescientos','cuatrocientos','quinientos','seiscientos','setecientos','ochocientos','novecientos','mil'], repaso: [{ de: 'a1-v3', w: ['la ropa','la camisa','los zapatos'] }, { de: 'numbers' }, { de: 'ar-1', w: ['comprar','pagar','necesitar','con tarjeta'] }], trampa: '¿Cuánto cuesta? va de frase hecha: la bota o → ue se enseña en la S14. Quinientos, setecientos, novecientos no salen de su número.', status: 'aprobado' },
        { id: 'bota-2', n: 14, viaje: 'Tlaxcala', title: 'Bota o → ue + e → i (durmiendo, pidiendo)', escenario: 'Salud y cuerpo', peso: '🔴', vocab: ['poder','dormir','doler','volver','encontrar','jugar','pedir','repetir','servir','la cabeza','el estómago','la espalda','la garganta','el pie','el brazo','me duele','me duelen','la farmacia','la medicina'], repaso: [{ de: 'jobs', w: ['doctor','doctora'] }, { de: 'comp-3', w: ['la mano'] }, { de: 'est-1', w: ['enfermo','enferma','cansado','cansada'] }, { de: 'gus-1', w: ['el fútbol','el hockey'] }, { de: 'bota-1', w: ['¿Cuánto cuesta?'] }], trampa: 'Me duele / me duelen funciona igual que gustar (S11). ¿Puede repetir? del Combustible trae dos verbos de esta semana. El continuo de trampa: durmiendo, pidiendo.', status: 'aprobado' },
        { id: 'yo-1', n: 15, viaje: 'Ciudad de México', title: 'Yo-go / yo-zco + tener (tener que)', escenario: 'La casa y sus tareas', peso: '🟡', vocab: ['hacer','poner','salir','traer','conocer','decir','venir','tener','tener que','los platos','la basura','limpiar','lavar','barrer','planchar'], repaso: [{ de: 'a1-v2', w: ['la cocina','el baño','la recámara','la sala','el jardín','la cama'] }, { de: 'comp-3', w: ['la casa','la mesa','la llave'] }, { de: 'ar-1', w: ['cocinar','la tarea'] }], trampa: 'Jefes finales: tener, decir y venir son yo-go y bota a la vez (tengo / tienes, digo / dices, vengo / vienes). Tengo … años ya lo traen del Combustible.', status: 'aprobado' },
        { id: 'refl-1', n: 16, viaje: 'Estado de México', title: 'Reflexivos (me levanto, me voy a bañar)', escenario: 'Mi rutina', peso: '🟡', vocab: ['levantarse','despertarse','acostarse','bañarse','vestirse','peinarse','lavarse','irse','llamarse','temprano','tarde','primero','luego','después','siempre','nunca','a veces','todos los días','los dientes','el pelo'], repaso: [{ de: 'time' }, { de: 'bota-1', w: ['la ropa'] }, { de: 'yo-1', w: ['lavar'] }], trampa: 'Me llamo (Combustible) ya era reflexivo. Despertarse, acostarse y vestirse son bota: se repasa sola. Tarde = late (de la tarde ya lo conocen).', status: 'aprobado' }
      ],
      pending: ['Qué juego va en cada peldaño'] },

    { id: 'a2-paso', region: 'Centro-sur y Pacífico', guia: 'por definir', level: 'A2', n: 5, emoji: '📸', tone: '#f1c232', title: 'Lo que pasó', where: 'Clase + app · semanas 17–20', status: 'aprobado',
      topics: ['El indefinido antes que el perfecto (en México: ¿ya comiste?)', 'hablo / habló: se cobra la tilde de la semana 3'],
      stops: [
        { id: 'pret-1', n: 17, viaje: 'Morelos', title: 'Pretérito -ar: hablo / habló', escenario: 'El fin de semana pasado', peso: '🔴', vocab: ['ayer','anoche','anteayer','la semana pasada','el fin de semana pasado','el año pasado'], repaso: [{ de: 'ar-1', w: ['hablar','trabajar','estudiar','comprar','necesitar','escuchar','mirar','cocinar','caminar','tomar','viajar','pagar'] }, { de: 'gus-1', w: ['bailar','cantar','nadar'] }, { de: 'yo-1', w: ['limpiar','lavar','barrer','planchar'] }, { de: 'days' }], trampa: 'Gramática nueva con verbos viejos. hablo / habló: solo la tilde las separa (S3). Hablamos es igual en presente y en pasado.', status: 'aprobado' },
        { id: 'pret-2', n: 18, viaje: 'Michoacán', title: 'Pretérito -er / -ir (una sola terminación)', escenario: 'En el restaurante', peso: '🟡', vocab: ['el mesero','la mesera','el menú','la cuenta','la propina','la sopa','la carne','el pescado','la ensalada','el postre','el vaso','la cuenta, por favor'], repaso: [{ de: 'er-1', w: ['comer','beber','leer','aprender','comprender','correr','vender','creer','romper','responder','vivir','escribir','abrir','recibir','compartir','subir','la comida','el pollo','la tortilla'] }, { de: 'bota-1', w: ['ciento','doscientos','trescientos','cuatrocientos','quinientos','seiscientos','setecientos','ochocientos','novecientos','mil'] }, { de: 'bota-2', w: ['pedir'] }], trampa: 'Posible trampa para la que va adelantada: pedir y dormir cambian en él / ella / ellos (pidió, durmió).', status: 'aprobado' },
        { id: 'compa-1', n: 19, viaje: 'Colima', title: 'Comparativos: más… que, tan… como, mejor / peor', escenario: 'Ciudades y regiones', peso: '🟢', vocab: ['el pueblo','la región','el norte','el sur','la costa','el desierto','la selva','el río','el volcán','bonito','feo','tranquilo','ruidoso','limpio','sucio','peligroso','seguro','más','menos','mejor','peor','tan… como'], repaso: [{ de: 'a1-v2', w: ['grande','pequeño'] }, { de: 'comp-3', w: ['la ciudad'] }, { de: 'comp-4', w: ['el país'] }, { de: 'comp-2', w: ['alto','bajo','fácil','difícil','interesante'] }, { de: 'ar-1', w: ['mucho'] }], trampa: 'Semana ligera de gramática, vocab pesado. Mejor / peor sin más (*más bueno). Colima tiene volcán: amarra con el viaje.', status: 'aprobado' },
        { id: 'pret-3', n: 20, viaje: 'Guerrero', title: 'Pretérito irregular: fui, tuve, estuve, hice', escenario: 'Un viaje que hice', peso: '🔴', vocab: ['el viaje','el aeropuerto','el pasaporte','el museo','la pirámide','el recuerdo','la excursión'], repaso: [{ de: 'ira-1', w: ['la playa','la montaña','el avión','la maleta','el boleto','las vacaciones'] }, { de: 'son-2', w: ['hotel'] }, { de: 'bota-1', w: ['el mercado'] }, { de: 'comp-3', w: ['la foto'] }, { de: 'pret-1' }], trampa: 'Fui es de ser y de ir: lo dice el contexto. Fui, fue, hice, hizo van sin tilde (rompen la regla de la S17).', status: 'aprobado' }
      ],
      pending: ['Qué juego va en cada peldaño'] },

    { id: 'a2-era', region: 'Sur y sureste', guia: 'por definir', vuelta2: [
        { id: 'a2-v1', n: 1, viaje: 'Yucatán', repasa: 'Los que cambian (S13-S16)', escenario: 'Roomies: las reglas de la casa (tengo que limpiar, me levanto, ¿puedo usar…?, prefiero)', vocab: ['el compañero de cuarto','la compañera de cuarto','la renta','las reglas','el refri','la lavadora','el ruido','usar','prestar','prender','apagar','¿Puedo usar…?','me molesta','me molestan'], repaso: [{ de: 'yo-1', w: ['tener que','limpiar','lavar','barrer','la basura','los platos','hacer','poner'] }, { de: 'bota-1', w: ['preferir','querer','cerrar'] }, { de: 'bota-2', w: ['poder','dormir','volver'] }, { de: 'refl-1', w: ['levantarse','acostarse','temprano','tarde'] }, { de: 'er-1', w: ['compartir'] }, { de: 'a1-v2', w: ['la cocina','el baño','la recámara','la sala'] }], trampa: 'Me molesta / me molestan funciona como me duele y gustar. Prender = turn on (México).' },
        { id: 'a2-v2', n: 2, viaje: 'Yucatán (otra ciudad)', repasa: 'Lo que pasó (S17-S20)', escenario: 'La reseña del hotel (fue más chico que en la foto, no funcionó…)', vocab: ['la reseña','la habitación','la recepción','la alberca','el aire acondicionado','la toalla','la vista','las estrellas','funcionar','reservar','recomendar','quejarse','cómodo','cómoda','amable'], repaso: [{ de: 'son-2', w: ['hotel'] }, { de: 'compa-1', w: ['limpio','sucio','ruidoso','tranquilo','más','menos','mejor','peor'] }, { de: 'comp-3', w: ['la foto'] }, { de: 'pret-3', w: ['el viaje','el aeropuerto'] }, { de: 'pret-1', w: ['ayer','la semana pasada'] }, { de: 'a2-v1', w: ['el ruido'] }], trampa: 'Recomendar repasa la bota (recomiendo) y en pasado no cambia (recomendé). Cómodo es esdrújula.' },
        { id: 'a2-v3', n: 3, viaje: 'Quintana Roo', repasa: 'Cómo era (S21-S23)', escenario: 'Antes y ahora: el pueblo que cambió (Tulum antes era un pueblo, ¿has ido…?)', vocab: ['antes','ahora','ya no','todavía','cambiar','crecer','el turista','la turista','el edificio','el cenote','el mar','la arena','las ruinas'], repaso: [{ de: 'compa-1', w: ['el pueblo','tranquilo','ruidoso'] }, { de: 'a1-v2', w: ['grande','pequeño'] }, { de: 'comp-4', w: ['la gente'] }, { de: 'perf-1', w: ['¿Alguna vez has…?','ya','una vez'] }, { de: 'pret-3', w: ['la pirámide','el museo'] }], trampa: 'Ya no (no longer) y todavía (still), contra ya / todavía no de la S23. Crecer es yo-zco (crezco).' },
        { id: 'a2-v4', n: 4, viaje: 'Quintana Roo: Cancún', repasa: 'Imperativo (S24) + todo el A2', escenario: 'Las direcciones (la esquina, la cuadra, a la derecha: vienen de la S24)', vocab: ['la esquina','la cuadra','a la derecha','a la izquierda','derecho','la calle','la avenida','el semáforo','cruzar','seguir','dar vuelta','¿Dónde queda…?','disculpe'], repaso: [{ de: 'a1-v2', w: ['cerca de','lejos de','enfrente de','al lado de'] }, { de: 'a1-v4', w: ['la parada','el centro','el camión'] }, { de: 'ira-1', w: ['la playa'] }, { de: 'bota-1', w: ['la tienda'] }, { de: 'imper-1' }], trampa: 'Las direcciones van en tú (sigue derecho, da vuelta, cruza). Disculpe va de frase hecha; el usted (siga, cruce) es subjuntivo: solo al oído, se arma en el B1. Seguir repasa e → i.' }
      ], level: 'A2', n: 6, emoji: '🕰️', tone: '#8e7cc3', title: 'Cómo era', where: 'Clase + app · semanas 21–24', status: 'aprobado',
      topics: ['Fuera, para el B1: futuro, condicional, subjuntivo e imperativo negativo'],
      stops: [
        { id: 'imp-1', n: 21, viaje: 'Oaxaca', title: 'Imperfecto: era, iba, veía (-aba / -ía)', escenario: 'Cuando era niña', peso: '🟡', vocab: ['ver','de niña','de niño','cuando era niña','cuando era niño','el juguete','la muñeca','la pelota','la bicicleta','el patio','el recreo','los dulces'], repaso: [{ de: 'comp-4', w: ['el niño','la niña'] }, { de: 'ar-1', w: ['la escuela'] }, { de: 'jobs', w: ['maestro','maestra'] }, { de: 'comp-1', w: ['abuelo','abuela'] }, { de: 'refl-1', w: ['siempre','a veces','todos los días'] }, { de: 'compa-1', w: ['el pueblo'] }, { de: 'er-1', w: ['vivir'] }], trampa: 'Solo tres irregulares: era, iba, veía. Ver entra aquí (mirar ya lo conocen).', status: 'aprobado' },
        { id: 'pron-1', n: 22, viaje: 'Chiapas', title: 'Pronombres lo / la / le', escenario: 'Regalos y fiestas', peso: '🔴', vocab: ['dar','regalar','invitar','celebrar','el regalo','la fiesta','el pastel','las flores','la boda','la Navidad','la piñata'], repaso: [{ de: 'a1-v1', w: ['mandar'] }, { de: 'son-3', w: ['¿Cuándo es tu cumpleaños?'] }, { de: 'yo-1', w: ['traer'] }, { de: 'ar-1', w: ['comprar'] }, { de: 'comp-1', w: ['amigo','amiga','novio','novia'] }], trampa: 'Lo / la para la cosa, le para la persona. Di, dio: dar en pasado va sin tilde.', status: 'aprobado' },
        { id: 'perf-1', n: 23, viaje: 'Tabasco', title: 'Perfecto como frase: ¿alguna vez has…?, ya / todavía no', escenario: 'Experiencias', peso: '🟡', vocab: ['probar','¿Alguna vez has…?','ya','todavía no','una vez','muchas veces','el mole','el tamal','los chapulines','el mezcal'], repaso: [{ de: 'comp-4', w: ['la vez'] }, { de: 'refl-1', w: ['nunca'] }, { de: 'pret-3', w: ['el viaje','el museo','la pirámide'] }, { de: 'yo-1', w: ['conocer'] }, { de: 'imp-1', w: ['ver'] }], trampa: 'Visto, hecho, dicho, puesto: participios irregulares, como frase hecha. En México se pregunta ¿ya comiste?: el indefinido manda.', status: 'aprobado' },
        { id: 'imper-1', n: 24, viaje: 'Campeche', title: 'Imperativo + pronombres pegados (di, haz, cómpralo)', escenario: 'La receta del guacamole', peso: '🔴', vocab: ['cortar','picar','mezclar','agregar','la receta','el aguacate','la cebolla','el jitomate','el chile','el limón','la sal','el cilantro','el guacamole'], repaso: [{ de: 'yo-1', w: ['hacer','poner','salir','venir','decir','tener'] }, { de: 'bota-2', w: ['servir'] }], trampa: 'Di, haz, pon, sal, ven, ten: los yo-go pierden la terminación. Cómpralo, córtalo: con el pronombre pegado sale la tilde (S3). Las direcciones (a la derecha, la esquina, la cuadra) pasan a la vuelta 2.', status: 'aprobado' }
      ],
      pending: ['Qué juego va en cada peldaño'] }
  ];

  window.HG_CINTA = { LEVELS, BLOCKS, STOPS, COMBUSTIBLE, COMBUSTIBLE_RONDAS };
})();
