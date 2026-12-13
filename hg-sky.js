/* ============================================================
   periplo-sky.js — el cielo de la hora (libro y juegos)
   ------------------------------------------------------------
   Un solo lugar para los tintes del cielo. El libro pinta fondo,
   barras y tarjetas con la fase de la hora (amanecer, día, tarde,
   noche) de la ciudad de la semana y guarda esa zona en TZ_KEY.
   Los juegos llaman PERIPLO_SKY.tint(THEMES) justo después de su
   const THEMES: en vez del fondo crema de antes, el mismo cielo
   que el alumno acaba de ver en el libro (Israel, 11-dic-2026).
   Script plano: va en el <head>, antes de los módulos.
   ============================================================ */
(function () {
    window.PERIPLO_SKY = {
        TZ_KEY: 'periplo-book-sky-tz',
        phase: function (h) { return h >= 5 && h < 8 ? 'dawn' : h >= 8 && h < 17 ? 'day' : h >= 17 && h < 20 ? 'dusk' : 'night'; },
        // Modo claro teñido con el cielo: fondo, barras y tarjetas toman un tono pálido del cielo.
        light: {
            day:   { bg: 'linear-gradient(180deg, #D4E6F5 0%, #E6EFF8 55%, #EEF2F7 100%)', chrome: '#D4E6F5', card: '#F5F9FC', cardSub: '#E5EEF6', cardEdge: '#C3D6E7', line: 'rgba(30,60,100,0.09)',
                     cardShadow: '0 4px 0 #C3D6E7, 0 12px 22px rgba(40,80,130,0.12)', navBg: 'rgba(205,224,242,0.94)', navEdge: 'rgba(30,60,100,0.10)', ink: '#22324A', ink2: '#66788F', faint: '#9FB0C3' },
            dusk:  { bg: 'linear-gradient(180deg, #E4D3E6 0%, #F1DEE0 55%, #F8E6DA 100%)', chrome: '#E4D3E6', card: '#FBF5F4', cardSub: '#F2E4E6', cardEdge: '#DDC6CF', line: 'rgba(90,46,60,0.09)',
                     cardShadow: '0 4px 0 #DDC6CF, 0 12px 22px rgba(120,60,80,0.12)', navBg: 'rgba(226,208,226,0.94)', navEdge: 'rgba(90,46,60,0.10)', ink: '#3A2B40', ink2: '#86708A', faint: '#BBA7BB' },
            dawn:  { bg: 'linear-gradient(180deg, #DCD8EE 0%, #EDE0EC 55%, #F9E8DC 100%)', chrome: '#DCD8EE', card: '#FAF7FA', cardSub: '#EEE8F2', cardEdge: '#D3CBE2', line: 'rgba(60,45,90,0.09)',
                     cardShadow: '0 4px 0 #D3CBE2, 0 12px 22px rgba(80,60,120,0.12)', navBg: 'rgba(218,212,236,0.94)', navEdge: 'rgba(60,45,90,0.10)', ink: '#2F2A45', ink2: '#7A7192', faint: '#ADA5C2' },
            night: { bg: 'linear-gradient(180deg, #CFD3EC 0%, #DDE0F1 55%, #E6E8F4 100%)', chrome: '#CFD3EC', card: '#F4F5FB', cardSub: '#E3E5F3', cardEdge: '#C0C5E2', line: 'rgba(30,35,80,0.09)',
                     cardShadow: '0 4px 0 #C0C5E2, 0 12px 22px rgba(40,45,110,0.14)', navBg: 'rgba(200,205,236,0.94)', navEdge: 'rgba(30,35,80,0.10)', ink: '#24284A', ink2: '#666C94', faint: '#A0A5C6' }
        },
        // Modo oscuro teñido con el cielo: sigue oscuro, pero en el tono del cielo.
        dark: {
            day:   { bg: 'linear-gradient(180deg, #13294A 0%, #0F2139 55%, #0B192B 100%)', chrome: '#0B192B', card: '#1B3554', cardSub: '#152B45', cardEdge: '#0A1626', line: 'rgba(255,255,255,0.09)',
                     cardShadow: '0 4px 0 #0A1626, 0 12px 24px rgba(0,0,0,0.4)', navBg: 'rgba(17,37,62,0.94)', navEdge: 'rgba(255,255,255,0.08)', ink: '#F2F7FC', ink2: '#93AECB', faint: '#5C7896' },
            dusk:  { bg: 'linear-gradient(180deg, #33203F 0%, #26172F 55%, #1C1023 100%)', chrome: '#1C1023', card: '#3B2648', cardSub: '#311F3D', cardEdge: '#160C1C', line: 'rgba(255,255,255,0.09)',
                     cardShadow: '0 4px 0 #160C1C, 0 12px 24px rgba(0,0,0,0.42)', navBg: 'rgba(44,27,54,0.94)', navEdge: 'rgba(255,255,255,0.08)', ink: '#FFF6F8', ink2: '#C9A7C1', faint: '#806179' },
            dawn:  { bg: 'linear-gradient(180deg, #282450 0%, #1F1B3D 55%, #17142E 100%)', chrome: '#17142E', card: '#322D5A', cardSub: '#29254B', cardEdge: '#110E24', line: 'rgba(255,255,255,0.09)',
                     cardShadow: '0 4px 0 #110E24, 0 12px 24px rgba(0,0,0,0.42)', navBg: 'rgba(36,32,70,0.94)', navEdge: 'rgba(255,255,255,0.08)', ink: '#FBF8FF', ink2: '#B3A9D4', faint: '#6F6894' },
            night: { bg: 'linear-gradient(180deg, #0D1236 0%, #0A0E2A 55%, #070A1F 100%)', chrome: '#070A1F', card: '#1B2050', cardSub: '#151A43', cardEdge: '#050817', line: 'rgba(255,255,255,0.09)',
                     cardShadow: '0 4px 0 #050817, 0 12px 24px rgba(0,0,0,0.45)', navBg: 'rgba(13,18,52,0.94)', navEdge: 'rgba(255,255,255,0.08)', ink: '#F5F6FF', ink2: '#9DA3D6', faint: '#5D63A0' }
        }
    };

    var S = window.PERIPLO_SKY;
    // Fase de ahora en la zona que usó el libro (si nunca abrió el libro, la del aparato).
    S.now = function () {
        var tz, h;
        try { tz = localStorage.getItem(S.TZ_KEY) || undefined; } catch (e) {}
        try { h = Number(new Intl.DateTimeFormat("en-US", { timeZone: tz, hour: "numeric", hourCycle: "h23" }).format(new Date())) % 24; }
        catch (e) { h = new Date().getHours(); }
        return S.phase(h);
    };
    // Tiñe en su lugar los temas claro y oscuro de un juego con el cielo de la hora.
    // Solo superficies y tinta; los colores de botones (flame, green…) se quedan.
    var KEYS = ["bg", "card", "cardSub", "cardEdge", "cardShadow", "line", "ink", "ink2", "faint", "navBg", "navEdge"];
    S.tint = function (themes) {
        if (!themes) return themes;
        var p = S.now();
        [["light", S.light], ["dark", S.dark]].forEach(function (pair) {
            var t = themes[pair[0]], c = pair[1][p];
            if (!t || !c) return;
            KEYS.forEach(function (k) { if (k in t) t[k] = c[k]; });
            if ("softShadow" in t) t.softShadow = c.cardShadow.split(", ").slice(1).join(", ");
        });
        return themes;
    };
})();
