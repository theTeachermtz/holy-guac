/* ══════════════════════════════════════════════════════════════
   PERIPLO — Hoja de Pausa estándar para juegos
   ══════════════════════════════════════════════════════════════
   UNA sola pantalla de pausa para TODOS los juegos. Hace dos cosas:

   1. Es el freno del gesto de atrás. El alumno que desliza por
      costumbre no pierde la partida: cae aquí y decide.
   2. Es el cajón donde viven los controles que NO son el juego.
      Cada banner tenía su propio surtido — el sol del tema, el
      sonido, las pistas, "ver la lista de palabras" — y entre los
      44px de cada botón y la isla del iPhone no cabía el marcador.
      Si un control no es indispensable a primera vista, va aquí.

   ── ORDEN DE LOS BOTONES ─────────────────────────────────────
   Siempre el mismo, en todos los juegos, para que el alumno no
   tenga que volver a buscar dónde quedó nada:

       AJUSTES     Sonido · Tema           ← constantes, siempre
                   …los del juego          ← variables, al final
       PARTIDA     Reanudar
                   Reiniciar · Salir

   Las constantes nunca cambian de lugar. Lo que cada juego agrega
   se acomoda DESPUÉS de ellas, nunca en medio.

   ── USO ──────────────────────────────────────────────────────
   Dos líneas antes de </body> (el orden importa: sound primero):
       <script src="periplo-sound.js"></script>
       <script src="periplo-gamebar.js"></script>

   El banner del juego abre la hoja con su propio botón:
       onClick={() => window.PeriploGamebar.open()}

   Un juego agrega SUS controles (los variables):
       window.PeriploGamebar.setItems([
         { id:'hints', icon:'💡', label:'Pistas', on:showHints,
           tone:'yellow', onClick:() => setShowHints(v => !v) },
         { id:'list',  icon:'📋', label:'Ver la lista de palabras',
           tone:'blue', close:true, onClick:() => setPanel('words') },
       ]);
   `on` booleano ⇒ es un interruptor (se pinta prendido/apagado y la
   hoja se queda abierta). Sin `on` ⇒ es una acción. `close:true` cierra
   la hoja al tocarlo. La lista se reemplaza completa en cada llamada,
   así que un componente de React puede llamarlo en cada render.
   `choices:[{id,icon,label}]` + `onPick(id)` ⇒ desplegable: un solo tile
   (ancho completo) con ▾ que abre las opciones debajo; `value` = la elegida.

   ── API ──────────────────────────────────────────────────────
     open() · close() · isOpen()
     setItems(array)            controles propios del juego
     onRestart(fn)              reinicio suave; sin esto, recarga la página
     getTheme() · setTheme(k) · onTheme(fn)      'light' | 'dark'

   Banderas (setear ANTES del script):
     window.PERIPLO_NO_GAMEBAR        → desactiva todo.
     window.PERIPLO_GAMEBAR_FLOATING  → botón ⏸ flotante (juegos sin banner).
     window.PERIPLO_HOME_URL          → a dónde va "Volver al portal".
     window.PERIPLO_GAMEBAR_NO_SOUND  → esconde el interruptor de Sonido. Solo
                                        para juegos cuyo audio el interruptor
                                        no puede alcanzar (un reproductor de
                                        YouTube, por ejemplo). Un botón que no
                                        hace nada es peor que no tenerlo.

   Eventos: 'periplo:pause' al abrir · 'periplo:resume' al cerrar
            'periplo:theme' (detail: 'light'|'dark') al cambiar el tema
   ══════════════════════════════════════════════════════════════ */
(function () {
    'use strict';
    if (window.PERIPLO_NO_GAMEBAR) return;
    if (window.__periploGamebar) return;
    window.__periploGamebar = true;

    var FLOATING  = !!window.PERIPLO_GAMEBAR_FLOATING;
    var NO_SOUND  = !!window.PERIPLO_GAMEBAR_NO_SOUND;
    var params    = new URLSearchParams(location.search);
    var isStudent = params.get('student') === 'true';

    // ── Tokens del portal ────────────────────────────────────────────────
    // Los mismos de student_portal / periplo-join. El alumno pasa del portal
    // al juego y a la pausa sin sentir que cambió de aplicación.
    var THEMES = {
        light: {
            dark: false,
            sheet: '#FFF8EC', card: '#FFFFFF', cardSub: '#FBF4EA',
            ink: '#33303B', ink2: '#8A8295', faint: '#B6AEBC',
            line: 'rgba(50,40,30,0.08)', cardEdge: '#EAD9BE', grab: '#E4D4B8',
            off: '#EDE6DB', offInk: '#A79F95',
            scrim: 'rgba(60,45,25,0.42)',
            flame: { f: '#FF6A3D', e: '#D8431A' }, green: { f: '#22B26A', e: '#178A4F' },
            blue:  { f: '#3B9BF0', e: '#1F73C9' }, yellow: { f: '#FFC22E', e: '#E29400' },
            purple:{ f: '#8B6CF0', e: '#6747D2' }, pink:   { f: '#FF5C8A', e: '#DB335F' }
        },
        dark: {
            dark: true,
            sheet: '#221C44', card: '#2A2350', cardSub: '#1E1940',
            ink: '#FBF7FF', ink2: '#A79FC9', faint: '#6E668F',
            line: 'rgba(255,255,255,0.09)', cardEdge: '#15102E', grab: '#3B3468',
            off: '#191436', offInk: '#7D74A6',
            scrim: 'rgba(8,6,20,0.62)',
            flame: { f: '#FF7A45', e: '#C9461C' }, green: { f: '#2ED27E', e: '#19914F' },
            blue:  { f: '#54A9FF', e: '#2E72CC' }, yellow: { f: '#FFCE3D', e: '#D89C00' },
            purple:{ f: '#A98BFF', e: '#7553E0' }, pink:   { f: '#FF6E9E', e: '#D43E72' }
        }
    };

    var THEME_KEY = 'periplo-portal-theme';
    function themeKey() {
        try { return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light'; } catch (e) { return 'light'; }
    }
    function T() { return THEMES[themeKey()]; }

    var themeListeners = [];
    function setTheme(k) {
        k = (k === 'dark') ? 'dark' : 'light';
        if (k === themeKey()) return;
        try { localStorage.setItem(THEME_KEY, k); } catch (e) {}
        themeListeners.slice().forEach(function (fn) { try { fn(k); } catch (e) {} });
        try { window.dispatchEvent(new CustomEvent('periplo:theme', { detail: k })); } catch (e) {}
        if (isOpen()) paint();                       // la propia hoja cambia de piel en vivo
    }
    function onTheme(fn) {
        if (typeof fn !== 'function') return function () {};
        themeListeners.push(fn);
        return function () { var i = themeListeners.indexOf(fn); if (i > -1) themeListeners.splice(i, 1); };
    }

    // ── Tipografías del portal ───────────────────────────────────────────
    var FONTS_ID = 'periplo-gamebar-fonts';
    function ensureFonts() {
        if (document.getElementById(FONTS_ID)) return;
        var l = document.createElement('link');
        l.id = FONTS_ID; l.rel = 'stylesheet';
        l.href = 'https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Nunito:wght@600;700;800&display=swap';
        document.head.appendChild(l);
    }
    var FRED = "Fredoka, 'Plus Jakarta Sans', system-ui, sans-serif";
    var NUN  = "Nunito, 'Plus Jakarta Sans', system-ui, sans-serif";

    // El hundido de 3px al presionar (el mismo .g-tile de los juegos) se inyecta
    // aquí: la hoja no puede depender del <style> de cada archivo.
    var CSS_ID = 'periplo-gamebar-css';
    function ensureCss() {
        if (document.getElementById(CSS_ID)) return;
        var st = document.createElement('style');
        st.id = CSS_ID;
        st.textContent =
            '[data-pgb-tile]{transition:transform .08s ease,box-shadow .08s ease;box-shadow:0 3px 0 var(--pgb-edge)}' +
            '[data-pgb-tile]:active{transform:translateY(3px);box-shadow:0 0 0 var(--pgb-edge)}' +
            '@media (prefers-reduced-motion:reduce){[data-pgb-sheet] *{transition:none!important}}';
        document.head.appendChild(st);
    }

    // ── Estado ───────────────────────────────────────────────────────────
    var sheet = null, cardEl = null, bodyEl = null;
    var leaving = false;
    var gameItems = [];                 // controles propios del juego (los variables)
    var itemsSig  = '';                 // firma de lo que se está mostrando (ver setItems)
    var restartFn = null;               // reinicio suave que registró el juego
    var openChoice = null;              // id del desplegable abierto (items con choices)

    function isOpen() { return !!sheet; }
    function muted() { return !!(window.PERIPLO_SOUND && window.PERIPLO_SOUND.isMuted()); }
    // Canal de voz. El fallback a isMuted() es para un periplo-sound.js viejo en
    // caché que todavía no tenga el canal: ahí los dos interruptores muestran lo
    // mismo, que es el comportamiento de antes — feo, pero no roto.
    function vmuted() {
        var S = window.PERIPLO_SOUND;
        if (!S) return false;
        return !!(S.isVoiceMuted ? S.isVoiceMuted() : S.isMuted());
    }

    // A dónde regresa "Salir". El alumno vuelve a SU portal (de ahí vino); un
    // teacher probando vuelve al hub. La regla de "el alumno no llega al hub"
    // es sobre el hub, no sobre su propio portal.
    function homeUrl() {
        if (window.PERIPLO_HOME_URL) return window.PERIPLO_HOME_URL;
        var ref = document.referrer || '';
        if (ref.indexOf('student_portal') > -1) return 'libro.html';
        if (isStudent) return 'libro.html';
        return 'libro.html';
    }
    function goHome() {
        leaving = true;
        // Si venía de una misión del Patio, PeriploSolo la cierra sin contarla.
        if (isStudent && window.PeriploSolo && window.PeriploSolo.exit) { window.PeriploSolo.exit(); return; }
        location.href = homeUrl();
    }

    // ── Piezas de UI ─────────────────────────────────────────────────────
    function el(tag, css, html) {
        var n = document.createElement(tag);
        if (css) n.style.cssText = css;
        if (html != null) n.innerHTML = html;
        return n;
    }
    function esc(s) {
        return String(s == null ? '' : s)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    /* Tile de ajuste: chip de color con el ícono + etiqueta + estado.
       Prendido = el chip toma el color del acento. Apagado = gris. Así se lee
       de un vistazo sin tener que interpretar el ícono. */
    function settingTile(t, item) {
        var isToggle = typeof item.on === 'boolean';
        var lit      = isToggle ? item.on : true;
        var ac       = t[item.tone] || t.blue;
        var b = el('button',
            '--pgb-edge:' + t.cardEdge + ';width:100%;border:none;cursor:pointer;text-align:left;' +
            'background:' + t.card + ';border-radius:16px;padding:11px 12px;' +
            'display:flex;align-items:center;gap:10px;-webkit-tap-highlight-color:transparent;');
        b.setAttribute('data-pgb-tile', '1');
        b.setAttribute('aria-label', item.label + (isToggle ? (item.on ? ': activado' : ': apagado') : ''));
        if (isToggle) b.setAttribute('aria-pressed', item.on ? 'true' : 'false');

        var hasChoices = Array.isArray(item.choices) && item.choices.length;
        var chipBg = lit ? 'linear-gradient(150deg,' + ac.f + ',' + ac.e + ')' : t.off;
        b.innerHTML =
            '<span style="flex-shrink:0;width:34px;height:34px;border-radius:11px;display:flex;' +
                'align-items:center;justify-content:center;font-size:17px;line-height:1;' +
                'background:' + chipBg + ';' + (lit ? '' : 'filter:grayscale(1);opacity:.7;') + '">' +
                esc(item.icon || '•') + '</span>' +
            '<span style="min-width:0;flex:1">' +
                '<span style="display:block;font-family:' + FRED + ';font-weight:600;font-size:13.5px;' +
                    'color:' + t.ink + ';line-height:1.25;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' +
                    esc(item.label) + '</span>' +
                (item.value ? '<span style="display:block;font-family:' + NUN + ';font-weight:700;font-size:10.5px;' +
                    'color:' + (lit ? ac.f : t.offInk) + ';margin-top:1px;letter-spacing:.02em">' +
                    esc(item.value) + '</span>' : '') +
            '</span>' +
            (hasChoices ? '<span style="flex-shrink:0;font-size:14px;color:' + t.ink2 + ';transition:transform .2s;' +
                (openChoice === item.id ? 'transform:rotate(180deg)' : '') + '">▾</span>' : '');
        if (hasChoices) b.setAttribute('aria-expanded', openChoice === item.id ? 'true' : 'false');

        b.addEventListener('click', function (e) {
            e.preventDefault(); e.stopPropagation();
            if (hasChoices) { openChoice = openChoice === item.id ? null : item.id; paint(); return; }
            try { item.onClick && item.onClick(item); } catch (err) {}
            if (item.close) close();
            else paint();                    // un interruptor deja la hoja abierta y se repinta
        });
        return b;
    }

    /* Opciones de un desplegable, debajo de su tile. Elegir = onPick + cerrar. */
    function choiceList(t, item) {
        var ac = t[item.tone] || t.blue;
        var box = el('div', 'grid-column:1 / -1;display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:6px;' +
            'background:' + t.card + ';border-radius:16px;padding:8px;margin-top:-2px;');
        item.choices.forEach(function (c) {
            var on = c.label === item.value || c.id === item.valueId;
            var o = el('button', 'border:2px solid ' + (on ? ac.f : 'transparent') + ';cursor:pointer;border-radius:12px;padding:8px 6px;' +
                'background:' + (on ? ac.f : 'transparent') + ';color:' + (on ? '#fff' : t.ink) + ';font-family:' + FRED + ';font-weight:600;font-size:13px;' +
                'display:flex;align-items:center;justify-content:center;gap:6px;-webkit-tap-highlight-color:transparent;');
            o.innerHTML = '<span style="font-size:16px;line-height:1">' + esc(c.icon || '') + '</span>' + esc(c.label);
            o.addEventListener('click', function (e) {
                e.preventDefault(); e.stopPropagation();
                try { item.onPick && item.onPick(c.id); } catch (err) {}
                openChoice = null; paint();
            });
            box.appendChild(o);
        });
        return box;
    }

    /* Botón de acción. `solid` = el principal (Reanudar), con degradado. */
    function actionBtn(t, label, sub, tone, solid, cb) {
        var ac = t[tone] || t.blue;
        var b = el('button',
            '--pgb-edge:' + (solid ? ac.e : t.cardEdge) + ';flex:1;border:none;cursor:pointer;' +
            'background:' + (solid ? 'linear-gradient(150deg,' + ac.f + ',' + ac.e + ')' : t.card) + ';' +
            'border-radius:' + (solid ? '18px' : '16px') + ';padding:' + (solid ? '14px 16px' : '12px 10px') + ';' +
            'display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;' +
            '-webkit-tap-highlight-color:transparent;');
        b.setAttribute('data-pgb-tile', '1');
        b.innerHTML =
            '<span style="font-family:' + FRED + ';font-weight:600;font-size:' + (solid ? '17px' : '13px') + ';' +
                'color:' + (solid ? '#fff' : t.ink) + '">' + esc(label) + '</span>' +
            (sub ? '<span style="font-family:' + NUN + ';font-weight:700;font-size:10.5px;' +
                'color:' + (solid ? 'rgba(255,255,255,.82)' : t.ink2) + '">' + esc(sub) + '</span>' : '');
        b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); cb(); });
        return b;
    }

    function sectionLabel(t, txt) {
        return el('p',
            'margin:0 0 8px 3px;font-family:' + FRED + ';font-weight:600;font-size:10px;' +
            'letter-spacing:.13em;text-transform:uppercase;color:' + t.faint + ';', esc(txt));
    }

    // ── Pintado del contenido ────────────────────────────────────────────
    // Se vuelve a pintar cada vez que se toca un interruptor: el estado que
    // muestra la hoja siempre es el de verdad, no una copia de cuando abrió.
    function paint() {
        if (!bodyEl) return;
        var t = T();
        bodyEl.innerHTML = '';
        if (cardEl) cardEl.style.background = t.sheet;
        if (sheet) sheet.style.background = t.scrim;

        // ── Encabezado ──
        var head = el('div', 'text-align:center;margin-bottom:16px;');
        head.innerHTML =
            '<div style="width:38px;height:4px;border-radius:99px;background:' + t.grab + ';margin:0 auto 14px"></div>' +
            '<div style="width:46px;height:46px;border-radius:15px;margin:0 auto 9px;display:flex;' +
                'align-items:center;justify-content:center;background:linear-gradient(150deg,' + t.purple.f + ',' + t.purple.e + ');' +
                'box-shadow:0 3px 0 ' + t.cardEdge + '">' +
                '<svg width="20" height="20" viewBox="0 0 24 24" fill="#fff">' +
                '<rect x="6" y="5" width="4" height="14" rx="1.5"/><rect x="14" y="5" width="4" height="14" rx="1.5"/></svg>' +
            '</div>' +
            '<h2 style="margin:0;font-family:' + FRED + ';font-weight:700;font-size:21px;color:' + t.ink + '">Pausa</h2>' +
            '<p style="margin:2px 0 0;font-family:' + NUN + ';font-weight:700;font-size:12px;color:' + t.ink2 + '">' +
                'Tu progreso de esta partida sigue aquí.</p>';
        bodyEl.appendChild(head);

        // ── AJUSTES: primero las constantes, después las del juego ──
        // Este orden es el contrato de la hoja. Sonido y Tema jamás se mueven
        // de lugar; lo que cada juego registre se forma detrás.
        var settings = [];
        // DOS interruptores, no uno. La pronunciación es material de estudio y
        // la música es adorno: al que le harta la música no se le puede cobrar
        // el precio de quedarse sin el audio con el que aprende.
        if (!NO_SOUND) {
            settings.push(
                { id: '__voice', icon: vmuted() ? '🔇' : '🗣️', label: 'Pronunciación', tone: 'blue',
                  on: !vmuted(), value: vmuted() ? 'Silenciada' : 'Activada',
                  onClick: function () {
                      var S = window.PERIPLO_SOUND;
                      if (S && S.toggleVoice) S.toggleVoice(); else if (S) S.toggle();
                  } });
            settings.push(
                { id: '__sound', icon: muted() ? '🔇' : '🎵', label: 'Música y efectos', tone: 'green',
                  on: !muted(), value: muted() ? 'Silenciados' : 'Activados',
                  onClick: function () { window.PERIPLO_SOUND && window.PERIPLO_SOUND.toggle(); } });
        }
        settings.push(
            { id: '__theme', icon: t.dark ? '🌙' : '☀️', label: 'Tema', tone: 'yellow',
              on: true, value: t.dark ? 'Noche' : 'Día',
              onClick: function () { setTheme(t.dark ? 'light' : 'dark'); } });
        settings = settings.concat(gameItems);

        bodyEl.appendChild(sectionLabel(t, 'Ajustes'));
        var grid = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:18px;');
        // Los desplegables van al final y a lo ancho, con sus opciones debajo.
        var plain = settings.filter(function (it) { return !(it.choices && it.choices.length); });
        var drops = settings.filter(function (it) { return it.choices && it.choices.length; });
        plain.forEach(function (it, i) {
            var tile = settingTile(t, it);
            // Un impar suelto al final ocupa el ancho completo en vez de dejar
            // un hueco: la retícula se ve terminada con cualquier número de items.
            if (i === plain.length - 1 && plain.length % 2 === 1) tile.style.gridColumn = '1 / -1';
            grid.appendChild(tile);
        });
        drops.forEach(function (it) {
            var tile = settingTile(t, it); tile.style.gridColumn = '1 / -1';
            grid.appendChild(tile);
            if (openChoice === it.id) grid.appendChild(choiceList(t, it));
        });
        bodyEl.appendChild(grid);

        // ── PARTIDA: las tres de siempre, siempre en el mismo lugar ──
        bodyEl.appendChild(sectionLabel(t, 'Partida'));
        var main = el('div', 'display:flex;margin-bottom:8px;');
        main.appendChild(actionBtn(t, 'Reanudar', 'Seguir jugando', 'green', true, close));
        bodyEl.appendChild(main);

        var row = el('div', 'display:flex;gap:8px;');
        row.appendChild(actionBtn(t, '↺  Reiniciar', 'Desde el principio', 'blue', false, function () {
            close();
            // Reinicio suave si el juego lo registró (conserva el mazo ya cargado);
            // si no, recargar es el reinicio que siempre funciona.
            if (restartFn) { try { restartFn(); return; } catch (e) {} }
            location.reload();
        }));
        row.appendChild(actionBtn(t, '🏠  Salir', 'Volver al portal', 'purple', false, goHome));
        bodyEl.appendChild(row);
    }

    // ── Abrir / cerrar ───────────────────────────────────────────────────
    function open() {
        if (sheet) return;
        ensureFonts(); ensureCss();
        var t = T();

        sheet = el('div',
            'position:fixed;inset:0;z-index:2147483647;display:flex;align-items:flex-end;justify-content:center;' +
            'background:' + t.scrim + ';-webkit-backdrop-filter:blur(7px);backdrop-filter:blur(7px);' +
            'opacity:0;transition:opacity .16s ease;');
        sheet.setAttribute('data-pgb-sheet', '1');
        sheet.setAttribute('role', 'dialog');
        sheet.setAttribute('aria-modal', 'true');
        sheet.setAttribute('aria-label', 'Pausa');

        cardEl = el('div',
            'width:100%;max-width:440px;background:' + t.sheet + ';' +
            'border-radius:28px 28px 0 0;box-shadow:0 -14px 44px rgba(0,0,0,.34);' +
            'padding:18px 18px calc(18px + env(safe-area-inset-bottom,0px));' +
            // La hoja nunca tapa la isla ni se pasa de la pantalla: si un juego
            // registra muchos controles, se scrollea por dentro.
            'max-height:calc(88dvh - env(safe-area-inset-top,0px));overflow-y:auto;-webkit-overflow-scrolling:touch;' +
            'transform:translateY(18px);transition:transform .2s cubic-bezier(.22,1,.36,1);');

        bodyEl = el('div', '');
        cardEl.appendChild(bodyEl);
        sheet.appendChild(cardEl);
        paint();

        sheet.addEventListener('click', function (e) { if (e.target === sheet) close(); });
        document.addEventListener('keydown', onKey);
        (document.body || document.documentElement).appendChild(sheet);
        requestAnimationFrame(function () {
            if (!sheet) return;
            sheet.style.opacity = '1';
            cardEl.style.transform = 'translateY(0)';
        });

        try { window.dispatchEvent(new CustomEvent('periplo:pause')); } catch (e) {}
    }

    function close() {
        openChoice = null;
        if (!sheet) return;
        var ov = sheet, cd = cardEl;
        sheet = null; cardEl = null; bodyEl = null;
        document.removeEventListener('keydown', onKey);
        ov.style.opacity = '0';
        if (cd) cd.style.transform = 'translateY(18px)';
        setTimeout(function () { if (ov.parentNode) ov.parentNode.removeChild(ov); }, 200);
        pushCushion();                                   // re-armar la trampa del gesto
        try { window.dispatchEvent(new CustomEvent('periplo:resume')); } catch (e) {}
    }

    function onKey(e) { if (e.key === 'Escape') { e.preventDefault(); close(); } }

    // ── Botón flotante ⏸ (solo para juegos sin banner donde meterlo) ─────
    function makeButton() {
        var t = T();
        var b = el('button',
            'position:fixed;top:calc(env(safe-area-inset-top,0px) + 10px);right:12px;z-index:2147483646;' +
            'width:42px;height:42px;border-radius:14px;border:none;cursor:pointer;' +
            '--pgb-edge:' + t.cardEdge + ';background:' + t.card + ';color:' + t.ink2 + ';' +
            'display:flex;align-items:center;justify-content:center;padding:0;-webkit-tap-highlight-color:transparent;');
        b.setAttribute('data-pgb-tile', '1');
        b.setAttribute('aria-label', 'Pausa');
        b.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">' +
            '<rect x="6" y="5" width="4" height="14" rx="1.5"/><rect x="14" y="5" width="4" height="14" rx="1.5"/></svg>';
        b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); open(); });
        return b;
    }

    // ── Trampa del gesto de atrás ────────────────────────────────────────
    function pushCushion() { try { history.pushState({ __pgb: 1 }, ''); } catch (e) {} }
    function onPop() {
        if (leaving) return;                             // salida ya confirmada: dejar pasar
        if (isOpen()) { close(); return; }               // gesto con la hoja abierta = reanudar
        open();
    }

    // ── API pública ──────────────────────────────────────────────────────
    window.PeriploGamebar = {
        open: open, close: close, isOpen: isOpen,
        // Reemplaza la lista completa de controles propios del juego. Se puede
        // llamar en cada render de React sin miedo: si la hoja está abierta se
        // repinta, y si no, queda listo para la próxima vez que abra.
        setItems: function (items) {
            var next = Array.isArray(items) ? items.filter(Boolean) : [];
            var sig = next.map(function (i) {
                return [i.id, i.icon, i.label, i.value, i.on, i.tone, (i.choices || []).length].join('\u0001');
            }).join('\u0002');
            var same = (sig === itemsSig);
            gameItems = next; itemsSig = sig;
            // Aunque el dibujo sea idéntico hay que quedarse con los onClick
            // nuevos (traen el estado fresco del render); lo que se evita es
            // rehacer el DOM, que es lo que rompía el toque.
            if (isOpen() && !same) paint();
        },
        onRestart: function (fn) { restartFn = (typeof fn === 'function') ? fn : null; },
        getTheme: themeKey, setTheme: setTheme, onTheme: onTheme
    };

    function init() {
        ensureFonts(); ensureCss();
        if (FLOATING) (document.body || document.documentElement).appendChild(makeButton());
        pushCushion();
        window.addEventListener('popstate', onPop);
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
