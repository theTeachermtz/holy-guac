/* ============================================================
 * es/hg-minigames.js (copia de periplo-minigames.js para Holy Guac: interfaz en inglés, audio en español, «español» en cursiva) — Minijuegos compartidos
 * ------------------------------------------------------------
 * Un solo lugar para los minijuegos. Los usan combustible.html y
 * yostin.html; después se irán pasando aquí los de connect4,
 * jeopardy, periplo-party y placement-test, uno por uno.
 *
 * JS plano (sin JSX): el celular no tiene que compilarlo con Babel.
 *
 * Uso (dentro del script del juego, que ya tiene React):
 *   const MG = window.PERIPLO_MINIGAMES.create(React, {
 *     pools,       // { hit: [[cara, texto]], miss: [...] } — reacciones del personaje
 *     confusions,  // { id: 'tip' } — tips por confusión exacta
 *     face,        // cara por defecto del personaje en el marcador ('😏')
 *     speakLine,   // opcional: (texto) => …  da voz a la pista de Choice al fallar (Yostin)
 *   });
 *   const Game = MG.GAMES[config.game];
 *   <Game t={tema} name={nombreAlumno} game={config} onDone={res => …}/>
 *
 * Todo texto acepta **negritas** (también las opciones y los pares).
 *
 * Minijuegos y sus datos:
 *   matching  { pairs: [[izq, der]], firstHint?, nextHint? }
 *             → onDone({ total, errors: [{ left, chosen, correct }] })
 *   spell     { items: [{ cue, answer, tip?, audio? }], unit?: 'word' (items llevan tokens),
 *               hint?, requeue?, victim? } → onDone({ errors })
 *   choice    { items: [{ prompt?, audio?, clock?, answer, wrong: [[texto, idConfusión?]], tip? }],
 *               hint?, long?, early?, untilRight?, clockOptions?, victim? } → onDone({ errors })
 *   rain      { items: [{ cue | sentence ('___'), emoji?, clock?, answer, wrong, hint? }],
 *               object, victim, victimName } → onDone({ errors })
 *
 * victim / victimName / object = la maldad (marcador con la víctima).
 * ============================================================ */
(function () {
  const FRED = "Fredoka, 'Plus Jakarta Sans', sans-serif";
  const NUN = "Nunito, 'Plus Jakarta Sans', sans-serif";

  const MAX_SPELL_TRIES = 2;
  const MAX_APPEARANCES = 2;
  const START_LIVES = 4;
  const EARLY_FINISH_STREAK = 4;
  const AIR_TIME = 4;       // segundos que tarda una opción de rain en subir y bajar
  const OBJECT_W = 128;
  const OBJECT_H = 84;

  const CSS = `
    .g-btn{transition:transform .07s ease, box-shadow .07s ease;box-shadow:0 5px 0 var(--c2), 0 8px 16px rgba(0,0,0,.16);}
    .g-btn:active{transform:translateY(5px);box-shadow:0 0 0 var(--c2), 0 2px 5px rgba(0,0,0,.18);}
    .g-tile{transition:transform .08s ease;}
    .g-tile:active{transform:translateY(3px);}
    @keyframes pop{0%{transform:scale(.6);opacity:0;}60%{transform:scale(1.08);}100%{transform:scale(1);opacity:1;}}
    @keyframes fadeUp{from{opacity:0;transform:translateY(10px);}to{opacity:1;transform:translateY(0);}}
    @keyframes shake{0%,100%{transform:translateX(0);}25%{transform:translateX(-6px);}75%{transform:translateX(6px);}}
    .pop{animation:pop .35s cubic-bezier(.22,1,.36,1) both;}
    .fu{animation:fadeUp .3s ease both;}
    .shake{animation:shake .3s ease;}
    @keyframes glow{0%,100%{box-shadow:0 0 0 0 var(--glow);}50%{box-shadow:0 0 0 5px var(--glow);}}
    .glow{animation:glow 1.3s ease-in-out infinite;}
  `;
  const injectCss = () => {
    if (document.getElementById('periplo-minigames-css')) return;
    const s = document.createElement('style');
    s.id = 'periplo-minigames-css';
    s.textContent = CSS;
    document.head.appendChild(s);
  };

  const shuffle = (list) => {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  const plain = (text) => String(text).replace(/\*\*/g, '').replace(/[«»]/g, '');

  // Holy Guac: lo que se oye en los juegos es ESPAÑOL con la voz de Israel.
  // La página pone window.HG_SAY (busca el mp3 en es/israel-voz.json); si no, voz del navegador.
  const say = (text, lang = 'es-MX') => {
    try {
      if (window.HG_SAY) return window.HG_SAY(plain(text).replace(/[«»]/g, ''));
      window.PERIPLO_AUDIO && window.PERIPLO_AUDIO.speak(plain(text).replace(/[«»]/g, ''), lang);
    } catch (e) {}
  };

  const party = () => {
    try { window.confetti && window.confetti({ particleCount: 70, spread: 75, origin: { y: .55 }, disableForReducedMotion: true }); } catch (e) {}
  };

  function create(React, opts = {}) {
    injectCss();
    const h = React.createElement;
    const { useState, useEffect, useRef, useMemo, Fragment } = React;
    const pools = opts.pools || {};
    const confusions = opts.confusions || {};
    const defaultFace = opts.face || '😏';
    const speakLine = opts.speakLine || null;

    // Línea al azar de un pool, sin repetir la última que salió de ese mismo pool.
    const lastPicked = {};
    const pick = (pool) => {
      const list = pools[pool];
      if (!list || !list.length) return null;
      let i = Math.floor(Math.random() * list.length);
      if (list.length > 1 && i === lastPicked[pool]) i = (i + 1) % list.length;
      lastPicked[pool] = i;
      return list[i];
    };

    const tipFor = (item, chosen) => {
      const pair = (item.wrong || []).find(w => w[0] === chosen);
      return pair && pair[1] ? confusions[pair[1]] : null;
    };

    // ── Piezas de interfaz ─────────────────────────────────────────────
    // color: color de las negritas ('inherit' = el mismo del texto).
    // Holy Guac: lo de «…» es español y sale en cursiva (sin las comillas).
    const boldParts = (text, t, color, k0) => String(text).split('**').map((part, i) => i % 2
        ? h('b', { key: k0 + '-' + i, style: { color: color || t.purple.f, fontWeight: 900 } }, part)
        : h('span', { key: k0 + '-' + i }, part));
    const Rich = ({ text, t, color }) => h(Fragment, null,
      String(text).split(/[«»]/).map((chunk, j) => j % 2
        ? h('i', { key: j, style: { fontStyle: 'italic' } }, boldParts(chunk, t, color, j))
        : h(Fragment, { key: j }, boldParts(chunk, t, color, j))));

    // Instrucción de cada pantalla: dice exactamente qué tocar ahora.
    const Hint = ({ t, text, size = 18 }) => h('p', {
      key: text, className: 'fu',
      style: { fontFamily: FRED, fontWeight: 600, fontSize: size, color: t.ink, textAlign: 'center', lineHeight: 1.25 }
    }, h(Rich, { t, text }));

    const Btn = ({ t, tone = 'purple', onClick, disabled, children, style, glow }) => h('button', {
      onClick, disabled, className: glow ? 'glow' : 'g-btn',
      style: {
        '--c2': t[tone].e, '--glow': `${t[tone].f}66`, background: t[tone].f, color: '#fff', border: 'none', borderRadius: 16,
        padding: '14px 20px', width: '100%', fontFamily: FRED, fontWeight: 700, fontSize: 18,
        cursor: disabled ? 'default' : 'pointer', opacity: disabled ? .45 : 1, ...style
      }
    }, children);

    // El personaje: hoy es un emoji. Cuando exista el dibujo, solo cambia esto.
    const Face = ({ t, face, size = 76, name }) => h('div', {
      style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }
    },
      h('div', { key: face, className: 'pop', 'aria-hidden': 'true', style: { fontSize: size, lineHeight: 1 } }, face),
      name && t ? h('span', { style: { fontFamily: NUN, fontWeight: 900, fontSize: 11, color: t.ink2, textTransform: 'uppercase', letterSpacing: 1 } }, name) : null
    );

    const Bubble = ({ t, text, name, style }) => h('div', {
      className: 'fu',
      style: {
        background: t.card, color: t.ink, borderRadius: 20, padding: '14px 16px', boxShadow: t.cardShadow,
        fontFamily: NUN, fontWeight: 700, fontSize: 17, lineHeight: 1.35, ...style
      }
    }, h(Rich, { t, text: String(text).replace(name ? /\{nombre\}/g : /\s*,?\s*\{nombre\}/g, name || '') }));   // sin nombre: "Hey {nombre}!" → "Hey!"

    const Clock = ({ t, time, size = 92 }) => {
      const [hh, mm] = time.split(':').map(Number);
      const hand = (deg, len) => {
        const a = (deg - 90) * Math.PI / 180;
        return { x2: 50 + len * Math.cos(a), y2: 50 + len * Math.sin(a) };
      };
      return h('svg', { width: size, height: size, viewBox: '0 0 100 100', role: 'img', 'aria-label': time, style: { flexShrink: 0 } },
        h('circle', { cx: 50, cy: 50, r: 46, fill: t.card, stroke: t.ink, strokeWidth: 5 }),
        [...Array(12)].map((_, i) => {
          const a = i * 30 * Math.PI / 180;
          return h('circle', { key: i, cx: 50 + 38 * Math.sin(a), cy: 50 - 38 * Math.cos(a), r: i % 3 ? 1.6 : 3, fill: t.ink2 });
        }),
        h('line', { x1: 50, y1: 50, ...hand((hh % 12 + mm / 60) * 30, 23), stroke: t.ink, strokeWidth: 6, strokeLinecap: 'round' }),
        h('line', { x1: 50, y1: 50, ...hand(mm * 6, 34), stroke: t.purple.f, strokeWidth: 4, strokeLinecap: 'round' }),
        h('circle', { cx: 50, cy: 50, r: 4, fill: t.ink })
      );
    };

    // Tabla para la Libreta: { columns, rows, notes? }. Las celdas aceptan **negritas**.
    const Table = ({ t, table }) => h('div', {
      style: { background: t.card, borderRadius: 18, boxShadow: t.cardShadow, padding: 8 }
    },
      h('div', { style: { display: 'flex', padding: '8px 10px', fontFamily: NUN, fontWeight: 900, fontSize: 12, color: t.ink2, textTransform: 'uppercase', letterSpacing: 1 } },
        table.columns.map(c => h('span', { key: c, style: { flex: 1 } }, c))),
      table.rows.map((row, k) => h('div', {
        key: k, style: { display: 'flex', gap: 8, padding: 10, borderTop: `1px solid ${t.line}`, fontFamily: NUN, fontWeight: 800, fontSize: row.length > 2 ? 14 : 16, color: t.ink }
      }, row.map((c, i) => h('span', { key: i, style: { flex: 1, minWidth: 0, color: i ? t.purple.f : t.ink } }, h(Rich, { t, text: c }))))),
      (table.notes || []).map((n, k) => h('p', {
        key: `n${k}`, style: { padding: '10px', borderTop: `1px solid ${t.line}`, fontFamily: NUN, fontWeight: 700, fontSize: 14, color: t.ink2, lineHeight: 1.4 }
      }, h(Rich, { t, text: n })))
    );

    // Marcador de la maldad: víctima y objetos que le han caído.
    const ThreatBar = ({ t, name, game, errors, line, lives }) => h(Fragment, null,
      h('div', { style: { display: 'flex', alignItems: 'center', padding: '10px 14px 4px', gap: 8 } },
        lives !== undefined ? h('span', { style: { fontSize: 15, letterSpacing: 1 }, 'aria-label': `${lives} lives` }, '❤️'.repeat(lives) + '🖤'.repeat(START_LIVES - lives)) : null,
        h('span', { style: { flex: 1 } }),
        h('span', { style: { fontFamily: NUN, fontWeight: 800, fontSize: 12, color: t.ink2 } }, game.victimName),
        h('span', { style: { fontSize: 26 } }, game.victim),
        h('span', { style: { fontSize: 15, minWidth: 18 } }, game.object.repeat(Math.min(errors, 6)))
      ),
      h('div', { style: { minHeight: 76, padding: '2px 14px', display: 'flex', alignItems: 'center', gap: 8 } },
        h(Face, { face: line ? line[0] : defaultFace, size: 38 }),
        line ? h(Bubble, { key: line[1], t, name, text: line[1], style: { flex: 1, fontSize: 14, padding: '8px 12px' } }) : null
      )
    );

    const bottomPad = { paddingBottom: 'max(6px, env(safe-area-inset-bottom))' };

    // ── Minijuego: unir pares. Se contesta todo y se califica junto ────
    const Matching = ({ t, game, onDone }) => {
      const [rights] = useState(() => shuffle(game.pairs.map(p => p[1])));
      const [lefts] = useState(() => shuffle(game.pairs.map(p => p[0])));
      const [matched, setMatched] = useState({});
      const [sel, setSel] = useState(null);
      const [graded, setGraded] = useState(false);
      const correctOf = Object.fromEntries(game.pairs);
      const used = new Set(Object.values(matched));
      const allDone = Object.keys(matched).length === lefts.length;
      const errors = lefts.filter(l => matched[l] !== correctOf[l]);

      const rowColor = (l) => {
        if (!graded) return matched[l] ? t.blue.f : sel === l ? t.purple.f : t.line;
        return matched[l] === correctOf[l] ? t.green.f : t.pink.f;
      };
      const tapLeft = (l) => {
        if (graded) return;
        if (matched[l]) { setMatched(m => { const n = { ...m }; delete n[l]; return n; }); setSel(l); return; }
        setSel(l);
      };
      const tapRight = (r) => {
        if (!sel || graded) return;
        setMatched(m => ({ ...m, [sel]: r }));
        setSel(lefts.find(l => l !== sel && !matched[l]) || null);
      };
      const grade = () => {
        setGraded(true);
        if (!errors.length) party();
      };
      const hint = graded
        ? `You got ${lefts.length - errors.length} of ${lefts.length}${errors.length ? '' : ' 🎉'}`
        : allDone ? 'Done! Tap **Check**'
        : sel ? (game.nextHint || 'Now tap below what **{sel}** is').replace('{sel}', plain(sel))
        : (game.firstHint || 'Tap an English word');
      const finish = () => onDone({
        total: lefts.length,
        errors: errors.map(l => ({ left: l, chosen: matched[l], correct: correctOf[l] }))
      });

      return h('div', { style: { flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', padding: 16, gap: 10, maxWidth: 480, width: '100%', margin: '0 auto' } },
        h(Hint, { t, text: hint }),
        h('div', { style: { flex: 1, minHeight: 0, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 7 } },
          lefts.map(l => h('button', {
            key: l, onClick: () => tapLeft(l), className: !graded && !sel && !matched[l] ? 'glow' : 'g-tile',
            style: {
              '--glow': `${t.purple.f}44`, display: 'flex', alignItems: 'center', minHeight: 46, borderRadius: 13, padding: '8px 14px', cursor: 'pointer',
              background: t.card, border: `2px solid ${rowColor(l)}`, fontFamily: NUN, fontWeight: 800, fontSize: 16, color: t.ink
            }
          },
            h('span', { style: { flex: 1, textAlign: 'left' } }, h(Rich, { t, text: l })),
            h('span', { style: { flex: 1, textAlign: 'right', color: matched[l] ? t.ink : t.faint } },
              matched[l] ? h(Rich, { t, text: matched[l] }) : (sel === l ? 'what is it?' : '—'),
              graded ? (matched[l] === correctOf[l] ? ' ✓' : ' ✗') : '')
          ))
        ),
        !graded ? h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', minHeight: 44 } },
          rights.filter(r => !used.has(r)).map(r => h('button', {
            key: r, onClick: () => tapRight(r), className: sel ? 'glow' : 'g-tile',
            style: {
              '--glow': `${t.purple.f}55`, minHeight: 44, padding: '8px 16px', borderRadius: 13, border: 'none', cursor: sel ? 'pointer' : 'default',
              background: sel ? t.purple.f : t.cardSub, color: sel ? '#fff' : t.ink2, fontFamily: NUN, fontWeight: 800, fontSize: 16
            }
          }, h(Rich, { t, text: r, color: 'inherit' })))
        ) : null,
        h('div', { style: bottomPad },
          graded
            ? h(Btn, { t, onClick: finish }, 'Continue')
            : h(Btn, { t, tone: 'green', disabled: !allDone, glow: allDone, onClick: grade }, 'Check'))
      );
    };

    // ── Minijuego: deletrear con fichas de letras (o de palabras) ──────
    const scramble = (tokens) => {
      if (new Set(tokens).size < 2) return [...tokens];
      let out = shuffle(tokens);
      while (out.join('|') === tokens.join('|')) out = shuffle(tokens);
      return out;
    };
    const tokensOf = (game, item) => (game.unit === 'word' ? item.tokens : item.answer.split(''));

    const Spell = ({ t, name, game, onDone }) => {
      const [queue, setQueue] = useState(() => game.items.map(item => ({ item, seen: 1 })));
      const current = queue[0];
      const item = current.item;
      const answerTokens = tokensOf(game, item);
      const isWords = game.unit === 'word';
      const [tiles, setTiles] = useState(() => scramble(answerTokens));
      const [placed, setPlaced] = useState([]);
      const [tries, setTries] = useState(0);
      const [state, setState] = useState('playing'); // playing | right | wrong | reveal
      const [errors, setErrors] = useState(0);
      const [line, setLine] = useState(null);
      const hasThreat = !!game.victim;
      const total = game.items.length;

      useEffect(() => { if (item.audio) say(item.audio); }, [current]);

      const goNext = (nextQueue, nextErrors) => {
        if (!nextQueue.length) return onDone({ errors: nextErrors });
        setTiles(scramble(tokensOf(game, nextQueue[0].item)));
        setQueue(nextQueue); setPlaced([]); setTries(0); setState('playing');
      };
      const afterReveal = () => {
        const rest = queue.slice(1);
        goNext(game.requeue && current.seen < MAX_APPEARANCES ? [...rest, { item, seen: current.seen + 1 }] : rest, errors);
      };
      const check = (nextPlaced) => {
        if (nextPlaced.map(p => tiles[p]).join('|') === answerTokens.join('|')) {
          setState('right');
          if (hasThreat) setLine(pick('hit'));
          party();
          setTimeout(() => goNext(queue.slice(1), errors), 900);
          return;
        }
        const n = tries + 1;
        setTries(n);
        setErrors(e => e + 1);
        if (hasThreat) setLine(pick('miss'));
        setState(n >= MAX_SPELL_TRIES ? 'reveal' : 'wrong');
      };
      const add = (idx) => {
        if (state !== 'playing' && state !== 'wrong') return;
        setState('playing');
        const n = [...placed, idx];
        setPlaced(n);
        if (n.length === answerTokens.length) check(n);
      };
      const tipText = item.tip || `It is spelled **${item.answer}**.`;
      const clearAfterWrong = state === 'wrong';
      useEffect(() => { if (clearAfterWrong) setPlaced([]); }, [clearAfterWrong]);
      const defaultHint = isWords ? 'Tap the words in order to say **{cue}** in Spanish.' : 'The letters spell **{cue}** in Spanish. Tap them in order.';
      const hint = (game.hint || defaultHint).replace('{cue}', plain(item.cue));
      const slotColor = state === 'right' ? t.green.f : state === 'reveal' ? t.pink.f : t.purple.f;

      let answerRow;
      if (isWords && (state === 'right' || state === 'reveal')) {
        answerRow = h('p', { className: 'pop', style: { fontFamily: FRED, fontWeight: 700, fontSize: 22, color: slotColor, textAlign: 'center' } }, item.answer);
      } else {
        answerRow = h('div', { style: { display: 'flex', flexWrap: isWords ? 'wrap' : 'nowrap', justifyContent: 'center', gap: 6, width: '100%' } },
          answerTokens.map((c, k) => {
            const letter = state === 'reveal' ? c : (placed[k] !== undefined ? tiles[placed[k]] : '');
            return h('button', {
              key: k, onClick: () => state === 'playing' && setPlaced(placed.slice(0, k)),
              style: {
                ...(isWords ? { minWidth: 64, padding: '0 12px', height: 48, fontSize: 18 } : { flex: '1 1 0', maxWidth: 46, minWidth: 0, height: 54, fontSize: answerTokens.length > 8 ? 20 : 26, padding: 0 }),
                borderRadius: 12, border: `2px solid ${letter ? slotColor : t.line}`, background: t.card, fontFamily: FRED, fontWeight: 700, color: t.ink, cursor: 'pointer'
              }
            }, letter);
          }));
      }

      return h('div', { style: { flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', maxWidth: 480, width: '100%', margin: '0 auto' } },
        hasThreat ? h(ThreatBar, { t, name, game, errors, line }) : null,
        h('div', { style: { flex: 1, minHeight: 0, overflowY: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 20, gap: 16 } },
          h('p', { style: { fontFamily: NUN, fontWeight: 800, fontSize: 13, color: t.ink2 } }, `${Math.min(total - queue.length + 1, total)} of ${total}`),
          item.audio
            ? h('button', { onClick: () => say(item.audio), 'aria-label': 'Listen again', className: 'g-btn', style: { '--c2': t.blue.e, width: 88, height: 88, borderRadius: 26, border: 'none', background: t.blue.f, fontSize: 38, cursor: 'pointer' } }, state === 'right' ? '🎉' : '🔊')
            : h('p', { style: { fontFamily: FRED, fontWeight: 700, fontSize: isWords ? 24 : 30, color: t.ink, textAlign: 'center' } }, h(Rich, { t, text: item.cue }), state === 'right' ? ' 🎉' : ''),
          h(Hint, { t, size: 16, text: hint }),
          answerRow,
          (state === 'wrong' || state === 'reveal') ? h(Bubble, { t, name, text: tipText, style: { fontSize: 15, padding: '10px 14px' } }) : null,
          state === 'reveal'
            ? h(Btn, { t, onClick: afterReveal, style: { maxWidth: 260 } }, 'Next')
            : h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' } },
              tiles.map((c, idx) => placed.includes(idx) ? null : h('button', {
                key: idx, onClick: () => add(idx), className: 'g-tile',
                style: {
                  minWidth: isWords ? 64 : 48, height: 52, padding: isWords ? '0 14px' : 0, borderRadius: 13, border: 'none', background: t.purple.f, color: '#fff',
                  fontFamily: FRED, fontWeight: 700, fontSize: isWords ? 18 : 26, cursor: 'pointer'
                }
              }, c)))
        )
      );
    };

    // ── Minijuego: elegir (con texto, audio o reloj) ───────────────────
    const Choice = ({ t, name, game, onDone }) => {
      const [queue, setQueue] = useState(() => shuffle(game.items).map(item => ({ item, seen: 1 })));
      const [state, setState] = useState({ errors: 0, streak: 0, clean: true, chosen: null });
      const current = queue[0];
      const item = current.item;
      const options = useMemo(() => shuffle([item.answer, ...item.wrong.map(w => w[0])]), [current]);
      const answered = state.chosen !== null;
      const isRight = state.chosen === item.answer;
      const [line, setLine] = useState(null);
      const hasThreat = !!game.victim;

      useEffect(() => { if (item.audio) say(item.audio); }, [current]);

      const advance = (nextState, nextQueue) => {
        if (!nextQueue.length || (game.early && nextState.clean && nextState.streak >= EARLY_FINISH_STREAK)) {
          return onDone({ errors: nextState.errors });
        }
        setQueue(nextQueue);
        setState({ ...nextState, chosen: null });
      };
      const choose = (opt) => {
        if (answered) return;
        if (opt === item.answer) {
          const next = { ...state, streak: state.streak + 1, chosen: opt };
          setState(next);
          if (hasThreat) setLine(pick('hit'));
          party();
          setTimeout(() => advance(next, queue.slice(1)), 900);
        } else {
          setState({ ...state, errors: state.errors + 1, streak: 0, clean: false, chosen: opt });
          if (hasThreat) setLine(pick('miss'));
        }
      };
      const nextAfterWrong = () => {
        const rest = queue.slice(1);
        advance(state, game.untilRight || current.seen < MAX_APPEARANCES ? [...rest, { item, seen: current.seen + 1 }] : rest);
      };
      const tip = answered && !isRight ? (tipFor(item, state.chosen) || item.tip || `The right one is **${item.answer}**.`) : null;
      useEffect(() => { if (tip && speakLine) speakLine(tip); }, [tip]);
      const optColor = (o) => {
        if (!answered) return t.card;
        if (o === item.answer) return t.green.f;
        return o === state.chosen ? t.pink.f : t.card;
      };

      return h('div', { style: { flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', maxWidth: 480, width: '100%', margin: '0 auto' } },
        hasThreat ? h(ThreatBar, { t, name, game, errors: state.errors, line }) : null,
        h('div', { style: { flex: 1, minHeight: 0, overflowY: 'auto', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 20, gap: 14 } },
          item.audio ? h('button', {
            onClick: () => say(item.audio), 'aria-label': 'Listen again', className: 'g-btn',
            style: { '--c2': t.blue.e, alignSelf: 'center', width: 96, height: 96, borderRadius: 28, border: 'none', background: t.blue.f, fontSize: 42, cursor: 'pointer', flexShrink: 0 }
          }, answered && isRight ? '🎉' : '🔊') : null,
          item.clock ? h('div', { style: { alignSelf: 'center', position: 'relative', flexShrink: 0 } },
            h(Clock, { t, time: item.clock, size: 130 }),
            answered && isRight ? h('span', { style: { position: 'absolute', top: -6, right: -30, fontSize: 30 } }, '🎉') : null) : null,
          item.prompt ? h('p', { style: { fontFamily: FRED, fontWeight: 700, fontSize: item.prompt.length > 30 ? 20 : 26, color: t.ink, textAlign: 'center' } },
            h(Rich, { t, text: item.prompt.replace(/\{nombre\}/g, name || '') }), answered && isRight ? ' 🎉' : '') : null,
          h('div', null,
            h(Hint, { t, text: game.hint || 'Listen and tap what it means' }),
            item.audio ? h('p', { style: { fontFamily: NUN, fontWeight: 800, fontSize: 14, color: t.ink2, textAlign: 'center', marginTop: 4 } }, 'Tap the speaker to hear it again') : null),
          h('div', { style: { display: 'grid', gridTemplateColumns: game.long ? '1fr' : '1fr 1fr', gap: 10 } },
            options.map(o => {
              const bg = optColor(o);
              const onCard = bg === t.card;
              return h('button', {
                key: o, onClick: () => choose(o), 'aria-label': plain(o), className: 'g-tile',
                style: {
                  minHeight: game.long ? 54 : 64, padding: game.clockOptions ? 8 : '8px 12px', borderRadius: 16, border: `2px solid ${t.line}`, background: bg, cursor: 'pointer',
                  fontFamily: NUN, fontWeight: 800, fontSize: game.long ? 16 : 18, color: onCard ? t.ink : '#fff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }
              }, game.clockOptions
                ? h(Clock, { t, time: o, size: 84 })
                // Un solo <span>: el botón es flex y, sin envoltura, cada pedazo
                // de Rich (normal / negritas) sería una columna aparte y partiría la palabra.
                : h('span', { style: { textAlign: 'center', lineHeight: 1.2 } },
                    h(Rich, { t, text: o.replace(/\{nombre\}/g, name || ''), color: onCard ? undefined : 'inherit' })));
            })),
          h('div', { style: { minHeight: 112 } },
            tip ? h('div', { style: { display: 'flex', flexDirection: 'column', gap: 10 } },
              h(Bubble, { t, name, text: tip, style: { fontSize: 15, padding: '10px 14px' } }),
              h(Btn, { t, onClick: nextAfterWrong }, 'Next')) : null)
        )
      );
    };

    // ── Minijuego: las opciones vuelan y se aplasta la correcta ────────
    const Rain = ({ t, name, game, onDone }) => {
      const [i, setI] = useState(0);
      const [errors, setErrors] = useState(0);
      const [alive, setAlive] = useState([]);
      const [locked, setLocked] = useState(false);
      const [line, setLine] = useState(null);
      const arenaRef = useRef(null);
      const bodies = useRef({});
      const frozen = useRef(false);
      const item = game.items[i];
      const lives = Math.max(0, START_LIVES - errors);
      const [sentenceBefore, sentenceAfter] = item.sentence ? item.sentence.split('___') : ['', ''];

      useEffect(() => {
        setAlive(shuffle([item.answer, ...item.wrong.map(w => w[0])]));
        setLocked(false);
      }, [i]);

      // Las posiciones se escriben directo al DOM: pasar 60 cuadros por React las trabaría.
      useEffect(() => {
        const arena = arenaRef.current;
        if (!arena) return undefined;
        frozen.current = false;
        const options = [item.answer, ...item.wrong.map(w => w[0])];
        const toss = (body, W, H) => {
          const peak = H * (0.55 + Math.random() * 0.3);
          body.g = peak / Math.pow(AIR_TIME / 2, 2) * 2;
          body.vy = -Math.sqrt(2 * body.g * peak);
          const room = Math.max(40, W - OBJECT_W);
          body.vx = (Math.random() < .5 ? -1 : 1) * room / AIR_TIME * (0.25 + Math.random() * 0.5);
          body.y = H;
        };
        const bounds = () => {
          const rect = arena.getBoundingClientRect();
          return { W: rect.width, H: rect.height };
        };
        const start = bounds();
        bodies.current = {};
        shuffle(options).forEach((opt, k) => {
          const slot = options.length > 1 ? k / (options.length - 1) : .5;
          bodies.current[opt] = { x: Math.max(0, start.W - OBJECT_W) * slot, y: start.H, vx: 0, vy: 0, g: 0, wait: k * 0.8, started: false };
        });
        let raf, last = performance.now();
        const loop = (now) => {
          const dt = Math.min(0.05, (now - last) / 1000);
          last = now;
          const { W, H } = bounds();
          if (!frozen.current) Object.values(bodies.current).forEach(body => {
            if (body.wait > 0) { body.wait -= dt; return; }
            if (!body.started) { toss(body, W, H); body.started = true; }
            body.vy += body.g * dt;
            body.x += body.vx * dt;
            body.y += body.vy * dt;
            const maxX = Math.max(0, W - OBJECT_W);
            if (body.x < 0) { body.x = 0; body.vx = Math.abs(body.vx); }
            if (body.x > maxX) { body.x = maxX; body.vx = -Math.abs(body.vx); }
            if (body.y >= H && body.vy > 0) toss(body, W, H);
            if (body.el) body.el.style.transform = `translate(${body.x}px, ${body.y - OBJECT_H}px)`;
          });
          raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
        return () => cancelAnimationFrame(raf);
      }, [i]);

      const smash = (opt) => {
        if (locked) return;
        if (opt === item.answer) {
          frozen.current = true;
          setAlive([opt]);
          setLocked(true);
          setLine(pick('hit'));
          party();
          setTimeout(() => {
            setLine(null);
            if (i + 1 >= game.items.length) onDone({ errors });
            else setI(i + 1);
          }, 1000);
          return;
        }
        setErrors(e => e + 1);
        setAlive(a => a.filter(o => o !== opt));
        const shout = pick('miss') || [defaultFace, ''];
        setLine([shout[0], `${shout[1]} ${tipFor(item, opt) || item.hint || 'Not that one. Look again.'}`]);
      };

      return h('div', { style: { flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', maxWidth: 520, width: '100%', margin: '0 auto' } },
        h(ThreatBar, { t, name, game, errors, line, lives }),
        h('div', { style: { margin: '0 14px', background: t.card, borderRadius: 18, boxShadow: t.cardShadow, padding: '12px 14px', textAlign: 'center' } },
          h('p', { style: { fontFamily: NUN, fontWeight: 800, fontSize: 12, color: t.ink2 } }, `${i + 1} of ${game.items.length}`),
          item.clock ? h('div', { style: { display: 'flex', justifyContent: 'center', margin: '2px 0' } }, h(Clock, { t, time: item.clock, size: 78 })) : null,
          h('p', { style: { fontFamily: FRED, fontWeight: 700, fontSize: item.sentence && item.sentence.length > 24 ? 20 : 24, color: t.ink } },
            item.emoji ? `${item.emoji} ` : '',
            item.sentence ? sentenceBefore : `${item.cue} → `,
            h('span', { style: { color: locked ? t.green.f : t.purple.f } }, locked ? `${item.answer} ✓ 🎉` : '___'),
            item.sentence ? sentenceAfter : ''),
          h('p', { style: { fontFamily: NUN, fontWeight: 800, fontSize: 14, color: t.purple.f, marginTop: 2 } }, 'Smash the right answer')
        ),
        h('div', { ref: arenaRef, style: { flex: 1, minHeight: 0, position: 'relative', overflow: 'hidden', touchAction: 'none', marginBottom: 'env(safe-area-inset-bottom)' } },
          alive.map(opt => h('button', {
            key: `${i}-${opt}`, ref: el => { if (bodies.current[opt]) bodies.current[opt].el = el; },
            onPointerDown: () => smash(opt), 'aria-label': opt,
            style: {
              position: 'absolute', left: 0, top: 0, width: OBJECT_W, height: OBJECT_H, background: 'none', border: 'none',
              transform: 'translate(-200px,-200px)', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', touchAction: 'none'
            }
          },
            h('span', { style: { fontSize: 40, lineHeight: 1 } }, game.object),
            h('span', { style: { background: t.purple.f, color: '#fff', borderRadius: 11, padding: '4px 11px', fontFamily: FRED, fontWeight: 700, fontSize: 17, whiteSpace: 'nowrap' } }, opt)
          ))
        )
      );
    };

    return {
      GAMES: { matching: Matching, spell: Spell, choice: Choice, rain: Rain },
      ui: { Rich, Hint, Btn, Face, Bubble, Clock, Table, ThreatBar },
      pick, shuffle, say, party, plain,
      FRED, NUN, START_LIVES
    };
  }

  window.HG_MINIGAMES = { create };
})();
