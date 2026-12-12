/* ============================================================
 * es/hg-voz.js — la voz de Israel para los juegos de Holy Guac
 * ------------------------------------------------------------
 * Lee es/israel-voz.json (lo hace scripts/holyguac-voz.mjs) y expone:
 *   HG_VOZ.ready            → promesa: el mapa ya cargó
 *   HG_VOZ.url(lang, text)  → mp3 de ese texto ('es' | 'en') o undefined
 *   HG_VOZ.say(text)        → dice el texto en español (mp3; si no hay, voz del navegador)
 *   HG_VOZ.item(text)       → { text, lang, audioUrl } para PERIPLO_AUDIO.preload / speakSeq
 * Necesita periplo-audio.js. Misma normalización que el script.
 * ============================================================ */
(function () {
  const key = t => String(t || '').toLowerCase().replace(/[.,!?¿¡"“”«»]/g, '').replace(/\s+/g, ' ').trim();
  let MAP = { en: {}, es: {} };
  const base = (document.currentScript && document.currentScript.src) || location.href;
  const ready = fetch(new URL('israel-voz.json', base), { cache: 'no-cache' })
    .then(r => (r.ok ? r.json() : null)).then(j => { if (j) MAP = j; }).catch(() => {});
  const url = (lang, text) => (MAP[lang] || {})[key(text)];
  const item = (text) => ({ text, lang: 'es-MX', audioUrl: url('es', text) });
  const say = (text) => {
    const au = window.PERIPLO_AUDIO;
    if (!au || !String(text || '').trim()) return;
    ready.then(() => au.speak(text, 'es-MX', url('es', text)));
  };
  window.HG_VOZ = { ready, url, say, item, key };
})();
