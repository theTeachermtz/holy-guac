/**
 * tts-cache.js
 * Lógica compartida de generación + caché de audio con ElevenLabs, usada por
 * update-audio.js (flashcards) y los demás update-*-audio. Un solo
 * lugar para ajustar voz/velocidad/tono — no hay que tocar cada script.
 */

import { getStorage, ref, uploadBytes, getDownloadURL, getMetadata } from 'firebase/storage';
import crypto from 'crypto';

export const ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY || '';
// Voz elegida por Israel para flashcards/memorama/emojispell/anagram (palabras
// y frases cortas) — la femenina que estaba probando en emojispell.
export const VOICE_ID_EN = process.env.ELEVENLABS_VOICE_ID_EN || process.env.ELEVENLABS_VOICE_ID || 'aEO01A4wXwd1O8GPgGlF';
export const VOICE_ID_ES = process.env.ELEVENLABS_VOICE_ID_ES || process.env.ELEVENLABS_VOICE_ID || VOICE_ID_EN;
// Voz para lecturas (párrafos largos). VETADA la anterior (gfRt6Z3Z8aTbpLfexQ7N):
// Israel la descartó por sonar plana y aburrida. SIN default a propósito, igual
// que SPELL_VOICE_ID: si no está definida, las lecturas NO se generan — así no se
// queman créditos con la voz equivocada. Definir ELEVENLABS_READING_VOICE_ID
// cuando Israel elija la reemplazo (pendiente: lecturas van para fin de mes).
export const READING_VOICE_ID = process.env.ELEVENLABS_READING_VOICE_ID || '';
export const MODEL_ID = process.env.ELEVENLABS_MODEL_ID || 'eleven_multilingual_v2';

// Perilla de "qué tan educativa/lenta" suena la voz — todo ajustable por env var,
// sin tocar código. Defaults pensados para claridad de pronunciación:
//   STABILITY alto     = entrega más calmada y consistente, menos variación dramática
//   SIMILARITY_BOOST    = qué tanto se apega al timbre original de la voz
//   SPEED < 1.0         = más lento (rango típico soportado por ElevenLabs: 0.7–1.2)
export const VOICE_SETTINGS = {
    stability:        parseFloat(process.env.ELEVENLABS_STABILITY ?? '0.75'),
    similarity_boost:  parseFloat(process.env.ELEVENLABS_SIMILARITY_BOOST ?? '0.75'),
    speed:            parseFloat(process.env.ELEVENLABS_SPEED ?? '0.90'),
};

// Variedad de voces por juego (misma familia dashboard-fc). Cada juego lee
// palabras/frases con una voz distinta para que el alumno escuche variedad
// entre flashcards/memorama/emojispell/anagram, en vez de una sola voz
// repetida en los 4. Elegidas por Israel en ElevenLabs Voice Library.
export const GAME_VOICES = {
    flashcards: 'wWWn96OtTHu1sn8SRGEr',
    memorama:   'WAhoMTNdLdMoq1j3wf3I',
    emojispell: 'aEO01A4wXwd1O8GPgGlF',
    anagram:    'GlLKN8gKPpScsRIImeN1',
};

// Voces para lecturas tipo diálogo/entrevista (una por hablante, alternadas
// por orden de aparición). A = masculina de lecturas, B = femenina de juegos.
export const DIALOGUE_VOICES = [
    process.env.ELEVENLABS_DIALOGUE_VOICE_A || READING_VOICE_ID,
    process.env.ELEVENLABS_DIALOGUE_VOICE_B || VOICE_ID_EN,
].filter(Boolean);   // READING_VOICE_ID puede venir vacío (voz vetada, sin reemplazo aún)

// Voces de los juegos de frase (darts / fortress / holycow). Elegidas por Israel
// el 31-ago-2026 tras escuchar las muestras de try-voices.js. Una voz distinta por
// juego, igual que en GAME_VOICES, para que el alumno oiga variedad entre juegos.
//
// ⚠️ Solo lleva audio la frase CANÓNICA de cada ítem — la del ★ en el dashboard:
//    expected[0] en darts · en[0] en fortress y holycow.
// Las demás variantes aceptadas (hasta 24 por ítem) NO se generan: existen para
// que el matcher no rechace al alumno, no para leerse en voz alta. Generarlas
// multiplicaría el costo por 24 sin que nadie las oiga jamás.
export const PHRASE_GAME_VOICES = {
    holycow:  'XJVfsOvSwUXluggMM5Jj',
    darts:    'EST9Ui6982FZPSi7gCHi',
    fortress: 'n3yMmKmTfVCEM13Kk2lp',
};

// Voz para spell-the-phrase (frases completas). Israel la elige — más natural
// y energética que la de lecturas. SIN default a propósito: si no está definida,
// el script de spell no genera nada (evita quemar créditos con la voz equivocada).
export const SPELL_VOICE_ID = process.env.ELEVENLABS_SPELL_VOICE_ID || '';

/**
 * Limpia el texto ANTES de mandarlo a ElevenLabs y ANTES de hashear la cache
 * key. Quita la notación interna que la voz no debe leer: corchetes de huecos
 * [wake up], asteriscos/markdown de énfasis que mete Gemini, backticks y
 * headers. Efecto doble: el audio suena natural, y editar huecos o asteriscos
 * en el dashboard ya NO invalida el audio cacheado (el texto limpio es el mismo).
 */
export function ttsCleanText(text) {
    return (text || '')
        .replace(/\[([^\]]*)\]/g, '$1')
        .replace(/\*+([^*]+)\*+/g, '$1')
        .replace(/\*/g, '')
        .replace(/__([^_]+)__/g, '$1')
        .replace(/`/g, '')
        .replace(/^#+\s*/gm, '')
        // Emojis (ej. el emoji inicial de botMessage en phonechat) — la voz no los lee
        .replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, '')
        .replace(/[ \t]+/g, ' ')
        .replace(/\s*\n\s*/g, '\n')
        .trim();
}

export function makeStorage(app) {
    return getStorage(app);
}

export function cacheKey(text, voiceId) {
    // La key incluye el modelo y los ajustes de voz — si cambias velocidad/tono,
    // se genera una key distinta y no reusa el audio "viejo" con el ajuste anterior.
    // Se hashea el texto LIMPIO (ttsCleanText): agregar/quitar corchetes de huecos
    // o asteriscos no cambia la key, así que no regenera audio idéntico.
    const settingsSig = `${VOICE_SETTINGS.stability}-${VOICE_SETTINGS.similarity_boost}-${VOICE_SETTINGS.speed}`;
    return crypto.createHash('sha1').update(`${voiceId}::${MODEL_ID}::${settingsSig}::${ttsCleanText(text).toLowerCase()}`).digest('hex');
}

export async function findCached(storage, key) {
    try {
        const fileRef = ref(storage, `tts-cache/${key}.mp3`);
        await getMetadata(fileRef);
        return await getDownloadURL(fileRef);
    } catch (_) { return null; }
}

export async function generateAndCache(storage, text, voiceId) {
    const cleanText = ttsCleanText(text);
    const key = cacheKey(text, voiceId);
    const existing = await findCached(storage, key);
    if (existing) return { url: existing, cached: true };

    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
        method: 'POST',
        headers: {
            'xi-api-key': ELEVENLABS_API_KEY,
            'Content-Type': 'application/json',
            'Accept': 'audio/mpeg',
        },
        body: JSON.stringify({
            text: cleanText,
            model_id: MODEL_ID,
            voice_settings: VOICE_SETTINGS,
        }),
    });

    if (!res.ok) {
        const body = await res.text().catch(() => '');
        throw new Error(`ElevenLabs HTTP ${res.status} ${body.slice(0, 150)}`);
    }

    const buffer  = Buffer.from(await res.arrayBuffer());
    const fileRef = ref(storage, `tts-cache/${key}.mp3`);
    await uploadBytes(fileRef, buffer, { contentType: 'audio/mpeg' });
    const url = await getDownloadURL(fileRef);
    return { url, cached: false };
}
