/* ══════════════════════════════════════════════════════════════
   PERIPLO — Interruptor global de sonido
   ══════════════════════════════════════════════════════════════
   El problema: en casi todos los juegos el audio es AUTOMÁTICO (la
   palabra se pronuncia sola al aparecer). Eso está bien en clase y
   estorba en todos los demás lados: el alumno en el gym, en el
   trabajo o en su compu ya está escuchando música. Si tiene que
   elegir entre la música y el juego, elige la música — y cierra el
   juego. Un solo switch resuelve eso.

   Es UNA sola preferencia para TODOS los juegos (llave compartida en
   localStorage), no un botón por juego. Se prende y se apaga desde la
   hoja de Pausa (periplo-gamebar.js), que es la única superficie que
   todos los juegos ya comparten.

   USO:  <script src="periplo-sound.js"></script>   ← antes de los demás
         window.PERIPLO_SOUND.isMuted()
         window.PERIPLO_SOUND.setMuted(true|false)
         window.PERIPLO_SOUND.toggle()
         window.PERIPLO_SOUND.subscribe(fn)   → fn(muted); devuelve unsub

   Qué silencia:
     · Todo lo que pase por periplo-audio.js (TTS + mp3 de ElevenLabs).
     · Cualquier speechSynthesis.speak() del juego que sea — va parchado
       aquí abajo, así los juegos con voz propia (jeopardy, phonechat,
       voicereply, audiotranslator, connect4…) obedecen sin tocarles
       una línea.
     · Los efectos WebAudio de cada juego, que consultan isMuted().

   Qué NO silencia: un <audio> que el juego controle a mano (el reproductor
   de listening.html, donde el audio ES el ejercicio). Ahí silenciar sería
   romper la actividad, no ajustarla.
   ══════════════════════════════════════════════════════════════ */
(function () {
    'use strict';
    if (window.PERIPLO_SOUND) return;               // no instalar dos veces

    // DOS CANALES INDEPENDIENTES, y la razón importa:
    //   · AMBIENTE  (este KEY) — efectos y música de fondo. Es adorno.
    //   · VOZ       (VKEY)     — la pronunciación. Es el material de estudio.
    // Antes había uno solo, así que al alumno que le hartaba la música no le
    // quedaba más que apagar TAMBIÉN el audio con el que está aprendiendo.
    // Ese era justo el precio que no queríamos cobrarle.
    var KEY = 'periplo-sound';                      // 'on' | 'off' — ambiente
    var muted = false;
    try { muted = localStorage.getItem(KEY) === 'off'; } catch (e) {}

    var VKEY = 'periplo-voice';                     // 'on' | 'off' — pronunciación
    var vmuted = false;
    try { vmuted = localStorage.getItem(VKEY) === 'off'; } catch (e) {}

    var listeners = [], vlisteners = [];
    function emit()  { listeners.slice().forEach(function (fn) { try { fn(muted); } catch (e) {} }); }
    function vemit() { vlisteners.slice().forEach(function (fn) { try { fn(vmuted); } catch (e) {} }); }

    function setMuted(v) {
        v = !!v;
        if (v === muted) return;
        muted = v;
        try { localStorage.setItem(KEY, muted ? 'off' : 'on'); } catch (e) {}
        emit();
    }

    function setVoiceMuted(v) {
        v = !!v;
        if (v === vmuted) return;
        vmuted = v;
        try { localStorage.setItem(VKEY, vmuted ? 'off' : 'on'); } catch (e) {}
        // Apagar es inmediato: lo que ya esté hablando se corta en el acto.
        if (vmuted) { try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) {} }
        vemit();
    }

    function sub(list, get) {
        return function (fn) {
            if (typeof fn !== 'function') return function () {};
            list.push(fn);
            try { fn(get()); } catch (e) {}
            return function () { var i = list.indexOf(fn); if (i > -1) list.splice(i, 1); };
        };
    }

    window.PERIPLO_SOUND = {
        // Ambiente (efectos + música). Nombres SIN cambiar: los usan todos los
        // renderers y el gamebar, y renombrarlos sería tocar veinte archivos.
        isMuted:   function () { return muted; },
        setMuted:  setMuted,
        toggle:    function () { setMuted(!muted); },
        subscribe: sub(listeners, function () { return muted; }),
        // Voz (pronunciación). Canal nuevo, independiente.
        isVoiceMuted:   function () { return vmuted; },
        setVoiceMuted:  setVoiceMuted,
        toggleVoice:    function () { setVoiceMuted(!vmuted); },
        subscribeVoice: sub(vlisteners, function () { return vmuted; })
    };

    // ── Red de seguridad: speechSynthesis.speak ──────────────────────────
    // Varios juegos hablan sin pasar por periplo-audio.js. En vez de editar
    // cada uno, el switch se cuela en la API del navegador.
    // Ojo: cuando está silenciado NO basta con no hablar — muchos juegos
    // avanzan de item en el onend de la utterance. Si nunca llega, el juego
    // se queda trabado. Por eso se dispara un onend sintético.
    try {
        var synth = window.speechSynthesis;
        if (synth && !synth.__periploMuted) {
            var origSpeak = synth.speak.bind(synth);
            synth.speak = function (u) {
                // Va contra el canal de VOZ, no el de ambiente: esto es habla.
                if (!vmuted) return origSpeak(u);
                setTimeout(function () {
                    try { if (u && typeof u.onend === 'function') u.onend({ type: 'end', utterance: u }); } catch (e) {}
                }, 30);
            };
            synth.__periploMuted = true;
        }
    } catch (e) {}
})();
