/* ============================================================
   PERIPLO — Pantalla de entrada del alumno (multijugador)
   ============================================================

   UNA sola pantalla para TODOS los juegos que el alumno abre desde "En Clase"
   del portal. Antes cada juego tenía la suya: distinto orden de campos, distinto
   color, distinta tipografía, y en jeopardy hasta un botón de "Crear sala" que
   el alumno nunca debió ver. Un cambio de diseño había que repetirlo ocho veces
   y siempre se quedaba alguno atrás.

   Se carga como los demás módulos compartidos:
       <script src="periplo-join.js"></script>
   y expone window.PERIPLO_JOIN.

   Uso desde un juego:
       const JOIN = window.PERIPLO_JOIN;
       const JoinScreen = JOIN.createJoinScreen(React);
       ...
       <JoinScreen emoji="🎯" title="Jeopardy!" subtitle="Quiz por equipos"
                   accent="yellow" rules={[{e:'⏱️',t:'...'}]}
                   busy={busy} error={err}
                   onJoin={({name, emoji, code}) => entrarALaSala(code, name, emoji)} />

   El componente se queda con el nombre, el avatar y el código: el juego solo
   recibe los tres valores ya listos en onJoin. Así integrarlo son dos líneas y
   no hay que tocar la lógica de salas de cada juego.
   ============================================================ */
(function () {
    'use strict';

    // ── Tokens de diseño ─────────────────────────────────────────────────
    // Copiados del portal (build/src/student_portal.jsx → THEMES). Si allá se
    // cambia la paleta, hay que reflejarlo aquí: son las dos superficies que el
    // alumno ve seguidas y desentonar se nota de inmediato.
    var THEMES = {
        light: {
            dark: false,
            bg: 'radial-gradient(120% 80% at 50% -10%, #FFF4DD 0%, #FCEAC9 55%, #F6DEB4 100%)',
            ink: '#33303B', ink2: '#8A8295', faint: '#B6AEBC',
            card: '#FFFFFF', cardSub: '#FBF4EA', line: 'rgba(50,40,30,0.08)',
            cardEdge: '#EAD9BE',
            cardShadow: '0 4px 0 #EAD9BE, 0 12px 22px rgba(150,110,50,0.12)',
            softShadow: '0 8px 20px rgba(150,110,50,0.10)',
            flame: { f: '#FF6A3D', e: '#D8431A' }, green: { f: '#22B26A', e: '#178A4F' },
            blue: { f: '#3B9BF0', e: '#1F73C9' }, yellow: { f: '#FFC22E', e: '#E29400' },
            purple: { f: '#8B6CF0', e: '#6747D2' }, pink: { f: '#FF5C8A', e: '#DB335F' }
        },
        dark: {
            dark: true,
            bg: 'radial-gradient(120% 80% at 50% -10%, #2A2150 0%, #1B1638 50%, #120F26 100%)',
            ink: '#FBF7FF', ink2: '#A79FC9', faint: '#6E668F',
            card: '#2A2350', cardSub: '#221C44', line: 'rgba(255,255,255,0.09)',
            cardEdge: '#15102E',
            cardShadow: '0 4px 0 #15102E, 0 12px 24px rgba(0,0,0,0.4)',
            softShadow: '0 10px 26px rgba(0,0,0,0.4)',
            flame: { f: '#FF7A45', e: '#C9461C' }, green: { f: '#2ED27E', e: '#19914F' },
            blue: { f: '#54A9FF', e: '#2E72CC' }, yellow: { f: '#FFCE3D', e: '#D89C00' },
            purple: { f: '#A98BFF', e: '#7553E0' }, pink: { f: '#FF6E9E', e: '#D43E72' }
        }
    };

    // El alumno elige claro/oscuro en el portal; la pantalla de entrada respeta
    // esa elección (misma llave de localStorage que usa student_portal).
    function theme() {
        var pick = 'light';
        try { pick = localStorage.getItem('periplo-portal-theme') || 'light'; } catch (e) {}
        if (window.PERIPLO_SKY) window.PERIPLO_SKY.tint(THEMES);   // mismo cielo de la hora que el libro
        return THEMES[pick] || THEMES.light;
    }

    // ── Avatares ─────────────────────────────────────────────────────────
    // Misma lista y mismas llaves en todos los juegos: el alumno que eligió 🦊
    // lo trae puesto en el siguiente, sin volver a elegir.
    var AVATARS = ['😎','🤩','🦊','🦁','🐯','🐼','🦋','🦄','🐉','🧙','🥷','🤖','👽','🐬','🦅','🎸','🏆','👑','⚡','🔥','🌙','🌈','💎','🚀','🎯','🎮','🍀','🦖','🦚','🤓'];

    function loadName()   { try { return (localStorage.getItem('periplo_student_name')  || '').trim(); } catch (e) { return ''; } }
    function saveName(n)  { try { localStorage.setItem('periplo_student_name', (n || '').trim()); } catch (e) {} }
    function loadAvatar() { try { return localStorage.getItem('periplo_student_emoji') || AVATARS[0]; } catch (e) { return AVATARS[0]; } }
    function saveAvatar(a){ try { localStorage.setItem('periplo_student_emoji', a); } catch (e) {} }
    function hasAvatar()  { try { return !!localStorage.getItem('periplo_student_emoji'); } catch (e) { return false; } }

    // ── Tipografías del portal ───────────────────────────────────────────
    // Los juegos cargan Plus Jakarta Sans; esta pantalla usa las del portal
    // para que la transición no se sienta un salto a otra aplicación.
    var FONTS_ID = 'periplo-join-fonts';
    function ensureFonts() {
        if (document.getElementById(FONTS_ID)) return;
        var l = document.createElement('link');
        l.id = FONTS_ID;
        l.rel = 'stylesheet';
        l.href = 'https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Nunito:wght@600;700;800&display=swap';
        document.head.appendChild(l);
    }

    var FRED = "Fredoka, 'Plus Jakarta Sans', sans-serif";
    var NUN  = "Nunito, 'Plus Jakarta Sans', sans-serif";

    // ── Piezas comunes a las dos pantallas ───────────────────────────────
    var STUDENT = (function () {
        try { return new URLSearchParams(window.location.search).get('student') === 'true'; }
        catch (e) { return false; }
    })();
    // book=1: lo abrió el libro (🎮 Juegos de la clase) con el nombre de la cuenta ya guardado → no se pregunta.
    var FROM_BOOK = (function () {
        try { return new URLSearchParams(window.location.search).get('book') === '1'; }
        catch (e) { return false; }
    })();

    // A dónde lleva la P. El alumno vuelve a SU portal, nunca al hub del
    // teacher; si venía de una misión del Patio, PeriploSolo la cierra sin
    // contarla como jugada.
    function defaultBack() {
        // Holy Guac (es/libro.html → En clase) entra con ?hg=1: vuelve a su libro, no al portal de inglés.
        try { if (new URLSearchParams(window.location.search).get('hg') === '1') { window.location.href = 'es/libro.html'; return; } } catch (e) {}
        if (STUDENT) {
            if (FROM_BOOK) { window.close(); window.location.href = 'student_book.html'; return; }
            if (window.PeriploSolo && window.PeriploSolo.exit) { window.PeriploSolo.exit(); return; }
            window.location.href = 'student_portal.html';
            return;
        }
        window.location.href = 'hub.html';
    }

    function topBar(h, t, ac, props) {
        return h('div', {
            key: 'bar',
            style: {
                flexShrink: 0, display: 'flex', alignItems: 'center', gap: 10,
                padding: '10px 16px',
                paddingTop: 'max(10px, calc(env(safe-area-inset-top, 0px) + 20px))',
                background: t.card, borderBottom: '1px solid ' + t.line
            }
        }, [
            h('button', {
                key: 'p',
                'aria-label': 'Volver',
                onClick: props.onBack || defaultBack,
                style: {
                    width: 32, height: 32, borderRadius: 10, cursor: 'pointer',
                    border: 'none', padding: 0,
                    background: 'linear-gradient(150deg, ' + ac.f + ', ' + ac.e + ')',
                    boxShadow: '0 2px 0 ' + ac.e,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#fff', fontFamily: FRED, fontWeight: 700, fontSize: 15
                }
            }, 'P'),
            h('span', {
                key: 'n',
                style: { fontFamily: FRED, fontWeight: 600, fontSize: 14, color: t.ink }
            }, props.emoji + ' ' + props.title)
        ]);
    }

    // Contenedor de alto definido que scrollea, con la tarjeta centrada por
    // márgenes automáticos (con justify-center el sobrante queda inalcanzable).
    // `footer` (opcional): franja fija abajo, fuera del scroll, para que el botón
    // siempre se vea aunque las reglas sean largas (docs/renderer.md § 1).
    function page(h, t, bar, content, footer) {
        return h('div', {
            style: {
                minHeight: '100dvh', height: '100dvh', width: '100%',
                background: t.bg, display: 'flex', flexDirection: 'column'
            }
        }, [
            bar,
            h('div', {
                key: 'scroll',
                style: {
                    flex: 1, minHeight: 0, overflowY: 'auto', display: 'flex',
                    padding: '18px 16px',
                    paddingBottom: footer ? 12 : 'max(18px, env(safe-area-inset-bottom))'
                }
            }, content),
            footer ? h('div', {
                key: 'foot',
                style: { flexShrink: 0, padding: '10px 16px', paddingBottom: 'max(18px, env(safe-area-inset-bottom))' }
            }, h('div', { style: { maxWidth: 380, margin: '0 auto' } }, footer)) : null
        ]);
    }

    function ruleRows(h, t, rules) {
        if (!rules || !rules.length) return null;
        return h('div', {
            key: 'rules',
            style: { display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 18 }
        }, rules.map(function (r, i) {
            return h('div', {
                key: i,
                style: {
                    display: 'flex', alignItems: 'flex-start', gap: 10,
                    background: t.cardSub, border: '1px solid ' + t.line,
                    borderRadius: 16, padding: '11px 13px'
                }
            }, [
                h('span', { key: 'e', style: { fontSize: 20, lineHeight: 1.1, flexShrink: 0 } }, r.e),
                h('p', {
                    key: 't',
                    style: { fontFamily: NUN, fontWeight: 700, fontSize: 15, color: t.ink2, margin: 0, lineHeight: 1.35 }
                }, r.t)
            ]);
        }));
    }

    function heroBlock(h, t, ac, props, meta) {
        return h('div', { key: 'hero', style: { textAlign: 'center', marginBottom: 18 } }, [
            h('div', { key: 'e', style: { fontSize: 52, lineHeight: 1, marginBottom: 8 } }, props.emoji),
            h('h1', {
                key: 't',
                style: { fontFamily: FRED, fontWeight: 700, fontSize: 30, color: t.ink, margin: 0, lineHeight: 1.05 }
            }, props.title),
            props.subtitle ? h('p', {
                key: 's',
                style: {
                    fontFamily: FRED, fontWeight: 600, fontSize: 11, letterSpacing: '.13em',
                    textTransform: 'uppercase', color: ac.f, marginTop: 6
                }
            }, props.subtitle) : null,
            meta ? h('p', {
                key: 'm',
                style: { fontFamily: NUN, fontWeight: 700, fontSize: 12, color: t.faint, marginTop: 6 }
            }, meta) : null
        ]);
    }

    // ── Pantalla de INSTRUCCIONES (juegos de un jugador) ──────────────────
    // La hermana de la pantalla de entrada: mismo armazón, misma paleta, misma
    // P para volver. Antes cada juego tenía la suya y ninguna se parecía.
    function createWelcomeScreen(React) {
        var h = React.createElement;
        var useEffect = React.useEffect;

        return function WelcomeScreen(props) {
            var t = theme();
            var ac = t[props.accent] || t.blue;
            useEffect(function () { ensureFonts(); }, []);

            // Molde único de instrucciones = el de Carriles / Chat / Escena / Pares
            // (tarjeta blanca con borde tinta sobre fondo oscurecido, filas lila,
            // botón coral). Nada de crema ni de colores por juego.
            var INK = '#2b2d42';
            var off = !!props.ctaDisabled;
            var cta = h('button', {
                key: 'cta',
                onClick: props.onStart,
                disabled: off,
                style: {
                    width: '100%', border: '4px solid ' + INK, borderRadius: 18, padding: 14,
                    background: '#ff4d6d', color: '#fff', opacity: off ? .55 : 1,
                    boxShadow: '0 6px 0 ' + INK, cursor: off ? 'default' : 'pointer',
                    fontFamily: FRED, fontWeight: 700, fontSize: 20
                }
            }, props.cta || 'Entendido, ¡A jugar!');

            var rows = (props.rules && props.rules.length) ? h('div', {
                key: 'rules',
                style: { display: 'flex', flexDirection: 'column', gap: 8, textAlign: 'left', marginBottom: 18 }
            }, props.rules.map(function (r, i) {
                return h('div', {
                    key: i,
                    style: { display: 'flex', alignItems: 'center', gap: 10, background: '#f1f4ff', borderRadius: 14, padding: '10px 12px' }
                }, [
                    h('span', { key: 'e', style: { fontSize: 24, lineHeight: 1, flexShrink: 0 } }, r.e),
                    h('p', { key: 't', style: { fontFamily: FRED, fontWeight: 500, fontSize: 16, color: INK, margin: 0, lineHeight: 1.3 } }, r.t)
                ]);
            })) : null;

            var card = h('div', {
                key: 'card',
                style: {
                    width: '100%', maxWidth: 390, maxHeight: 'calc(100dvh - 32px)', overflowY: 'auto', margin: 'auto',
                    background: '#fff', border: '4px solid ' + INK, borderRadius: 28, boxShadow: '0 8px 0 ' + INK,
                    padding: '22px 20px 20px', textAlign: 'center', color: INK
                }
            }, [
                h('div', { key: 'e', style: { fontSize: 54, lineHeight: 1 } }, props.emoji),
                h('h1', { key: 'h', style: { fontFamily: FRED, fontWeight: 700, fontSize: 27, margin: '8px 0 12px', lineHeight: 1.1 } },
                    props.heading || 'Instrucciones de la dinámica'),
                props.meta ? h('p', { key: 'm', style: { fontFamily: FRED, fontWeight: 500, fontSize: 14, color: '#6b6e85', margin: '-6px 0 12px' } }, props.meta) : null,
                rows,
                // `extra`: ajustes propios del juego (los interruptores de
                // Mystery Boxes, por ejemplo). Van entre las reglas y el botón.
                props.extra ? h('div', { key: 'x', style: { marginBottom: 16, textAlign: 'left' } }, props.extra) : null,
                // El botón se queda pegado abajo de la tarjeta si las reglas son largas.
                h('div', { key: 'c', style: { position: 'sticky', bottom: 0, paddingBottom: 6, background: '#fff' } }, cta)
            ]);

            // Fondo: la franja del juego (P + nombre) y debajo el velo oscuro, como en Carriles.
            return h('div', {
                style: { height: '100dvh', width: '100%', display: 'flex', flexDirection: 'column', background: '#e9ebf3', position: 'relative' }
            }, [
                topBar(h, t, ac, props),
                h('div', {
                    key: 'veil',
                    style: {
                        position: 'fixed', inset: 0, zIndex: 10, display: 'flex', padding: 16,
                        background: 'rgba(43,45,66,.5)', backdropFilter: 'blur(3px)', WebkitBackdropFilter: 'blur(3px)'
                    }
                }, card)
            ]);
        };
    }

    // ── El componente ────────────────────────────────────────────────────
    function createJoinScreen(React) {
        var h = React.createElement;
        var useState = React.useState, useEffect = React.useEffect, useRef = React.useRef;

        return function JoinScreen(props) {
            var t = theme();
            var ac = t[props.accent] || t.blue;
            var codeLen = props.codeLength || 4;

            var s = useState(function () { return loadName(); }), name = s[0], setName = s[1];
            var a = useState(function () { return loadAvatar(); }), avatar = a[0], setAvatar = a[1];
            var c = useState(function () {
                var p = new URLSearchParams(window.location.search).get('code') || '';
                return p.toUpperCase().slice(0, codeLen);
            }), code = c[0], setCode = c[1];

            var codeRef = useRef(null);
            useEffect(function () { ensureFonts(); }, []);
            // Nombre de la cuenta (desde el libro): no se pregunta. Avatar: la cuadrícula sale abierta solo
            // la primera vez; después va su carita y al tocarla se abre para cambiarla.
            var nameLocked = FROM_BOOK && !!loadName();
            var g = useState(function () { return !hasAvatar(); }), gridOpen = g[0], setGridOpen = g[1];

            var ready = code.length >= codeLen && !props.busy;

            function submit() {
                if (!ready) return;
                var finalName = (name || '').trim() || 'Alumno';
                saveName(finalName); saveAvatar(avatar);
                props.onJoin({ name: finalName, emoji: avatar, code: code.trim().toUpperCase() });
            }

            // — Franja superior: badge P + nombre del juego —
            var bar = topBar(h, t, ac, props);

            // — Encabezado y reglas: mismos bloques que la pantalla de instrucciones —
            var hero  = heroBlock(h, t, ac, props, null);
            var rules = ruleRows(h, t, (props.rules || []).slice(0, 3));

            function label(txt) {
                return h('p', {
                    key: 'lbl-' + txt,
                    style: {
                        fontFamily: FRED, fontWeight: 600, fontSize: 10.5, letterSpacing: '.13em',
                        textTransform: 'uppercase', color: t.faint, margin: '0 0 7px 2px'
                    }
                }, txt);
            }

            // — Avatar: cuadrícula FIJA de 6 columnas, sin scroll —
            // La tira con scroll interno escondía la mitad de los avatares y en
            // el celular era una franja de dos dedos de alto: nadie bajaba a ver
            // el resto. Cuadrícula completa, se ven los 30 de un vistazo.
            var grid = h('div', {
                key: 'grid',
                style: {
                    display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 6,
                    background: t.cardSub, border: '1px solid ' + t.line,
                    borderRadius: 18, padding: 8, marginBottom: 14
                }
            }, AVATARS.map(function (av) {
                var on = avatar === av;
                return h('button', {
                    key: av,
                    'aria-label': av,
                    onClick: function () { setAvatar(av); saveAvatar(av); setGridOpen(false); },
                    style: {
                        aspectRatio: '1 / 1', border: on ? '2px solid ' + ac.f : '2px solid transparent',
                        background: on ? ac.f + '2e' : t.card,
                        borderRadius: 12, cursor: 'pointer', padding: 0,
                        fontSize: 19, lineHeight: 1,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        transform: on ? 'scale(1.08)' : 'none',
                        boxShadow: on ? '0 2px 0 ' + ac.e : 'none',
                        transition: 'transform .12s ease'
                    }
                }, av);
            }));

            // — Avatar ya escogido: su carita (y su nombre, si viene del libro); al tocarla se abre la cuadrícula —
            var chosen = h('div', { key: 'av', style: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginBottom: 14 } }, [
                h('button', {
                    key: 'b', 'aria-label': 'Cambiar avatar', onClick: function () { setGridOpen(true); },
                    style: {
                        position: 'relative', width: 64, height: 64, borderRadius: 20, cursor: 'pointer', padding: 0,
                        border: '2px solid ' + ac.f, background: ac.f + '2e', fontSize: 34, lineHeight: 1,
                        display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 3px 0 ' + ac.e
                    }
                }, [avatar, h('span', { key: 'p', style: { position: 'absolute', right: -6, bottom: -6, width: 24, height: 24, borderRadius: 99,
                    background: t.card, boxShadow: t.cardShadow, fontSize: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' } }, '✏️')]),
                nameLocked ? h('span', { key: 'n', style: { fontFamily: FRED, fontWeight: 700, fontSize: 22, color: t.ink } }, name) : null
            ]);

            var inputStyle = {
                width: '100%', boxSizing: 'border-box',
                background: t.cardSub, border: '2px solid ' + t.line,
                borderRadius: 16, padding: '13px 14px',
                fontFamily: FRED, fontWeight: 600, fontSize: 16,   // 16px: evita el zoom de iOS
                color: t.ink, outline: 'none', textAlign: 'center'
            };

            // — Nombre: DEBAJO de los avatares —
            var nameField = h('div', { key: 'name', style: { marginBottom: 14 } }, [
                label('Tu nombre'),
                h('input', {
                    key: 'i',
                    value: name,
                    onChange: function (e) { setName(e.target.value); },
                    onBlur: function () { saveName(name); },
                    placeholder: 'Escribe tu nombre',
                    maxLength: 22,
                    style: inputStyle
                })
            ]);

            // — Código de sala —
            var codeField = h('div', { key: 'code', style: { marginBottom: 16 } }, [
                label('Código de la sala'),
                h('input', {
                    key: 'i',
                    ref: codeRef,
                    value: code,
                    onChange: function (e) {
                        setCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, codeLen));
                    },
                    onKeyDown: function (e) { if (e.key === 'Enter') submit(); },
                    placeholder: '····'.slice(0, codeLen),
                    inputMode: props.numericCode === false ? 'text' : 'numeric',
                    autoComplete: 'off',
                    maxLength: codeLen,
                    style: Object.assign({}, inputStyle, {
                        fontSize: 30, fontWeight: 700, letterSpacing: '.25em',
                        padding: '15px 14px', textIndent: '.25em'
                    })
                })
            ]);

            var errorBox = props.error ? h('p', {
                key: 'err',
                style: {
                    fontFamily: NUN, fontWeight: 700, fontSize: 12.5, color: t.dark ? '#FF8A8A' : '#C0392B',
                    textAlign: 'center', margin: '0 0 10px'
                }
            }, props.error) : null;

            var cta = h('button', {
                key: 'cta',
                onClick: submit,
                disabled: !ready,
                style: {
                    width: '100%', border: 'none', cursor: ready ? 'pointer' : 'not-allowed',
                    borderRadius: 18, padding: '15px 12px',
                    background: ready ? 'linear-gradient(150deg, ' + ac.f + ', ' + ac.e + ')' : t.cardEdge,
                    boxShadow: ready ? '0 4px 0 ' + ac.e : 'none',
                    color: ready ? '#fff' : t.faint,
                    fontFamily: FRED, fontWeight: 700, fontSize: 17, letterSpacing: '.02em'
                }
            }, props.busy ? 'Entrando…' : 'Entrar a la sala');

            var card = h('div', {
                key: 'card',
                style: {
                    width: '100%',
                    background: t.card, borderRadius: 26, padding: 20,
                    boxShadow: t.cardShadow
                }
            }, [hero, rules,
                gridOpen ? h('div', { key: 'av' }, [label('Escoge tu avatar'), grid]) : chosen,
                nameLocked ? null : nameField, codeField, errorBox, cta]);

            // `banner`: nodo opcional que el juego pinta ENCIMA de la tarjeta —
            // por ejemplo el aviso de "tienes una partida a medias, ¿reconectas?"
            // de Periplo Party. Sin esta rendija, estandarizar la pantalla le
            // habría quitado al alumno su única forma de volver a una sala caída.
            var stack = h('div', {
                key: 'stack',
                style: {
                    width: '100%', maxWidth: 380, margin: 'auto',
                    display: 'flex', flexDirection: 'column', gap: 12
                }
            }, props.banner ? [h('div', { key: 'b' }, props.banner), card] : [card]);

            return page(h, t, bar, stack);
        };
    }

    window.PERIPLO_JOIN = {
        THEMES: THEMES,
        theme: theme,
        AVATARS: AVATARS,
        loadName: loadName, saveName: saveName,
        loadAvatar: loadAvatar, saveAvatar: saveAvatar,
        createJoinScreen: createJoinScreen,
        createWelcomeScreen: createWelcomeScreen
    };
})();
