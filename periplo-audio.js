// ============================================================
// PERIPLO — Audio TTS compartido
// Si el item trae un audioUrl (mp3 pregenerado por scripts/update-audio.js
// con ElevenLabs y cacheado en Firebase Storage), lo reproduce directo.
// Si todavía no existe (palabra nueva sin voz generada), cae a la voz
// gratuita del navegador (Web Speech API) para que el juego nunca se
// quede mudo. Edita SOLO este archivo para cambiar el comportamiento
// de audio en todos los juegos.
//
// API pública (window.PERIPLO_AUDIO):
//   speak(text, lang, audioUrl)      · reproduce UN item (corta lo anterior)
//   preload(items)                   · baja de una vez los mp3 de ['word', …] o [{text,lang}]
//                                       (suenan al instante). Llamarlo al armar la partida.
//   speakSeq(items, opts?)           · reproduce [{text,audioUrl,lang}] en orden.
//                                       opts: { gap?:ms, onEnd?:fn }. Precarga los
//                                       mp3 → sin hueco entre palabra y frase.
//   stop()                           · corta todo
//   pause() / resume() / toggle()    · pausa/reanuda lo que esté sonando
//   seek(deltaSeg)                   · adelanta/retrocede N seg (solo mp3; TTS no)
//   isPlaying()                      · ¿algo sonando y NO en pausa?
//   subscribe(fn)                    · fn({playing,paused}) en cada cambio; devuelve unsub
// ============================================================
window.PERIPLO_AUDIO = (function () {
    let currentAudio = null;   // <audio> mp3 en curso (o null)
    let currentUtter = null;   // utterance TTS en curso (o null)
    let seq = null;            // secuencia activa {list,i,gap,gen,pre}
    let gen = 0;               // token de generación: invalida callbacks obsoletos
    let paused = false;
    let gapTimer = null;       // setTimeout del hueco entre items de una secuencia
    let pendingStep = null;    // el "siguiente item" que espera a que termine ese hueco
    let utterSerial = 0;       // invalida el onend que dispara speechSynthesis.cancel()
    let replayCurrent = null;  // cómo repetir la frase TTS en curso (ver pause/resume)
    const listeners = new Set();

    // Voz ElevenLabs para los juegos que llaman speak(texto) SIN audioUrl (memoria,
    // carriles…). scripts/update-voice-map.mjs genera periplo-voice-map.json
    // { en: { "texto normalizado": sha1 }, es: {…} } — inglés con la voz modelo,
    // español con el clon de Israel. Si el texto está ahí suena ese mp3; si no,
    // la voz del navegador como siempre. voiceKey = MISMA normalización que el script.
    let voiceMap = null;
    // El mapa guarda solo el sha1 del mp3 (tts-cache/<sha1>.mp3, lectura pública: no
    // lleva token). Un valor que ya sea URL completa se respeta tal cual.
    const TTS_BASE = 'https://firebasestorage.googleapis.com/v0/b/proyecto-periplo.firebasestorage.app/o/tts-cache%2F';
    const hashUrl = v => (v && /^[0-9a-f]{40}$/.test(v)) ? TTS_BASE + v + '.mp3?alt=media' : (v || null);
    const voiceKey = t => String(t || '').toLowerCase().replace(/[.,!?¿¡"“”]/g, '').replace(/\s+/g, ' ').trim();
    let mapReady = Promise.resolve(null);
    try {
        const base = (document.currentScript && document.currentScript.src) || location.href;
        mapReady = fetch(new URL('periplo-voice-map.json', base)).then(r => r.ok ? r.json() : null)
            .then(m => { voiceMap = m || null; return voiceMap; }).catch(() => null);
    } catch (e) {}
    const mappedUrl = (text, lang) => {
        if (!voiceMap || !text) return null;
        // lang 'brayan' = la voz de niño de Brayan (Combustible), tabla aparte del español.
        const tbl = lang === 'brayan' ? voiceMap.brayan : /^es/i.test(lang || '') ? voiceMap.es : (!lang || /^en/i.test(lang)) ? voiceMap.en : null;
        return hashUrl(tbl && tbl[voiceKey(text)]);
    };
    const urlOf = it => it.audioUrl || mappedUrl(it.text, it.lang);

    // ── iPhone: por qué a veces "una sí y una no" (Israel, 18-nov-2026) ──────────
    // 1) iOS (Safari Y Chrome, los dos son WebKit) solo deja sonar un <audio> que se
    //    echó a andar DENTRO de un toque. Antes cada palabra era un `new Audio()`
    //    nuevo: si sonaba desde un setTimeout (la siguiente pregunta, la cuenta 3-2-1,
    //    el amo leyendo la cinta) iOS lo callaba sin avisar; picarle a la pantalla
    //    "a lo menso" a veces coincidía con un toque y entonces sí sonaba. Ahora hay UN
    //    solo reproductor: se desbloquea con el primer toque y se reusa para todo.
    //    OJO: en iPhone el toque cuenta al SOLTAR (touchend/pointerup), no al pisar.
    // 2) Los efectos (WebAudio) igual: un AudioContext creado en `pointerdown` nace
    //    suspendido en iOS y se queda mudo para siempre. Aquí se registran todos y se
    //    despiertan en cada toque. Y `audioSession = playback` para que el switch de
    //    silencio del iPhone no calle los efectos.
    // 3) El retraso al tocar 🔊: Firebase manda los mp3 con `max-age=0`, así que cada
    //    toque volvía a pedirlo a la red. Ahora se bajan una vez (por /fbs/, el proxy de
    //    vercel.json, porque Firebase no da permiso CORS) y se guardan en memoria.
    //    Los juegos llaman preload([...]) al arrancar y suena al instante.
    // Las páginas con micro (Grábate, Chat) ponen `window.PERIPLO_USES_MIC = true` ANTES de cargar
    // este archivo: nacen en `play-and-record` y nunca pasan por `playback` (ver abajo por qué).
    const USES_MIC = window.PERIPLO_USES_MIC === true;
    try { if (navigator.audioSession) navigator.audioSession.type = USES_MIC ? 'play-and-record' : 'playback'; } catch (e) {}
    // OJO: con `playback` iOS PROHÍBE el micrófono (getUserMedia → InvalidStateError, en Safari y
    // Chrome; en compu no pasa). Grábate y Chat se rompían en iPhone por esto (18-nov). Así que
    // la primera vez que se pide el micro la sesión pasa a `play-and-record` y SE QUEDA ASÍ el resto
    // de la partida. Va aquí para que cualquier juego con micro lo herede.
    // (19-nov) Antes regresaba a `playback` al soltar el micro y la 1ª grabación salía bien pero la
    // 2ª tronaba con InvalidStateError: iOS apaga el micro con retraso y alternar la sesión de ida y
    // vuelta lo deja atorado. `play-and-record` tampoco se calla con el switch de silencio, así que
    // quedarse ahí no pierde nada.
    // (19-nov, 2ª vuelta) Ni así: cambiar a `play-and-record` justo antes de pedir el micro, en una
    // página que nació en `playback`, también falla desde la 1ª ("AudioSession category is not
    // compatible with audio capture"). Por eso las páginas con micro nacen ya en `play-and-record`
    // (PERIPLO_USES_MIC, arriba). Esto de aquí queda de red: si aun así truena, prueba `auto` y luego
    // `play-and-record`, y le pega al error la sesión que había (e.session) para el mensaje.
    if (navigator.audioSession && navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const md = navigator.mediaDevices, gum = md.getUserMedia.bind(md);
        const setType = t => { try { if (navigator.audioSession.type !== t) navigator.audioSession.type = t; } catch (e) { console.warn('periplo-audio: audioSession', t, e); } };
        const wait = ms => new Promise(r => setTimeout(r, ms));
        md.getUserMedia = async function (constraints) {
            if (!(constraints && constraints.audio)) return gum(constraints);
            setType('play-and-record');
            const tried = [];
            for (const t of ['play-and-record', 'auto', 'play-and-record']) {
                if (tried.length) { setType(t); await wait(400); }
                tried.push(navigator.audioSession.type);
                try { return await gum(constraints); }
                catch (e) {
                    if (!e || e.name !== 'InvalidStateError' || tried.length >= 3) {
                        try { e.session = tried.join('→'); } catch (x) {}
                        throw e;
                    }
                    console.warn('periplo-audio: micro rechazado con sesión', navigator.audioSession.type, e.message);
                }
            }
        };
    }
    const contexts = new Set();
    ['AudioContext', 'webkitAudioContext'].forEach(n => {
        const Orig = window[n];
        if (!Orig || Orig.__periplo) return;
        const Wrapped = function (...a) { const c = new Orig(...a); contexts.add(c); return c; };
        Wrapped.prototype = Orig.prototype; Wrapped.__periplo = true;
        try { window[n] = Wrapped; } catch (e) {}
    });
    let player = null, unlocked = false, silentUrl = null;
    const el = () => {
        if (player) return player;
        player = new Audio(); player.preload = 'auto';
        try { player.setAttribute('playsinline', ''); } catch (e) {}
        return player;
    };
    function silent() {   // 0.1 s de silencio en WAV, hecho aquí (sin archivo extra)
        if (silentUrl) return silentUrl;
        const n = 800, b = new ArrayBuffer(44 + n * 2), v = new DataView(b);
        const w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
        w(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); w(8, 'WAVE'); w(12, 'fmt '); v.setUint32(16, 16, true);
        v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 16000, true);
        v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, n * 2, true);
        return (silentUrl = URL.createObjectURL(new Blob([b], { type: 'audio/wav' })));
    }
    function onGesture() {
        contexts.forEach(c => { if (c.state !== 'running' && c.state !== 'closed') { try { c.resume(); } catch (e) {} } });
        if (unlocked || currentAudio) return;          // nunca cortar una palabra que ya suena
        const a = el();
        if (!a.paused && !a.ended) return;
        try { a.src = silent(); a.play().then(() => { unlocked = true; }).catch(() => {}); } catch (e) {}
    }
    ['touchend', 'pointerup', 'mousedown', 'click', 'keydown'].forEach(t =>
        document.addEventListener(t, onGesture, { capture: true, passive: true }));

    // Caché de mp3 en memoria: url original → blob: (listo para sonar sin red).
    const FBS = 'https://firebasestorage.googleapis.com/v0/b/';
    const blobs = new Map(), ready = new Map();
    const proxyOf = u => {
        // /fbs/<bucket>/<archivo> → vercel.json lo reenvía a tts-cache/<archivo> del bucket.
        const m = /^https:\/\/firebasestorage\.googleapis\.com\/v0\/b\/([^/]+)\/o\/tts-cache%2F([^?]+)(\?.*)?$/.exec(u);
        return m && /^https?:$/.test(location.protocol) ? `/fbs/${m[1]}/${m[2]}${m[3] || ''}` : null;
    };
    function warm(url) {
        if (!url) return Promise.resolve(null);
        if (blobs.has(url)) return blobs.get(url);
        const via = proxyOf(url);
        const p = !via ? Promise.resolve(null) : fetch(via)
            .then(r => r.ok ? r.blob() : null)
            .then(b => { if (!b || !b.size || !/audio|octet/.test(b.type || 'audio')) return null; const o = URL.createObjectURL(b); ready.set(url, o); return o; })
            .catch(() => null);
        blobs.set(url, p); return p;
    }
    // preload(['pool', 'beach']) o preload([{ text, lang }, …]) — inglés por default.
    function preload(items) {
        return mapReady.then(() => Promise.all((items || []).map(it => {
            const o = typeof it === 'string' ? { text: it, lang: 'en-US' } : (it || {});
            return warm(urlOf(o));
        })));
    }

    const hasTTS = () => 'speechSynthesis' in window;
    // Cancelar SOLO si algo suena o está en cola, y anotar cuándo. Chrome (Windows) pierde el
    // speak() que llega pegado a un cancel(): la frase se queda en cola, muda, hasta que otro
    // toque vuelve a llamar speak() (2-dic, Israel en Holy Cow: "sin sonido hasta mi click").
    // Y cada cancel() de más es trabajo del motor de voz en cada toque (la Memoria se trababa).
    let lastCancel = 0;
    const cancelTTS = () => {
        if (!hasTTS()) return;
        const s = window.speechSynthesis;
        if (s.speaking || s.pending) { try { s.cancel(); } catch (e) {} lastCancel = Date.now(); }
    };
    // Voz del navegador: una del idioma pedido, de preferencia LOCAL (Microsoft David/Zira
    // en Windows, Samantha en Mac). Las "Google …" de Chrome son de red y son las que se
    // traban tras un cancel(). Sin elegir voz, en una compu en español Chrome a veces
    // agarraba una voz en español para leer inglés, o ninguna.
    let voices = [];
    const loadVoices = () => { try { voices = window.speechSynthesis.getVoices() || []; } catch (e) {} };
    if (hasTTS()) { loadVoices(); try { window.speechSynthesis.addEventListener('voiceschanged', loadVoices); } catch (e) {} }
    function pickVoice(lang) {
        if (!voices.length) loadVoices();
        const want = String(lang || 'en-US').toLowerCase().replace('_', '-'), base = want.split('-')[0];
        const norm = v => String(v.lang || '').toLowerCase().replace('_', '-');
        const same = voices.filter(v => norm(v) === want), fam = voices.filter(v => norm(v).split('-')[0] === base);
        return same.find(v => v.localService) || fam.find(v => v.localService) || same[0] || fam[0] || null;
    }
    // Interruptor global (periplo-sound.js). Si ese módulo no está cargado en
    // este juego, nunca hay silencio: el default es que suene.
    // Contra el canal de VOZ, no el de ambiente: este módulo SOLO reproduce
    // pronunciación. Apagar efectos y música ya no la calla.
    const isMuted = () => !!(window.PERIPLO_SOUND && window.PERIPLO_SOUND.isVoiceMuted
        ? window.PERIPLO_SOUND.isVoiceMuted()
        : (window.PERIPLO_SOUND && window.PERIPLO_SOUND.isMuted()));
    // `replayCurrent` cuenta como activo: es una frase TTS que pausamos cancelándola
    // (ver pause()), así que sigue habiendo algo que reanudar aunque no suene nada.
    const active = () => !!(currentAudio || currentUtter || seq || replayCurrent);
    const state = () => ({ playing: active() && !paused, paused });
    const emit = () => { const s = state(); listeners.forEach(fn => { try { fn(s); } catch (e) {} }); };
    function subscribe(fn) { listeners.add(fn); try { fn(state()); } catch (e) {} return () => listeners.delete(fn); }

    // Corta TODO de raíz. Sube `gen` para que cualquier callback pendiente (ended /
    // onend / play().catch / setTimeout del gap) se ignore al comparar su gen.
    function clearGap() { if (gapTimer) { clearTimeout(gapTimer); gapTimer = null; } }
    function armGap(ms) { clearGap(); gapTimer = setTimeout(() => { gapTimer = null; const f = pendingStep; pendingStep = null; if (f) f(); }, ms); }

    function hardStop() {
        gen++; utterSerial++;
        clearGap(); pendingStep = null; replayCurrent = null;
        if (currentAudio) { try { currentAudio.pause(); } catch (e) {} currentAudio.onended = null; currentAudio.onerror = null; currentAudio = null; }
        cancelTTS();
        currentUtter = null; seq = null; paused = false;
    }
    function stop() { hardStop(); emit(); }

    // Duración estimada (seg) de un texto hablado — fallback cuando no hay mp3 con .duration.
    const estimateDur = txt => Math.max(0.6, (String(txt || '').split(/\s+/).filter(Boolean).length) / 2.2);

    // Reproduce un item; llama done(durSec) al terminar SOLO si la generación sigue
    // vigente. durSec = cuánto duró el clip (para calcular pausas de repetición).
    // Siempre el MISMO reproductor (ver "iPhone" arriba); si el mp3 ya está en la
    // caché suena el blob, si no la url directa (y de paso se guarda para la próxima).
    function playItem(it, myGen, done) {
        const url = urlOf(it);
        if (url) {
            const audio = el();
            currentAudio = audio; currentUtter = null; replayCurrent = null;
            cancelTTS();
            const fin = () => { if (myGen !== gen) return; const d = isFinite(audio.duration) ? audio.duration : estimateDur(it.text); audio.onended = null; audio.onerror = null; if (currentAudio === audio) currentAudio = null; done(d); };
            audio.onended = fin; audio.onerror = fin;
            const src = ready.get(url) || url;
            if (!ready.has(url)) warm(url);
            const rate = it.rate || 1;
            try { audio.src = src; audio.defaultPlaybackRate = rate; audio.playbackRate = rate; } catch (e) {}
            audio.play().then(() => { unlocked = true; }).catch(fin);
        } else if (hasTTS() && it.text) {
            const lang = it.lang || 'en-US', voice = pickVoice(lang);
            const make = () => {
                const x = new SpeechSynthesisUtterance(it.text);
                x.lang = lang; x.rate = 0.85 * (it.rate || 1); if (voice) x.voice = voice;
                return x;
            };
            let u = make();
            currentUtter = u; currentAudio = null;
            const d = estimateDur(it.text);
            // Android Chrome ignora speechSynthesis.pause(): ahí pausar = cancelar, así
            // que guardamos cómo volver a decir ESTA frase cuando el alumno reanude.
            replayCurrent = () => playItem(it, myGen, done, null);
            const mySer = ++utterSerial;   // el cancel() de pause() dispara onend: hay que ignorarlo
            // OJO con `replayCurrent = null` aquí: si la frase TERMINÓ, ya no hay nada
            // que reanudar, y dejarlo puesto hacía que active() —y por tanto el
            // `playing` de subscribe()— se quedara en true PARA SIEMPRE. Nadie lo notó
            // mientras nada consumía ese estado; en cuanto holycow lo usó para bajarle
            // a la música, la música se quedaba al 5% el resto de la partida. Solo le
            // pasaba a holycow porque es el único que a veces manda audioUrl null y cae
            // a esta rama. No tocar el `replayCurrent` que pone pause(): ese sí sirve.
            const live = () => myGen === gen && mySer === utterSerial;
            let started = false, watch = null;
            const finish = () => { if (watch) { clearTimeout(watch); watch = null; } if (!live()) return; currentUtter = null; replayCurrent = null; done(d); };
            // Cada intento con su propia frase: el cancel del reintento dispara onerror en la
            // frase vieja, y ese aviso ya no cuenta (solo escucha la del intento vigente).
            const hook = x => {
                const mine = () => x === u;
                x.onstart = () => { if (mine()) started = true; };
                x.onend = () => { if (mine()) finish(); };
                x.onerror = () => { if (mine()) finish(); };
            };
            // Arranque blindado (2-dic, dos vueltas). Chrome en Windows a veces se traba: el speak()
            // pegado a un cancel() se pierde, o el motor se queda en `paused` sin avisar onend.
            // Entonces: cancelar solo si algo suena (cancelTTS), esperar ~120 ms desde el último
            // cancel, resume() siempre, y un vigía: si en 1.2 s no arrancó, UN reintento (lo mismo
            // que hacía el click de Israel); si tampoco, se da por dicha para que el juego siga y la
            // música de Holy Cow vuelva a su volumen. El vigía ya no cancela de más.
            const synth = window.speechSynthesis;
            let tries = 0;
            const go = () => {
                if (!live()) return;
                tries++;
                hook(u);
                try { synth.resume(); } catch (e) {}
                try { synth.speak(u); } catch (e) { finish(); return; }
                watch = setTimeout(() => {
                    watch = null;
                    if (started || !live()) return;
                    if (tries < 2) { u = make(); if (currentUtter) currentUtter = u; cancelTTS(); setTimeout(go, 120); }
                    else finish();
                }, tries < 2 ? 1200 : 1500 + d * 1000);
            };
            cancelTTS();
            const wait = 120 - (Date.now() - lastCancel);
            if (wait > 0) setTimeout(go, wait); else go();
        } else { done(0); }
    }

    // opts.rate: velocidad (1 = normal; 0.75 = el "más lento" del dictado).
    function speak(text, lang, audioUrl, opts) {
        if (!text && !audioUrl) return;
        if (isMuted()) { hardStop(); emit(); return; }
        hardStop(); const myGen = gen;
        playItem({ text, lang, audioUrl, rate: opts && opts.rate }, myGen, () => { if (myGen === gen) emit(); });
        emit();
    }

    const GAP_MS = 140;         // pausa breve entre items (antes: el hueco lo daba la carga del mp3)
    // Modo "repeat" (PLAY ALL para practicar en voz alta): tras cada frase deja una
    // pausa ≈ lo que duró el clip × factor + extra, para que el alumno la repita
    // (el no nativo tarda un poco más que el native speaker) antes de la siguiente.
    const REPEAT_FACTOR = 1.3, REPEAT_EXTRA = 500;
    function speakSeq(items, opts) {
        hardStop();
        // Silenciado: no suena nada, pero SÍ se avisa el final. Varios juegos
        // encadenan en onEnd (pasar de item, soltar el input); sin ese aviso
        // se quedarían esperando para siempre.
        if (isMuted()) { emit(); if (opts && opts.onEnd) setTimeout(opts.onEnd, 0); return; }
        const list = (items || []).filter(it => it && (it.text || it.audioUrl));
        if (!list.length) { emit(); if (opts && opts.onEnd) opts.onEnd(); return; }
        const fixedGap = (opts && typeof opts.gap === 'number') ? opts.gap : GAP_MS;
        const repeat = !!(opts && opts.repeat);
        const myGen = gen;
        // Precarga los mp3 a la caché en memoria: suenan en el reproductor único sin hueco de red.
        list.forEach(it => warm(urlOf(it)));
        seq = { list, i: 0, gen: myGen };
        const step = () => {
            if (myGen !== gen || !seq) return;
            if (seq.i >= list.length) { seq = null; currentAudio = null; currentUtter = null; emit(); if (opts && opts.onEnd) opts.onEnd(); return; }
            const idx = seq.i++;
            playItem(list[idx], myGen, (durSec) => {
                if (myGen !== gen) return;
                const g = repeat ? Math.round((durSec || 0) * 1000 * REPEAT_FACTOR + REPEAT_EXTRA) : fixedGap;
                // El siguiente item pasa por pendingStep/armGap (no un setTimeout suelto):
                // así pause() puede congelar también el hueco. Antes, pausar durante el
                // hueco no cancelaba nada y la frase siguiente sonaba igual.
                if (seq && seq.i < list.length && g > 0) { pendingStep = step; if (!paused) armGap(g); }
                else step();
            });
        };
        step(); emit();
    }

    // Pausar de verdad: corta lo que suena Y congela el hueco hacia el siguiente item.
    // Los tres estados posibles cuentan como "sonando": mp3, TTS, o secuencia en el
    // hueco entre dos frases (sin esto, pausar en el hueco no hacía absolutamente nada).
    function pause() {
        if (paused) return;
        if (!(currentAudio || currentUtter || seq)) return;   // nada activo
        paused = true;
        clearGap();                                           // el siguiente item queda en pendingStep
        if (currentAudio) { try { currentAudio.pause(); } catch (e) {} }
        else if (currentUtter && hasTTS()) {
            // No usamos speechSynthesis.pause(): en Android es un no-op (o se reanuda
            // solo). Cancelamos e invalidamos su onend; al reanudar repetimos la frase.
            utterSerial++;
            try { window.speechSynthesis.cancel(); } catch (e) {}
            currentUtter = null;
        }
        emit();
    }
    function resume() {
        if (!paused) return;
        paused = false;
        if (currentAudio) { currentAudio.play().catch(() => {}); }
        else if (replayCurrent) { const f = replayCurrent; replayCurrent = null; f(); }   // frase TTS cancelada al pausar
        else if (pendingStep) { armGap(GAP_MS); }                                         // estábamos en el hueco
        emit();
    }
    function toggle() { if (paused) resume(); else if (active()) pause(); }

    // Adelanta/retrocede N segundos. Solo mp3 (currentAudio); TTS no soporta seek → no-op.
    function seek(delta) {
        if (currentAudio && isFinite(currentAudio.duration)) {
            let t = currentAudio.currentTime + delta;
            t = Math.max(0, Math.min(t, currentAudio.duration || t));
            try { currentAudio.currentTime = t; } catch (e) {}
            if (paused) { currentAudio.play().catch(() => {}); paused = false; emit(); }
        }
    }
    function isPlaying() { return active() && !paused; }

    // Apagar el sonido a media frase la corta en el acto (no espera a que
    // termine el clip en curso), que es lo que uno espera de un mute.
    // Solo el canal de voz corta la reproducción. (El fallback a subscribe() es
    // para un periplo-sound.js viejo en caché que aún no tenga el canal nuevo.)
    if (window.PERIPLO_SOUND) {
        const subV = window.PERIPLO_SOUND.subscribeVoice || window.PERIPLO_SOUND.subscribe;
        subV.call(window.PERIPLO_SOUND, m => { if (m) stop(); });
    }

    // hasVoice: ¿este texto tiene mp3 en el voice map? Para quien NO quiere caer a la
    // voz del navegador (Yostin con el clon de Israel, Brayan con su voz de niño). mapReady: promesa del mapa.
    const hasVoice = (text, lang) => !!mappedUrl(text, lang);
    return { speak, speakSeq, preload, stop, pause, resume, toggle, seek, isPlaying, subscribe, isMuted, hasVoice, mapReady };
})();
