// ============================================================
// PERIPLO — Comparación de respuestas escritas (fuente única de verdad)
// ------------------------------------------------------------
// Mismo patrón que periplo-ai.js / periplo-curriculum.js: se carga con
// <script src> y expone window.PERIPLO_GRAMMAR.
//
// Existe porque este par de funciones tiene que vivir EN UN SOLO LUGAR:
//   · El DASHBOARD las usa para expandir la lista de respuestas aceptadas.
//   · El RENDERER las usa para decidir si el alumno acertó.
// Si las dos copias se desfasan, el alumno escribe bien y el juego se lo
// rechaza. Ese bug es invisible en code review y carísimo en clase.
//
// Lo consumen: fortress.html · dashboard-fortress.html
//              darts.html   · dashboard-darts.html
//
// Edita SOLO este archivo. No vuelvas a escribir estas reglas dentro de
// un dashboard o un renderer.
// ============================================================
window.PERIPLO_GRAMMAR = (function () {

    // ── Normalización ────────────────────────────────────────────────
    // Se compara sin puntuación, sin apóstrofes y en minúsculas: lo que se
    // evalúa es la estructura gramatical, no que el teclado del celular
    // ponga la comilla curva. "wasn't" · "wasnt" · "Wasn't." cuentan igual.
    //
    // OJO con quitar el apóstrofe: es justo lo que obliga a que la lista de
    // aceptadas traiga la forma larga Y la corta ("was not" ≠ "wasnt" aun
    // después de normalizar). De eso se encarga expandContractions.
    //
    // Teclado en español (Israel, 3-dic-2026): el acento suelto (´ o `) está a la
    // vista donde el gringo tiene el apóstrofe, y muchos alumnos no saben cambiar
    // el idioma del teclado. "can´t" y "can`t" son intentos de apóstrofe: cuentan igual.
    const normalize = (s) => (s || '')
        .toLowerCase()
        .replace(/[‘’ʼ´`]/g, "'")
        .replace(/[.,;:!?¡¿"“”()]/g, '')
        .replace(/'/g, '')
        .replace(/\s+/g, ' ')
        .trim();

    // ── Slang de todos los días: wanna · gotta · gonna (Israel, 25-nov-2026) ──
    // Muy informal, pero es el inglés de la calle: si el primo que sí sabe le
    // escribe "I wanna eat", la app no puede decir que está mal. Se resuelve del
    // lado del ALUMNO: su respuesta se traduce a la forma larga y esa se compara
    // con la lista, así que no hace falta anotar slang en ningún banco. La forma
    // larga sigue pidiendo la gramática: "he wanna go" → "he want to go" (falta
    // la -s) y "I gonna go" → "I going to go" (falta am) no pasan.
    // Ya normalizado (sin apóstrofes): "I've gotta" llega como "ive gotta".
    // Solo estos tres por ahora; si se agregan más, van aquí.
    const SLANG = [
        [/\b(i|you|we|they)ve gotta\b/, ['$1 have to', '$1 have got to']],
        [/\b(he|she|it)s gotta\b/,      ['$1 has to', '$1 has got to']],
        [/\bgotta\b/,                   ['have to', 'has to', 'got to', 'have got to']],
        [/\bwanna\b/,                   ['want to', 'want a']],
        [/\bgonna\b/,                   ['going to']],
    ];
    const slangForms = (norm) => {
        let forms = [norm];
        SLANG.forEach(([re, reps]) => {
            const g = new RegExp(re.source, 'g');
            forms = forms.flatMap(f => re.test(f) ? reps.map(r => f.replace(g, r)) : [f]);
        });
        return [...new Set(forms)].slice(0, 48);
    };

    // ¿La respuesta del alumno está en la lista de aceptadas?
    const matches = (accepted, input) => {
        const target = normalize(input);
        if (!target) return false;
        const forms = slangForms(target);
        return (accepted || []).some(a => forms.includes(normalize(a)));
    };

    // ── Expansión de contracciones ───────────────────────────────────
    // Solo pares donde la contracción SIEMPRE es válida (negativos, be,
    // will, modal + have). A propósito NO se expande "I have" → "I've" ni
    // "he has" → "he's": esas solo valen como auxiliar, y meterlas haría
    // que el juego aceptara "I've a car".
    const CONTRACTIONS = [
        ['is not', "isn't"], ['are not', "aren't"], ['was not', "wasn't"], ['were not', "weren't"],
        ['do not', "don't"], ['does not', "doesn't"], ['did not', "didn't"],
        ['have not', "haven't"], ['has not', "hasn't"], ['had not', "hadn't"],
        ['will not', "won't"], ['cannot', "can't"], ['can not', "can't"],
        ['could not', "couldn't"], ['would not', "wouldn't"], ['should not', "shouldn't"],
        ['must not', "mustn't"], ['might not', "mightn't"],
        ['i am', "i'm"], ['you are', "you're"], ['he is', "he's"], ['she is', "she's"],
        ['it is', "it's"], ['we are', "we're"], ['they are', "they're"], ['there is', "there's"],
        ['i will', "i'll"], ['you will', "you'll"], ['he will', "he'll"], ['she will', "she'll"],
        ['it will', "it'll"], ['we will', "we'll"], ['they will', "they'll"],
        ['would have', "would've"], ['could have', "could've"],
        ['should have', "should've"], ['might have', "might've"],
    ];
    // Pronombre + would → 'd. Van en UNA sola dirección: "I would buy" siempre
    // se puede decir "I'd buy", pero "I'd" también es "I had" ("I'd gone"), así
    // que de la contraída NO se regresa a la larga — saldría "I would gone".
    const CONTRACTIONS_ONE_WAY = [
        ['i would', "i'd"], ['you would', "you'd"], ['he would', "he'd"], ['she would', "she'd"],
        ['it would', "it'd"], ['we would', "we'd"], ['they would', "they'd"],
    ];

    // Respeta la capitalización de la primera letra al sustituir.
    const swapCase = (src, out) => (/^[A-Z]/.test(src) ? out.charAt(0).toUpperCase() + out.slice(1) : out);

    // ── Contracción AFIRMATIVA al final de la oración: no existe ────────
    // "Are they staying at a resort?" → "They're." NO es inglés real. Un
    // auxiliar/be POSITIVO contraído no puede ser la última palabra — se
    // necesita la forma completa ("They are."). Es la regla de las respuestas
    // cortas ("Yes, I am." nunca "Yes, I'm.") pero aplica a cualquier oración,
    // no solo a "Yes,"/"No,". Los NEGATIVOS no tienen este problema: "They
    // aren't." sí es una oración correcta y se queda fuera de esta lista.
    const NO_SENTENCE_FINAL = new Set([
        "i'm", "you're", "he's", "she's", "it's", "we're", "they're", "there's",
        "i'll", "you'll", "he'll", "she'll", "it'll", "we'll", "they'll",
        "would've", "could've", "should've", "might've",
        "i'd", "you'd", "he'd", "she'd", "it'd", "we'd", "they'd",
    ]);

    // Recibe la lista de respuestas aceptadas y devuelve la misma lista con
    // las formas contraída y completa de cada una, sin duplicados.
    const expandContractions = (list) => {
        const out = [];
        const seen = new Set();
        const push = (s) => {
            const t = (s || '').trim();
            const k = t.toLowerCase().replace(/[’‘]/g, "'");
            if (t && !seen.has(k)) { seen.add(k); out.push(t); }
        };
        (list || []).forEach(orig => {
            push(orig);
            [...CONTRACTIONS, ...CONTRACTIONS_ONE_WAY].forEach(([long, short]) => {
                const oneWay = CONTRACTIONS_ONE_WAY.some(p => p[0] === long);
                // larga → contraída (salvo que la contracción quede colgada al final)
                const reLong = new RegExp('\\b' + long.replace(/ /g, '\\s+') + '\\b', 'i');
                const m = reLong.exec(orig);
                if (m) {
                    const tailAfter = orig.slice(m.index + m[0].length).replace(/[.,;:!?¡¿"“”()\s]/g, '');
                    const sentenceFinal = tailAfter === '';
                    if (!(sentenceFinal && NO_SENTENCE_FINAL.has(short))) {
                        const reLongG = new RegExp('\\b' + long.replace(/ /g, '\\s+') + '\\b', 'gi');
                        push(orig.replace(reLongG, mm => swapCase(mm, short)));
                    }
                }
                // contraída → larga
                if (oneWay) return;
                const reShort = new RegExp('\\b' + short.replace("'", "['’]") + '\\b', 'gi');
                if (reShort.test(orig)) push(orig.replace(reShort, m => swapCase(m, long)));
            });
        });
        return out;
    };

    // ══════════════════════════════════════════════════════════════════
    // TYPOS — "pusiste wjen, querías when"
    // ══════════════════════════════════════════════════════════════════
    // Corre SOLO cuando matches() ya dijo que no. Responde si el fallo fue un
    // error de dedo (el alumno sabía la respuesta) para que el juego no le
    // cobre el intento. Devuelve null o { kind, typed, meant, message }.
    //
    // Es un typo solo si se cumplen TODAS:
    //   1. Lo único distinto de una aceptada es UNA palabra (o un espacio).
    //   2. La diferencia es UN movimiento de dedo: tecla vecina, letra comida,
    //      letra de más junto a su vecina, dos letras cruzadas.
    //   3. Lo que tecleó NO es una palabra real. "work" por "works" o "then"
    //      por "when" son errores de gramática/vocabulario, no de dedo. Para
    //      esto hace falta window.PERIPLO_WORDS_EN (periplo-words-en.js); sin
    //      él no se perdona nada — ante la duda, cuenta como fallo.
    //   4. No es un error de ORTOGRAFÍA DE GRAMÁTICA, que es temario y se
    //      cobra: consonante doble antes de sufijo (stoped, comming, biger,
    //      realy), la "e" antes de sufijo (makeing, watchs) y la última letra
    //      cuando es s/d (studies↔studied). y↔i (studyed) no hace falta
    //      cuidarlo: no son teclas vecinas.
    //
    // La palabra correcta sale de la lista de aceptadas, nunca del diccionario:
    // por eso funciona con palabras raras ("decetpion" → "deception").
    const KB_ROWS = ['qwertyuiop', 'asdfghjklñ', 'zxcvbnm'];
    const KB_NEAR = (() => {
        const near = {};
        KB_ROWS.forEach((row, r) => [...row].forEach((ch, i) => {
            const s = new Set();
            const up = KB_ROWS[r - 1], down = KB_ROWS[r + 1];
            [row[i - 1], row[i + 1]].forEach(c => c && s.add(c));
            if (up)   [up[i], up[i + 1]].forEach(c => c && s.add(c));      // filas escalonadas:
            if (down) [down[i - 1], down[i]].forEach(c => c && s.add(c));  // h → y u · b n
            near[ch] = s;
        }));
        return near;
    })();
    const isNear = (a, b) => !!(a && b && KB_NEAR[a] && KB_NEAR[a].has(b));

    // Lo que viene DESPUÉS del error. Si es un sufijo, el error es de la regla
    // de ortografía de ese sufijo, no del dedo.
    const DOUBLE_TAILS = ['ing', 'ed', 'er', 'est', 'en', 'y', 'ly'];
    const E_TAILS      = ['ing', 'ed', 'er', 'est', 's', 'd', 'ly'];

    // Una sola edición entre dos palabras, o null.
    const singleEdit = (a, b) => {
        if (a === b) return null;
        if (a.length === b.length) {
            const d = [];
            for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) d.push(i);
            if (d.length === 1) return { kind: 'sub', pos: d[0], got: a[d[0]], want: b[d[0]] };
            if (d.length === 2 && d[1] === d[0] + 1 && a[d[0]] === b[d[1]] && a[d[1]] === b[d[0]])
                return { kind: 'swap', pos: d[0] };
            return null;
        }
        if (Math.abs(a.length - b.length) !== 1) return null;
        const long = a.length > b.length ? a : b, short = a.length > b.length ? b : a;
        let i = 0;
        while (i < short.length && short[i] === long[i]) i++;
        if (long.slice(i + 1) !== short.slice(i)) return null;
        return a.length > b.length ? { kind: 'extra', pos: i, letter: a[i] } : { kind: 'missing', pos: i, letter: b[i] };
    };

    // ¿Esa edición es de dedo? typed = lo que escribió · meant = la correcta.
    const fingerSlip = (typed, meant) => {
        const e = singleEdit(typed, meant);
        if (!e) return null;
        // "fo"/"of", "si"/"is": demasiado corto para saber. Solo se perdona la tecla
        // vecina ("im"/"un" por "in", 19-nov), y nunca si cae en otra palabra de gramática.
        if (meant.length < 3 && !(e.kind === 'sub' && isNear(e.got, e.want) && !CONFUSABLES.has(typed))) return null;
        const last = meant.length - 1;
        if (e.kind === 'sub') {
            if (!isNear(e.got, e.want)) return null;
            if (e.pos === last && /[sd]/.test(e.got + e.want)) return null;
        }
        if (e.kind === 'missing') {
            const after = meant.slice(e.pos + 1);
            const doubled = meant[e.pos - 1] === e.letter || meant[e.pos + 1] === e.letter;
            if (doubled && DOUBLE_TAILS.includes(after.replace(new RegExp('^' + e.letter), ''))) return null;
            if (e.letter === 'e' && E_TAILS.includes(after)) return null;
            if (e.pos === last && /[sd]/.test(e.letter)) return null;
        }
        if (e.kind === 'extra') {
            const after = meant.slice(e.pos);
            const doubled = typed[e.pos - 1] === e.letter || typed[e.pos + 1] === e.letter;
            if (!doubled && !isNear(e.letter, typed[e.pos - 1]) && !isNear(e.letter, typed[e.pos + 1])) return null;
            if (doubled && DOUBLE_TAILS.includes(after.replace(new RegExp('^' + e.letter), ''))) return null;
            if (e.letter === 'e' && E_TAILS.includes(after)) return null;
            if (e.pos === meant.length && /[sd]/.test(e.letter)) return null;
            e.doubled = doubled;
        }
        return e;
    };

    // Palabras que se ESCOGEN por gramática: teclear una de ellas en lugar de otra
    // nunca se perdona como dedo, aunque las teclas estén juntas (in/on, an/am…).
    const CONFUSABLES = new Set(('a an the in on at to of off for from by up as or if so no not ' +
        'is am are was were be been do does did has have had can will would could should ' +
        'he she it we you they me my his her him us our its this that than then there their').split(' '));
    // Real-word slip: solo una sustitución por tecla vecina, a mitad o al inicio
    // de la palabra (la -s/-d final la sigue bloqueando la regla de siempre).
    const realWordSlip = (typed, meant) => {
        if (CONFUSABLES.has(typed)) return null;
        const e = singleEdit(typed, meant);
        if (!e || e.kind !== 'sub' || !isNear(e.got, e.want)) return null;
        if (e.pos === meant.length - 1 && /[sd]/.test(e.got + e.want)) return null;
        return e;
    };

    // Las palabras de una oración, normalizadas y con su forma para mostrar
    // ("don't" se compara como "dont" pero se le enseña al alumno con apóstrofe).
    const tokens = (s) => String(s || '').trim().split(/\s+/)
        .map(raw => ({ raw: raw.replace(/^[^A-Za-zÀ-ÿ']+|[^A-Za-zÀ-ÿ']+$/g, ''), norm: normalize(raw) }))
        .filter(t => t.norm);

    const typoMessage = (e, typed, meant) => {
        const q = (w) => '"' + w + '"';
        switch (e.kind) {
            case 'sub':     return `Escribiste ${q(typed)}: la ${e.got} está junto a la ${e.want}. Era ${q(meant)}.`;
            case 'swap':    return `Se te cruzaron dos letras: ${q(typed)} → ${q(meant)}.`;
            case 'missing': return `Te comiste una ${q(e.letter)}: ${q(typed)} → ${q(meant)}.`;
            case 'extra':   return e.doubled
                ? `Se te fue una ${q(e.letter)} de más: ${q(typed)} → ${q(meant)}.`
                : `Se coló una ${q(e.letter)}: ${q(typed)} → ${q(meant)}.`;
            case 'joined':  return `Se te pegaron dos palabras: ${q(typed)} → ${q(meant)}.`;
            case 'split':   return `Se te partió una palabra: ${q(typed)} → ${q(meant)}.`;
        }
        return '';
    };

    // Faltas de ortografía que casi todos cometen porque aprendieron la palabra
    // de oído (Israel, 1-dic-2026: "cementery"). No son de dedo: el aviso explica
    // la palabra en vez de decir "se coló una letra". Como los typos, no cuestan
    // corazón pero hay que corregir. Para agregar una: mal → { ok, why }.
    const KNOWN_MISSPELLINGS = {
        cementery: { ok: 'cemetery', why: 'se escribe sin n. Casi todos la aprendemos de oído como "cementery", pero esa palabra no existe.' },
    };

    // opts.extraWords: texto cuyas palabras cuentan como reales además del
    // diccionario (la oración original de la ronda, p. ej.).
    const typoCheck = (accepted, input, opts) => {
        const DICT = typeof window !== 'undefined' && window.PERIPLO_WORDS_EN;
        if (!DICT) return null;
        const list = (accepted || []).filter(Boolean);
        const got = tokens(input);
        if (!got.length || !list.length) return null;

        // Toda palabra que aparezca en la ronda es real, aunque no esté en el
        // diccionario: así "studies" de otra aceptada nunca pasa por typo.
        const extra = new Set();
        [...list, (opts && opts.extraWords) || ''].forEach(s => tokens(s).forEach(t => extra.add(t.norm)));
        const isReal = (w) => DICT.has(w) || extra.has(w);

        const make = (kind, e, typed, meant) => {
            const ed = { ...(e || {}), kind };
            return { kind, typed, meant, message: typoMessage(ed, typed, meant) };
        };

        for (const t of got) {
            const k = KNOWN_MISSPELLINGS[t.norm];
            if (k && extra.has(k.ok))
                return { kind: 'known', typed: t.raw.toLowerCase(), meant: k.ok,
                    message: `Es "${k.ok}": ${k.why}` };
        }

        for (const a of list) {
            const want = tokens(a);
            const g = got.map(t => t.norm), w = want.map(t => t.norm);

            // Mismo número de palabras: solo UNA puede ser distinta.
            if (g.length === w.length) {
                const diff = [];
                for (let i = 0; i < g.length; i++) if (g[i] !== w[i]) diff.push(i);
                if (diff.length !== 1) continue;
                const k = diff[0];
                if (isReal(g[k])) {
                    // Tecla vecina que cae en otra palabra real ("im" por "in", "un" por
                    // "in", 19-nov): sí es dedo, SALVO que lo tecleado sea de las que se
                    // eligen por gramática (in/on, a/an, is/am…): ahí el error es temario.
                    const e = realWordSlip(g[k], w[k]);
                    if (e) return make(e.kind, e, got[k].raw.toLowerCase(), want[k].raw);
                    continue;
                }
                const e = fingerSlip(g[k], w[k]);
                if (e) return make(e.kind, e, got[k].raw.toLowerCase(), want[k].raw);
                continue;
            }
            // Un espacio comido: "isgoing" por "is going". Si lo pegado es una
            // palabra real ("everyday", "alot", "into") no es typo.
            if (g.length === w.length - 1) {
                for (let k = 0; k < g.length; k++) {
                    if (g[k] === w[k]) continue;
                    if (g[k] === w[k] + w[k + 1] && g.slice(k + 1).join(' ') === w.slice(k + 2).join(' ')
                        && g.slice(0, k).join(' ') === w.slice(0, k).join(' ') && !isReal(g[k]))
                        return make('joined', null, got[k].raw.toLowerCase(), want[k].raw + ' ' + want[k + 1].raw);
                    break;
                }
                continue;
            }
            // Un espacio de más: "wh en" por "when". Si las dos mitades son
            // palabras reales ("some one", "to day") no es typo.
            if (g.length === w.length + 1) {
                for (let k = 0; k < w.length; k++) {
                    if (g[k] === w[k]) continue;
                    if (g[k] + g[k + 1] === w[k] && g.slice(k + 2).join(' ') === w.slice(k + 1).join(' ')
                        && g.slice(0, k).join(' ') === w.slice(0, k).join(' ') && !(isReal(g[k]) && isReal(g[k + 1])))
                        return make('split', null, (got[k].raw + ' ' + got[k + 1].raw).toLowerCase(), want[k].raw);
                    break;
                }
            }
        }
        return null;
    };

    // ══════════════════════════════════════════════════════════════════
    // RAMA ESPAÑOL — comparar lo que teclea un angloparlante
    // ══════════════════════════════════════════════════════════════════
    // NO se puede reusar normalize() de arriba. Dos diferencias de fondo:
    //
    // 1. EL "?" FINAL ES SIGNIFICATIVO. En inglés "Does she work?" y "She
    //    works" se distinguen por las palabras, así que tirar el "?" no hacía
    //    daño. En español la pregunta suele ser SOLO puntuación e intonación:
    //    "Vas al cine." vs "¿Vas al cine?" son las mismas palabras. Si se
    //    tira el "?", el ejercicio de transformar a pregunta se vuelve
    //    imposible de calificar. El "¿" de apertura SÍ se ignora: es lo
    //    primero que se le va a quien viene del teclado inglés, y no es lo
    //    que se está evaluando.
    //
    // 2. LOS ACENTOS SON CONTENIDO, NO ADORNO. "hablé" (pretérito) y "hable"
    //    (subjuntivo) son formas distintas y ambas están en el temario. Pero
    //    exigir el acento en un teclado sin teclas muertas castiga algo que
    //    no es la lección del día. Por eso matchEs devuelve TRES estados y
    //    deja que el juego decida:
    //        'exact'  → escribió con acentos correctos
    //        'accent' → correcto salvo por acentos  (el juego lo da por bueno
    //                   y lo señala, salvo que el banco pida acentos estrictos)
    //        'no'     → incorrecto
    const stripAccents = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '');

    // ── Pronombre sujeto en español — el error que la IA repite ──────────
    // El español mexicano no lleva pronombre sujeto, y en los juegos de
    // traducción menos: "Ella siempre llega a tiempo" le REGALA al alumno en un
    // idioma lo que se le está enseñando en el otro, y de paso mata el ejercicio
    // — con el pronombre puesto, la única respuesta posible es "She…", cuando lo
    // que se quiere es que el alumno descubra que ahí caben he, she y it.
    //
    // La regla está en los prompts, pero al modelo se le escapa seguido, así que
    // se limpia aquí. Nació en holycow y la usan también fortress y quien la
    // necesite: no copiarla a un dashboard.
    //
    // Solo entran los pronombres INEQUÍVOCOS: "él" y "tú" únicamente con acento,
    // porque sin él son artículo ("El perro come") y posesivo ("Tu hermano
    // trabaja") — dos cosas que sí deben quedarse.
    const SUBJ_PRON  = ['yo', 'tú', 'él', 'ella', 'usted', 'nosotros', 'nosotras', 'ellos', 'ellas', 'ustedes'];
    const CONNECTORS = ['porque', 'pero', 'y', 'o', 'cuando', 'si', 'aunque', 'mientras', 'que'];
    const LETTERS    = 'A-Za-zÁÉÍÓÚÜÑáéíóúüñ';

    const fixPronouns = (es) => {
        let s = (es || '').trim();
        if (!s) return s;

        // 1. Al inicio, saltándose "¿" y "¡".
        const m = s.match(new RegExp('^([¿¡\\s]*)([' + LETTERS + ']+)(\\s+)([' + LETTERS + ',]+)'));
        if (m && SUBJ_PRON.includes(m[2].toLowerCase())) {
            // "Él y su hermano trabajan": ahí el pronombre es parte de un sujeto
            // compuesto y quitarlo deja la frase coja. Se respeta.
            const next = m[4].toLowerCase().replace(/,/g, '');
            if (!['y', 'o', 'e', 'u', 'ni'].includes(next) && !m[4].startsWith(',')) {
                s = m[1] + s.slice(m[1].length + m[2].length + m[3].length);
            }
        }
        // 2. Dentro de la subordinada, pegado al conector.
        s = s.replace(new RegExp('\\b(' + CONNECTORS.join('|') + ')\\s+(' + SUBJ_PRON.join('|') + ')\\s+', 'gi'), '$1 ');

        // 3. Al FINAL, que es donde se esconde en las preguntas: "¿A dónde va
        //    él?" · "¿Baila bien ella?". Dos candados, porque no todo pronombre
        //    final es sujeto:
        //      · si el verbo anterior es COPULATIVO, el pronombre es el predicado
        //        y quitarlo rompe la frase — "¿Quién es él?" se queda.
        //      · tienen que quedar 2+ palabras, para no dejar muñones.
        const COPULA = ['es', 'son', 'era', 'eran', 'fue', 'fueron', 'será', 'serán',
                        'sería', 'sos', 'soy', 'somos', 'eres',
                        'está', 'están', 'estaba', 'estaban', 'estuvo', 'estuvieron'];
        const mEnd = s.match(new RegExp('^(.*?)\\s+(' + SUBJ_PRON.join('|') + ')(\\s*[?!.]*)$', 'i'));
        if (mEnd) {
            const before = mEnd[1].replace(/[¿¡]/g, '').trim().split(/\s+/).filter(Boolean);
            const prev   = (before[before.length - 1] || '').toLowerCase().replace(/[.,;:]/g, '');
            if (before.length >= 2 && !COPULA.includes(prev)) s = mEnd[1] + mEnd[3];
        }

        // 3. Recapitaliza: al quitar "Ella" la frase arrancaba en minúscula.
        return s.replace(new RegExp('^([¿¡\\s]*)([a-záéíóúüñ])'), (f, pre, ch) => pre + ch.toUpperCase());
    };
    // La versión corregida, solo si de verdad cambia algo.
    const pronounIssue = (es) => { const f = fixPronouns(es); return f !== (es || '').trim() ? f : null; };

    const normalizeEs = (s, opts) => {
        const o = opts || {};
        let t = (s || '')
            .toLowerCase()
            .replace(/[‘’ʼ]/g, "'")
            .replace(/[.,;:!¡"“”()]/g, '')   // ojo: el "?" NO va aquí
            .replace(/¿/g, '')               // el signo de apertura es opcional
            .replace(/\s+/g, ' ')
            .trim();
        if (!o.keepQuestion) t = t.replace(/\?/g, '').trim();
        else t = t.replace(/\s*\?\s*$/, ' ?').trim();  // normaliza el espacio antes del "?"
        return o.noAccents ? stripAccents(t) : t;
    };

    // Devuelve 'exact' | 'accent' | 'no'.
    const matchEs = (accepted, input, opts) => {
        const o = opts || {};
        const keepQuestion = o.keepQuestion !== false;   // por defecto SÍ importa
        const list = (accepted || []).filter(Boolean);
        const target = normalizeEs(input, { keepQuestion });
        if (!target) return 'no';
        if (list.some(a => normalizeEs(a, { keepQuestion }) === target)) return 'exact';
        if (o.strictAccents) return 'no';
        const loose = normalizeEs(input, { keepQuestion, noAccents: true });
        if (list.some(a => normalizeEs(a, { keepQuestion, noAccents: true }) === loose)) return 'accent';
        return 'no';
    };

    // El español casi no tiene contracciones: solo "a el"→"al" y "de el"→"del".
    // La red de seguridad real de esta rama es otra — que la lista de aceptadas
    // traiga las variantes de tú/usted/ustedes, y eso lo escribe la IA, no una
    // regla mecánica. Por eso expandEs es corto a propósito.
    const ES_CONTRACTIONS = [['a el', 'al'], ['de el', 'del']];

    const expandEs = (list) => {
        const out = [];
        const seen = new Set();
        const push = (s) => {
            const t = (s || '').trim();
            const k = stripAccents(t.toLowerCase());
            if (t && !seen.has(k)) { seen.add(k); out.push(t); }
        };
        (list || []).forEach(orig => {
            push(orig);
            ES_CONTRACTIONS.forEach(([long, short]) => {
                const reLong = new RegExp('\\b' + long.replace(/ /g, '\\s+') + '\\b', 'gi');
                if (reLong.test(orig)) push(orig.replace(reLong, m => swapCase(m, short)));
                const reShort = new RegExp('\\b' + short + '\\b', 'gi');
                if (reShort.test(orig)) push(orig.replace(reShort, m => swapCase(m, long)));
            });
        });
        return out;
    };

    // ══════════════════════════════════════════════════════════════════
    // JUEGOS DE ORDENAR PALABRAS (holycow)
    // ══════════════════════════════════════════════════════════════════
    // Parte una oración en las fichas que el alumno va a tocar. Vive AQUÍ y no
    // en el juego porque el dashboard tiene que enseñar exactamente las mismas
    // fichas que el renderer va a repartir: si las dos copias se desfasan, el
    // teacher aprueba un banco viendo un rompecabezas y el alumno juega otro.
    //
    // La puntuación FINAL no viaja pegada a una ficha: un "?" colgando de una
    // palabra delata cuál va al final, y ordenar es justo lo que se practica.
    // Sale aparte en `tail` para pintarse suelta al cierre de la tira — el "?"
    // y el "!" sí se muestran (decir que es pregunta es estructura, no la
    // respuesta); el punto no aporta nada y se descarta.
    //
    // La puntuación INTERNA sí se queda en su ficha ("Yes," / "don't"): es una
    // pista de estructura legítima, igual que el apóstrofe en el andamio.
    const FINAL_PUNCT = /[.?!]+$/;
    const parseWords = (sentence) => {
        const raw = (sentence || '').trim().split(/\s+/).filter(Boolean);
        if (!raw.length) return { words: [], tail: '' };
        const last = raw[raw.length - 1];
        const m = last.match(FINAL_PUNCT);
        let tail = '';
        if (m) {
            tail = m[0].replace(/\./g, '');
            raw[raw.length - 1] = last.replace(FINAL_PUNCT, '');
        }
        return { words: raw.filter(Boolean), tail };
    };

    // ── Varios órdenes válidos para las MISMAS fichas ────────────────
    // "Yesterday I called my mom" y "I called my mom yesterday" son las dos
    // correctas y usan exactamente las mismas piezas. El juego acepta las dos:
    // en cada casilla vale cualquier palabra que abra un orden todavía vivo.
    //
    // La condición innegociable es que TODOS los órdenes usen el mismo multi-
    // conjunto de fichas. Un orden con una palabra distinta no se podría armar
    // con las fichas que hay en pantalla: el alumno lo intentaría y no tendría
    // con qué. Por eso `validOrders` tira sin piedad todo lo que no sea una
    // permutación exacta del primero.
    //
    // La firma ordena las palabras normalizadas: así el multiconjunto se
    // compara con un ===, y "the … the" (dos veces) no cuadra con un solo "the".
    const chipSignature = (sentence) => {
        const { words } = parseWords(sentence);
        return words.map(w => normalize(w)).filter(Boolean).sort().join('');
    };
    const samePieces = (a, b) => {
        const sa = chipSignature(a);
        return !!sa && sa === chipSignature(b);
    };
    // Devuelve [canónico, ...alternativos]. El PRIMERO manda: de él salen las
    // fichas y con él se lee la frase. Se descartan duplicados y cualquiera
    // que no sea permutación del primero.
    const validOrders = (list) => {
        const clean = (Array.isArray(list) ? list : [list])
            .map(s => String(s || '').trim()).filter(Boolean);
        if (!clean.length) return [];
        const out  = [clean[0]];
        const seen = new Set([normalize(clean[0])]);
        for (let i = 1; i < clean.length; i++) {
            const k = normalize(clean[i]);
            if (seen.has(k) || !samePieces(clean[0], clean[i])) continue;
            seen.add(k); out.push(clean[i]);
        }
        return out;
    };

    // ── Autofill del navegador ───────────────────────────────────────
    // Chrome IGNORA autocomplete="off" en un <input type=text> suelto y
    // ofrece tarjetas/direcciones guardadas según sus heurísticas. Se le
    // quitan las señales que usa. El `name`/`id` sin sentido de cada campo
    // es lo que de verdad lo apaga: sin él, Chrome casa el campo con un
    // perfil guardado. Los data-* son para LastPass · 1Password · Bitwarden
    // · Dashlane, que meten su propio menú aunque Chrome se calle.
    const NO_AUTOFILL = {
        autoComplete: 'off',
        'data-lpignore': 'true',
        'data-1p-ignore': 'true',
        'data-bwignore': 'true',
        'data-form-type': 'other',
    };
    const randomFieldName = () => 'fx-' + Math.random().toString(36).slice(2, 10);

    // ── ¿Pregunta o afirmación? (21-nov-2026, Israel) ─────────────────
    // Lo escribió como pregunta y va afirmativa, o al revés. Pasa por distracción,
    // así que se avisa gratis (sin IA y sin costo, como el typo) y se corrige.
    // La frase de referencia es pregunta si trae "?" (los bancos la traen) o "¿" en
    // el español. La del alumno es pregunta si termina en "?" o arranca con
    // auxiliar + sujeto ("can she…", "do you…"): con solo el auxiliar, "Do your
    // homework" (orden) se confundiría con pregunta.
    const Q_AUX = new Set(('am is are was were do does did can could will would should shall may might must have has had ' +
        'isnt arent wasnt werent dont doesnt didnt cant couldnt wont wouldnt shouldnt havent hasnt hadnt').split(' '));
    const Q_SUBJ = new Set('i you he she it we they there'.split(' '));   // sin posesivos: "Do your homework" es orden
    const Q_WH = new Set('what where when why who whom whose which how'.split(' '));
    // strict: exigir sujeto tras el auxiliar. Se usa cuando la frase va afirmativa
    // (ahí un "Do…" puede ser orden); si va pregunta, cualquier auxiliar al frente
    // ya dice que la armó como pregunta ("Did Maria cook").
    const looksQuestion = (s, strict) => {
        if (/\?\s*$/.test(s || '')) return true;
        const w = normalize(s).split(' ');
        if (Q_AUX.has(w[0])) return !strict || Q_SUBJ.has(w[1]);
        return Q_WH.has(w[0]) && Q_AUX.has(w[1]);
    };
    // accepted: lista de aceptadas · input: lo del alumno · es: la frase en español (opcional).
    const formCheck = (accepted, input, es) => {
        const ref = (accepted || []).filter(Boolean)[0];
        if (!ref || !(input || '').trim()) return null;
        const wantQ = /\?\s*$/.test(ref) || /[¿?]/.test(es || '');
        const gotQ = looksQuestion(input, !wantQ);
        if (wantQ === gotQ) return null;
        return wantQ
            ? { kind: 'want-question', message: 'Lo pusiste afirmativo, y la frase es una pregunta. Acomódala como pregunta.' }
            : { kind: 'want-statement', message: 'Lo pusiste en forma de pregunta, y la frase no pregunta nada: va afirmativa.' };
    };

    return {
        normalize, matches, slangForms, typoCheck, formCheck, CONTRACTIONS, expandContractions,
        normalizeEs, matchEs, expandEs, stripAccents, fixPronouns, pronounIssue,
        parseWords, chipSignature, samePieces, validOrders,
        NO_AUTOFILL, randomFieldName
    };
})();
