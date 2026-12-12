/* ============================================================
 * es/periplo-israel.js — "Israel explica" (Holy Guac, español para angloparlantes)
 * ------------------------------------------------------------
 * Copia aparte de periplo-yostin.js (Israel, 5-dic-2026: los motores de español
 * son copias en es/, nunca un switch en los de inglés).
 * Expone window.PERIPLO_ISRAEL. es/israel.html?id=… reproduce una lección.
 *
 * Habla Israel, en INGLÉS, con los ejemplos en ESPAÑOL.
 * El español va entre «comillas latinas»: en pantalla sale en cursiva y en la voz
 * se manda aparte marcado como español (lo inglés va marcado como inglés, para
 * que el clon no lea "He" /je/ ni "Do" /do/). Ver segments().
 *
 * Una línea es [cara, texto] o [cara, texto, extra]:
 *   extra.audio = ['Hablo español'] → botones 🔊 (en español) bajo la burbuja
 *   extra.say   = 'texto'           → cambia lo que se lee si la voz dice algo raro
 * **texto** va en negritas y {nombre} se cambia por el nombre del alumno.
 * Lección: misma forma que Yostin explica (talk / game matching|choice / table).
 * Voz: node scripts/holyguac-voz.mjs → es/israel-voz.json
 * ============================================================ */
(function () {
  const F = '👨🏽';   // la cara de Israel (no hay emoji con bigote; Israel escoge después)

  const POOLS = {
    correct: [[F, 'Almost! Check these:'], [F, 'No worries, everybody mixes these up. Look:']],
    retry: [[F, 'One more time. You got this.'], [F, "Let's try again."]],
    retryOk: [[F, 'There you go!'], [F, 'Perfect. Got it.']],
    secondFail: [[F, "Still mixing a couple, and that's fine: the table stays in your notebook."], [F, "You're getting there. Practice does the rest."]],
    good: [[F, 'Nice. The ones you missed, you already saw again.'], [F, 'Good job. Those mistakes are how you learn.']],
    table: [[F, 'This table stays in your **notebook**. Check it whenever you want.']],
    hit: [[F, 'Yes!'], [F, 'Nice!']],
    miss: [[F, 'Nope.'], [F, 'Not that one.']]
  };

  const I = window.PERIPLO_ISRAEL || (window.PERIPLO_ISRAEL = { LESSONS: {} });
  I.POOLS = POOLS;
  I.NAME = 'Israel';
  I.FACE = F;
  I.LESSONS = I.LESSONS || {};

  // Texto limpio para la voz (sin {nombre}, emojis, negritas ni flechas).
  const clean = (text) => String(text == null ? '' : text)
    .replace(/\s*,\s*\{nombre\}/g, '').replace(/\{nombre\}\s*,?\s*/g, '')
    .replace(/\*\*/g, '')
    .replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}\u{1F3FB}-\u{1F3FF}]/gu, '')
    .replace(/\s*↔\s*/g, ', ').replace(/\s*→\s*/g, ', ').replace(/\s+·\s+/g, ', ').replace(/\s+\/\s+/g, ', ').replace(/\s+=\s+/g, ', ')
    .replace(/(^|[\s"(])-(?=\p{L})/gu, '$1')
    .replace(/\s+([,.:!?])/g, '$1').replace(/\s+/g, ' ').trim();

  // Parte una línea en pedazos por idioma: [{ lang: 'en'|'es', text }].
  // Lo de «…» es español; lo demás, inglés. Los pedazos sin letras se tiran.
  I.segments = function (text) {
    const out = [];
    String(text == null ? '' : text).split(/[«»]/).forEach((part, i) => {
      // Una terminación suelta («-o», «-amos») no se lee: sola suena rara.
      if (i % 2 && /^-/.test(part.replace(/\*\*/g, '').trim())) return;
      const t = clean(part).replace(/[()]/g, '').replace(/^[,.:;\s]+/, '').replace(/[\s=]+$/, '').replace(/\s+([,.:!?])/g, '$1').trim();
      if (/\p{L}/u.test(t)) out.push({ lang: i % 2 ? 'es' : 'en', text: t });
    });
    return out;
  };
  // Pedazos de una línea [cara, texto, extra] (extra.say manda).
  I.lineSegments = function (line) {
    if (!line) return [];
    const extra = line[2] || {};
    return I.segments(extra.say || line[1]);
  };
  // Intro del portal (es/libro.html): Israel pide el nombre y explica el libro.
  // ask va con la caja del nombre; lines, una burbuja por toque, ya con el nombre.
  I.INTRO = {
    ask: [F, "Hi! I'm Israel, your Spanish teacher. What's your name?"],
    lines: [
      [F, 'Nice to meet you, {nombre}!'],
      [F, 'This is your **book**. Every lesson lives here.'],
      [F, 'Each lesson is a path of short games: first I explain, then you play.'],
      [F, 'Play them in order. When you finish one, the next one opens.'],
      [F, 'Your progress stays on this phone, so you can stop and come back anytime.'],
      [F, 'Ready? Tap the green one to start. «¡Vámonos!»']
    ]
  };

  // Todo lo que puede sonar (para generar el audio): { en: Set, es: Set }.
  I.voiceSegments = function () {
    const en = new Set(), es = new Set();
    const addSegs = segs => segs.forEach(s => (s.lang === 'es' ? es : en).add(s.text));
    const addLine = l => addSegs(I.lineSegments(l));
    Object.values(POOLS).forEach(list => list.forEach(addLine));
    [I.INTRO.ask, ...I.INTRO.lines].forEach(addLine);
    Object.values(I.LESSONS).forEach(L => {
      Object.values(L.confusions || {}).forEach(c => addLine(['', c]));
      (L.steps || []).forEach(s => {
        (s.talk || []).forEach(l => { addLine(l); ((l[2] || {}).audio || []).forEach(a => es.add(clean(a))); });
        if (s.clean) addLine(s.clean);
        ((s.game && s.game.items) || []).forEach(it => { if (it.audio) es.add(clean(it.audio)); if (it.tip) addLine(['', it.tip]); });
      });
    });
    return { en: [...en], es: [...es] };
  };

  // ── Lección 1 · -ar: la terminación dice quién ──────────────────
  // Guion aprobado por Israel el 5-dic-2026. Complementos provisionales.
  I.LESSONS['ar-1'] = {
    id: 'ar-1', title: '-ar verbs', label: 'Israel explica: -ar', sub: 'The ending tells you who',

    confusions: {
      'end-o':    '**I** = «**-o**»: «habl**o**» → I speak.',
      'end-as':   '**You** = «**-as**»: «habl**as**» → you speak.',
      'end-a':    '**He**, **she** or polite **you** («usted») = «**-a**»: «habl**a**» → he / she speaks.',
      'end-amos': '**We** = «**-amos**»: «habl**amos**» → we speak.',
      'end-an':   '**They** or **you all** («ustedes») = «**-an**»: «habl**an**» → they speak.',
      'work-study': '«Trabajar» is to work. «Estudiar» is to study.',
      'speak-work': '«Hablar» is to speak. «Trabajar» is to work.',
      'speak-study': '«Hablar» is to speak. «Estudiar» is to study.'
    },

    steps: [
      // Escena 1 · La terminación
      { talk: [
        [F, "Hey {nombre}! Today's trick is the most useful one in Spanish: look at the **end** of the verb."],
        [F, 'In English you always say who: **I** speak, **you** speak. In Spanish, the ending says it for you.'],
        [F, '«Habl**o** español» = I speak Spanish. The «**-o**» already means "I", so we usually drop the «yo».', { audio: ['Hablo español'], say: '«Hablo español» means I speak Spanish. The ending already means "I", so we usually drop the «yo».' }],
        [F, 'Five endings: «**-o**» I · «**-as**» you · «**-a**» he / she · «**-amos**» we · «**-an**» they.', { say: 'Five endings. «Hablo»: I. «Hablas»: you. «Habla»: he or she. «Hablamos»: we. «Hablan»: they.' }]
      ] },
      { game: {
          game: 'matching',
          firstHint: 'Tap an English phrase',
          pairs: [['I speak', 'habl**o**'], ['you speak', 'habl**as**'], ['he / she speaks', 'habl**a**'], ['we speak', 'habl**amos**'], ['they speak', 'habl**an**']],
          confusions: { 'I speak|*': 'end-o', 'you speak|*': 'end-as', 'he / she speaks|*': 'end-a', 'we speak|*': 'end-amos', 'they speak|*': 'end-an' }
        },
        clean: [F, 'Easy, right? The ending is the person.'] },

      // Escena 2 · Usted y ustedes
      { talk: [
        [F, 'Two more: «**usted**» is the polite "you": your boss, the doctor. It uses «**-a**», same as he / she.', { say: 'Two more. «Usted» is the polite "you": your boss, the doctor. It uses the same ending as he and she: «habla».' }],
        [F, 'And «**ustedes**» is "you all". It uses «**-an**», same as they. In Mexico we use it with everybody, even friends.', { say: 'And «ustedes» is "you all". It uses the same ending as they: «hablan». In Mexico we use it with everybody, even friends.' }],
        [F, "So who is it? The context tells you, just like in a real conversation."]
      ] },
      { game: {
          game: 'choice', untilRight: true,
          hint: 'Tap the English',
          items: [
            { prompt: 'Trabaj**amos** a las 7', answer: 'We work at 7', wrong: [['They work at 7', 'end-amos'], ['I work at 7', 'end-amos'], ['We study at 7', 'work-study']] },
            { prompt: 'Habl**as** español', answer: 'You speak Spanish', wrong: [['I speak Spanish', 'end-as'], ['We speak Spanish', 'end-as'], ['You study Spanish', 'speak-study']] },
            { prompt: 'Estudi**o** en la noche', answer: 'I study at night', wrong: [['You study at night', 'end-o'], ['She studies at night', 'end-o'], ['I work at night', 'work-study']] },
            { prompt: 'Trabaj**an** los sábados', answer: 'They work on Saturdays', wrong: [['We work on Saturdays', 'end-an'], ['She works on Saturdays', 'end-an'], ['They study on Saturdays', 'work-study']] },
            { prompt: 'Habl**a** con el doctor', answer: 'She speaks with the doctor', wrong: [['I speak with the doctor', 'end-a'], ['They speak with the doctor', 'end-a'], ['She works with the doctor', 'speak-work']] }
          ]
        },
        clean: [F, 'Clean! You are reading the endings already.'] },

      // Escena 3 · El oído
      { talk: [
        [F, 'Now listen. No text, just my voice.']
      ] },
      { game: {
          game: 'choice', untilRight: true,
          hint: 'Listen and tap what it means',
          items: [
            { audio: 'Estudiamos en la noche', answer: 'We study at night', wrong: [['They study at night', 'end-amos'], ['I study at night', 'end-amos'], ['We work at night', 'work-study']] },
            { audio: 'Hablo español', answer: 'I speak Spanish', wrong: [['She speaks Spanish', 'end-o'], ['They speak Spanish', 'end-o'], ['I study Spanish', 'speak-study']] },
            { audio: 'Trabaja a las 7', answer: 'He works at 7', wrong: [['I work at 7', 'end-a'], ['We work at 7', 'end-a'], ['He studies at 7', 'work-study']] },
            { audio: 'Hablan con el doctor', answer: 'They speak with the doctor', wrong: [['We speak with the doctor', 'end-an'], ['He speaks with the doctor', 'end-an'], ['They work with the doctor', 'speak-work']] },
            { audio: 'Estudias los sábados', answer: 'You study on Saturdays', wrong: [['I study on Saturdays', 'end-as'], ['They study on Saturdays', 'end-as'], ['You work on Saturdays', 'work-study']] }
          ]
        },
        clean: [F, 'Your ear is already getting it!'] },

      // Cierre
      { talk: [
        [F, "That's it: look at the end, and you know who."]
      ] },
      { table: true },
      { talk: [
        [F, "Now let's hear the verbs. «¡Vámonos!»"]
      ] }
    ],

    table: {
      columns: ['English', 'Español'],
      rows: [
        ['I speak', '(yo) habl**o**'],
        ['you speak', '(tú) habl**as**'],
        ['he / she speaks', '(él / ella) habl**a**'],
        ['you speak (polite)', '(usted) habl**a**'],
        ['we speak', '(nosotros) habl**amos**'],
        ['they speak', '(ellos / ellas) habl**an**'],
        ['you all speak', '(ustedes) habl**an**']
      ],
      notes: [
        'The ending tells you who, so we usually drop «yo», «tú», «él»…',
        'Same endings for every -ar verb: «trabaj**o**», «estudi**amos**», «habl**an**»'
      ]
    }
  };

  // ── Lección 2 · -er: la a se vuelve e ───────────────────────────
  // Guion aprobado por Israel el 9-dic-2026. Verbos: comer, beber, leer;
  // complementos ya vistos en ar-1 (pan, agua, café, en casa, a las 7, mucho, en la noche).
  I.LESSONS['er-1'] = {
    id: 'er-1', title: '-er verbs', label: 'Israel explica: -er', sub: 'The «a» becomes «e»',

    confusions: {
      'end-o':    '**I** = «**-o**», same as -ar: «com**o**» → I eat.',
      'end-es':   '**You** = «**-es**»: «com**es**» → you eat.',
      'end-e':    '**He**, **she** or polite **you** («usted») = «**-e**»: «com**e**» → he / she eats.',
      'end-emos': '**We** = «**-emos**»: «com**emos**» → we eat.',
      'end-en':   '**They** or **you all** («ustedes») = «**-en**»: «com**en**» → they eat.',
      'eat-read': '«Comer» is to eat. «Leer» is to read.'
    },

    steps: [
      // Escena 1 · Lo que ya sabes + la a se vuelve e
      { talk: [
        [F, 'Hey {nombre}! You already know the trick: the end of the verb tells you who.'],
        [F, 'Today: verbs that end in «**-er**», like «comer», to eat.', { audio: ['comer'], say: 'Today: verbs that end in E R, like «comer», to eat.' }],
        [F, 'Good news: «yo» is the same. «Com**o** pan» = I eat bread.', { audio: ['Como pan'], say: 'Good news: «yo» is the same. «Como pan» means I eat bread.' }],
        [F, 'The rest? The «a» becomes «e»: «habl**as**» → «com**es**», «habl**a**» → «com**e**», «habl**an**» → «com**en**». And we: «com**emos**».', { say: 'The rest? The A becomes E. «Hablas», «comes». «Habla», «come». «Hablan», «comen». And we: «comemos».' }]
      ] },
      { game: {
          game: 'matching',
          firstHint: 'Tap an English phrase',
          pairs: [['I eat', 'com**o**'], ['you eat', 'com**es**'], ['he / she eats', 'com**e**'], ['we eat', 'com**emos**'], ['they eat', 'com**en**']],
          confusions: { 'I eat|*': 'end-o', 'you eat|*': 'end-es', 'he / she eats|*': 'end-e', 'we eat|*': 'end-emos', 'they eat|*': 'end-en' }
        },
        clean: [F, 'Same trick, new letter.'] },

      // Escena 2 · La trampa + usted / ustedes
      { talk: [
        [F, 'Careful: after «-ar», your brain wants the «a». With «-er» verbs it\'s «e»: «com**es**», not «comas».', { say: 'Careful: after A R verbs, your brain wants the A. With E R verbs it\'s E: «comes», not «comas».' }],
        [F, '«**Usted**» goes with he / she: «com**e**». «**Ustedes**» goes with they: «com**en**».']
      ] },
      { game: {
          game: 'choice', untilRight: true,
          hint: 'Tap the English',
          items: [
            { prompt: 'Le**emos** mucho', answer: 'We read a lot', wrong: [['They read a lot', 'end-emos'], ['I read a lot', 'end-emos'], ['We eat a lot', 'eat-read']] },
            { prompt: 'Beb**es** agua', answer: 'You drink water', wrong: [['I drink water', 'end-es'], ['They drink water', 'end-es'], ['She drinks water', 'end-es']] },
            { prompt: 'Com**o** pan', answer: 'I eat bread', wrong: [['You eat bread', 'end-o'], ['We eat bread', 'end-o'], ['She eats bread', 'end-o']] },
            { prompt: 'Le**en** en casa', answer: 'They read at home', wrong: [['We read at home', 'end-en'], ['He reads at home', 'end-en'], ['They eat at home', 'eat-read']] },
            { prompt: 'Beb**e** café a las 7', answer: 'She drinks coffee at 7', wrong: [['I drink coffee at 7', 'end-e'], ['They drink coffee at 7', 'end-e'], ['We drink coffee at 7', 'end-e']] }
          ]
        },
        clean: [F, 'Clean! The «e» is already yours.'] },

      // Escena 3 · El oído
      { talk: [
        [F, 'Now listen. No text, just my voice.']
      ] },
      { game: {
          game: 'choice', untilRight: true,
          hint: 'Listen and tap what it means',
          items: [
            { audio: 'Comemos en casa', answer: 'We eat at home', wrong: [['They eat at home', 'end-emos'], ['I eat at home', 'end-emos'], ['We read at home', 'eat-read']] },
            { audio: 'Leo mucho', answer: 'I read a lot', wrong: [['He reads a lot', 'end-o'], ['They read a lot', 'end-o'], ['I eat a lot', 'eat-read']] },
            { audio: 'Bebe agua', answer: 'He drinks water', wrong: [['I drink water', 'end-e'], ['We drink water', 'end-e'], ['They drink water', 'end-e']] },
            { audio: 'Comen pan', answer: 'They eat bread', wrong: [['We eat bread', 'end-en'], ['She eats bread', 'end-en'], ['I eat bread', 'end-en']] },
            { audio: 'Lees en la noche', answer: 'You read at night', wrong: [['I read at night', 'end-es'], ['They read at night', 'end-es'], ['You eat at night', 'eat-read']] }
          ]
        },
        clean: [F, 'Your ear is already getting it!'] },

      // Cierre
      { talk: [
        [F, 'Same trick: look at the end. «-ar» has «a», «-er» has «e».', { say: 'Same trick: look at the end. A R verbs have A, E R verbs have E.' }]
      ] },
      { table: true },
      { talk: [
        [F, "Now let's play. «¡Vámonos!»"]
      ] }
    ],

    table: {
      columns: ['English', '-ar: hablar', '-er: comer'],
      rows: [
        ['I', '(yo) habl**o**', '(yo) com**o**'],
        ['you', '(tú) habl**as**', '(tú) com**es**'],
        ['he / she', '(él / ella) habl**a**', '(él / ella) com**e**'],
        ['you (polite)', '(usted) habl**a**', '(usted) com**e**'],
        ['we', '(nosotros) habl**amos**', '(nosotros) com**emos**'],
        ['they', '(ellos / ellas) habl**an**', '(ellos / ellas) com**en**'],
        ['you all', '(ustedes) habl**an**', '(ustedes) com**en**']
      ],
      notes: [
        'Only «yo» is the same: «habl**o**», «com**o**».',
        'The rest: «a» → «e». Same for every -er verb: «beb**emos**», «le**en**».'
      ]
    }
  };
})();
