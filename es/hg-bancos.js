/* ============================================================
 * es/hg-bancos.js — bancos de Holy Guac (español para angloparlantes)
 * ------------------------------------------------------------
 * Por ahora los bancos viven aquí, en un archivo, no en Firestore: el portal
 * es temporal y así no chocan con los del inglés. Cada juego de es/ los lee
 * con ?id=<banco>. La voz sale de scripts/holyguac-voz.mjs (lee este archivo).
 *
 *   memoria: { game: 'memoria', title, cards: [{ es, en }] }  (mínimo 9; se juegan 9)
 *   ninja:   { game: 'ninja', title, howto?: { nivel: 'instrucción' }, items } (ver ar-1-ninja; un nivel sin items se salta)
 *   spell:   { game: 'spell', title, play, mix, exercises: [{ phrase, spanish, emoji? }] }
 *            phrase = el ESPAÑOL que se teclea, entre [corchetes]; spanish = el INGLÉS que se ve
 *            (se llama así por el motor de inglés). Pronombre que el inglés no aclara: (tú)/(usted)/(ustedes) al final.
 *   darts:   { game: 'darts', title, play, rounds: [{ original, prompt, answer, pron? }] }
 *            original = la frase en español · prompt = la orden en inglés, persona en MAYÚSCULAS ·
 *            answer = la ★ · pron = pronombre(s) que también se aceptan al inicio (sin pron si el sujeto va en la frase).
 *   wordcascade: { game: 'wordcascade', title, direction: 'es', tandas, audioTramo, audioLang: 'es',
 *            categories: [{ name, items: [{ es, en, emoji }] }] }  (como content de motores/wordcascade.md;
 *            cae es = la forma sin pronombre, revela en). Corrientes por persona; cada forma cabe en UNA sola.
 *   carriles: { game: 'carriles', title, cards: [{ es, en }] }  (mínimo 3; nivel 1 = arriba el inglés,
 *            letreros en español; nivel de oído = Israel dice el español, letreros en inglés. Sin frases: sin nivel 2)
 *   telasabes: { game: 'telasabes', title, rounds: [{ name, emoji, items: [{ type, how, a, es, q, options?, hint?, bet?, alt?, say? }] }] }
 *            como content de motores/te-la-sabes.md § 5, al revés: a = el ESPAÑOL que se contesta, es = su inglés
 *            (sale al revelar). En 'listen' suena say (español) y a/options van en inglés. Sin new: todo ya se vio.
 *   lectura: { game: 'lectura', title, by?, mode: 'readListen'|'read'|'listen', paragraphs: [{ lines: [{ es, who? }],
 *            q: { ask, options: [buena, otra, otra], hint: [índices] } }] }  (historia en español; ask/options en INGLÉS)
 * ============================================================ */
(function () {
  const B = window.HG_BANCOS || (window.HG_BANCOS = {});

  // Parada 1 · los primeros 12 verbos -ar de la lista de Israel (5-dic-2026).
  B['ar-1-memoria'] = {
    game: 'memoria', title: 'Verbos -ar (1)',
    cards: [
      { es: 'hablar', en: 'to speak' },
      { es: 'trabajar', en: 'to work' },
      { es: 'estudiar', en: 'to study' },
      { es: 'comprar', en: 'to buy' },
      { es: 'necesitar', en: 'to need' },
      { es: 'escuchar', en: 'to listen' },
      { es: 'mirar', en: 'to watch' },
      { es: 'cocinar', en: 'to cook' },
      { es: 'caminar', en: 'to walk' },
      { es: 'tomar', en: 'to drink · take' },
      { es: 'viajar', en: 'to travel' },
      { es: 'pagar', en: 'to pay' }
    ]
  };

  // Parada 1 · Ninja: los mismos 12 verbos, ya conjugados (5 terminaciones × 12 = 60 formas,
  // cada forma sale en un solo nivel). Los aliens son la misma raíz con otra terminación
  // o el verbo que se confunde (cocinar/caminar, mirar/escuchar, comprar/pagar, trabajar/estudiar).
  //   ninja: { game: 'ninja', title, items: [{ cue? | sentence? | audio?, answer, wrong: [3], es?, tip? }] }
  //   nivel 1 = cue (inglés → la forma en español) · 2 = sentence (pronombre + ___ + infinitivo) · 3 = audio
  const EN = { hablar: 'speak', trabajar: 'work', estudiar: 'study', comprar: 'buy', necesitar: 'need', escuchar: 'listen',
               mirar: 'watch', cocinar: 'cook', caminar: 'walk', tomar: 'drink', viajar: 'travel', pagar: 'pay' };
  const EN3 = v => ({ study: 'studies', watch: 'watches' }[EN[v]] || EN[v] + 's');
  const END = { o: 'I', as: 'you', a: 'he / she', amos: 'we', an: 'they' };
  const inf = form => Object.keys(EN).find(v => form.startsWith(v.slice(0, -2)) && /^(o|as|a|amos|an)$/.test(form.slice(v.length - 2)));
  const endOf = form => form.slice(inf(form).length - 2);
  const WHO = { o: 'I', as: 'you', a: 'he / she / usted', amos: 'we', an: 'they / ustedes' };
  const tip = form => `-${endOf(form)} = ${WHO[endOf(form)]}`;
  const enOf = (form, who) => {   // "we cook", "she cooks", "you all cook"…
    const v = inf(form), e = endOf(form);
    who = who || END[e];
    return `${who} ${e === 'a' && !/^you/.test(who) ? EN3(v) : EN[v]}`;
  };
  const SUBJ = { 'Yo': 'I', 'Tú': 'you', 'Él': 'he', 'Ella': 'she', 'Usted': 'you (polite)', 'Nosotros': 'we', 'Ellos': 'they', 'Ellas': 'they', 'Ustedes': 'you all' };

  // Nivel 1 · [pista en inglés, respuesta, aliens]
  const L1 = [
    ['I speak', 'hablo', 'hablas', 'hablamos', 'trabajo'],
    ['we work', 'trabajamos', 'trabajan', 'trabajo', 'estudiamos'],
    ['she studies', 'estudia', 'estudio', 'estudian', 'trabaja'],
    ['they buy', 'compran', 'compramos', 'compra', 'pagan'],
    ['you need', 'necesitas', 'necesito', 'necesitan', 'necesitamos'],
    ['I listen', 'escucho', 'escuchas', 'escuchamos', 'miro'],
    ['we watch', 'miramos', 'miran', 'miro', 'escuchamos'],
    ['he cooks', 'cocina', 'cocino', 'cocinan', 'camina'],
    ['you all walk', 'caminan', 'caminamos', 'caminas', 'cocinan'],
    ['I drink', 'tomo', 'tomas', 'toman', 'tomamos'],
    ['they travel', 'viajan', 'viajamos', 'viaja', 'caminan'],
    ['you pay (polite)', 'paga', 'pagas', 'pagan', 'compra'],
    ['we speak', 'hablamos', 'hablan', 'hablo', 'escuchamos'],
    ['you work', 'trabajas', 'trabajo', 'trabajamos', 'estudias'],
    ['I study', 'estudio', 'estudias', 'estudiamos', 'trabajo'],
    ['we cook', 'cocinamos', 'cocinan', 'cocino', 'caminamos'],
    ['she needs', 'necesita', 'necesito', 'necesitan', 'necesitas'],
    ['I buy', 'compro', 'compras', 'compramos', 'pago'],
    ['they watch', 'miran', 'miramos', 'mira', 'escuchan'],
    ['you travel', 'viajas', 'viajo', 'viajamos', 'viajan']
  ];
  // Nivel 2 · [frase con ___ (el infinitivo entre paréntesis), respuesta, aliens]
  // Complementos: solo los de la lección ar-1 (español, a las 7, en la noche, los sábados, con el doctor).
  const L2 = [
    ['Tú ___ español. (hablar)', 'hablas', 'habla', 'hablan', 'hablo'],
    ['Ellos ___ a las 7. (trabajar)', 'trabajan', 'trabajamos', 'trabaja', 'trabajo'],
    ['Nosotros ___ en la noche. (estudiar)', 'estudiamos', 'estudian', 'estudio', 'estudias'],
    ['Usted ___ (comprar)', 'compra', 'compras', 'compran', 'compro'],
    ['Yo ___ (necesitar)', 'necesito', 'necesitas', 'necesita', 'necesitamos'],
    ['Ustedes ___ (escuchar)', 'escuchan', 'escuchamos', 'escucha', 'escuchas'],
    ['Ella ___ (mirar)', 'mira', 'miro', 'miras', 'miran'],
    ['Tú ___ los sábados. (cocinar)', 'cocinas', 'cocino', 'cocina', 'cocinamos'],
    ['Yo ___ (caminar)', 'camino', 'caminas', 'camina', 'caminan'],
    ['Nosotros ___ (tomar)', 'tomamos', 'toman', 'tomo', 'toma'],
    ['Él ___ (viajar)', 'viaja', 'viajo', 'viajan', 'viajas'],
    ['Ellas ___ (pagar)', 'pagan', 'pagamos', 'paga', 'pago'],
    ['Él ___ con el doctor. (hablar)', 'habla', 'hablo', 'hablan', 'hablas'],
    ['Yo ___ los sábados. (trabajar)', 'trabajo', 'trabaja', 'trabajas', 'trabajamos'],
    ['Tú ___ en la noche. (estudiar)', 'estudias', 'estudia', 'estudio', 'estudian'],
    ['Nosotros ___ (comprar)', 'compramos', 'compran', 'compro', 'compra'],
    ['Ellas ___ (necesitar)', 'necesitan', 'necesitamos', 'necesita', 'necesito'],
    ['Tú ___ (escuchar)', 'escuchas', 'escucho', 'escucha', 'escuchan'],
    ['Usted ___ (caminar)', 'camina', 'caminas', 'camino', 'caminan'],
    ['Yo ___ (pagar)', 'pago', 'pagas', 'paga', 'pagamos']
  ];
  // Nivel 3 · [lo que se oye, aliens] (en el juego, todo pasa al inglés)
  const enL3 = form => enOf(form, endOf(form) === 'as' ? 'you (tú)' : undefined);
  const L3 = [
    ['hablan', 'hablamos', 'habla', 'hablas'],
    ['trabaja', 'trabajan', 'trabajo', 'trabajas'],
    ['estudian', 'estudiamos', 'estudia', 'estudias'],
    ['compras', 'compra', 'compran', 'compro'],
    ['necesitamos', 'necesitan', 'necesitas', 'necesito'],
    ['escucha', 'escuchan', 'escuchas', 'escucho'],
    ['escuchamos', 'escuchan', 'escucho', 'escucha'],
    ['miro', 'miras', 'mira', 'miramos'],
    ['miras', 'miro', 'mira', 'miran'],
    ['cocino', 'cocina', 'cocinas', 'camino'],
    ['cocinan', 'cocinamos', 'cocina', 'caminan'],
    ['caminas', 'caminan', 'camina', 'cocinas'],
    ['caminamos', 'caminan', 'camino', 'cocinamos'],
    ['tomas', 'toma', 'toman', 'tomo'],
    ['toma', 'tomas', 'toman', 'tomo'],
    ['toman', 'tomamos', 'toma', 'tomas'],
    ['viajo', 'viaja', 'viajas', 'viajamos'],
    ['viajamos', 'viajan', 'viaja', 'viajo'],
    ['pagas', 'paga', 'pagan', 'pago'],
    ['pagamos', 'pagan', 'paga', 'pagas']
  ];
  B['ar-1-ninja'] = {
    game: 'ninja', title: 'Verbos -ar (1) · ¿quién?',
    items: [
      ...L1.map(([cue, answer, ...wrong]) => ({ cue, answer, wrong, tip: tip(answer) })),
      ...L2.map(([sentence, answer, ...wrong]) => ({ sentence, answer, wrong, tip: tip(answer), es: enOf(answer, SUBJ[sentence.split(' ')[0]]) })),
      // Nivel 3: oye el español y rescata el INGLÉS (Israel, 5-dic); es = la forma en español.
      // "you (tú)": sin la marca, "you work" sería correcto al oír trabaja (usted).
      ...L3.map(([form, ...wrong]) => ({ audio: form, answer: enL3(form), wrong: wrong.map(enL3), tip: `${form} · ${tip(form)}`, es: form }))
    ]
  };

  // Parada 1 · Spell (aprobado por Israel, 5-dic-2026): frase corta con complemento.
  // 1ª mitad traducir (ve el inglés) y 2ª dictado (oye a Israel); se juegan 10 de 15 en este orden.
  // Acentos y ñ no se exigen (el motor los acepta sin acento); el 7 viene puesto.
  B['ar-1-spell'] = {
    game: 'spell', title: 'Verbos -ar (1) · frases', play: 10, mix: 'blocks',
    exercises: [
      { phrase: '[Hablo inglés]',            spanish: 'I speak English.',              emoji: '🗣️' },
      { phrase: '[Trabajo en casa]',         spanish: 'I work at home.',               emoji: '🏠' },
      { phrase: '[Pago con tarjeta]',        spanish: 'I pay with card.',              emoji: '💳' },
      { phrase: '[Estudias español]',        spanish: 'You study Spanish. (tú)',       emoji: '📚' },
      { phrase: '[Compras pan]',             spanish: 'You buy bread. (tú)',           emoji: '🥖' },
      { phrase: '[Toma café]',               spanish: 'She drinks coffee.',            emoji: '☕' },
      { phrase: '[Mi mamá mira la tele]',    spanish: 'My mom watches TV.',            emoji: '📺' },
      { phrase: '[Necesita agua]',           spanish: 'You need water. (usted)',       emoji: '💧' },
      { phrase: '[Cocinamos la cena]',       spanish: 'We cook dinner.',               emoji: '🍲' },
      { phrase: '[Escuchamos música]',       spanish: 'We listen to music.',           emoji: '🎵' },
      { phrase: '[Trabajamos a las] 7',      spanish: 'We work at 7.',                 emoji: '⏰' },
      { phrase: '[Caminan mucho]',           spanish: 'They walk a lot.',              emoji: '🚶' },
      { phrase: '[Estudian todos los días]', spanish: 'They study every day.',         emoji: '📅' },
      { phrase: '[Viajan mucho]',            spanish: 'You travel a lot. (ustedes)',   emoji: '✈️' },
      { phrase: '[Mis amigos viajan a México]', spanish: 'My friends travel to Mexico.', emoji: '🇲🇽' }
    ]
  };

  // Parada 1 · Holy Cow (aprobado por Israel, 5-dic-2026): ven el inglés y arman el español
  // con fichas, de corta a larga; se juegan 10 de 17 en este orden. Sin pronombre en español:
  // la terminación dice quién. trap = ficha trampa, el mismo verbo con otra terminación
  // (con mayúscula si el verbo abre la frase, para que la mayúscula no la delate).
  //   holycow: { game: 'holycow', title, play, seconds (0 = reloj por largo), phrases: [{ en, es, trap }] }
  B['ar-1-holycow'] = {
    game: 'holycow', title: 'Verbos -ar (1) · arma la frase', play: 10, seconds: 0,
    phrases: [
      { en: 'They work a lot.',                es: 'Trabajan mucho',                     trap: 'Trabaja' },
      { en: 'You walk a lot. (tú)',            es: 'Caminas mucho',                      trap: 'Camino' },
      { en: 'You speak English. (usted)',      es: 'Habla inglés',                       trap: 'Hablo' },
      { en: 'She works at home.',              es: 'Trabaja en casa',                    trap: 'Trabajan' },
      { en: 'We pay with card.',               es: 'Pagamos con tarjeta',                trap: 'Pagan' },
      { en: 'I buy bread and coffee.',         es: 'Compro pan y café',                  trap: 'Compra' },
      { en: 'I drink coffee at 7.',            es: 'Tomo café a las 7',                  trap: 'Toma' },
      { en: 'My mom cooks dinner.',            es: 'Mi mamá cocina la cena',             trap: 'cocino' },
      { en: 'I speak English and Spanish.',    es: 'Hablo inglés y español',             trap: 'Hablas' },
      { en: 'You cook every day. (tú)',        es: 'Cocinas todos los días',             trap: 'Cocina' },
      { en: 'I study Spanish at home.',        es: 'Estudio español en casa',            trap: 'Estudias' },
      { en: 'My friends speak Spanish.',       es: 'Mis amigos hablan español',          trap: 'hablamos' },
      { en: 'My mom travels to Mexico.',       es: 'Mi mamá viaja a México',             trap: 'viajan' },
      { en: 'You need water and bread. (ustedes)', es: 'Necesitan agua y pan',           trap: 'Necesita' },
      { en: 'They listen to music at home.',   es: 'Escuchan música en casa',            trap: 'Escucha' },
      { en: 'We watch TV every day.',          es: 'Miramos la tele todos los días',     trap: 'Miran' },
      { en: 'My friends cook dinner at 7.',    es: 'Mis amigos cocinan la cena a las 7', trap: 'cocinamos' }
    ]
  };

  // Parada 1 · los complementos antes del Darts (aprobado por Israel, 5-dic-2026): los 15 de
  // Spell, Holy Cow y Darts. Memoria (se juegan 9 al azar) y Ninja solo con nivel 1 (ve el
  // inglés) y nivel 3 (oye): sin frase con hueco, porque las preposiciones (en casa, a las 7)
  // necesitan explicación antes de ponerlas a prueba.
  const COMP = [
    ['café', 'coffee'], ['pan', 'bread'], ['agua', 'water'], ['inglés', 'English'], ['español', 'Spanish'],
    ['en casa', 'at home'], ['con tarjeta', 'with card'], ['a las 7', 'at 7'], ['la cena', 'dinner'],
    ['la tele', 'TV'], ['música', 'music'], ['mucho', 'a lot'], ['a México', 'to Mexico'],
    ['mi mamá', 'my mom'], ['mis amigos', 'my friends']
  ];
  const COMP_EN = Object.fromEntries(COMP);
  B['ar-1-memoria-comp'] = {
    game: 'memoria', title: 'Complementos (1)',
    cards: COMP.map(([es, en]) => ({ es, en }))
  };
  // Nivel 1 · [respuesta, aliens] (la pista es su inglés): aliens = otros complementos.
  const C1 = [
    ['café', 'pan', 'agua', 'la cena'],
    ['pan', 'café', 'agua', 'la cena'],
    ['agua', 'café', 'pan', 'música'],
    ['inglés', 'español', 'a México', 'mucho'],
    ['español', 'inglés', 'a México', 'música'],
    ['en casa', 'a México', 'a las 7', 'con tarjeta'],
    ['con tarjeta', 'en casa', 'a las 7', 'mucho'],
    ['a las 7', 'en casa', 'con tarjeta', 'a México'],
    ['la cena', 'la tele', 'pan', 'café'],
    ['la tele', 'la cena', 'música', 'inglés'],
    ['música', 'la tele', 'mucho', 'inglés'],
    ['mucho', 'música', 'mi mamá', 'en casa'],
    ['a México', 'en casa', 'español', 'a las 7'],
    ['mi mamá', 'mis amigos', 'mucho', 'la cena'],
    ['mis amigos', 'mi mamá', 'música', 'mucho']
  ];
  // Nivel 3 · [lo que se oye, aliens que suenan parecido] (en el juego, todo pasa al inglés)
  const C3 = [
    ['café', 'agua', 'pan', 'la cena'],
    ['pan', 'café', 'agua', 'la tele'],
    ['agua', 'café', 'a México', 'a las 7'],
    ['inglés', 'español', 'en casa', 'mis amigos'],
    ['español', 'inglés', 'en casa', 'la tele'],
    ['en casa', 'con tarjeta', 'inglés', 'la cena'],
    ['con tarjeta', 'en casa', 'a las 7', 'la cena'],
    ['a las 7', 'a México', 'la tele', 'agua'],
    ['la cena', 'la tele', 'en casa', 'café'],
    ['la tele', 'la cena', 'a las 7', 'café'],
    ['música', 'mucho', 'mi mamá', 'mis amigos'],
    ['mucho', 'música', 'mi mamá', 'mis amigos'],
    ['a México', 'a las 7', 'agua', 'mi mamá'],
    ['mi mamá', 'mis amigos', 'mucho', 'música'],
    ['mis amigos', 'mi mamá', 'música', 'inglés']
  ];
  B['ar-1-ninja-comp'] = {
    game: 'ninja', title: 'Complementos (1)',
    howto: {
      1: 'At the top you see it in English (<b>with card</b>). The real cat has it in <b>Spanish</b>.',
      3: 'You need sound: you hear it in <b>Spanish</b>. The real cat has it in <b>English</b>. Tap the card at the top to hear it again.'
    },
    items: [
      ...C1.map(([answer, ...wrong]) => ({ cue: COMP_EN[answer], answer, wrong })),
      // Nivel 3: oye el español y rescata el INGLÉS (Israel, 5-dic).
      ...C3.map(([es, ...wrong]) => ({ audio: es, answer: COMP_EN[es], wrong: wrong.map(w => COMP_EN[w]), tip: es, es }))
    ]
  };
  // Parada 1 · Darts (aprobado por Israel, 5-dic-2026): ven la frase en español y la orden en
  // inglés con la persona en MAYÚSCULAS; escriben la frase con la terminación de esa persona.
  // Se aceptan con o sin pronombre, sin acentos y con o sin punto. Se juegan 10 de 15 en este orden.
  B['ar-1-darts'] = {
    game: 'darts', title: 'Verbos -ar (1) · cambia la persona', play: 10,
    rounds: [
      { original: 'Tomo café a las 7.',       prompt: 'Change it so SHE drinks coffee.',             answer: 'Toma café a las 7.',          pron: 'Ella' },
      { original: 'Hablo inglés.',            prompt: 'Change it so WE speak English.',              answer: 'Hablamos inglés.',            pron: ['Nosotros', 'Nosotras'] },
      { original: 'Trabajo en casa.',         prompt: 'Change it so THEY work at home.',             answer: 'Trabajan en casa.',           pron: ['Ellos', 'Ellas'] },
      { original: 'Compro pan.',              prompt: 'Change it so YOU (tú) buy bread.',            answer: 'Compras pan.',                pron: 'Tú' },
      { original: 'Pago con tarjeta.',        prompt: 'Change it so YOU (usted) pay with card.',     answer: 'Paga con tarjeta.',           pron: 'Usted' },
      { original: 'Estudias español.',        prompt: 'Change it so I study Spanish.',               answer: 'Estudio español.',            pron: 'Yo' },
      { original: 'Cocinamos la cena.',       prompt: 'Change it so HE cooks dinner.',               answer: 'Cocina la cena.',             pron: 'Él' },
      { original: 'Escuchan música.',         prompt: 'Change it so I listen to music.',             answer: 'Escucho música.',             pron: 'Yo' },
      { original: 'Caminas mucho.',           prompt: 'Change it so WE walk a lot.',                 answer: 'Caminamos mucho.',            pron: ['Nosotros', 'Nosotras'] },
      { original: 'Miramos la tele.',         prompt: 'Change it so YOU (ustedes) watch TV.',        answer: 'Miran la tele.',              pron: 'Ustedes' },
      { original: 'Necesita agua.',           prompt: 'Change it so THEY need water.',               answer: 'Necesitan agua.',             pron: ['Ellos', 'Ellas'] },
      { original: 'Viajan mucho.',            prompt: 'Change it so YOU (tú) travel a lot.',         answer: 'Viajas mucho.',               pron: 'Tú' },
      { original: 'Trabajamos a las 7.',      prompt: 'Change it so MY MOM works at 7.',             answer: 'Mi mamá trabaja a las 7.' },
      { original: 'Mi mamá viaja a México.',  prompt: 'Change it so MY FRIENDS travel to Mexico.',   answer: 'Mis amigos viajan a México.' },
      { original: 'Mis amigos hablan español.', prompt: 'Change it so I speak Spanish.',             answer: 'Hablo español.',              pron: 'Yo' }
    ]
  };
  // Parada 2 · Word Cascade de -er (Israel, 9-dic-2026): corrientes por persona, cae la forma
  // sin pronombre y al acertar sale el inglés. Solo los 3 verbos de er-1 (vocabulario cerrado).
  // Tramo de oído en español: Israel dice la forma y la sueltan en su persona.
  B['er-1-wordcascade'] = {
    game: 'wordcascade', title: 'Verbos -er (1) · ¿quién?', direction: 'es',
    tandas: [6, 8, 12], audioTramo: 12, audioLang: 'es',
    categories: [
      { name: 'I', items: [
        { es: 'como',   en: 'I eat',   emoji: '🍽️' },
        { es: 'bebo',   en: 'I drink', emoji: '🥤' },
        { es: 'leo',    en: 'I read',  emoji: '📖' } ] },
      { name: 'You (tú)', items: [
        { es: 'comes',  en: 'you eat',   emoji: '🍽️' },
        { es: 'bebes',  en: 'you drink', emoji: '🥤' },
        { es: 'lees',   en: 'you read',  emoji: '📖' } ] },
      { name: 'He · She · Usted', items: [
        { es: 'come',   en: 'he / she eats',   emoji: '🍽️' },
        { es: 'bebe',   en: 'he / she drinks', emoji: '🥤' },
        { es: 'lee',    en: 'he / she reads',  emoji: '📖' } ] },
      { name: 'We', items: [
        { es: 'comemos', en: 'we eat',   emoji: '🍽️' },
        { es: 'bebemos', en: 'we drink', emoji: '🥤' },
        { es: 'leemos',  en: 'we read',  emoji: '📖' } ] },
      { name: 'They · Ustedes', items: [
        { es: 'comen',  en: 'they eat',   emoji: '🍽️' },
        { es: 'beben',  en: 'they drink', emoji: '🥤' },
        { es: 'leen',   en: 'they read',  emoji: '📖' } ] }
    ]
  };

  // Parada 2 · Carriles (9-dic-2026): los 10 verbos -er en infinitivo. Presenta los 7 que er-1 no
  // usó (aprender, comprender, correr, vender, creer, romper, responder) antes de la Memoria.
  B['er-1-carriles'] = {
    game: 'carriles', title: 'Verbos -er',
    cards: [
      { es: 'comer', en: 'to eat' },
      { es: 'beber', en: 'to drink' },
      { es: 'leer', en: 'to read' },
      { es: 'aprender', en: 'to learn' },
      { es: 'comprender', en: 'to understand' },
      { es: 'correr', en: 'to run' },
      { es: 'vender', en: 'to sell' },
      { es: 'creer', en: 'to believe' },
      { es: 'romper', en: 'to break' },
      { es: 'responder', en: 'to answer' }
    ]
  };

  // Parada 2 · ¿Te la sabes? (Israel, 10-dic-2026): repaso de todo lo visto hasta aquí, en lugar de la
  // Memoria -er. Vocab primero, conjugación al final: verbos -ar/-er, complementos y formas -ar/-er.
  // Una sola respuesta por pregunta: donde dos verbos caben (tomar/beber), las opciones lo cierran.
  const Q = (type, how, a, es, q, extra = {}) => ({ type, how, a, es, q, ...extra });
  B['er-1-telasabes'] = {
    game: 'telasabes', title: '¿Te la sabes? · -ar y -er',
    rounds: [
      { name: 'Verbs', emoji: '🏃🏽', items: [
        Q('clue', 'choose', 'leer', 'to read', '📖', { options: ['leer', 'comer', 'correr', 'vender'],
          alt: Q('clue', 'choose', 'correr', 'to run', '🏃🏽', { options: ['correr', 'comer', 'leer', 'romper'] }) }),
        Q('listen', 'choose', 'to learn', 'aprender', 'What did you hear?', { say: 'aprender', options: ['to learn', 'to sell', 'to run', 'to believe'] }),
        Q('es', 'order', 'vender', 'to sell', 'to sell', {
          alt: Q('es', 'order', 'cocinar', 'to cook', 'to cook') }),
        Q('story', 'choose', 'romper', 'to break', 'Your glass falls on the floor 🥛💥. Now it is in a lot of little pieces. What verb is it?', { options: ['romper', 'correr', 'creer', 'responder'] }),
        Q('es', 'write', 'comprender', 'to understand', 'to understand', { bet: true,
          alt: Q('es', 'write', 'responder', 'to answer', 'to answer') })
      ] },
      { name: 'Complements', emoji: '🧩', items: [
        Q('clue', 'choose', 'la tele', 'TV', '📺', { options: ['la tele', 'la cena', 'música', 'pan'] }),
        Q('with', 'choose', 'viajar', 'to travel', 'a México', { options: ['viajar', 'comer', 'leer', 'vender'] }),
        Q('listen', 'choose', 'dinner', 'la cena', 'What did you hear?', { say: 'la cena', options: ['dinner', 'bread', 'water', 'music'] }),
        Q('es', 'write', 'con tarjeta', 'with card', 'with card', { hint: '💳' }),
        Q('es', 'say', 'café', 'coffee', 'coffee ☕', { options: ['café', 'pan', 'agua', 'música'],
          alt: Q('es', 'say', 'agua', 'water', 'water 💧', { options: ['agua', 'café', 'pan', 'mucho'] }) })
      ] },
      { name: 'Who does it?', emoji: '👥', items: [
        Q('gap', 'choose', 'bebemos', 'we drink', 'Nosotros ___ agua. (beber)', { options: ['bebemos', 'beben', 'bebo', 'bebes'] }),
        Q('gap', 'order', 'miran', 'they watch', 'Ellos ___ la tele. (mirar)'),
        Q('gap', 'write', 'como', 'I eat', 'Yo ___ pan. (comer)'),
        Q('gap', 'choose', 'leen', 'they read', 'Mis amigos ___ mucho. (leer)', { options: ['leen', 'lee', 'leemos', 'lees'] }),
        Q('gap', 'write', 'pagas', 'you pay', 'Tú ___ con tarjeta. (pagar)', { bet: true,
          alt: Q('gap', 'write', 'habla', 'you speak (usted)', 'Usted ___ inglés. (hablar)') })
      ] }
    ]
  };

  // Parada 2 · Chat (Israel, 10-dic-2026): copia del Chat al revés. Israel escribe en espanglish
  // (botEn = la traducción) y ella contesta en español: armar (ve el inglés, fichas en español) →
  // oír (oye el español, fichas en inglés) → decir (ve el inglés, lo dice en español). es = [la que
  // se arma, ...alternativas que valen al decirla]. Solo verbos y complementos ya vistos; -ar y -er revueltos.
  B['er-1-chat'] = {
    game: 'chat', title: 'Comida el sábado',
    contact: { name: 'Israel', emoji: '👨🏽', status: 'online' },
    flow: [
      { mode: 'build',  bot: 'Hey! 👋 This Saturday: comida en mi casa 🌮. ¿Comes tacos?',
        botEn: 'Hey! 👋 This Saturday: lunch at my house 🌮. Do you eat tacos?',
        es: ['Sí, como mucho'], en: 'Yes, I eat a lot.', trap: { es: ['come'] } },
      { mode: 'build',  bot: 'Jaja perfect! Do you cook? 👩‍🍳',
        botEn: 'Haha perfect! Do you cook? 👩‍🍳',
        es: ['Sí, cocino todos los días'], en: 'Yes, I cook every day.', trap: { es: ['cocina'] } },
      { mode: 'build',  bot: '¡Wow! And your friends? ¿Vienen también?',
        botEn: 'Wow! And your friends? Are they coming too?',
        es: ['Mis amigos trabajan mucho'], en: 'My friends work a lot.', trap: { es: ['trabajamos'] } },
      { mode: 'listen', bot: 'Ah, ok, otro día 😅 Ojo: mi mamá no habla inglés.',
        botEn: "Ah, OK, another day 😅 Heads up: my mom doesn't speak English.",
        es: ['Aprendo español'], en: "I'm learning Spanish." },
      { mode: 'listen', bot: '¡Perfecto! Mi mamá lee mucho 📚 ¿Tú lees?',
        botEn: 'Perfect! My mom reads a lot 📚 Do you read?',
        es: ['Sí, leo mucho'], en: 'Yes, I read a lot.', trap: { en: ['reads'] } },
      { mode: 'listen', bot: 'After lunch, ¿escuchamos música o miramos la tele? 🎶📺',
        botEn: 'After lunch, do we listen to music or watch TV? 🎶📺',
        es: ['Escuchamos música'], en: 'We listen to music.', trap: { en: ['watch'] } },
      { mode: 'say',    bot: '¡Va! Mi casa está cerca del parque. Do you take the bus?',
        botEn: 'Cool! My house is near the park. Do you take the bus?',
        es: ['No, camino mucho', 'Camino mucho'], en: 'No, I walk a lot.' },
      { mode: 'say',    bot: '¡Bravo! 💪 We eat at 7, ¿ok?',
        botEn: 'Bravo! 💪 We eat at 7, OK?',
        es: ['Trabajo a las 7', 'Trabajo a las siete'], en: 'I work at 7.' },
      { mode: 'say',    bot: 'Oh no 😅 Entonces comemos a las 9. ¿Bebes café? Mi mamá hace un café increíble ☕',
        botEn: 'Oh no 😅 Then we eat at 9. Do you drink coffee? My mom makes amazing coffee ☕',
        es: ['Sí, bebo café', 'Sí, tomo café', 'Bebo café', 'Tomo café'], en: 'Yes, I drink coffee.' }
    ],
    outro: '¡Eso! 🎉 Sábado a las 9: tacos, música y café. ¡Nos vemos!',
    outroEn: "That's it! 🎉 Saturday at 9: tacos, music and coffee. See you!"
  };
  // Parada 2 · Lectura (14): sigue la plática del Chat (la cena del sábado en casa de Israel).
  // Historia en español con los 10 verbos -er; pregunta y opciones en inglés (Israel, 10-dic-2026).
  B['er-1-lectura'] = {
    game: 'lectura', title: "Dinner at Israel's house", by: 'Israel tells you 👨🏽', mode: 'readListen',
    paragraphs: [
      { lines: [{ es: 'El sábado comemos en mi casa a las 9.' }, { es: 'Mi mamá cocina la cena.' }, { es: 'Mis amigos no comen con nosotros: trabajan mucho.' }],
        q: { ask: "Why don't Israel's friends come?", options: ['They work a lot.', "They're traveling to Mexico.", "They don't eat tacos."], hint: [2] } },
      { lines: [{ es: 'Mi mamá no habla inglés.' }, { es: 'Habla español y lee mucho.' }, { es: 'Tú aprendes español.' }, { es: 'Mi mamá habla y tú comprendes y respondes en español.' }],
        q: { ask: "What language does Israel's mom speak?", options: ['Only Spanish', 'English and Spanish', 'Only English'], hint: [0, 1] } },
      { lines: [{ es: 'Comemos tacos y pan.' }, { es: 'Mi mamá vende tacos.' }, { es: 'Tú bebes agua.' }, { es: 'Mi mamá y yo tomamos café.' }],
        q: { ask: "What does Israel's mom sell?", options: ['Tacos', 'Coffee', 'Bread'], hint: [1] } },
      { lines: [{ es: 'A las 10 escuchamos música.' }, { es: 'Yo corro en casa y... ¡rompo la tele!' }, { es: 'Mi mamá no lo cree.' }],
        q: { ask: 'What happens to the TV?', options: ['Israel runs in the house and breaks it.', "Israel's mom sells it.", 'Your friends break it.'], hint: [1] } },
      { lines: [{ es: 'Ya no miramos la tele, pero hablamos mucho.' }, { es: '¡Y tú hablas español con mi mamá!' }],
        q: { ask: "What's a good title for this story?", options: ["Saturday dinner at Israel's house", 'A trip to Mexico', "Israel's new TV"], hint: [] } }
    ]
  };

  // ── En clase (presencial, sábado 12-dic-2026, Israel) ──────────────────────────────────────────
  // ¿Te la sabes? de clase (es/te-la-sabes-clase.html?id=hg-clase-1): Israel proyecta y marca; ellas
  // contestan en voz alta EN ESPAÑOL. Formato como te-la-sabes-bancos.js, al revés:
  //   telasabes-clase: { game: 'telasabes-clase', title, rounds: [{ name, emoji, items: [{ type, a, es, q, hint?, secs?, label? }] }] }
  //   a = el ESPAÑOL que se dice · es = su inglés (sale al revelar) · type es/gap/conj/story/with/clue.
  // Repaso de lo visto: 22 verbos (-ar y -er), los complementos y las conjugaciones. Gramática al final.
  const T = (type, a, es, q, extra = {}) => ({ type, a, es, q, ...extra });
  B['hg-clase-1'] = {
    game: 'telasabes-clase', title: 'Holy Guac · -ar y -er',
    rounds: [
      { name: 'Verbs', emoji: '🏃🏽', items: [
        T('es', 'cocinar', 'to cook', 'to cook 👩‍🍳'),
        T('clue', 'leer', 'to read', '📖'),
        T('es', 'vender', 'to sell', 'to sell'),
        T('clue', 'correr', 'to run', '🏃🏽'),
        T('es', 'pagar', 'to pay', 'to pay 💳'),
        T('story', 'romper', 'to break', 'Your glass falls on the floor 🥛💥. Now it is in a lot of little pieces. What verb is it?'),
        T('es', 'comprender', 'to understand', 'to understand'),
        T('es', 'viajar', 'to travel', 'to travel ✈️')
      ] },
      { name: 'Complements', emoji: '🧩', items: [
        T('clue', 'la tele', 'TV', '📺'),
        T('es', 'con tarjeta', 'with card', 'with card 💳'),
        T('es', 'la cena', 'dinner', 'dinner 🍽️'),
        T('es', 'en casa', 'at home', 'at home 🏠'),
        T('es', 'a las 7', 'at 7', 'at 7 🕖'),
        T('es', 'con mis amigos', 'with my friends', 'with my friends 👯')
      ] },
      { name: 'What verb goes with…?', emoji: '🔗', items: [
        T('with', 'mirar', 'to watch', 'la tele'),
        T('with', 'pagar', 'to pay', 'con tarjeta'),
        T('with', 'viajar', 'to travel', 'a México'),
        T('with', 'escuchar', 'to listen', 'música')
      ] },
      { name: 'Who does it?', emoji: '👥', items: [
        T('conj', 'Bebemos agua.', 'We drink water.', 'We drink agua.'),
        T('conj', 'Cocino la cena.', 'I cook dinner.', 'I cook la cena.'),
        T('conj', 'Mis amigos leen mucho.', 'My friends read a lot.', 'My friends read mucho.'),
        T('conj', 'Pagas con tarjeta.', 'You pay with card.', 'You pay con tarjeta.', { hint: '(tú)' }),
        T('conj', 'Mi mamá trabaja en casa.', 'My mom works at home.', 'My mom works en casa.'),
        T('conj', 'Venden pan.', 'They sell bread.', 'They sell pan.'),
        T('conj', 'Aprendemos español.', 'We learn Spanish.', 'We learn español.'),
        T('conj', 'Usted habla inglés.', 'You speak English.', 'You speak inglés.', { hint: '(usted)' })
      ] }
    ]
  };

  // Holy Cow · estar + -ando / -iendo (tema nuevo del 12-dic, después del mini-review de Israel en clase).
  // Trampa = la misma palabra mal terminada (cocinendo, leiendo…) o estar con otra persona.
  // creer no entra en frase («estar creyendo» casi no se usa): leyendo/creyendo se ven en la explicación.
  B['estar-1-holycow'] = {
    game: 'holycow', title: 'Estar + -ando / -iendo', play: 10, seconds: 0,
    phrases: [
      { en: "I'm cooking.",                      es: 'Estoy cocinando',                     trap: 'cocinendo' },
      { en: "We're eating.",                     es: 'Estamos comiendo',                    trap: 'comiando' },
      { en: "She's reading.",                    es: 'Está leyendo',                        trap: 'leiendo' },
      { en: "They're working.",                  es: 'Están trabajando',                    trap: 'trabajiendo' },
      { en: "You're studying Spanish. (tú)",     es: 'Estás estudiando español',            trap: 'estudiendo' },
      { en: "I'm drinking coffee.",              es: 'Estoy bebiendo café',                 trap: 'bebando' },
      { en: 'My mom is watching TV.',            es: 'Mi mamá está mirando la tele',        trap: 'están' },
      { en: "We're listening to music.",         es: 'Estamos escuchando música',           trap: 'Estoy' },
      { en: 'My friends are learning Spanish.',  es: 'Mis amigos están aprendiendo español', trap: 'aprendando' },
      { en: "I'm walking with my friends.",      es: 'Estoy caminando con mis amigos',      trap: 'caminiendo' },
      { en: "I'm traveling to Mexico.",          es: 'Estoy viajando a México',             trap: 'viajiendo' },
      { en: "They're cooking dinner.",           es: 'Están cocinando la cena',             trap: 'Está' }
    ]
  };

  // Spell · presente simple o estar + -ando / -iendo (después del Holy Cow, 12-dic, aprobado por Israel).
  // En pares: la misma idea en presente y luego con estar, para que se fijen en I cook vs I'm cooking.
  // Se juegan 10 de 16 al azar en este orden; 1ª mitad traducir y 2ª dictado.
  B['hg-clase-spell'] = {
    game: 'spell', title: 'Presente o estar + -ando', play: 10, mix: 'blocks',
    exercises: [
      { phrase: '[Cocino la cena]',                      spanish: 'I cook dinner.',                     emoji: '🍲' },
      { phrase: '[Estoy cocinando la cena]',             spanish: "I'm cooking dinner.",                emoji: '👩‍🍳' },
      { phrase: '[Bebemos café]',                        spanish: 'We drink coffee.',                   emoji: '☕' },
      { phrase: '[Estamos bebiendo café]',               spanish: "We're drinking coffee.",             emoji: '☕' },
      { phrase: '[Mi mamá mira la tele]',                spanish: 'My mom watches TV.',                 emoji: '📺' },
      { phrase: '[Mi mamá está mirando la tele]',        spanish: 'My mom is watching TV.',             emoji: '📺' },
      { phrase: '[Estudias español todos los días]',     spanish: 'You study Spanish every day. (tú)',  emoji: '📅' },
      { phrase: '[Estás estudiando español]',            spanish: "You're studying Spanish. (tú)",      emoji: '📚' },
      { phrase: '[Leen mucho]',                          spanish: 'They read a lot.',                   emoji: '📖' },
      { phrase: '[Están leyendo]',                       spanish: "They're reading.",                   emoji: '📖' },
      { phrase: '[Trabajo en casa]',                     spanish: 'I work at home.',                    emoji: '🏠' },
      { phrase: '[Estoy trabajando en casa]',            spanish: "I'm working at home.",               emoji: '💻' },
      { phrase: '[Mis amigos aprenden español]',         spanish: 'My friends learn Spanish.',          emoji: '👯' },
      { phrase: '[Mis amigos están aprendiendo español]', spanish: 'My friends are learning Spanish.',  emoji: '👯' },
      { phrase: '[Habla inglés]',                        spanish: 'You speak English. (usted)',         emoji: '🗣️' },
      { phrase: '[Está hablando inglés]',                spanish: "You're speaking English. (usted)",   emoji: '🗣️' }
    ]
  };

  // ── En clase (presencial, sábado 19-dic-2026, Israel) ──────────────────────────────────────────
  // ¿Te la sabes? de clase 2: repaso de lo que ya jugaron (22 verbos -ar/-er, conjugación, estar + -ando)
  // + las palabras WH (las del pizarrón del 12-dic + ¿Cómo? y ¿Por qué?, que pide la historia navideña).
  B['hg-clase-2'] = {
    game: 'telasabes-clase', title: 'Holy Guac · repaso + WH',
    rounds: [
      { name: 'Verbs', emoji: '🏃🏽', items: [
        T('es',    'hablar',     'to speak',      'to speak 🗣️'),
        T('clue',  'comer',      'to eat',        '🍽️'),
        T('es',    'necesitar',  'to need',       'to need'),
        T('clue',  'escuchar',   'to listen',     '🎧'),
        T('es',    'aprender',   'to learn',      'to learn'),
        T('story', 'vender',     'to sell',       'You have a bakery 🥖. People give you money and you give them bread. What verb is it?'),
        T('clue',  'caminar',    'to walk',       '🚶🏽'),
        T('es',    'responder',  'to answer',     'to answer')
      ] },
      { name: 'Who does it?', emoji: '👥', items: [
        T('conj', 'Comemos pan.',            'We eat bread.',              'We eat pan.'),
        T('conj', 'Escuchas música.',        'You listen to music.',       'You listen to música.', { hint: '(tú)' }),
        T('conj', 'Mi mamá lee mucho.',      'My mom reads a lot.',        'My mom reads mucho.'),
        T('conj', 'Trabajan en casa.',       'They work at home.',         'They work en casa.'),
        T('conj', 'Necesito café.',          'I need coffee.',             'I need café.'),
        T('conj', 'Ustedes hablan español.', 'You speak Spanish.',         'You speak español.', { hint: '(ustedes)' })
      ] },
      { name: 'Right now · estar + -ando', emoji: '⏳', items: [
        T('conj', 'Estoy comiendo.',             "I'm eating.",               "I'm eating."),
        T('conj', 'Estamos trabajando.',         "We're working.",            "We're working."),
        T('conj', 'Está leyendo.',               "She's reading.",            "She's reading."),
        T('conj', 'Están mirando la tele.',      "They're watching TV.",      "They're watching la tele."),
        T('conj', 'Estás escuchando música.',    "You're listening to music.", "You're listening to música.", { hint: '(tú)' }),
        T('gap',  'bebiendo',                    "I'm drinking coffee.",      'Estoy ____ café. (beber)')
      ] },
      { name: 'WH words', emoji: '❓', items: [
        T('es',  '¿Dónde?',      'Where?',       'Where? 📍'),
        T('es',  '¿Cuándo?',     'When?',        'When? 📅'),
        T('es',  '¿A qué hora?', 'What time?',   'What time? 🕖'),
        T('es',  '¿Con quién?',  'With whom?',   'With who? 👯'),
        T('es',  '¿Cómo?',       'How?',         'How? 🤷🏽'),
        T('es',  '¿Por qué?',    'Why?',         'Why? 🤔'),
        T('gap', '¿Dónde?',      'Where do you work? — At home.',      '¿____ trabajas? — En casa. 🏠'),
        T('gap', '¿A qué hora?', 'What time do you eat? — At 7.',      '¿____ comes? — A las 7. 🕖'),
        T('gap', '¿Con quién?',  'Who do you travel with? — With my friends.', '¿____ viajas? — Con mis amigos. 👯'),
        T('gap', '¿Cómo?',       'How do you pay? — With card.',       '¿____ pagas? — Con tarjeta. 💳')
      ] },
      { name: 'Ask the question', emoji: '🙋🏽', items: [
        T('conj', '¿Dónde trabajas?',          'Where do you work?',          'Where do you work?',        { hint: '(tú)' }),
        T('conj', '¿Qué comes?',               'What do you eat?',            'What do you eat?',          { hint: '(tú)' }),
        T('conj', '¿Quién habla inglés?',      'Who speaks English?',         'Who speaks English?'),
        T('conj', '¿Con quién viajas?',        'Who do you travel with?',     'Who do you travel with?',   { hint: '(tú)' }),
        T('conj', '¿Por qué estudias español?', 'Why do you study Spanish?',  'Why do you study Spanish?', { hint: '(tú)' })
      ] }
    ]
  };

  // Historia de clase (es/historia-clase.html?id=hg-navidad): Israel proyecta y la lee en voz alta; el párrafo
  // se queda arriba y abajo van sus preguntas WH en español. ⭐ = respuesta corta (A1, sale tal cual del texto)
  // · ⭐⭐ = oración completa (A2). Solo los 22 verbos -ar/-er + estar; lo navideño nuevo va con su emoji.
  //   historia-clase: { game: 'historia-clase', title, paragraphs: [{ emoji, es: [], en: [], qs: [{ q, en, short, full }] }], talk: [{ q, en }] }
  B['hg-navidad'] = {
    game: 'historia-clase', title: 'La Navidad de Israel', titleEn: "Israel's Christmas",
    paragraphs: [
      { emoji: '🎄✈️',
        es: ['Es diciembre.', 'Israel viaja a Monterrey para la Navidad.', 'Viaja a Monterrey porque su mamá está ahí.'],
        en: ["It's December.", 'Israel travels to Monterrey for Christmas.', 'He travels to Monterrey because his mom is there.'],
        qs: [
          { q: '¿Adónde viaja Israel?',  en: 'Where does Israel travel to?', short: 'A Monterrey.',      full: 'Israel viaja a Monterrey.' },
          { q: '¿Cuándo viaja?',         en: 'When does he travel?',         short: 'En diciembre.',     full: 'Viaja en diciembre, para la Navidad.' },
          { q: '¿Por qué viaja a Monterrey?', en: 'Why does he travel to Monterrey?', short: 'Por su mamá.', full: 'Porque su mamá está ahí.' }
        ] },
      { emoji: '🫔🛒',
        es: ['El 24 de diciembre, su mamá cocina tamales.', 'Israel compra pan y café.', 'Paga con tarjeta.'],
        en: ['On December 24th, his mom cooks tamales.', 'Israel buys bread and coffee.', 'He pays with card.'],
        qs: [
          { q: '¿Qué cocina su mamá?',  en: 'What does his mom cook?',  short: 'Tamales.',             full: 'Su mamá cocina tamales.' },
          { q: '¿Cuándo cocina?',       en: 'When does she cook?',      short: 'El 24 de diciembre.',  full: 'Cocina el 24 de diciembre.' },
          { q: '¿Qué compra Israel?',   en: 'What does Israel buy?',    short: 'Pan y café.',          full: 'Israel compra pan y café.' },
          { q: '¿Cómo paga?',           en: 'How does he pay?',         short: 'Con tarjeta.',         full: 'Paga con tarjeta.' }
        ] },
      { emoji: '🍽️🍹',
        es: ['A las 7, la familia come tamales.', 'Todos beben ponche.', 'El ponche es de frutas. ¡Mmm!'],
        en: ['At 7, the family eats tamales.', 'Everyone drinks ponche.', 'Ponche is made of fruit. Mmm!'],
        qs: [
          { q: '¿A qué hora come la familia?', en: 'What time does the family eat?', short: 'A las 7.',  full: 'La familia come a las 7.' },
          { q: '¿Qué come la familia?',        en: 'What does the family eat?',      short: 'Tamales.',  full: 'La familia come tamales.' },
          { q: '¿Qué beben?',                  en: 'What do they drink?',            short: 'Ponche.',   full: 'Todos beben ponche.' }
        ] },
      { emoji: '🎶📺',
        es: ['Después, escuchan música y hablan mucho.', 'Pero su papá no habla:', 'está mirando el fútbol en la tele.'],
        en: ['After that, they listen to music and talk a lot.', "But his dad doesn't talk:", "he's watching soccer on TV."],
        qs: [
          { q: '¿Qué escuchan?',                en: 'What do they listen to?',     short: 'Música.',         full: 'Escuchan música.' },
          { q: '¿Quién no habla?',              en: "Who doesn't talk?",           short: 'Su papá.',        full: 'Su papá no habla.' },
          { q: '¿Por qué no habla su papá?',    en: "Why doesn't his dad talk?",   short: 'Por el fútbol.',  full: 'Porque está mirando el fútbol en la tele.' }
        ] },
      { emoji: '🪅🍬',
        es: ['A las 12, los niños rompen la piñata.', '¡Israel corre por los dulces!', '¡Feliz Navidad!'],
        en: ['At 12, the kids break the piñata.', 'Israel runs for the candy!', 'Merry Christmas!'],
        qs: [
          { q: '¿Quiénes rompen la piñata?',  en: 'Who breaks the piñata?',  short: 'Los niños.',  full: 'Los niños rompen la piñata.' },
          { q: '¿A qué hora?',                en: 'What time?',              short: 'A las 12.',   full: 'Rompen la piñata a las 12.' },
          { q: '¿Quién corre por los dulces?', en: 'Who runs for the candy?', short: 'Israel. 😂', full: 'Israel corre por los dulces.' }
        ] }
    ],
    talk: [
      { q: '¿Y tú? ¿Adónde viajas en Navidad?',   en: 'And you? Where do you travel for Christmas?' },
      { q: '¿Qué comes en Navidad?',              en: 'What do you eat at Christmas?' },
      { q: '¿Qué bebes?',                         en: 'What do you drink?' },
      { q: '¿Con quién estás en Navidad?',        en: 'Who are you with at Christmas?' },
      { q: '¿A qué hora comen?',                  en: 'What time do you (all) eat?' }
    ]
  };
})();
