// Mudanza del audio (una sola vez, 12-dic-2026): copia los mp3 que usa
// es/israel-voz.json del bucket de Periplo al de Holy Guac, en la misma ruta
// tts-cache/<sha1>.mp3 (así la cache de holyguac-voz.mjs los sigue reconociendo
// y no se gasta ElevenLabs), y reescribe las URLs del json.
//
//   node scripts/mudar-audio.mjs
//
// Necesita en el proyecto holy-guac: Auth anónimo habilitado y storage.rules publicadas.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously } from 'firebase/auth';
import { getStorage, ref, uploadBytes, getDownloadURL, getMetadata } from 'firebase/storage';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FILE = path.join(ROOT, 'es', 'israel-voz.json');
const OLD = /^https:\/\/firebasestorage\.googleapis\.com\/v0\/b\/proyecto-periplo\.firebasestorage\.app\/o\/tts-cache%2F([0-9a-f]{40})\.mp3/;

const app = initializeApp({
    apiKey: 'AIzaSyCpSfcwMwdRXh5NIJOH9TmFbNgSpp6gP9M',
    authDomain: 'holy-guac.firebaseapp.com',
    projectId: 'holy-guac',
    storageBucket: 'holy-guac.firebasestorage.app',
    messagingSenderId: '457019490185',
    appId: '1:457019490185:web:96418fced400ad0ba5ab58'
});
await signInAnonymously(getAuth(app));
const storage = getStorage(app);

const raw = fs.readFileSync(FILE, 'utf8');
const map = JSON.parse(raw);
const done = new Map();   // url vieja → url nueva (varias llaves comparten mp3)
let copied = 0, reused = 0, failed = 0;
for (const lang of ['en', 'es']) {
    for (const [key, url] of Object.entries(map[lang] || {})) {
        const m = OLD.exec(url);
        if (!m) continue;
        try {
            if (!done.has(url)) {
                const fileRef = ref(storage, `tts-cache/${m[1]}.mp3`);
                try { await getMetadata(fileRef); reused++; }
                catch (_) {
                    const res = await fetch(url);
                    if (!res.ok) throw new Error(`HTTP ${res.status}`);
                    await uploadBytes(fileRef, Buffer.from(await res.arrayBuffer()), { contentType: 'audio/mpeg' });
                    copied++;
                }
                done.set(url, await getDownloadURL(fileRef));
            }
        } catch (e) { failed++; console.error(`✗ [${lang}] ${key}: ${e.message}`); }
    }
}
// Se reemplaza en el texto (no se re-serializa) para no mover el formato del json.
let out = raw;
for (const [a, b] of done) out = out.split(JSON.stringify(a)).join(JSON.stringify(b));
fs.writeFileSync(FILE, out);
console.log(`✓ copiados ${copied} · ya estaban ${reused} · fallaron ${failed}`);
process.exit(failed ? 1 : 0);
