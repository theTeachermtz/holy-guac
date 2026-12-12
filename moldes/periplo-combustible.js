/* ============================================================
 * periplo-combustible.js — Contenido del combustible
 * ------------------------------------------------------------
 * Expone window.PERIPLO_COMBUSTIBLE: el guion de cada capítulo.
 * Fuente: agenda/combustible-guion.md. combustible.html lo reproduce
 * y student_book.html dibuja el mapa de avance.
 *
 * Una línea de diálogo es [cara, texto]. **texto** va en negritas y
 * {nombre} se cambia por el nombre del alumno.
 *
 * Opción incorrecta: ['texto', 'id de CONFUSIONS'], o ['texto'] si no
 * tiene confusión asignada; entonces se usa el respaldo del ítem.
 * ============================================================ */
(function () {
  const ROUNDS_PER_CHAPTER = 3;

  // Horas desde la última ronda a partir de las cuales pregunta "¿Practicaste?".
  const PRACTICE_GAP_HOURS = 6;

  const POOLS = {
    again: [
      ['😲', '¿Otra vez tú? ¿Tan rápido? A ver si te acuerdas.'],
      ['😏', 'Uy, ¿ya de regreso? Va, sin calentar.'],
      ['😏', 'No te cansas, ¿verdad? Órale.'],
      ['😲', '¿Tú otra vez? Bueno, a darle.']
    ],
    practiced: [
      ['😏', '¿Qué onda, {nombre}? ¿Practicaste lo del otro día?'],
      ['😏', 'Ey, {nombre}. ¿Sí le practicaste o nomás viniste a ver?'],
      ['😏', '¿Otra vez tú? A ver, ¿practicaste o qué?'],
      ['😏', '{nombre}, {nombre}… ¿le echaste ganas a lo de la otra vez?'],
      ['😏', 'Ya llegó quien andaba buscando. ¿Practicaste?']
    ],
    yes2: [
      ['😏', 'A ver si es cierto.'],
      ['😏', 'Eso dicen todos. Demuéstralo.'],
      ['😲', 'Uy, qué seguridad. Va.'],
      ['😏', 'Ok, ok. Sin ayuda entonces.']
    ],
    yes3: [
      ['😏', 'Ah, ¿sí? Entonces vamos a ponerle sabor…'],
      ['😏', 'Perfecto, porque hoy traigo plan…'],
      ['😏', 'Qué bueno, porque hoy no vengo solo a platicar…'],
      ['😏', 'Va. Pero esta vez hay apuesta…']
    ],
    no: [
      ['😤', "Ash, ta' bien, te lo repaso rapidito…"],
      ['😏', 'Me lo imaginaba. Ponte abusado…'],
      ['😤', '¿Neta? Bueno, va de nuez, pero nomás porque me caes bien…'],
      ['😏', 'Ni modo, a repasar. Pon atención…']
    ],
    nowYes: [
      ['😏', 'Ahora sí. A ver.'],
      ['😏', 'Ya, ¿list{o|a}? Va.'],
      ['😏', 'Ahí está. Ahora demuéstralo.']
    ],
    correct: [
      ['😏', 'A ver, te enseño lo que se te fue:'],
      ['😏', 'Nel, unas no. Fíjate:'],
      ['😏', 'Casi. Mira, estas se te cruzaron:']
    ],
    table: [
      ['😏', "Ahí te va todo. Cópialo en una libreta o tómale screenshot, pa' que no se te olvide. También te lo dejo guardado en tu Libreta."],
      ['😏', 'Esto es lo que tienes que traer en la cabeza. Apúntalo o tómale foto. Y te lo guardo en tu Libreta, de volada.']
    ],
    retry: [
      ['😏', 'Ahora sí, otra vez. Te las revolví.'],
      ['😏', 'Va de nuez, ya con todo a la mano.'],
      ['😏', 'Otra pasada. Ya viste la tabla, no hay excusa.']
    ],
    retryOk: [
      ['😲', '¿Ves? Ya salió.'],
      ['😏', 'Ahí está. No estaba tan difícil, ¿verdad?'],
      ['😏', 'Mucho mejor. Te dije.']
    ],
    secondFail: [
      ['😏', 'Tranqui, esto cuesta. Te lo vuelvo a preguntar más adelante.'],
      ['😏', 'Yo también batallé al principio… poquito. Seguimos y luego lo retomamos.'],
      ['😏', 'No pasa nada. Ya lo viste, y aquí te lo voy a repetir hasta que salga.']
    ],
    good: [
      ['😏', 'Nada mal. Unas se te fueron, pero ahí la llevas.'],
      ['😲', 'Mmm… pensé que ibas a batallar más.'],
      ['😏', 'Pasable. Yo lo hubiera hecho mejor, pero pasable.'],
      ['😏', 'Ok, aprobado. De panzazo, pero aprobado.']
    ],
    cheer: [
      ['😏', 'Tranqui, yo también batallé al principio… poquito.'],
      ['😏', 'Así se aprende. Cuando quieras le damos otra vez.'],
      ['😏', 'No pasa nada. Lo importante es que ya lo viste.']
    ],
    hit: [
      ['😤', '¡Ash!'], ['😤', '¡No manches!'], ['😤', '¡Esa no se vale!'], ['😲', '¿Cómo supiste?'], ['😤', '¡Me lleva!']
    ],
    miss: [
      ['😏', '¡Jajaja, uno más!'], ['😏', '¡Esa es mía!'], ['😏', '¡Gracias, gracias!'], ['😏', '¡Sigue así, sigue así!'], ['😏', '¡Ya casi!']
    ],
    // Libro: siempre le dice al alumno qué sigue. Una lista por tipo de ronda pendiente.
    bookStart: [
      ['😏', 'Qué onda, {nombre}. Vamos a empezar con {tema}. Dale a **EMPEZAR**, en mi barrio.']
    ],
    book1: [
      ['😏', '¿List{o|a}, {nombre}? Hoy toca {tema}. Dale a **EMPEZAR**, en mi barrio.'],
      ['😏', 'Ya estuvo lo anterior, {nombre}. Ahora sigue esto: {tema}. Dale a **EMPEZAR**, en mi barrio.']
    ],
    book2: [
      ['😏', 'Qué onda, {nombre}, ¿tienes tiempo para practicar {tema} de nuez? Dale a **EMPEZAR**, en mi barrio.'],
      ['😏', '{nombre}, ¿te acuerdas de {tema}? A ver si es cierto. Dale a **EMPEZAR**, en mi barrio.']
    ],
    book3: [
      ['😏', 'Qué onda, {nombre}. Falta el reto de {tema}, y hoy traigo plan… Dale a **EMPEZAR**, en mi barrio.'],
      ['😏', '{nombre}, ya viste {tema}. ¿Le entras al reto? Dale a **EMPEZAR**, en mi barrio.']
    ],
    bookDone: [
      ['👋', 'Ya terminaste, {nombre}. Ahora sí, con el teacher.']
    ]
  };

  // Lo primero que ve un alumno nuevo, antes de su página de inicio.
  const INTRO = [
    ['😏', '¿Qué onda? **Bienvenid{o|a} a Periplo.** ¿Apoco quieres aprender inglés?'],
    ['😏', "¿Segur{o|a} que esto es pa' ti? Yo sí sé, eh. Vivo en el gabacho 🇺🇸."],
    ['😏', 'Me llamo Brayan. Así, con la A. No me preguntes por qué.'],
    ['😏', 'Te voy a enseñar lo más básico: 8 temas, de 3 rondas cada uno. A ver si aguantas.'],
    ['😏', 'Dale a **Continuar** y te enseño dónde vamos a estar.']
  ];

  // Recorrido por la página de inicio: al volver de la primera ronda.
  // target = valor de data-tour del elemento que se señala en student_book.html.
  const TOUR = [
    { tab: 'home', target: 'fuel-card', line: ['😏', 'Este es **mi barrio**. Cada circulito es una ronda: 8 temas, de 3 rondas cada uno. La cinta se desliza de lado.'] },
    { tab: 'home', target: 'continue', line: ['😏', 'El que dice **EMPEZAR** es lo que sigue. ¿No sabes qué hacer? Dale ahí.'] },
    { tab: 'home', target: 'fuel-card', line: ['🫡', 'Las **fotitos** son las rondas que ya hiciste. Si quieres repetir una, la pones en medio y le picas.'] },
    { tab: 'home', target: 'progress', line: ['😏', 'Aquí ves cuántas llevas de las 24 rondas.'] },
    { tab: 'home', target: 'phonics', line: ['😏', "Abajo está **pronunciación**. Los primeros 3 sonidos te los regalo, pa' que oigas cómo suena el inglés de a de veras."] },
    { tab: 'home', target: 'tab-notebook', line: ['😏', '¿La tabla que te enseñé? Se guardó en tu **Librero**.'] },
    { tab: 'notebook', target: 'fuel-spine', line: ['😏', 'En este libro están tus tablas y tus rondas. Le picas y se abre, cuando quieras.'] },
    { tab: 'notebook', target: 'tab-more', line: ['😏', 'Y en **Más** está lo demás.'] },
    { tab: 'more', target: 'theme', line: ['😏', 'Si te arde la vista, aquí le pones **modo oscuro**.'] },
    { tab: 'more', target: 'talk-israel', line: ['🫡', 'Y si de plano te atoras, aquí le escribes al teacher.'] },
    { tab: 'home', target: 'continue', line: ['😏', 'Ya estuvo, {nombre}. Cuando quieras, dale al **EMPEZAR** y seguimos.'] }
  ];

  // Cuando Israel marca "Ya pagó": entra Yostin (el carnal mayor de Brayan,
  // ver agenda/personajes.md). El alumno escoge su paquete y arma su semana.
  // El que ya tiene predilectas en la agenda (lo pasó Israel) no: solo el saludo y a la bienvenida.
  // {nombre} = su nombre · {cuando} = día y hora de su próxima clase · {o|a} = él | ella.
  // Saludo = 2 líneas (hello[0..1] si ya vio a Brayan, si no helloNew) + hello[2..3] si aún no tiene horarios.
  const SETUP = {
    hello: [
      ['👷🏽‍♂️', '¡Qué onda, {nombre}! Yo soy **Yostin**, el carnal mayor del Brayan.'],
      ['🤙🏽', 'Ese morro te dijo que vive en el gabacho, ¿verdad? Nel, vive en Tijuana. El que anda en los states soy yo: trabajo en construcción, de obra en obra.'],
      ['👌🏽', 'El teacher es mi compa. Ya vio tu pago y me pidió que te aliviane fuera de clase. **Bienvenid{o|a} a las clases.**'],
      ['👷🏽‍♂️', 'Primero lo primero: contéstame dos cositas y escoge tus horarios.']
    ],
    // Al que nunca vio a Brayan (viene del portal viejo): sustituye las 2 primeras de hello (Israel, 26-nov).
    // A Brayan lo conoce después, la primera vez que abre el Librero (BROTHER).
    helloNew: [
      ['👷🏽‍♂️', '¡Qué onda, {nombre}! **Bienvenid{o|a} al nuevo Periplo.** Yo soy **Yostin**, tu guía en este viaje.'],
      ['🤙🏽', 'Ando en los states: trabajo de obra en obra.']
    ],
    done: [
      ['🙌🏽', 'Listo, {nombre}. Te va a llegar una **invitación de Google** a tu correo con el link de la clase.'],
      ['🤙🏽', "Ahí te ve el teacher. Y tú échale ganas, pa' que un día vengas a visitarme a los states."]
    ],
    doneWeekly: [
      ['👌🏽', 'Va, {nombre}: **semana a semana**. Cada que quieras clase, la agendas desde Inicio.'],
      ['🤙🏽', 'Nomás no te me pierdas, eh.']
    ],
    // Cómo funcionan las predilectas: al VIP nuevo, justo después de escogerlas.
    fixedHow: [
      ['🔁', 'Son tuyas: se repiten cada semana y nadie más las puede agarrar.'],
      ['💪🏽', '¿Un día no puedes? La mueves o le picas **No voy**, mínimo 3 horas antes. ¿Quieres cambiar una para siempre? En **Clases** le picas **Cambiar** y escoges otra hora libre.']
    ],
    homeNext: ['👷🏽‍♂️', 'Tu próxima clase es el **{cuando}**. No le quedes mal al teacher.'],
    homeSoon: ['💪🏽', '¡Ya casi, {nombre}! Tu clase empieza en un ratito. Dale a **Entrar a la clase**.'],
    homeNone: ['👀', 'No tienes clase agendada, {nombre}. Agéndala aquí abajo 👇']
  };

  // Bienvenida a Periplo (aprobada 26-nov-2026): la primera vez que abre el libro
  // pagado, después de SETUP (Yostin ya se presentó ahí). {ciudad} = su ciudad de arranque.
  // Al terminar sigue el tour del libro. Ver plan-decisiones § "Primeros momentos".
  const WELCOME = [
    ['🤙🏽', 'Ahora sí, {nombre}, te explico cómo va esto. ¿Sabes qué quiere decir **Periplo**?'],
    ['👷🏽‍♂️', "Es un viaje en círculo. Los griegos se aventaban viajes largos pa' aprender; tú le vas a dar la vuelta a EE. UU. y Canadá pa' aprender inglés sin salir de tu casa."],
    ['👌🏽', 'Cada ciudad es una semana: tus actividades aquí en la app y tu clase con el teacher. Arrancas en **{ciudad}**.'],
    ['💪🏽', 'Y ojo: **el camión sale cada domingo** a la siguiente ciudad, termines o no. Lo que te falte no se pierde, se queda guardado. Dale a **Continuar** y te enseño tu libro.']
  ];

  // Tour del libro pagado (aprobado 26-nov-2026): sale al terminar WELCOME. Todo en Inicio;
  // las pestañas solo se señalan (sus explicaciones salen la primera vez que entra).
  // target = data-tour en student_book.html; si no está en pantalla, el paso se salta.
  const BOOK_TOUR = [
    { tab: 'home', target: 'city', line: ['🤙🏽', 'Esta es tu **ciudad**. Cada circulito es una actividad. La cinta se desliza de lado.'] },
    { tab: 'home', target: 'continue', line: ['👷🏽‍♂️', 'El del centro es **lo que sigue**. Le picas y a darle. ¿No sabes qué hacer? Dale ahí.'] },
    { tab: 'home', target: 'city-info', line: ['👀', 'En la **i** te cuento de la ciudad: qué se come, qué se oye, cómo hablan.'] },
    { tab: 'home', target: 'map', line: ['👌🏽', 'En **Ver mapa** ves todas las paradas de la semana.'] },
    { tab: 'home', target: 'progress', line: ['💪🏽', 'Aquí ves **tu avance**: cuánto llevas de la semana y lo que ya aprendiste.'] },
    { tab: 'home', target: 'next-class', line: ['👷🏽‍♂️', 'Aquí sale **tu próxima clase** con el teacher.'] },
    { tab: 'home', target: 'phonics', line: ['👀', 'Abajo está **pronunciación**: los sonidos del inglés, uno por uno.'] },
    { tab: 'home', target: 'tab-notebook', line: ['🤙🏽', 'En el **Librero** se queda todo lo que ya pasó, por tema.'] },
    { tab: 'home', target: 'tab-classes', line: ['👌🏽', 'En **Clases** agendas y mueves tus clases.'] },
    { tab: 'home', target: 'tab-more', line: ['👷🏽‍♂️', "Y en **Más**, lo demás: modo oscuro, los tutoriales y pa' escribirle al teacher."] },
    { tab: 'home', target: 'continue', line: ['🙌🏽', 'Ya estuvo, {nombre}. Dale a lo que sigue y arrancamos.'] }
  ];

  // Primera vez que abre el Librero el que nunca vio a Brayan (lo pasó Israel del portal viejo,
  // se saltó el demo). Señala el libro de Combustible. (Israel, 26-nov)
  const BROTHER = [
    { tab: 'notebook', target: 'fuel-spine', line: ['🤙🏽', 'Tengo un carnal, el **Brayan**. Si te dice que vive en el gabacho, no le creas: vive en Tijuana.'] },
    { tab: 'notebook', target: 'fuel-spine', line: ['👷🏽‍♂️', 'Ese morro te enseña lo básico en **este libro**.'] },
    { tab: 'notebook', target: 'fuel-spine', line: ['👌🏽', 'El teacher pensó que es muy fácil para ti, pero si quieres darle una checada, ahí está.'] }
  ];

  // Primera vez que abre el libro Práctica (aprobado por Israel, 26-nov). Se enseña un libro simulado
  // de un alumno en la semana 3: Laredo rezagada, San Antonio completa, Austin en curso.
  // tab = la hoja que se enseña (index · table · games); target = data-tour dentro del libro.
  const PRACTICE_TOUR = [
    { tab: 'index', target: 'book-page', line: ['👷🏽‍♂️', 'Así se va a ver tu libro cuando lleves unas semanas. Cada ciudad es un tema.'] },
    { tab: 'index', target: 'sim-lag', line: ['👀', '¿Ves Laredo? Ahí se te quedaron unos pendientes. Le picas…'] },
    { tab: 'table', target: 'book-page', wait: 420, line: ['🤙🏽', "Primero sale la tabla de lo que te expliqué, pa' que la repases."] },
    { tab: 'games', target: 'lag-next', wait: 420, line: ['💪🏽', 'Luego tu cinta de juegos. La que palpita es la que te faltó: la juegas aquí y se van abriendo las demás.'] },
    { tab: 'index', target: 'sim-cur', wait: 420, line: ['👌🏽', 'Lo de tu semana se juega en Inicio, y lo que ganas allá se va guardando aquí solito.'] },
    { tab: 'index', target: 'sim-words', line: ['👷🏽‍♂️', "Y al final de cada ciudad están sus **Palabras de la semana**: los verbos y con qué van, pa' cuando se te olviden."] },
    { tab: 'index', target: 'book-page', line: ['🙌🏽', 'Ya estuvo. Tu libro apenas va empezando: se llena conforme avanzas.'] }
  ];

  // Primera vez que entra a Clases (aprobado por Israel, 26-nov). Pantallas simuladas:
  // c-empty = sin clases · c-three = con 3 agendadas · h-live = Inicio a la hora de la clase.
  const CLASSES_TOUR = [
    { tab: 'c-empty', target: 'classes-head', line: ['👷🏽‍♂️', 'Aquí van tus clases con el teacher.'] },
    { tab: 'c-empty', target: 'classes-book', line: ['👌🏽', "Le picas aquí pa' escoger tu hora."] },
    { tab: 'c-empty', target: 'classes-tz', line: ['🤙🏽', 'Las horas salen en la hora de donde estés, y si una sale libre, el teacher ahí va a estar. ¿Agendas en Monterrey y te vas a California? Tu clase no se mueve: la app te la enseña en la hora de allá.'] },
    { tab: 'c-three', target: 'classes-next', line: ['👀', 'Así se ve cuando ya agendaste: tu próxima arriba y las demás por semana.'] },
    { tab: 'c-three', target: 'classes-change', line: ['💪🏽', '¿No puedes? La mueves o le picas **No voy**, mínimo 3 horas antes.'] },
    { tab: 'h-live', target: 'class-live', line: ['👷🏽‍♂️', "Y cuando ya sea la hora, en Inicio te sale tu clase pa' entrar directo."] },
    { tab: 'h-live', target: 'class-live', line: ['🙌🏽', '¡Listo! Nos vemos en clase.'] }
  ];

  // Momentos de primera vez dentro del libro (aprobados por Israel, 26-nov). Pantallas de Yostin
  // como WELCOME. {ciudad} = la nueva · {anterior} = la que dejó · {siguiente} · {tema} = la meta de la
  // parada 1 de la semana nueva (tramos[0].goal, trae su inglés en negritas; Israel, 26-nov).
  // Primer domingo: arrive + (pending si le faltó algo | complete si la acabó) + topic.
  const SUNDAY = {
    arrive: ['🚌', '¡El camión ya salió, {nombre}! Ya llegamos a **{ciudad}**.'],
    pending: ['📖', 'Lo que te faltó de **{anterior}** no se perdió: está en tu **Librero**, en el libro Práctica. Lo juegas cuando quieras.'],
    complete: ['🙌🏽', 'Te llevaste completito **{anterior}**. Ya quedó guardado en tu Librero.'],
    topic: ['👷🏽‍♂️', 'Esta semana aprendes a {tema}. ¡Dale!']
  };
  // Acaba la ciudad antes del domingo (la primera vez). Luego, cada día, LOUNGE_DAY.
  const LOUNGE = [
    ['🙌🏽', '¡Terminaste **{ciudad}** antes de tiempo, {nombre}!'],
    ['🛋️', 'El camión a **{siguiente}** sale el **domingo**. Mientras, estás en el lounge: cada día te voy a sugerir algo para seguir practicando.']
  ];
  // Ciudad completa antes del domingo: la línea fija de Yostin en Inicio (aprobada 26-nov).
  // Cada día (lun–sáb) sugiere una cosa distinta, solo de lo que ya existe para el alumno;
  // `on: false` = aún no existe, se prende cuando abra. Si no queda ninguna, `rest`.
  const LOUNGE_DAY = {
    line: '¡El camión a **{siguiente}** sale el domingo, {nombre}! Sigue practicando: {tip}',
    tips: [
      { id: 'pending', text: '📖 te quedó algo de **{pendiente}**: está en tu Librero.' },
      { id: 'extra', on: false, text: '🎮 juega los extra del lounge, mezclan todo lo que ya sabes.' },
      { id: 'phonics', text: '🗣️ hoy toca pronunciación: una misión cortita para que te oigas mejor.' },
      { id: 'reading', on: false, text: '📚 lee algo en la biblioteca, lo que te guste.' },
      { id: 'listening', on: false, text: '🎧 escucha algo en inglés, ya entiendes más de lo que crees.' }
    ],
    rest: '¡descansa, te lo ganaste!'
  };
  // Primera postal (cualquiera, casi siempre un Yostin explica) y primeras estrellas (el primer juego que califica).
  const FIRST_POSTAL = [
    ['📸', '¡Tu primera postal, {nombre}! Cada actividad que terminas te da una postal de la ciudad.'],
    ['📖', 'Todas se guardan solitas en tu libro Práctica, en el Librero. ¡Vamos por la que sigue!']
  ];
  const FIRST_STARS = [
    ['⭐', 'Las estrellitas de abajo dicen cómo te fue: **⭐⭐⭐ es sin errores ni ayudas**.'],
    ['🔁', '¿Quieres más? Repítelo cuando quieras. Tus estrellas nunca bajan, solo suben.']
  ];

  // Semana gratis sin clases (Israel, 27-nov-2026; ver plan-decisiones § "Semana gratis").
  // Al acabar Combustible, el botón `button` la abre (students.trialAt): Laredo completa, con
  // pronunciación y Combustible en el Librero; Clases con candado; sin camión del domingo.
  // Al acabar Laredo, `done` (una vez) y en Inicio `homeDone` + Hablar con Israel.
  // Textos aprobados por Israel (27-nov-2026).
  const TRIAL = {
    button: '🎒 Viajar 1 ciudad gratis',
    buttonSub: 'Sin clases: tú y la app, a tu ritmo.',
    welcome: [
      ['🤙🏽', '¡Qué onda, {nombre}! Soy el **Yostin**, carnal del Brayan. Te voy a llevar una semana de viaje, gratis.'],
      ['👷🏽‍♂️', "¿Sabes qué quiere decir **Periplo**? Es un viaje en círculo. Los griegos se aventaban viajes largos pa' aprender; tú le vas a dar la vuelta a EE. UU. y Canadá pa' aprender inglés sin salir de tu casa."],
      ['👌🏽', 'Cada ciudad es una semana de actividades. La tuya es **{ciudad}**, y va a tu ritmo: aquí nadie te deja.'],
      ['💪🏽', 'Las clases con el teacher vienen después: cuando acabes {ciudad}, te digo cómo. Dale a **Continuar** y te enseño tu libro.']
    ],
    // Pasos de BOOK_TOUR que cambian en la prueba (por target); los demás quedan igual.
    tour: {
      'next-class': ['👷🏽‍♂️', 'Aquí van a salir **tus clases** con el teacher. Por ahora tienen candado.'],
      'tab-classes': ['👌🏽', 'En **Clases** agendas tus clases, cuando las abras con el teacher.']
    },
    classesTitle: 'Tus clases con el teacher',
    classesLocked: '🔒 Se abren cuando hables con él',
    classesTab: ['🔒', 'Tus clases con el teacher se abren cuando hables con él: te cuenta los paquetes y escoges tus horarios. Mientras, dale a **{ciudad}**.'],
    done: [
      ['🙌🏽', '¡Te aventaste **{ciudad}** completita, {nombre}!'],
      ['👷🏽‍♂️', 'Hasta aquí llega el viaje gratis. Lo que sigue es con clases: cada semana una ciudad nueva y tu clase con el teacher.'],
      ['💬', 'Échale un mensaje al teacher y arman tus clases. Te espero en **{siguiente}**.']
    ],
    homeDone: ['💬', "¡Ya acabaste {ciudad}, {nombre}! Háblale al teacher pa' arrancar tus clases. Te espero en **{siguiente}**."],
    talk: '💬 Hablar con el teacher',
    waDone: '¡Hola, teacher! Soy {nombre}. Ya terminé mi semana gratis en {ciudad} y quiero mis clases.',
    waLocked: '¡Hola, teacher! Soy {nombre}. Estoy probando Periplo y quiero saber de las clases.'
  };

  // Semana de prueba (Israel, 11-dic-2026; plan-decisiones § "Semana de prueba: un solo trial").
  // Reemplaza a TRIAL para quien arranca desde `since`: entra directo a la semana de la cinta global
  // (sin Combustible, sin pin a Laredo), con 2 clases gratis que aparta él en la agenda. La prueba
  // cierra siempre en sábado (trialEnd): si entra dom–mié, ese sábado; si entra jue–sáb, el de la
  // semana siguiente. Al cerrar: `done` (una vez, guarda trialDoneAt), `homeDone` + Hablar con el
  // teacher, y Clases con candado. Quien arrancó antes de `since` sigue en Laredo con TRIAL.
  // {fin} = "sábado 19 dic". BORRADOR de Claude: falta que Israel apruebe los textos.
  const TRIAL_WEEK = {
    since: Date.parse('2026-12-11T06:00:00Z'),
    maxClasses: 2,
    button: '🎁 Probar una semana gratis',
    buttonSub: 'Con 2 clases con el teacher, a la hora que tú quieras.',
    welcome: [
      ['🤙🏽', '¡Qué onda, {nombre}! Soy el **Yostin**, carnal del Brayan. Esta es tu **semana de prueba**, gratis.'],
      ['👷🏽‍♂️', "¿Sabes qué quiere decir **Periplo**? Es un viaje en círculo. Los griegos se aventaban viajes largos pa' aprender; tú le vas a dar la vuelta a EE. UU. y Canadá pa' aprender inglés sin salir de tu casa."],
      ['👌🏽', 'Cada ciudad es una semana de actividades. Ahorita andamos en **{ciudad}**, con todos los alumnos.'],
      ['🗓️', 'Y te tocan **2 clases gratis** con el teacher. Las apartas en **Clases**: el día y la hora que tú quieras, hasta el **{fin}**.'],
      ['💪🏽', 'Dale a **Continuar** y te enseño tu libro.']
    ],
    // Pasos de BOOK_TOUR que cambian en la prueba (por target); los demás quedan igual.
    tour: {
      'next-class': ['👷🏽‍♂️', 'Aquí sale **tu próxima clase** con el teacher. Tienes 2 gratis hasta el {fin}.'],
      'tab-classes': ['👌🏽', 'En **Clases** escoges el día y la hora de tus 2 clases gratis.']
    },
    classesHead: '🎁 Semana de prueba · 2 clases gratis',
    classesUntil: 'Apártalas antes del {fin}.',
    classesFull: 'Ya apartaste tus 2 clases gratis 🙌🏽',
    classesTitle: 'Tus clases con el teacher',
    classesLocked: '🔒 Se acabó tu semana de prueba',
    classesTab: ['💬', 'Se acabó tu semana de prueba, {nombre}. Háblale al teacher: te cuenta los paquetes y escoges tus horarios.'],
    done: [
      ['🙌🏽', '¡Se acabó tu semana de prueba, {nombre}!'],
      ['👷🏽‍♂️', 'Lo que sigue es con clases: cada semana una ciudad nueva y tus clases con el teacher.'],
      ['💬', 'Échale un mensaje al teacher y arman tus clases. Te espero en **{ciudad}**.']
    ],
    homeDone: ['💬', "Se acabó tu semana de prueba, {nombre}. Háblale al teacher pa' arrancar tus clases. Te espero en **{ciudad}**."],
    talk: '💬 Hablar con el teacher',
    waDone: '¡Hola, teacher! Soy {nombre}. Ya terminé mi semana de prueba y quiero mis clases.'
  };
  // ¿Está en la semana de prueba nueva? (sin pagar y arrancó desde TRIAL_WEEK.since)
  const inTrialWeek = s => !!s && !s.paidAt && typeof s.trialAt === 'number' && s.trialAt >= TRIAL_WEEK.since;
  // Cuándo cierra (ms): el domingo 00:00 en `tz` después del sábado que le toca.
  const trialEnd = (at, tz) => {
    const T = window.PERIPLO_TZ;
    const w = T.wallClockIn(new Date(at), tz);
    const dow = new Date(Date.UTC(w.y, w.m - 1, w.d)).getUTCDay();
    return T.zonedToInstant(w.y, w.m, w.d + (7 - dow) + (dow >= 4 ? 7 : 0), 0, 0, tz).getTime();
  };

  const CONFUSIONS = {
    'he-she':'**He** es él y **she** es ella. No te los cruces.',
    'he-she-oido': "**She** suena 'shi' y es ella. **He** suena 'ji' y es él.",
    'we-they': 'Si tú estás incluido, es **we**. Si tú no estás, es **they**.',
    'you-we': '**You** eres nomás tú. Tú y yo juntos somos **we**.',
    'i-you': '**I** soy yo. **You** eres tú.',
    'it-persona': '**It** es para cosas y animales, no para personas.',
    'uno-varios': 'Una persona es **he** o **she**. Varias son **they**.',
    'they-oido': "**They** suena 'dei', con la lengua entre los dientes, y es ellos.",
    'we-oido': "**We** suena 'güi' y es nosotros.",
    'how-old': '**How are you?** es cómo estás. **How old are you?** es cuántos años tienes.',
    'name-from': "**What's your name?** pide tu nombre. **Where are you from?** pide de dónde eres.",
    'where-what': '**Where** pregunta dónde. **What** pregunta qué.',
    'do-work': '**What do you do for work?** es a qué te dedicas. Se contesta con tu trabajo.',
    'old-mom': "Te preguntan por ella, por eso contestas **She's**, no **I'm**.",
    'what-how': 'Fíjate en la primera palabra: **what**, **where** o **how**. Esa te dice de qué te preguntan.',
    'teen-ty': '**-teen** pega fuerte al final: fif-TEEN, 15. **-ty** pega al principio: FIF-ty, 50.',
    '11-12': '**Eleven** es 11 y **twelve** es 12. Son rebeldes: no llevan -teen.',
    '12-20': '**Twelve** es 12. **Twenty** es 20.',
    '3-13-30': '**Three** 3, **thirteen** 13, **thirty** 30.',
    '4-14-40': '**Four** 4, **fourteen** 14, **forty** 40. Forty no lleva u.',
    '5-15-50': '**Five** 5, **fifteen** 15, **fifty** 50.',
    'compuesto': 'Se arman con decena + unidad: **forty-five** es 40 + 5.',
    'parents': '**Parents** son papá y mamá juntos. No son parientes.',
    'mother-father': '**Mother** es mamá y **father** es papá.',
    'son-daughter': '**Son** es hijo y **daughter** es hija.',
    'brother-sister': '**Brother** es hermano y **sister** es hermana.',
    'husband-wife': '**Husband** es esposo y **wife** es esposa.',
    'genero': "**She's** es mujer. **He's** es hombre.",
    'edad': 'Checa la edad: con esos años, no cuadra.',
    'plural': "**They're** es para varios: **parents**.",
    'lawyer': "**Lawyer** es abogado. Suena 'lóyer'.",
    'accountant': '**Accountant** es contador. Viene de count, contar.',
    'nurse-doctor': '**Nurse** es enfermera y **doctor** es doctor.',
    'chef-mechanic': '**Chef** cocina y **mechanic** arregla carros.',
    'a-an': 'Si el oficio empieza con sonido de a, e, i, o, u, va **an**: an engineer. Si no, **a**.',
    'sin-articulo': "En inglés no dices 'soy doctor'. Dices 'soy **un** doctor': **I'm a doctor**.",
    'tue-thu': '**Tuesday**, T-U, es martes. **Thursday**, T-H, es jueves.',
    'sat-sun': '**Saturday** es sábado y **Sunday** es domingo.',
    'today-tomorrow': '**Today** es hoy. **Tomorrow** es mañana, el día que sigue.',
    'weekend': 'Sábado y domingo juntos son el **weekend**.',
    'orden-hora': 'Primero la hora y luego los minutos: **seven thirty**.',
    'en-punto': "En punto nomás dices la hora: **It's nine**.",
    'at-in': '**At night**, pero **in the morning**, **in the afternoon** e **in the evening**.',
    'manana-tarde': '**Morning** es la mañana y **afternoon** es la tarde.',
    'tarde-noche': '**Afternoon** es la tarde con sol. **Evening** es cuando ya va oscureciendo.',
    'hear-me-you': "**Can you hear me?** es '¿me oyes?'. **I can't hear you** es 'no te oigo'.",
    'repeat-understand': "**Repeat** es repetir. **I don't understand** es 'no entiendo'.",
    'say-mean': '**How do you say…?** cuando la sabes en español. **What does… mean?** cuando la oíste en inglés.',
    'situacion': 'Primero piensa qué te pasa: ¿no oyes, no entiendes o no sabes una palabra?'
  };

  const chapter1 = {
    id: 1,
    title: 'Pronombres',
    label: 'Aprende los pronombres',
    topic: 'los pronombres',
    table: {
      columns: ['Inglés', 'Español'],
      rows: [
        ['I', 'yo (siempre con mayúscula)'], ['you', 'tú / ustedes'], ['he', 'él'], ['she', 'ella'],
        ['it', 'eso (cosas y animales)'], ['we', 'nosotros'], ['they', 'ellos / ellas']
      ]
    },
    rounds: [
      {
        hook: [
          ['😏', 'A ver, esto es lo más básico de lo básico: los pronombres. Sin esto no armas ni una oración.'],
          ['😏', 'Te doy uno gratis: **I** es yo, y siempre va en mayúscula, aunque esté a media oración. Los demás, a ver si te los sabes.']
        ],
        test: {
          game: 'matching',
          pairs: [['I', 'yo'], ['you', 'tú'], ['he', 'él'], ['she', 'ella'], ['it', 'eso'], ['we', 'nosotros'], ['they', 'ellos']],
          confusions: {
            'he|ella': 'he-she', 'she|él': 'he-she', 'we|ellos': 'we-they', 'they|nosotros': 'we-they',
            'you|nosotros': 'you-we', 'I|tú': 'i-you', 'you|yo': 'i-you', 'he|eso': 'it-persona', 'she|eso': 'it-persona'
          }
        },
        clean: ['😲', '¿Todas? Mmm… pura chiripa. A ver, ahora escríbelas.'],
        confirm: {
          game: 'spell',
          items: [
            { cue: 'ellos', answer: 'they', tip: '**They** empieza con th.' },
            { cue: 'ella', answer: 'she', tip: '**She** empieza con sh.' },
            { cue: 'nosotros', answer: 'we' },
            { cue: 'tú', answer: 'you', tip: '**You** lleva tres letras: y-o-u.' }
          ]
        },
        confirmed: ['😤', 'Osh, sí te las sabías.'],
        next: ['😏', 'Bueno, ya me voy. A la otra vemos si las reconoces al oírlas.']
      },
      {
        review: [['😏', 'I yo, you tú, he él, she ella.'], ['😏', 'It eso, we nosotros, they ellos. Ya, no es tan difícil.']],
        intro: ['😏', 'Ahora sin leer. Nomás oreja.'],
        test: {
          game: 'choice',
          items: [
            { audio: 'she', answer: 'ella', wrong: [['él', 'he-she-oido'], ['ellos'], ['yo']] },
            { audio: 'he', answer: 'él', wrong: [['ella', 'he-she-oido'], ['nosotros'], ['tú']] },
            { audio: 'they', answer: 'ellos', wrong: [['nosotros', 'they-oido'], ['él'], ['eso']] },
            { audio: 'we', answer: 'nosotros', wrong: [['ellos', 'we-oido'], ['tú'], ['ella']] },
            { audio: 'I', answer: 'yo', wrong: [['tú', 'i-you'], ['él'], ['eso']] },
            { audio: 'you', answer: 'tú', wrong: [['yo', 'i-you'], ['nosotros', 'you-we'], ['ellos']] },
            { audio: 'it', answer: 'eso', wrong: [['él', 'it-persona'], ['ella', 'it-persona'], ['yo']] }
          ]
        },
        clean: ['🫡', 'Tienes oído, eh. No me lo esperaba.'],
        struggled: ['😏', 'El oído se entrena. Escúchalos otra vez y verás.'],
        next: ['😏', 'A la otra traigo plan. Y a Doña Cuca más le vale estar lista.']
      },
      {
        review: [['😏', 'Para un hombre, **he**. Para una mujer, **she**. Para varios, **they**.'], ['😏', 'Si tú estás incluido, **we**. Y las cosas, **it**.']],
        threat: [['😏', '¿Ves la casa de Doña Cuca? Le voy a tirar un rollo de papel de baño por cada que falles. Jejeje.']],
        test: {
          game: 'rain',
          object: '🧻',
          victim: '🏠',
          victimName: 'Doña Cuca',
          items: [
            { cue: 'Ana', emoji: '👩', answer: 'She', wrong: [['He', 'he-she'], ['They', 'uno-varios'], ['It', 'it-persona']] },
            { cue: 'Luis', emoji: '👨', answer: 'He', hint: 'Luis es un hombre, nomás uno.', wrong: [['She', 'he-she'], ['We'], ['It', 'it-persona']] },
            { cue: 'Ana y Luis', emoji: '👩👨', answer: 'They', wrong: [['He', 'uno-varios'], ['She', 'uno-varios'], ['We', 'we-they']] },
            { cue: 'Tú y yo', emoji: '🫵🙋', answer: 'We', wrong: [['They', 'we-they'], ['You', 'you-we'], ['I', 'you-we']] },
            { cue: 'Yo', emoji: '🙋', answer: 'I', hint: 'Piensa quién está hablando.', wrong: [['You', 'i-you'], ['He'], ['We']] },
            { cue: 'El celular', emoji: '📱', answer: 'It', hint: 'El celular es una cosa.', wrong: [['He', 'it-persona'], ['She', 'it-persona'], ['They']] },
            { cue: 'Tú', emoji: '🫵', answer: 'You', hint: 'Aquí le estás hablando a alguien.', wrong: [['I', 'i-you'], ['We', 'you-we'], ['He']] },
            { cue: 'Mi mamá y yo', emoji: '👩🙋', answer: 'We', wrong: [['They', 'we-they'], ['She', 'uno-varios'], ['I', 'you-we']] }
          ]
        },
        saved: ['😤', 'Ash. Bueno, hoy te salvaste tú y Doña Cuca.'],
        half: ['😏', 'Quedó medio decorada la casa. Bonito, ¿no?'],
        full: ['😏', '¡Jajaja, quedó como momia la casa! Va, échale otra vez antes de que salga Doña Cuca.'],
        close: ['😏', 'No estuvo tan mal. Practícale. La próxima te enseño a presentarte.']
      }
    ]
  };

  const chapter2 = {
    id: 2,
    title: 'Frases personales',
    label: 'Frases personales',
    topic: 'las frases personales',
    table: {
      columns: ['Pregunta', 'Significa', 'Respondes'],
      rows: [
        ['How are you?', '¿Cómo estás?', "I'm good, thanks. And you?"],
        ["What's your name?", '¿Cómo te llamas?', 'My name is …'],
        ['Where are you from?', '¿De dónde eres?', "I'm from …"],
        ['How old are you?', '¿Cuántos años tienes?', "I'm …"],
        ['How old is your mom / dad?', '¿Cuántos años tiene tu mamá / papá?', "She's … / He's …"],
        ['What do you do for work?', '¿A qué te dedicas?', "I'm a …"]
      ]
    },
    rounds: [
      {
        hook: [
          ['😏', 'Ya que te sabes los pronombres, hoy te enseño a presentarte como gente.'],
          ['😏', "Si alguien te dice **What's your name?**, te está preguntando cómo te llamas. Tú dices **My name is…** y tu nombre."],
          ['😏', 'Las demás, a ver si las sacas. Une cada pregunta con su respuesta.']
        ],
        test: {
          game: 'matching',
          firstHint: 'Toca una pregunta',
          nextHint: 'Ahora toca abajo su respuesta',
          fallback: 'Si te preguntan **{l}**, contestas **{r}**',
          pairs: [
            ['How are you?', "I'm good, thanks. And you?"],
            ["What's your name?", 'My name is Brayan.'],
            ['Where are you from?', "I'm from Texas."],
            ['How old are you?', "I'm 12."],
            ['How old is your mom?', "She's 40."],
            ['What do you do for work?', "I'm a doctor."]
          ],
          confusions: {
            "How are you?|I'm 12.": 'how-old',
            "How old are you?|I'm good, thanks. And you?": 'how-old',
            "What's your name?|I'm from Texas.": 'name-from',
            'Where are you from?|My name is Brayan.': 'name-from',
            "How old are you?|She's 40.": 'old-mom',
            "How old is your mom?|I'm 12.": 'old-mom',
            'What do you do for work?|*': 'do-work'
          }
        },
        clean: ['😲', '¿Ya te sabías esto? Ok, ok… pero fue pura chiripa. A ver, ordena estas.'],
        confirm: {
          game: 'spell',
          unit: 'word',
          items: [
            { cue: '¿Cómo estás?', tokens: ['How', 'are', 'you'], answer: 'How are you?' },
            { cue: '¿Cómo te llamas?', tokens: ["What's", 'your', 'name'], answer: "What's your name?" },
            { cue: '¿De dónde eres?', tokens: ['Where', 'are', 'you', 'from'], answer: 'Where are you from?', tip: 'La pregunta empieza con la palabra de pregunta y **from** se va hasta el final.' },
            { cue: '¿Cuántos años tienes?', tokens: ['How', 'old', 'are', 'you'], answer: 'How old are you?', tip: '**How old** van juntas.' }
          ]
        },
        confirmed: ['😤', 'Osh, sí te las sabías.'],
        next: ['😏', 'Ya me voy. A la otra te las digo yo y vemos si las entiendes de oído.']
      },
      {
        review: [
          ['😏', "**What's your name?** — **My name is…** · **How are you?** — **I'm good, thanks.**"],
          ['😏', "**Where are you from?** — **I'm from…** · **How old are you?** — **I'm** y tu edad. · **What do you do for work?** — **I'm a…**"]
        ],
        intro: ['😏', 'Te las digo como las dicen allá. Tú me dices qué significan.'],
        test: {
          game: 'choice',
          long: true,
          items: [
            { audio: 'How are you?', answer: '¿Cómo estás?', wrong: [['¿Cuántos años tienes?', 'how-old'], ['¿De dónde eres?', 'what-how'], ['¿Cómo te llamas?', 'what-how']] },
            { audio: "What's your name?", answer: '¿Cómo te llamas?', wrong: [['¿De dónde eres?', 'name-from'], ['¿A qué te dedicas?', 'what-how'], ['¿Cómo estás?', 'what-how']] },
            { audio: 'Where are you from?', answer: '¿De dónde eres?', wrong: [['¿Cómo te llamas?', 'name-from'], ['¿Dónde estás?', 'where-what'], ['¿Cuántos años tienes?']] },
            { audio: 'How old are you?', answer: '¿Cuántos años tienes?', wrong: [['¿Cómo estás?', 'how-old'], ['¿De dónde eres?'], ['¿A qué te dedicas?']] },
            { audio: 'How old is your mom?', answer: '¿Cuántos años tiene tu mamá?', wrong: [['¿Cuántos años tienes?', 'old-mom'], ['¿Cómo está tu mamá?', 'how-old'], ['¿De dónde es tu mamá?']] },
            { audio: 'What do you do for work?', answer: '¿A qué te dedicas?', wrong: [['¿Qué estás haciendo?', 'do-work'], ['¿Cómo te llamas?', 'what-how'], ['¿De dónde eres?']] }
          ]
        },
        clean: ['🫡', 'Ya hasta entiendes a los gringos.'],
        struggled: ['😏', 'Fíjate en la primera palabra: where, how, what. Esa te dice todo.'],
        next: ['😏', 'A la otra vas a platicar conmigo. Y Doña Lencha ya está tendiendo ropa… jejeje.']
      },
      {
        review: [
          ['😏', "Si te preguntan, contestas. **What's your name?** — **My name is…**"],
          ['😏', "**Where are you from?** — **I'm from…** · **How old are you?** — **I'm…**"]
        ],
        threat: [['😏', '¿Ves a Doña Lencha tendiendo su ropa? Traigo una cubeta de globos de agua. Cada que falles, ¡splash!']],
        test: {
          game: 'choice',
          long: true,
          hint: 'Toca lo que contestarías',
          object: '🎈', victim: '👕', victimName: 'Doña Lencha',
          items: [
            { prompt: '"Hi! How are you?"', answer: "I'm good, thanks. And you?", wrong: [["I'm 12.", 'how-old'], ['My name is {nombre}.', 'what-how']] },
            { prompt: `"What's your name?"`, answer: 'My name is {nombre}.', wrong: [["I'm from Mexico.", 'name-from'], ["I'm good, thanks.", 'what-how']] },
            { prompt: '"Where are you from?"', answer: "I'm from Mexico.", wrong: [['My name is {nombre}.', 'name-from'], ["I'm 12.", 'what-how']] },
            { prompt: '"How old are you?"', answer: "I'm 30.", wrong: [["I'm good, thanks.", 'how-old'], ["I'm from Mexico.", 'what-how']] },
            { prompt: '"How old is your mom?"', answer: "She's 60.", wrong: [["I'm 60.", 'old-mom'], ["I'm good, thanks.", 'how-old']] },
            { prompt: `Brayan te contesta "I'm a doctor." ¿Qué le preguntaste?`, answer: 'What do you do for work?', wrong: [['How are you?', 'do-work'], ['Where are you from?', 'do-work']] }
          ]
        },
        saved: ['😤', '¡No manches, Doña Lencha se salvó! Ya hasta platicas…'],
        half: ['😏', 'Mojé nomás las sábanas. Algo es algo.'],
        full: ['😏', '¡Toda la ropa empapada! Jajaja. Va, otra vez, que Doña Lencha ya viene con la chancla.'],
        close: ['😏', 'Ya te sabes presentar. La próxima, números: ahí es donde todos la riegan.']
      }
    ]
  };

  const chapter3 = {
    id: 3,
    title: 'Números',
    label: 'Aprende los números',
    topic: 'los números',
    table: {
      columns: ['Números', ''],
      rows: [
        ['0–10', 'zero, one, two, three, four, five, six, seven, eight, nine, ten'],
        ['11–12 (rebeldes)', 'eleven, twelve'],
        ['13–19 (-teen)', 'thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen'],
        ['Decenas (-ty)', 'twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety'],
        ['Cien', 'one hundred'],
        ['Cómo se arman', 'decena + unidad: twenty-one, forty-five, sixty-eight']
      ]
    },
    rounds: [
      {
        hook: [
          ['😏', "Ya te sabes presentar. Ahora números, pa' que digas cuántos años tienes."],
          ['😏', 'Del 1 al 10 ya los has oído. El 11 y el 12 son rebeldes: **eleven** y **twelve**.'],
          ['😏', 'Del 13 al 19 acaban en **-teen**: thirteen, fourteen, fifteen…'],
          ['😏', 'Las decenas acaban en **-ty**: thirty, forty, fifty. Y se arman fácil: **twenty** + **one** = **twenty-one**.'],
          ['😏', 'Ah, y aquí está la trampa: **fifteen** y **fifty** suenan casi igual. A ver si te los sabes.']
        ],
        test: {
          game: 'matching',
          firstHint: 'Toca un número',
          nextHint: 'Ahora toca abajo cómo se dice **{sel}**',
          pairs: [['3', 'three'], ['11', 'eleven'], ['12', 'twelve'], ['15', 'fifteen'], ['20', 'twenty'], ['30', 'thirty'], ['50', 'fifty'], ['45', 'forty-five']],
          confusions: {
            '11|twelve': '11-12', '12|eleven': '11-12', '12|twenty': '12-20', '20|twelve': '12-20',
            '3|thirty': '3-13-30', '30|three': '3-13-30', '15|fifty': '5-15-50', '50|fifteen': '5-15-50', '45|*': 'compuesto'
          }
        },
        clean: ['😲', 'Mira nomás, sabes contar. Pura chiripa, seguro. A ver estas, que son las tramposas.'],
        confirm: {
          game: 'choice',
          hint: 'Toca cómo se escribe este número',
          items: [
            { prompt: '40', answer: 'forty', wrong: [['fourteen', '4-14-40'], ['four', '4-14-40'], ['fourty', '4-14-40']] },
            { prompt: '13', answer: 'thirteen', wrong: [['thirty', '3-13-30'], ['three', '3-13-30'], ['twelve']] },
            { prompt: '50', answer: 'fifty', wrong: [['fifteen', '5-15-50'], ['five', '5-15-50'], ['sixty']] },
            { prompt: '21', answer: 'twenty-one', wrong: [['twelve-one', '12-20'], ['one-twenty', 'compuesto'], ['twenty', 'compuesto']] }
          ]
        },
        confirmed: ['😤', 'Osh, sí te los sabías.'],
        next: ['😏', 'Ya me voy. A la otra te los digo y vas a ver lo que es bueno: los tramposos.']
      },
      {
        review: [
          ['😏', '1 al 12 te los aprendes. **Eleven** 11, **twelve** 12.'],
          ['😏', 'Del 13 al 19, **-teen**. Decenas, **-ty**. Y se arman: **twenty-one**.'],
          ['😏', 'Fifteen es 15, fifty es 50. Oreja.']
        ],
        intro: ['😏', 'Ahora te los digo y tú eliges. Y sí, te puse los tramposos.'],
        test: {
          game: 'choice',
          hint: 'Escucha y toca el número',
          items: [
            { audio: 'thirteen', answer: '13', wrong: [['30', 'teen-ty'], ['3', '3-13-30'], ['33']] },
            { audio: 'forty', answer: '40', wrong: [['14', 'teen-ty'], ['4', '4-14-40'], ['44']] },
            { audio: 'fifteen', answer: '15', wrong: [['50', 'teen-ty'], ['5', '5-15-50'], ['55']] },
            { audio: 'sixty', answer: '60', wrong: [['16', 'teen-ty'], ['6'], ['66']] },
            { audio: 'seventeen', answer: '17', wrong: [['70', 'teen-ty'], ['7'], ['77']] },
            { audio: 'eighty', answer: '80', wrong: [['18', 'teen-ty'], ['8'], ['88']] },
            { audio: 'nineteen', answer: '19', wrong: [['90', 'teen-ty'], ['9'], ['99']] },
            { audio: 'twelve', answer: '12', wrong: [['20', '12-20'], ['11', '11-12'], ['2']] }
          ]
        },
        clean: ['🫡', 'Ni los gringos los oyen tan bien, la neta.'],
        struggled: ['😏', 'Esta trampa la cae todo mundo. Escucha dónde pega la fuerza.'],
        next: ['😏', 'A la otra, a escribirlos. Y Don Goyo está bien jetón… jejeje.']
      },
      {
        review: [
          ['😏', 'Eleven 11, twelve 12, y del 13 al 19 **-teen**.'],
          ['😏', 'Las decenas: twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety.'],
          ['😏', 'Y **forty** no lleva u, aunque **four** sí. Se arman con guion: **forty-five**.']
        ],
        threat: [['😏', '¿Ves la casa de Don Goyo? Está bien jetón. Cada que falles, le toco el timbre y corro. ¡Ding dong!']],
        test: {
          game: 'spell',
          hint: 'Escucha el número y toca sus letras en orden',
          requeue: true,
          object: '🔔', victim: '😴', victimName: 'Don Goyo',
          items: [
            { audio: 'seven', answer: 'seven', tip: 'Se-ven: lleva v.' },
            { audio: 'twelve', answer: 'twelve', tip: '**Twelve** lleva una v antes de la última e.' },
            { audio: 'fifteen', answer: 'fifteen', tip: '**Fifteen** lleva doble e al final.' },
            { audio: 'fifty', answer: 'fifty', tip: '**Fifty** acaba en -ty.' },
            { audio: 'thirty', answer: 'thirty', tip: '**Thirty** empieza con th y lleva i.' },
            { audio: 'eleven', answer: 'eleven', tip: '**Eleven** tiene tres e.' },
            { audio: 'twenty', answer: 'twenty', tip: '**Twenty** empieza con tw.' },
            { audio: 'forty-five', answer: 'forty-five', tip: '**Forty** no lleva u.' }
          ]
        },
        saved: ['😤', '¡Ash! Don Goyo sigue dormido. Me arruinaste el plan.'],
        half: ['😏', 'Ya se movió en la cama. Jejeje.'],
        full: ['😏', '¡Don Goyo salió en calzones! ¡Corre, corre! Jajaja. Va, otra vez.'],
        close: ['😏', 'Ya puedes decir cuántos años tienes. Aunque mientas. La próxima, tu familia.']
      }
    ]
  };

  const chapter4 = {
    id: 4,
    title: 'Familia',
    label: 'Aprende la familia',
    topic: 'la familia',
    table: {
      columns: ['Mujer', 'Hombre', 'Juntos'],
      rows: [
        ['mother (mamá)', 'father (papá)', 'parents (papás)'],
        ['daughter (hija)', 'son (hijo)', ''],
        ['sister (hermana)', 'brother (hermano)', ''],
        ['wife (esposa)', 'husband (esposo)', ''],
        ['', '', 'family (familia)']
      ]
    },
    rounds: [
      {
        hook: [
          ['😏', 'Ya sabes números. Ahora tu familia.'],
          ['😏', 'Te voy a contar algo que casi nadie sabe: **mother** es mamá, **father** es papá… y los dos juntos son **parents**.'],
          ['😲', 'Sí, carnal{|a}: **parents** no son parientes, son tus papás.'],
          ['😏', 'A ver cuáles más te sabes.']
        ],
        test: {
          game: 'matching',
          firstHint: 'Toca una persona',
          nextHint: 'Ahora toca abajo cómo se dice en inglés',
          pairs: [['👩‍👧 mamá', 'mother'], ['👨‍👧 papá', 'father'], ['👨‍👩‍👧 mamá y papá', 'parents'], ['👦 hijo', 'son'], ['👧 hija', 'daughter'], ['🧒 hermano', 'brother'], ['👱‍♀️ hermana', 'sister'], ['👰 esposa', 'wife']],
          confusions: {
            '👩‍👧 mamá|father': 'mother-father', '👨‍👧 papá|mother': 'mother-father', '👨‍👩‍👧 mamá y papá|*': 'parents',
            '👦 hijo|daughter': 'son-daughter', '👧 hija|son': 'son-daughter',
            '🧒 hermano|sister': 'brother-sister', '👱‍♀️ hermana|brother': 'brother-sister', '👰 esposa|*': 'husband-wife'
          }
        },
        clean: ['😲', '¿Te sabes a toda la familia? Pura chiripa. A ver, ¿cuál no va?'],
        confirm: {
          game: 'choice',
          hint: 'Toca la palabra que no va con las demás',
          items: [
            { answer: 'brother', wrong: [['mother'], ['sister'], ['wife']], tip: 'Fíjate: el único hombre.' },
            { answer: 'daughter', wrong: [['father'], ['son'], ['husband']], tip: 'Fíjate: la única mujer.' },
            { answer: 'son', wrong: [['sister'], ['daughter'], ['mother']], tip: 'Fíjate: el único hombre.' },
            { answer: 'wife', wrong: [['brother'], ['father'], ['son']], tip: 'Fíjate: la única mujer.' }
          ]
        },
        confirmed: ['😤', 'Osh, sí te los sabías.'],
        next: ['😏', 'Ya me voy. A la otra te los digo yo y me enseñas quién es quién.']
      },
      {
        review: [['😏', 'Mujeres: mother, daughter, sister, wife.'], ['😏', 'Hombres: father, son, brother, husband. Y mamá y papá juntos: **parents**.']],
        intro: ['😏', 'Nomás oreja. Te digo uno y me enseñas cuál es.'],
        test: {
          game: 'choice',
          hint: 'Escucha y toca quién es',
          items: [
            { audio: 'mother', answer: 'mamá', wrong: [['papá', 'mother-father'], ['hermana'], ['hija']] },
            { audio: 'father', answer: 'papá', wrong: [['mamá', 'mother-father'], ['hijo'], ['esposo']] },
            { audio: 'parents', answer: 'mamá y papá', wrong: [['hermanos', 'parents'], ['hijo', 'parents'], ['familia', 'parents']] },
            { audio: 'son', answer: 'hijo', wrong: [['hija', 'son-daughter'], ['papá'], ['hermano']] },
            { audio: 'daughter', answer: 'hija', wrong: [['hijo', 'son-daughter'], ['hermana'], ['mamá']] },
            { audio: 'brother', answer: 'hermano', wrong: [['hermana', 'brother-sister'], ['hijo'], ['papá']] },
            { audio: 'husband', answer: 'esposo', wrong: [['esposa', 'husband-wife'], ['hijo'], ['hermano']] },
            { audio: 'wife', answer: 'esposa', wrong: [['esposo', 'husband-wife'], ['hermana'], ['mamá']] }
          ]
        },
        clean: ['🫡', 'Nada que hacer contigo hoy.'],
        struggled: ['😏', 'Son pocos. Oye otra vez y les agarras.'],
        next: ['😏', 'A la otra hay reto. ¿Te acuerdas de Doña Cuca? Tiene un gato… jejeje.']
      },
      {
        review: [['😏', "**How old is your mother?** — **She's 45.**"], ['😏', "Si es hombre, **he's**. Si es mujer, **she's**. Si son varios, **they're**."]],
        threat: [['😏', 'Doña Cuca tiene un gato, el Pelusa. Por cada que falles, le aviento una bola de estambre más lejos y allá se va el Pelusa.']],
        test: {
          game: 'rain',
          object: '🧶', victim: '🐈', victimName: 'El Pelusa',
          items: [
            { emoji: '👩', sentence: "How old is your ___? — She's 45.", answer: 'mother', wrong: [['son', 'genero'], ['brother', 'genero'], ['father', 'genero']] },
            { emoji: '👦', sentence: "How old is your ___? — He's 8.", answer: 'son', wrong: [['father', 'edad'], ['husband', 'edad'], ['daughter', 'genero']] },
            { emoji: '👨', sentence: "How old is your ___? — He's 50.", answer: 'father', wrong: [['son', 'edad'], ['daughter', 'genero'], ['sister', 'genero']] },
            { emoji: '👧', sentence: "How old is your ___? — She's 6.", answer: 'daughter', wrong: [['wife', 'edad'], ['mother', 'edad'], ['brother', 'genero']] },
            { emoji: '👴👵', sentence: "How old are your ___? — They're 70 and 72.", answer: 'parents', wrong: [['son', 'plural'], ['sister', 'plural'], ['father', 'plural']] },
            { emoji: '👰', sentence: "How old is your ___? — She's 30.", answer: 'wife', wrong: [['husband', 'genero'], ['father', 'genero'], ['son', 'genero']] },
            { emoji: '👧', sentence: "How old is your ___? — She's 12.", answer: 'sister', wrong: [['mother', 'edad'], ['husband', 'genero'], ['brother', 'genero']] },
            { emoji: '🤵', sentence: "How old is your ___? — He's 35.", answer: 'husband', wrong: [['daughter', 'genero'], ['son', 'edad'], ['wife', 'genero']] }
          ]
        },
        saved: ['😤', '¡Encontraste al Pelusa! Doña Cuca te va a dar un taco.'],
        half: ['😏', 'El Pelusa anda en el techo. Ahí se queda un rato.'],
        full: ['😏', '¡El Pelusa está en la otra colonia! Jajaja. Va, otra vez, que Doña Cuca ya lo anda gritando.'],
        close: ['😏', 'Ya presentas a tu familia. La próxima, a qué te dedicas.']
      }
    ]
  };

  const chapter5 = {
    id: 5,
    title: 'Profesiones',
    label: 'Aprende las profesiones',
    topic: 'las profesiones',
    table: {
      columns: ['Oficio', 'Se dice'],
      rows: [
        ['maestro/a', "I'm a teacher"], ['doctor/a', "I'm a doctor"], ['enfermero/a', "I'm a nurse"], ['abogado/a', "I'm a lawyer"],
        ['chef, cocinero/a', "I'm a chef"], ['mecánico/a', "I'm a mechanic"], ['policía', "I'm a police officer"],
        ['desarrollador/a', "I'm a software developer"], ['ingeniero/a', "I'm an engineer"], ['contador/a', "I'm an accountant"]
      ]
    },
    rounds: [
      {
        hook: [
          ['😏', 'Ya presentaste a tu familia. Ahora: **What do you do for work?**'],
          ['😏', "No es '¿qué haces?', es '¿a qué te dedicas?'. Primera trampa del día."],
          ['😏', 'A ver cuántos oficios te sabes.']
        ],
        test: {
          game: 'matching',
          firstHint: 'Toca un oficio',
          nextHint: 'Ahora toca abajo cómo se dice en inglés',
          pairs: [['🧑‍🏫 maestro', 'teacher'], ['🩺 doctor', 'doctor'], ['💉 enfermera', 'nurse'], ['⚖️ abogado', 'lawyer'], ['🧮 contador', 'accountant'], ['🍳 cocinero', 'chef'], ['🔧 mecánico', 'mechanic'], ['👮 policía', 'police officer']],
          confusions: {
            '⚖️ abogado|*': 'lawyer', '🧮 contador|*': 'accountant', '💉 enfermera|doctor': 'nurse-doctor', '🩺 doctor|nurse': 'nurse-doctor',
            '🍳 cocinero|mechanic': 'chef-mechanic', '🔧 mecánico|chef': 'chef-mechanic'
          }
        },
        clean: ['😲', 'Te sabes todos. Pura chiripa. A ver, escríbelos.'],
        confirm: {
          game: 'spell',
          items: [
            { cue: 'enfermera', answer: 'nurse', tip: '**Nurse** lleva u y r: n-u-r-s-e.' },
            { cue: 'cocinero', answer: 'chef', tip: '**Chef** se escribe igual que en español.' },
            { cue: 'doctor', answer: 'doctor', tip: '**Doctor** acaba en -or.' },
            { cue: 'maestro', answer: 'teacher', tip: '**Teacher** lleva ea y acaba en -er.' }
          ]
        },
        confirmed: ['😤', 'Osh, sí te los sabías.'],
        next: ['😏', 'Ya me voy. A la otra te los digo y me enseñas cuál es.']
      },
      {
        review: [
          ['😏', 'Teacher maestro, doctor doctor, engineer ingeniero, nurse enfermera.'],
          ['😏', 'Lawyer abogado, accountant contador, chef cocinero, mechanic mecánico.'],
          ['😏', 'Police officer policía y software developer el de las compus.']
        ],
        intro: ['😏', 'Te los digo y tú me enseñas cuál es.'],
        test: {
          game: 'choice',
          hint: 'Escucha y toca el oficio',
          items: [
            { audio: 'teacher', answer: 'maestra', wrong: [['doctor'], ['chef'], ['abogada']] },
            { audio: 'doctor', answer: 'doctor', wrong: [['enfermera', 'nurse-doctor'], ['maestro'], ['mecánico']] },
            { audio: 'engineer', answer: 'ingeniera', wrong: [['contadora'], ['mecánica'], ['maestra']] },
            { audio: 'nurse', answer: 'enfermera', wrong: [['doctora', 'nurse-doctor'], ['maestra'], ['policía']] },
            { audio: 'lawyer', answer: 'abogado', wrong: [['contador', 'lawyer'], ['doctor'], ['policía']] },
            { audio: 'accountant', answer: 'contadora', wrong: [['abogada', 'accountant'], ['ingeniera'], ['maestra']] },
            { audio: 'chef', answer: 'cocinero', wrong: [['mecánico', 'chef-mechanic'], ['doctor'], ['maestro']] },
            { audio: 'mechanic', answer: 'mecánica', wrong: [['cocinera', 'chef-mechanic'], ['ingeniera'], ['policía']] }
          ]
        },
        clean: ['🫡', 'Buen oído, eh.'],
        struggled: ['😏', 'Escúchalos otra vez, sobre todo los largos.'],
        next: ['😏', 'A la otra, a presentarte con tu chamba. Y ya compré plumón… jejeje.']
      },
      {
        review: [
          ['😏', "**What do you do for work?** — **I'm a teacher.**"],
          ['😏', "No dices 'soy maestro', dices 'soy **un** maestro'. Y si empieza con sonido de a, e, i, o, u, es **an**: **I'm an engineer**."]
        ],
        threat: [['😏', '¿Ves la tiendita de Doña Toña? Traigo un plumón. Cada que falles, le pinto un bigote al letrero.']],
        test: {
          game: 'choice',
          long: true,
          hint: 'Toca cómo lo dirías',
          object: '🖊️', victim: '🏪', victimName: 'Doña Toña',
          items: [
            { prompt: "🩺 I'm ___.", answer: 'a doctor', wrong: [['an doctor', 'a-an'], ['doctor', 'sin-articulo']] },
            { prompt: "👷 I'm ___.", answer: 'an engineer', wrong: [['a engineer', 'a-an'], ['engineer', 'sin-articulo']] },
            { prompt: "🧑‍🏫 I'm ___.", answer: 'a teacher', wrong: [['an teacher', 'a-an'], ['teacher', 'sin-articulo']] },
            { prompt: "🧮 I'm ___.", answer: 'an accountant', wrong: [['a accountant', 'a-an'], ['accountant', 'sin-articulo']] },
            { prompt: "💉 I'm ___.", answer: 'a nurse', wrong: [['an nurse', 'a-an'], ['nurse', 'sin-articulo']] },
            { prompt: "🍳 I'm ___.", answer: 'a chef', wrong: [['an chef', 'a-an'], ['chef', 'sin-articulo']] },
            { prompt: "👮 I'm ___.", answer: 'a police officer', wrong: [['an police officer', 'a-an'], ['police officer', 'sin-articulo']] },
            { prompt: "🔧 I'm ___.", answer: 'a mechanic', wrong: [['an mechanic', 'a-an'], ['mechanic', 'sin-articulo']] }
          ]
        },
        saved: ['😤', '¡Ash! El letrero de Doña Toña quedó limpiecito.'],
        half: ['😏', 'Le salió un bigotito. Le queda, la neta.'],
        full: ['😏', '¡Ya parece Pancho Villa el letrero! Jajaja. Va, otra vez, que Doña Toña ya salió con la escoba.'],
        close: ['🫡', 'Ya te presentas completito: nombre, de dónde eres, edad, familia y a qué te dedicas. No está mal, {nombre}. La próxima, los días.']
      }
    ]
  };

  const chapter6 = {
    id: 6,
    title: 'Días',
    label: 'Aprende los días',
    topic: 'los días',
    table: {
      columns: ['Inglés', 'Español'],
      rows: [
        ['Monday', 'lunes'], ['Tuesday', 'martes'], ['Wednesday', 'miércoles'], ['Thursday', 'jueves'], ['Friday', 'viernes'],
        ['Saturday', 'sábado'], ['Sunday', 'domingo'], ['today', 'hoy'], ['tomorrow', 'mañana'], ['weekend', 'fin de semana']
      ]
    },
    rounds: [
      {
        hook: [
          ['🫡', "Ya te presentas completo. Ahora los días, pa' que sepas cuándo te toca clase."],
          ['😏', 'Dato: en inglés los días siempre van con mayúscula. **Monday**, no monday.'],
          ['😏', 'A ver cuántos te sabes.']
        ],
        test: {
          game: 'matching',
          firstHint: 'Toca un día en inglés',
          pairs: [['Monday', 'lunes'], ['Tuesday', 'martes'], ['Wednesday', 'miércoles'], ['Thursday', 'jueves'], ['Friday', 'viernes'], ['Saturday', 'sábado'], ['Sunday', 'domingo'], ['tomorrow', 'mañana']],
          confusions: { 'Tuesday|jueves': 'tue-thu', 'Thursday|martes': 'tue-thu', 'Saturday|domingo': 'sat-sun', 'Sunday|sábado': 'sat-sun' }
        },
        clean: ['😲', 'Ni titubeaste. Pura chiripa. A ver, escríbelos.'],
        confirm: {
          game: 'spell',
          items: [
            { cue: 'miércoles', answer: 'Wednesday', tip: '**Wednesday** lleva una d escondida: Wed-nes-day.' },
            { cue: 'jueves', answer: 'Thursday', tip: '**Thursday** empieza con th.' },
            { cue: 'sábado', answer: 'Saturday', tip: '**Saturday** lleva u después de la t.' },
            { cue: 'mañana', answer: 'tomorrow', tip: '**Tomorrow** lleva doble r.' }
          ]
        },
        confirmed: ['😤', 'Osh, sí te los sabías. ¿Wednesday sin errores? Respeto.'],
        next: ['😏', 'Ya me voy. A la otra te los digo y a ver si los cachas.']
      },
      {
        review: [['😏', 'Monday, Tuesday, Wednesday, Thursday, Friday. Y el weekend: Saturday y Sunday.'], ['😏', 'Today hoy, tomorrow mañana.']],
        intro: ['😏', 'Nomás oreja. Y ojo con Tuesday y Thursday, que se oyen parecidos.'],
        test: {
          game: 'choice',
          items: [
            { audio: 'Tuesday', answer: 'martes', wrong: [['jueves', 'tue-thu'], ['lunes'], ['viernes']] },
            { audio: 'Thursday', answer: 'jueves', wrong: [['martes', 'tue-thu'], ['miércoles'], ['viernes']] },
            { audio: 'Saturday', answer: 'sábado', wrong: [['domingo', 'sat-sun'], ['lunes'], ['jueves']] },
            { audio: 'Sunday', answer: 'domingo', wrong: [['sábado', 'sat-sun'], ['lunes'], ['viernes']] },
            { audio: 'Wednesday', answer: 'miércoles', wrong: [['martes'], ['jueves'], ['lunes']] },
            { audio: 'today', answer: 'hoy', wrong: [['mañana', 'today-tomorrow'], ['fin de semana'], ['lunes']] },
            { audio: 'tomorrow', answer: 'mañana', wrong: [['hoy', 'today-tomorrow'], ['domingo'], ['fin de semana']] },
            { audio: 'weekend', answer: 'fin de semana', wrong: [['semana', 'weekend'], ['hoy'], ['domingo']] }
          ]
        },
        clean: ['🫡', 'Ya hasta sabes qué día es.'],
        struggled: ['😏', 'Tuesday y Thursday confunden a todos. T-U martes, T-H jueves.'],
        next: ['😏', 'A la otra hay reto. Doña Lencha ya volvió a tender… jejeje.']
      },
      {
        review: [['😏', 'Van en orden: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.'], ['😏', 'Si today es Monday, tomorrow es Tuesday. Sábado y domingo: el weekend.']],
        threat: [['😏', 'Doña Lencha ya volvió a tender ropa. Por cada que falles, le vuelo un calcetín.']],
        test: {
          game: 'rain',
          object: '🧦', victim: '👕', victimName: 'Doña Lencha',
          items: [
            { sentence: 'Monday, ___, Wednesday', answer: 'Tuesday', wrong: [['Thursday', 'tue-thu'], ['Sunday'], ['Friday']], hint: 'Piensa qué día va en medio.' },
            { sentence: 'Thursday, ___, Saturday', answer: 'Friday', wrong: [['Sunday', 'sat-sun'], ['Tuesday', 'tue-thu'], ['Monday']], hint: 'Piensa qué día va en medio.' },
            { sentence: 'Today is Friday. Tomorrow is ___.', answer: 'Saturday', wrong: [['Sunday', 'sat-sun'], ['Thursday', 'today-tomorrow'], ['Monday']], hint: 'Tomorrow es el día que sigue.' },
            { sentence: 'Today is Sunday. Tomorrow is ___.', answer: 'Monday', wrong: [['Saturday', 'today-tomorrow'], ['Tuesday'], ['Friday']], hint: 'Tomorrow es el día que sigue.' },
            { sentence: 'Saturday and Sunday = the ___.', answer: 'weekend', wrong: [['today', 'weekend'], ['tomorrow', 'weekend'], ['Friday', 'weekend']] },
            { sentence: 'Wednesday, ___, Friday', answer: 'Thursday', wrong: [['Tuesday', 'tue-thu'], ['Monday'], ['Saturday']], hint: 'Piensa qué día va en medio.' },
            { sentence: 'Today is Tuesday. Tomorrow is ___.', answer: 'Wednesday', wrong: [['Monday', 'today-tomorrow'], ['Thursday', 'tue-thu'], ['Sunday']], hint: 'Tomorrow es el día que sigue.' },
            { sentence: 'Friday, Saturday, ___', answer: 'Sunday', wrong: [['Monday'], ['Thursday'], ['weekend', 'weekend']], hint: 'Repite los días en orden en tu cabeza.' }
          ]
        },
        saved: ['😤', 'No le faltó ni un calcetín. ¿Cómo le haces?'],
        half: ['😏', "Le faltan dos calcetines. Uno de cada par, pa' que duela."],
        full: ['😏', '¡Doña Lencha se quedó sin calcetines! Jajaja. Va, otra vez.'],
        close: ['🫡', 'Ya tienes los días. La próxima, la hora.']
      }
    ]
  };

  const chapter7 = {
    id: 7,
    title: 'La hora',
    label: 'Aprende la hora',
    topic: 'la hora',
    table: {
      columns: ['Español', 'Inglés'],
      rows: [
        ['¿Qué hora es?', 'What time is it?'], ['7:00', "It's seven."], ['7:15', "It's seven fifteen."], ['7:30', "It's seven thirty."], ['7:45', "It's seven forty-five."],
        ['A las siete', 'at seven'], ['En la mañana', 'in the morning'], ['En la tarde', 'in the afternoon'], ['Al anochecer', 'in the evening'], ['En la noche', 'at night']
      ]
    },
    rounds: [
      {
        hook: [
          ['🫡', 'Ya tienes los días. Ahora la hora: **What time is it?**'],
          ['😏', "Fácil, ¿eh? Nada de 'son las siete y media'. Aquí nomás dices hora y minutos: 7:30 es **seven thirty**."],
          ['😏', 'Ves el reloj y eliges.']
        ],
        test: {
          game: 'choice',
          untilRight: true,
          long: true,
          hint: '¿Qué hora marca el reloj? Toca la respuesta',
          items: [
            { clock: '7:00', answer: 'seven', wrong: [['seven thirty', 'en-punto'], ['seventeen', 'teen-ty'], ['eleven']] },
            { clock: '7:15', answer: 'seven fifteen', wrong: [['seven fifty', 'teen-ty'], ['fifteen seven', 'orden-hora'], ['seven thirty']] },
            { clock: '7:30', answer: 'seven thirty', wrong: [['seven thirteen', 'teen-ty'], ['thirty seven', 'orden-hora'], ['seven fifteen']] },
            { clock: '7:45', answer: 'seven forty-five', wrong: [['seven fifty-four', 'compuesto'], ['forty-five seven', 'orden-hora'], ['seven fourteen', '4-14-40']] },
            { clock: '9:00', answer: 'nine', wrong: [['nine thirty', 'en-punto'], ['ninety', 'teen-ty'], ['nineteen', 'teen-ty']] },
            { clock: '12:30', answer: 'twelve thirty', wrong: [['twenty thirty', '12-20'], ['thirty twelve', 'orden-hora'], ['twelve thirteen', 'teen-ty']] },
            { clock: '3:15', answer: 'three fifteen', wrong: [['three fifty', 'teen-ty'], ['thirteen fifteen', '3-13-30'], ['fifteen three', 'orden-hora']] },
            { clock: '10:45', answer: 'ten forty-five', wrong: [['ten fifty-four', 'compuesto'], ['forty-five ten', 'orden-hora'], ['eleven forty-five']] }
          ]
        },
        clean: ['😲', 'Ni te tardaste. Pura chiripa. A ver, ordena estas.'],
        confirm: {
          game: 'spell',
          unit: 'word',
          items: [
            { cue: '¿Qué hora es?', tokens: ['What', 'time', 'is', 'it'], answer: 'What time is it?', tip: '**What time** van juntas, y luego **is it**.' },
            { cue: 'Son las siete y media.', tokens: ["It's", 'seven', 'thirty'], answer: "It's seven thirty." },
            { cue: 'Son las nueve de la mañana.', tokens: ["It's", 'nine', 'in', 'the', 'morning'], answer: "It's nine in the morning." }
          ]
        },
        confirmed: ['😤', 'Osh, sí te la sabías.'],
        next: ['😏', 'Ya me voy. A la otra te digo la hora y me enseñas el reloj.']
      },
      {
        review: [['😏', 'Hora y minutos: 7:15 es seven fifteen, 7:30 seven thirty, 7:45 seven forty-five.'], ['😏', "Y si es en punto, nomás la hora: **It's nine**."]],
        intro: ['😏', 'Te digo la hora y tú me enseñas el reloj.'],
        test: {
          game: 'choice',
          clockOptions: true,
          hint: 'Escucha y toca el reloj que marca esa hora',
          items: [
            { audio: 'seven', answer: '7:00', wrong: [['7:30', 'en-punto'], ['11:00'], ['7:15', 'en-punto']] },
            { audio: 'seven fifteen', answer: '7:15', wrong: [['7:50', 'teen-ty'], ['7:30'], ['7:45']] },
            { audio: 'seven thirty', answer: '7:30', wrong: [['7:13', 'teen-ty'], ['7:15'], ['7:45']] },
            { audio: 'seven forty-five', answer: '7:45', wrong: [['7:54', 'compuesto'], ['7:15'], ['7:30']] },
            { audio: 'nine', answer: '9:00', wrong: [['9:30', 'en-punto'], ['5:00'], ['9:15', 'en-punto']] },
            { audio: 'twelve thirty', answer: '12:30', wrong: [['12:13', 'teen-ty'], ['8:30', '12-20'], ['12:15']] },
            { audio: 'three fifteen', answer: '3:15', wrong: [['3:50', 'teen-ty'], ['3:30'], ['1:15', '3-13-30']] },
            { audio: 'ten forty-five', answer: '10:45', wrong: [['10:54', 'compuesto'], ['10:15'], ['11:45']] }
          ]
        },
        clean: ['🫡', 'Puntual como reloj suizo.'],
        struggled: ['😏', 'Los números otra vez. Escucha el final: fif-TEEN, FIF-ty.'],
        next: ['😏', 'A la otra hay reto. Doña Cuca tiene misa el domingo… jejeje.']
      },
      {
        review: [['😏', '**In the morning** en la mañana, **in the afternoon** en la tarde, **in the evening** al anochecer y **at night** en la noche.'], ['😏', 'Ojo: night va con **at**, los demás con **in**.']],
        threat: [['😏', '¿Ves el reloj de la iglesia? Por cada que falles, lo adelanto un cuarto de hora. Doña Cuca va a llegar tarde a misa.']],
        test: {
          game: 'rain',
          object: '⏰', victim: '⛪', victimName: 'Doña Cuca',
          items: [
            { clock: '7:30', sentence: "It's seven ___.", answer: 'thirty', wrong: [['thirteen', 'teen-ty'], ['fifteen'], ['forty-five']], hint: 'Fíjate en los minutos del reloj.' },
            { emoji: '🌅', sentence: "It's eight in the ___.", answer: 'morning', wrong: [['afternoon', 'manana-tarde'], ['evening'], ['night', 'at-in']], hint: 'Está saliendo el sol.' },
            { emoji: '🌙', sentence: "It's ten ___ night.", answer: 'at', wrong: [['in', 'at-in'], ['on', 'at-in'], ['of', 'at-in']] },
            { emoji: '☀️', sentence: "It's four in the ___.", answer: 'afternoon', wrong: [['morning', 'manana-tarde'], ['evening', 'tarde-noche'], ['night', 'at-in']] },
            { sentence: 'What ___ is it?', answer: 'time', wrong: [['name', 'what-how'], ['old', 'what-how'], ['day']], hint: 'Estás preguntando la hora.' },
            { clock: '9:45', sentence: "It's nine ___.", answer: 'forty-five', wrong: [['fourteen', '4-14-40'], ['fifty-four', 'compuesto'], ['fifteen']], hint: 'Fíjate en los minutos del reloj.' },
            { emoji: '🌇', sentence: "It's seven in the ___.", answer: 'evening', wrong: [['morning'], ['afternoon', 'tarde-noche'], ['night', 'at-in']], hint: 'Ya va oscureciendo.' },
            { clock: '12:15', sentence: "It's twelve ___.", answer: 'fifteen', wrong: [['fifty', 'teen-ty'], ['thirty'], ['five', '5-15-50']], hint: 'Fíjate en los minutos del reloj.' }
          ]
        },
        saved: ['😤', 'El reloj sigue a tiempo. Doña Cuca llega a misa. Ni modo.'],
        half: ['😏', 'Va a llegar tarde, pero poquito. Nomás al sermón.'],
        full: ['😏', '¡Doña Cuca llegó cuando ya estaban dando la bendición! Jajaja. Va, otra vez.'],
        close: ['🫡', 'Ya casi, {nombre}. Nomás nos falta una.']
      }
    ]
  };

  const chapter8 = {
    id: 8,
    title: 'Frases de clase',
    label: 'Frases de clase',
    topic: 'las frases de clase',
    table: {
      columns: ['Te pasa esto', 'Dices'],
      rows: [
        ['Quieres que repita', 'Can you repeat, please?'], ['Quieres saber si te oyen', 'Can you hear me?'], ['No oyes', "I can't hear you."],
        ['No entiendes', "I don't understand."], ['La sabes en español', 'How do you say … in English?'], ['La oíste en inglés y no sabes qué es', 'What does … mean?']
      ]
    },
    rounds: [
      {
        hook: [
          ['🫡', "Ya casi, eh. Esto es pa' cuando estés en clase y no entiendas algo."],
          ['😏', 'Regla número uno: nada de quedarte callado. Si algo te falla, lo dices en inglés.'],
          ['😏', 'A ver cuáles sacas.']
        ],
        test: {
          game: 'matching',
          firstHint: 'Toca una situación',
          nextHint: 'Ahora toca abajo lo que dirías',
          fallback: 'Si te pasa esto, dices **{r}**',
          pairs: [
            ['No oyes al maestro', "I can't hear you."], ['Quieres saber si te oyen', 'Can you hear me?'], ['No entendiste', "I don't understand."],
            ['Quieres que lo diga otra vez', 'Can you repeat, please?'], ['No sabes cómo se dice "cuchara"', 'How do you say "cuchara" in English?'], ['No sabes qué es "fridge"', 'What does "fridge" mean?']
          ],
          confusions: {
            'No oyes al maestro|Can you hear me?': 'hear-me-you', "Quieres saber si te oyen|I can't hear you.": 'hear-me-you',
            'No entendiste|Can you repeat, please?': 'repeat-understand', "Quieres que lo diga otra vez|I don't understand.": 'repeat-understand',
            'No sabes cómo se dice "cuchara"|What does "fridge" mean?': 'say-mean', 'No sabes qué es "fridge"|How do you say "cuchara" in English?': 'say-mean',
            'No oyes al maestro|*': 'situacion', 'Quieres saber si te oyen|*': 'situacion', 'No entendiste|*': 'situacion', 'Quieres que lo diga otra vez|*': 'situacion',
            'No sabes cómo se dice "cuchara"|*': 'situacion', 'No sabes qué es "fridge"|*': 'situacion'
          }
        },
        clean: ['😲', 'Ya hasta pareces alumno de verdad. Pura chiripa. A ver, ordena estas.'],
        confirm: {
          game: 'spell',
          unit: 'word',
          items: [
            { cue: '¿Lo repites, por favor?', tokens: ['Can', 'you', 'repeat', 'please'], answer: 'Can you repeat, please?' },
            { cue: '¿Me oyes?', tokens: ['Can', 'you', 'hear', 'me'], answer: 'Can you hear me?' },
            { cue: 'No entiendo.', tokens: ['I', "don't", 'understand'], answer: "I don't understand." },
            { cue: '¿Qué significa?', tokens: ['What', 'does', 'it', 'mean'], answer: 'What does it mean?', tip: '**What does** va al principio y **mean** al final.' }
          ]
        },
        confirmed: ['😤', 'Osh, sí te las sabías.'],
        next: ['😏', 'Ya me voy. A la otra te las digo como te las diría el teacher.']
      },
      {
        review: [
          ['😏', "Can you hear me? ¿me oyes? · I can't hear you, no te oigo · I don't understand, no entiendo."],
          ['😏', 'Can you repeat, please? ¿lo repites? · How do you say…? ¿cómo se dice? · What does… mean? ¿qué significa?']
        ],
        intro: ['😏', 'Te las digo como te las diría el teacher. Tú me dices qué significan.'],
        test: {
          game: 'choice',
          long: true,
          items: [
            { audio: 'Can you hear me?', answer: '¿Me oyes?', wrong: [['No te oigo', 'hear-me-you'], ['No entiendo'], ['¿Lo repites?']] },
            { audio: "I can't hear you.", answer: 'No te oigo.', wrong: [['¿Me oyes?', 'hear-me-you'], ['No entiendo'], ['¿Qué significa?']] },
            { audio: "I don't understand.", answer: 'No entiendo.', wrong: [['¿Lo repites?', 'repeat-understand'], ['No te oigo'], ['¿Cómo se dice?']] },
            { audio: 'Can you repeat, please?', answer: '¿Lo repites, por favor?', wrong: [['No entiendo', 'repeat-understand'], ['¿Me oyes?'], ['¿Qué significa?']] },
            { audio: 'How do you say "spoon" in English?', answer: '¿Cómo se dice "spoon"?', wrong: [['¿Qué significa "spoon"?', 'say-mean'], ['¿Lo repites?'], ['No entiendo']] },
            { audio: 'What does "fridge" mean?', answer: '¿Qué significa "fridge"?', wrong: [['¿Cómo se dice "fridge"?', 'say-mean'], ['No entiendo'], ['¿Me oyes?']] }
          ]
        },
        clean: ['🫡', "List{o|a} pa' clase."],
        struggled: ['😏', 'Escúchalas otra vez, que en clase te van a salvar.'],
        next: ['😏', 'A la otra es la última, {nombre}. Y traigo la más grande de todas…']
      },
      {
        review: [
          ['😏', "Si no oyes: **I can't hear you**. Si no entiendes: **I don't understand**."],
          ['😏', 'Si quieres que lo repita: **Can you repeat, please?** Si no sabes una palabra: **How do you say…?** o **What does… mean?**']
        ],
        threat: [['😏', 'Esta es la última y la más grande: si fallas, le lleno el jardín a Doña Cuca de flamingos de plástico. De esos rosas.']],
        test: {
          game: 'choice',
          long: true,
          hint: 'Toca lo que dirías',
          object: '🦩', victim: '🏡', victimName: 'Doña Cuca',
          items: [
            { prompt: '🔁 El maestro dijo algo muy rápido y quieres que lo diga otra vez.', answer: 'Can you repeat, please?', wrong: [['What does it mean?', 'situacion'], ['How do you say it in English?', 'situacion']] },
            { prompt: '🔈 El maestro habla muy bajito.', answer: "I can't hear you.", wrong: [['Can you hear me?', 'hear-me-you'], ["I don't understand.", 'situacion']] },
            { prompt: '😵 El maestro te habla y no entiendes nada.', answer: "I don't understand.", wrong: [["I can't hear you.", 'situacion'], ['Can you hear me?', 'situacion']] },
            { prompt: '🥄 Quieres decir "cuchara" y no sabes cómo.', answer: 'How do you say "cuchara" in English?', wrong: [['What does "cuchara" mean?', 'say-mean'], ['Can you repeat, please?', 'situacion']] },
            { prompt: '🤔 El maestro dice "fridge" y no sabes qué es.', answer: 'What does "fridge" mean?', wrong: [['How do you say "fridge" in English?', 'say-mean'], ["I can't hear you.", 'situacion']] },
            { prompt: '🎤 Se te corta el micrófono y quieres saber si te oyen.', answer: 'Can you hear me?', wrong: [["I can't hear you.", 'hear-me-you'], ["I don't understand.", 'situacion']] }
          ]
        },
        saved: ['🫡', '…Ya ni modo. Hoy no hay flamingos. Te ganaste mi respeto, {nombre}.'],
        half: ['😏', 'Quedaron unos cuantos flamingos. Le dan color, la neta.'],
        full: ['😏', '¡Parece zoológico el jardín de Doña Cuca! Jajaja. Tranqui, tú ya la armaste.'],
        close: ['🫡', 'Sí le sabes, carnal{|a}.'],
        farewell: [
          ['😏', 'La neta yo no soy maestro, pero te recomiendo que busques al teacher. Ese man es el chido.'],
          ['👋', 'Ya me tengo que ir a darle a la talacha. Ahí nos vemos. Good luck!']
        ]
      }
    ]
  };

  // Los capítulos sin `rounds` aparecen en el mapa, pero todavía no se pueden jugar.
  const CHAPTERS = [
    chapter1,
    chapter2, chapter3, chapter4, chapter5, chapter6, chapter7, chapter8
  ];

  const roundKey = (chapterId, round) => `${chapterId}-${round}`;

  // Siguiente ronda sin terminar, en orden. null si ya no hay ninguna jugable.
  function nextRound(done) {
    for (const ch of CHAPTERS) {
      for (let r = 1; r <= ROUNDS_PER_CHAPTER; r++) {
        if (done[roundKey(ch.id, r)]) continue;
        return ch.rounds[r - 1] ? { chapter: ch.id, round: r } : null;
      }
    }
    return null;
  }

  // Voz de Brayan (23-nov-2026): todo lo que dice en combustible.html y en la bienvenida
  // y el tour de student_book, limpio con
  // voiceText (el de periplo-yostin.js). Lo junta update-voice-map.mjs (tabla `brayan`).
  // Una línea es [cara, texto]; también las confusiones y los tip de los ítems.
  // El respaldo armado al vuelo ('**{l}** es **{r}**.') no lleva voz.
  const FACE = /^[\p{Extended_Pictographic}\u{FE0F}\u{200D}\u{1F3FB}-\u{1F3FF}]+$/u;
  function voiceLines(voiceText) {
    const out = new Set();
    // {o|a} (trato del alumno): se juntan las dos versiones, él y ella.
    const gen = (t, f) => String(t).replace(/\{([^{}|]*)\|([^{}|]*)\}/g, (_, m, w) => (f ? w : m));
    const add = t => [false, true].forEach(f => { const v = voiceText(gen(t, f)); if (v) out.add(v); });
    const walk = x => {
      if (Array.isArray(x)) {
        if (typeof x[0] === 'string' && typeof x[1] === 'string' && FACE.test(x[0])) return add(x[1]);
        return x.forEach(walk);
      }
      if (x && typeof x === 'object') Object.keys(x).forEach(k => (k === 'tip' && typeof x[k] === 'string' ? add(x[k]) : walk(x[k])));
    };
    walk(POOLS); walk(CHAPTERS); walk(INTRO); walk(TOUR);   // INTRO y TOUR: bienvenida y tour de student_book
    Object.values(CONFUSIONS).forEach(add);
    return [...out];
  }

  window.PERIPLO_COMBUSTIBLE = {
    ROUNDS_PER_CHAPTER, PRACTICE_GAP_HOURS, POOLS, INTRO, TOUR, SETUP, WELCOME, BOOK_TOUR, BROTHER, PRACTICE_TOUR, CLASSES_TOUR, SUNDAY, LOUNGE, LOUNGE_DAY, FIRST_POSTAL, FIRST_STARS, TRIAL, TRIAL_WEEK, inTrialWeek, trialEnd, CONFUSIONS, CHAPTERS, roundKey, nextRound, voiceLines
  };
})();
