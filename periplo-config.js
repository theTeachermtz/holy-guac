// ============================================================
// PERIPLO — Firebase Config compartida
// Edita SOLO este archivo para cambiar credenciales en todos los juegos
// ============================================================
window.PERIPLO_FIREBASE_CONFIG = {
    apiKey: "AIzaSyD4d-Kx1jQbgrKIdeOftv7BM729m7MIGPo",
    authDomain: "proyecto-periplo.firebaseapp.com",
    projectId: "proyecto-periplo",
    storageBucket: "proyecto-periplo.firebasestorage.app",
    messagingSenderId: "236795998392",
    appId: "1:236795998392:web:0da24b4f018611b55c844d"
};

// ============================================================
// OAuth Client ID (Web) — solo lo usa dashboard-schedule.html
// para crear eventos en Google Calendar con refresco silencioso.
//
// Dónde sacarlo:
//   Google Cloud Console -> proyecto "proyecto-periplo"
//   -> APIs y servicios -> Credenciales
//   -> "IDs de cliente de OAuth 2.0"
//   -> el que dice "Web client (auto created by Google Service)"
//
// Empieza con 236795998392- y termina en .apps.googleusercontent.com
//
// IMPORTANTE: en ese mismo cliente, agrega a "Orígenes autorizados de JavaScript":
//   https://proyecto-periplo.vercel.app
//   http://localhost:4137        (para probar en local)
//
// NO es un secreto — un client ID es público por diseño, igual que la key de Firebase.
window.PERIPLO_GOOGLE_CLIENT_ID = "236795998392-a49t60vivfle72kgbup2eqlvbb76mpg4.apps.googleusercontent.com";
