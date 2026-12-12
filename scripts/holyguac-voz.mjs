// Voz de Holy Guac: genera el audio de es/periplo-israel.js (Israel explica) y de
// los bancos de es/hg-bancos.js, y escribe es/israel-voz.json ({ en: {llave: url}, es: {llave: url} }).
// Mapa propio, aparte de periplo-voice-map.json: el español no toca el inglés.
//
// Cada burbuja se parte por idioma (PERIPLO_ISRAEL.segments): lo de «…» va a
// ElevenLabs marcado como español y lo demás como inglés (turbo v2.5 deja forzar
// el idioma), así el clon no lee "He" /je/ ni "Do" /do/. Las dos con el clon de Israel.
//
//   node scripts/holyguac-voz.mjs          → genera lo que falte (lo hecho sale de la cache)
//   node scripts/holyguac-voz.mjs --dry    → solo lista los pedazos y caracteres
import fs from 'fs';
import path from 'path';
import vm from 'vm';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously } from 'firebase/auth';
import { ref, uploadBytes, getDownloadURL, getMetadata } from 'firebase/storage';
import { makeStorage, ELEVENLABS_API_KEY } from './tts-cache.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(HERE, '..');
const SRC = path.join(ROOT, 'es', 'periplo-israel.js');
const MAP_FILE = path.join(ROOT, 'es', 'israel-voz.json');
const BANCOS = path.join(ROOT, 'es', 'hg-bancos.js');
// Lo que dicen los juegos de es/ sin venir de un banco (la cuenta de memoria).
const FIXED_ES = ['tres', 'dos', 'uno', '¿Listos?', '¡Ya!'];
const DRY = process.argv.includes('--dry');

const ES_VOICE = process.env.ELEVENLABS_ES_VOICE_ID || '3Db33eM4UR2CSraivo8R';   // clon de Israel (grabado en español)
// Clon de Israel grabado en INGLÉS (9-dic): el de español leía el inglés con acento inventado.
const EN_VOICE = process.env.ELEVENLABS_EN_VOICE_ID || 'OTXSSNikj7xkBUiz7GZh';
// Los ajustes aprobados para el clon (perfil "guide" de update-voice-map.mjs).
const SETTINGS = { stability: 0.55, similarity_boost: 0.8, style: 0.3, use_speaker_boost: true, speed: 1.02 };
// El inglés va con turbo v2.5, que con el mismo speed suena más rápido que el multilingüe
// de Yostin: el intro de es/libro.html salió "a velocidad normal, correteado" (Israel, 5-dic).
// Más despacio para que se sienta cálido, al paso de Yostin.
const PROFILES = {
    en: { voice: EN_VOICE, model: 'eleven_turbo_v2_5', language: 'en', settings: { ...SETTINGS, speed: 0.9 } },
    es: { voice: ES_VOICE, model: 'eleven_multilingual_v2', language: '', settings: SETTINGS }
};

// Palabra suelta en español (9-dic, Israel): el multilingüe adivina el idioma y con una sola
// palabra adivina inglés (comes, lee, leo, come…). Esas van con turbo v2.5 forzado a español,
// como el inglés. Las frases siguen con el multilingüe (con contexto sí lo adivina bien).
const ES_WORD = { voice: ES_VOICE, model: 'eleven_turbo_v2_5', language: 'es', settings: { ...SETTINGS, speed: 0.9 } };
const isWord = t => !/s/.test(String(t).trim());

// Palabra que aun así sale mal: se le da una frase en español alrededor (previous/next_text,
// no se oye) para que sepa que es español y con qué tono. model: 'multi' (el de las frases) o
// 'turbo' (ES_WORD). Israel, 10-dic: «comes» salía «coms» y «come» con un tono raro.
//   node scripts/holyguac-voz.mjs --probar comes,come → genera las dos versiones e imprime las ligas
const CTX = {
    comes: { model: 'multi', previous: 'Tú siempre,', next: ', en la mañana, en casa.' },   // Israel escogió la A (10-dic)
    come:  { model: 'turbo', previous: 'Ella siempre,', next: ', en la mañana, en casa.' }  // Israel escogió la B (10-dic)
};

// Frases cortas que salen correteadas: velocidad propia (Israel, 9-dic: «Como pan» sonaba «comopan»).
const SPEED = { es: { 'Como pan': 0.82 } };

// MISMA normalización que es/israel.html.
const voiceKey = t => String(t || '').toLowerCase().replace(/[.,!?¿¡"“”«»]/g, '').replace(/\s+/g, ' ').trim();

const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(SRC, 'utf8'), sandbox);
vm.runInNewContext(fs.readFileSync(BANCOS, 'utf8'), sandbox);
const I = sandbox.window.PERIPLO_ISRAEL;
const segs = I.voiceSegments();
// Juegos de es/: lo que se oye es español (memoria: cada palabra + la cuenta; ninja: cada forma; spell: cada frase).
const esSet = new Set(segs.es);
FIXED_ES.forEach(t => esSet.add(t));
Object.values(sandbox.window.HG_BANCOS || {}).forEach(bank => {
    (bank.cards || []).forEach(c => { if (c.es) esSet.add(c.es.trim()); });
    // ninja: lo que suena (audio) y cada respuesta (la lista del final se toca para oír).
    // En el nivel de oído la respuesta es INGLÉS (oye español, rescata la traducción): esa no se graba.
    (bank.items || []).forEach(it => [it.audio, it.audio ? null : it.answer].forEach(t => { if (t) esSet.add(String(t).trim()); }));
    // spell: la frase completa sin corchetes (lo que dice el dictado y el repaso final).
    (bank.exercises || []).forEach(ex => { if (ex.phrase) esSet.add(ex.phrase.replace(/[\[\]]/g, '').trim()); });
    // holycow: la frase en español (se oye al armarla, al perder la vaca y en el repaso final).
    (bank.phrases || []).forEach(p => { if (p.es) esSet.add(p.es.trim()); });
    // darts: la ★ (suena al acertar, al fallar y en el repaso final).
    (bank.rounds || []).forEach(r => { if (r.answer) esSet.add(r.answer.trim()); });
    // wordcascade: cada forma que cae (Israel la dice al caer, al escaparse y en el tramo de oído).
    (bank.categories || []).forEach(c => (c.items || []).forEach(it => { if (it.es) esSet.add(it.es.trim()); }));
    // telasabes: la respuesta en español (suena al revelar) y, en 'listen', lo que dice Israel (say). Con su alt.
    if (bank.game === 'telasabes') (bank.rounds || []).forEach(r => (r.items || []).forEach(it => [it, it.alt].forEach(q => {
        if (!q) return;
        const t = q.type === 'listen' ? q.say : q.a;
        if (t) esSet.add(String(t).trim());
    })));
    // chat: la respuesta en español (suena al oír, al enviarse y en "Hear it") y lo que escribe Israel
    // (espanglish, suena al tocar su burbuja; sin emojis, como en es/chat.html) y su despedida.
    if (bank.game === 'chat') {
        const noEmoji = t => String(t || '').replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}\u{1F3FB}-\u{1F3FF}]/gu, '').replace(/\s+/g, ' ').trim();
        (bank.flow || []).forEach(f => [(f.es || [])[0], noEmoji(f.bot)].forEach(t => { if (t) esSet.add(String(t).trim()); }));
        if (bank.outro) esSet.add(noEmoji(bank.outro));
    }
    // lectura: cada frase de la historia (suena marcada, al tocarla y al releer).
    if (bank.game === 'lectura') (bank.paragraphs || []).forEach(pa => (pa.lines || []).forEach(l => { if (l.es) esSet.add(l.es.trim()); }));
});
segs.es = [...esSet];
for (const lang of ['en', 'es']) {
    console.log(`🗣️  ${lang}: ${segs[lang].length} pedazos · ${segs[lang].reduce((n, t) => n + t.length, 0)} caracteres`);
}
if (DRY) {
    for (const lang of ['en', 'es']) segs[lang].forEach(t => console.log(`  [${lang}] ${t}`));
    process.exit(0);
}
if (!ELEVENLABS_API_KEY) { console.error('Falta ELEVENLABS_API_KEY'); process.exit(1); }

const FIREBASE_CONFIG = {
    apiKey: 'AIzaSyD4d-Kx1jQbgrKIdeOftv7BM729m7MIGPo',
    authDomain: 'proyecto-periplo.firebaseapp.com',
    projectId: 'proyecto-periplo',
    storageBucket: 'proyecto-periplo.firebasestorage.app',
    messagingSenderId: '236795998392',
    appId: '1:236795998392:web:0da24b4f018611b55c844d'
};
const app = initializeApp(FIREBASE_CONFIG);
await signInAnonymously(getAuth(app));
const storage = makeStorage(app);

// Cache en Storage (tts-cache/): la llave incluye todo lo que cambia el audio.
async function gen(lang, text, ctx = lang === 'es' ? CTX[text] : null) {
    const prof = ctx ? (ctx.model === 'multi' ? PROFILES.es : ES_WORD) : lang === 'es' && isWord(text) ? ES_WORD : PROFILES[lang];
    const { voice, model, language } = prof;
    const speed = (SPEED[lang] || {})[text];
    const settings = speed ? { ...prof.settings, speed } : prof.settings;
    const previous = (ctx && ctx.previous) || '', next = (ctx && ctx.next) || '';
    const sig = JSON.stringify({ voice, model, language, settings, previous, next, text });
    const fileRef = ref(storage, `tts-cache/${crypto.createHash('sha1').update(sig).digest('hex')}.mp3`);
    try { await getMetadata(fileRef); return { url: await getDownloadURL(fileRef), cached: true }; } catch (_) {}
    const body = { text, model_id: model, voice_settings: settings };
    if (language) body.language_code = language;
    if (previous) body.previous_text = previous;
    if (next) body.next_text = next;
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}`, {
        method: 'POST', headers: { 'xi-api-key': ELEVENLABS_API_KEY, 'Content-Type': 'application/json', Accept: 'audio/mpeg' },
        body: JSON.stringify(body)
    });
    if (!res.ok) throw new Error(`HTTP ${res.status} ${(await res.text()).slice(0, 140)}`);
    await uploadBytes(fileRef, Buffer.from(await res.arrayBuffer()), { contentType: 'audio/mpeg' });
    return { url: await getDownloadURL(fileRef), cached: false };
}

const PROBAR = process.argv.indexOf('--probar');
if (PROBAR > 0) {
    // Contexto genérico: el sujeto delante y un complemento detrás (como en las frases de la lección).
    const SUJ = { o: 'Yo siempre', es: 'Tú siempre', e: 'Ella siempre', emos: 'Nosotros siempre', en: 'Ellos siempre' };
    for (const w of process.argv[PROBAR + 1].split(',')) {
        const end = Object.keys(SUJ).sort((a, b) => b.length - a.length).find(e => w.endsWith(e));
        const base = { previous: (SUJ[end] || 'Siempre') + ',', next: ', en la mañana, en casa.' };
        for (const model of ['multi', 'turbo']) console.log(w, model, (await gen('es', w, { ...base, model })).url);
    }
    process.exit(0);
}

const map = { voice: ES_VOICE, voiceEn: EN_VOICE, en: {}, es: {} };
let made = 0, reused = 0, failed = 0;
for (const lang of ['en', 'es']) {
    for (const text of segs[lang]) {
        try {
            const { url, cached } = await gen(lang, text);
            map[lang][voiceKey(text)] = url;
            cached ? reused++ : made++;
        } catch (e) { failed++; console.log(`❌ [${lang}] "${text}": ${e.message}`); }
    }
}
fs.writeFileSync(MAP_FILE, JSON.stringify(map, null, 1));
console.log(`✅ ${made} nuevos · ${reused} de cache · ${failed} fallidos → es/israel-voz.json`);
process.exit(0);
