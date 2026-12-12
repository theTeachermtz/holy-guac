/* ============================================================
 * periplo-combustible-store.js — Avance del combustible
 * ------------------------------------------------------------
 * Expone window.PERIPLO_COMBUSTIBLE_STORE. Con ?demo=1 guarda en este
 * navegador y no toca Firebase; sin demo usa el doc del alumno:
 *   students/{id}.combustible = { rounds: { '1-1': { at, errors } }, lastAt, flags }
 * load() también devuelve `student` (el doc completo) para la agenda del libro.
 * ============================================================ */
(function () {
  const STUDENTS_PATH = 'artifacts/periplo-app-v1/students';
  const DEMO_KEY = 'periplo-combustible-demo';
  const isDemo = new URLSearchParams(location.search).get('demo') === '1';
  const FB = 'https://www.gstatic.com/firebasejs/10.7.1/';

  let saveImpl = null;
  let signOutImpl = () => Promise.resolve();
  let flagImpl = () => Promise.resolve();
  let updateImpl = () => Promise.resolve();
  let fbPromise = null;

  /* Red débil (lo mismo que Max le puso al portal en agosto, SP-02..04):
     · long-polling en vez de WebChannel: el streaming se cuelga en celular con
       señal mala y en la app instalada del iPhone al volver de segundo plano;
       entonces ninguna lectura contesta ni falla → "Cargando…" eterno.
       El libro y periplo-book-content.js comparten el mismo Firestore: el
       primero que llega lo inicializa y el otro recibe ese mismo.
     · Sin cache en IndexedDB a propósito: su candado era la otra causa de la
       carga infinita del portal (Cinthia, Nayeli).
     · withTimeout: toda lectura tiene límite; si no contesta, falla y sale el
       "No pudimos cargar… Reintentar" que ya tiene cada pantalla. */
  const dbOf = (fs, app) => {
    try { return fs.initializeFirestore(app, { experimentalForceLongPolling: true }); }
    catch (e) { return fs.getFirestore(app); }   // ya inicializado por el otro archivo
  };
  const withTimeout = (p, ms) => {
    let to;
    const timer = new Promise((_, rej) => { to = setTimeout(() => rej(new Error('timeout')), ms); });
    return Promise.race([Promise.resolve(p).finally(() => clearTimeout(to)), timer]);
  };
  const READ_MS = 12000;

  // Firestore sin sesión obligatoria: el demo también lee la agenda real (solo lectura).
  const firestore = () => {
    if (!fbPromise) {
      fbPromise = Promise.all([
        import(FB + 'firebase-app.js'), import(FB + 'firebase-auth.js'), import(FB + 'firebase-firestore.js')
      ]).then(([appMod, auth, fs]) => {
        const app = appMod.getApps().length ? appMod.getApp() : appMod.initializeApp(window.PERIPLO_FIREBASE_CONFIG);
        return { app, auth, fs, db: dbOf(fs, app) };
      }).catch(e => { fbPromise = null; throw e; });   // sin señal: el siguiente intento vuelve a bajarlos
    }
    return fbPromise;
  };

  const readDemo = () => {
    try { return JSON.parse(localStorage.getItem(DEMO_KEY)) || {}; } catch (e) { return {}; }
  };

  async function loadDemo() {
    const data = readDemo();
    saveImpl = async (key, value, at) => {
      const cur = readDemo();
      const next = { ...cur, rounds: { ...(cur.rounds || {}), [key]: value }, lastAt: at };
      try { localStorage.setItem(DEMO_KEY, JSON.stringify(next)); } catch (e) {}
    };
    flagImpl = async (flag) => {
      const cur = readDemo();
      const next = { ...cur, flags: { ...(cur.flags || {}), [flag]: true } };
      try { localStorage.setItem(DEMO_KEY, JSON.stringify(next)); } catch (e) {}
    };
    updateImpl = async (patch) => {
      const cur = readDemo();
      try { localStorage.setItem(DEMO_KEY, JSON.stringify({ ...cur, student: { ...(cur.student || {}), ...patch } })); } catch (e) {}
    };
    const student = { id: 'demo', name: 'Demo', level: 'basic', ...(data.student || {}) };
    return { name: 'Demo', rounds: data.rounds || {}, lastAt: data.lastAt || 0, flags: data.flags || {}, demo: true, student };
  }

  /* Retos pendientes (periplo-book-progress.js): al ganar una casilla, el juego la anota aquí,
     en el cel, ANTES de mandarla a Firestore. Si la señal se cae o el alumno sale antes de que
     termine de guardar, la siguiente pantalla que cargue su cuenta (el libro u otro juego) la sube.
     Pasó con Magda el 7-dic: Spell de 3.1 South Congress jugado 3 veces y nunca llegó.
     Cada pendiente lleva el id del alumno de este cel, para no pasárselo a otro. */
  const PENDING_KEY = 'periplo-retos-pendientes';
  const ME_KEY = 'periplo-book-student';
  const readPending = () => { try { return JSON.parse(localStorage.getItem(PENDING_KEY)) || {}; } catch (e) { return {}; } };
  const writePending = (o) => { try { Object.keys(o).length ? localStorage.setItem(PENDING_KEY, JSON.stringify(o)) : localStorage.removeItem(PENDING_KEY); } catch (e) {} };
  const lastMe = () => { try { return localStorage.getItem(ME_KEY); } catch (e) { return null; } };
  // La primera vez que se ganó manda en `at`; las estrellas, la mejor.
  const mergeReto = (cur, add) => {
    const out = { ...(cur || {}), ...add, at: (cur && cur.at) || add.at };
    const st = Math.max((cur && cur.stars) || 0, add.stars || 0);
    if (st) out.stars = st; else delete out.stars;
    return out;
  };
  function queueReto(slot, entry) {
    if (isDemo) return;
    const all = readPending();
    all[slot] = { sid: lastMe(), entry: mergeReto(all[slot] && all[slot].entry, entry) };
    writePending(all);
  }
  function clearReto(slot) {
    const all = readPending();
    if (all[slot]) { delete all[slot]; writePending(all); }
  }
  // Sube los pendientes de este alumno; devuelve sus retos ya mezclados (para pintarlos al momento).
  async function flushPending(fs, db, id, retos) {
    const all = readPending();
    const mine = Object.entries(all).filter(([, v]) => v && v.entry && (!v.sid || v.sid === id));
    if (!mine.length) return retos;
    const next = { ...(retos || {}) };
    const patch = {};
    for (const [slot, v] of mine) {
      const m = mergeReto(next[slot], v.entry);
      if (JSON.stringify(m) !== JSON.stringify(next[slot] || null)) patch[slot] = m;
      next[slot] = m;
    }
    try {
      if (Object.keys(patch).length) await withTimeout(fs.setDoc(fs.doc(db, STUDENTS_PATH, id), { retos: patch }, { merge: true }), READ_MS);
      mine.forEach(([slot]) => delete all[slot]);
      writePending(all);
    } catch (e) { console.warn('retos pendientes:', e); }
    return next;
  }

  /* Lecciones de Yostin pendientes: lo mismo que los retos. Pasó con Magda el 9-dic:
     terminó "Yostin explica: WH con does", volvió al portal y la lección nunca llegó a Firestore. */
  const PENDING_LESSONS_KEY = 'periplo-lecciones-pendientes';
  const readPendingLessons = () => { try { return JSON.parse(localStorage.getItem(PENDING_LESSONS_KEY)) || {}; } catch (e) { return {}; } };
  const writePendingLessons = (o) => { try { Object.keys(o).length ? localStorage.setItem(PENDING_LESSONS_KEY, JSON.stringify(o)) : localStorage.removeItem(PENDING_LESSONS_KEY); } catch (e) {} };
  function queueLesson(id, entry) {
    if (isDemo) return;
    const all = readPendingLessons();
    all[id] = { sid: lastMe(), entry };
    writePendingLessons(all);
  }
  function clearLesson(id) {
    const all = readPendingLessons();
    if (all[id]) { delete all[id]; writePendingLessons(all); }
  }
  // La primera vez que la terminó manda: si ya está en Firestore, no se pisa.
  async function flushPendingLessons(fs, db, id, lessons) {
    const all = readPendingLessons();
    const mine = Object.entries(all).filter(([, v]) => v && v.entry && (!v.sid || v.sid === id));
    if (!mine.length) return lessons;
    const next = { ...(lessons || {}) };
    const patch = {};
    for (const [lid, v] of mine) if (!next[lid]) { patch[lid] = v.entry; next[lid] = v.entry; }
    try {
      if (Object.keys(patch).length) await withTimeout(fs.setDoc(fs.doc(db, STUDENTS_PATH, id), { lessons: patch }, { merge: true }), READ_MS);
      mine.forEach(([lid]) => delete all[lid]);
      writePendingLessons(all);
    } catch (e) { console.warn('lecciones pendientes:', e); }
    return next;
  }

  async function loadStudent() {
    const { app, auth, fs, db } = await firestore();
    const a = auth.getAuth(app);
    // onAuthStateChanged no tiene timeout: con la señal muriendo puede no hablar nunca (SP-04 del portal).
    const user = await withTimeout(new Promise(resolve => {
      const stop = auth.onAuthStateChanged(a, u => { stop(); resolve(u); });
    }), READ_MS);
    if (!user) { location.href = 'login.html'; return new Promise(() => {}); }

    const students = fs.collection(db, STUDENTS_PATH);
    let snap = await withTimeout(fs.getDocs(fs.query(students, fs.where('uid', '==', user.uid))), READ_MS);
    if (snap.empty) snap = await withTimeout(fs.getDocs(fs.query(students, fs.where('email', '==', user.email))), READ_MS);
    if (snap.empty) { location.href = 'login.html'; return new Promise(() => {}); }

    signOutImpl = () => auth.signOut(a).then(() => { location.href = 'login.html'; });
    const docSnap = snap.docs[0];
    const data = docSnap.data();
    try { localStorage.setItem(ME_KEY, docSnap.id); } catch (e) {}
    data.retos = await flushPending(fs, db, docSnap.id, data.retos);
    data.lessons = await flushPendingLessons(fs, db, docSnap.id, data.lessons);
    saveImpl = (key, value, at) => fs.setDoc(
      fs.doc(db, STUDENTS_PATH, docSnap.id),
      { combustible: { rounds: { [key]: value }, lastAt: at } },
      { merge: true }
    );
    flagImpl = (flag) => fs.setDoc(
      fs.doc(db, STUDENTS_PATH, docSnap.id),
      { combustible: { flags: { [flag]: true } } },
      { merge: true }
    );
    updateImpl = (patch) => fs.setDoc(fs.doc(db, STUDENTS_PATH, docSnap.id), patch, { merge: true });
    const progress = data.combustible || {};
    return {
      name: nameOf(data),
      rounds: progress.rounds || {}, lastAt: progress.lastAt || 0, flags: progress.flags || {}, demo: false,
      student: { id: docSnap.id, ...data }
    };
  }

  /* Notificaciones push: lo mismo que el portal viejo (build/src/student_portal.jsx, subscribeToPush):
     misma llave, mismo service worker, mismos campos (pushTokens, pushDiag) que lee students.html
     y usa el backend. Un token por dispositivo (máx. 5 por alumno); el de este dispositivo se
     recuerda en localStorage para saber si el interruptor está prendido aquí. */
  const VAPID_KEY = 'BLoaBmXZd3wcJpLabMHls3G6xaL4LkTX1WN6f5tGI9SDlfQCp2U_7UTfGJoPEOZcR9lLavtQsfU2JaKu7J_EEgM';
  const PUSH_KEY = 'periplo-push-token';
  const isStandalone = () => (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  const isIOS = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const pushSupported = () => 'serviceWorker' in navigator && 'PushManager' in window && typeof Notification !== 'undefined';
  // 'on' · 'off' · 'denied' (lo bloqueó en su cel) · 'install' (iPhone sin instalar) · 'unsupported'
  const pushState = (student) => {
    if (isIOS() && !isStandalone()) return 'install';
    if (!pushSupported()) return 'unsupported';
    if (Notification.permission === 'denied') return 'denied';
    let mine = null; try { mine = localStorage.getItem(PUSH_KEY); } catch (e) {}
    return Notification.permission === 'granted' && mine && ((student && student.pushTokens) || []).includes(mine) ? 'on' : 'off';
  };
  async function pushOn(student) {
    const st = pushState(student);
    if (st === 'install' || st === 'unsupported' || st === 'denied') return { err: st };
    if (isDemo) return { err: 'demo' };
    const perm = await Notification.requestPermission();   // la pregunta del cel
    if (perm !== 'granted') return { err: perm === 'denied' ? 'denied' : 'dismissed' };
    const reg = await navigator.serviceWorker.register('/firebase-messaging-sw.js', { scope: '/' });
    const { app, fs, db } = await firestore();
    const msg = await import(FB + 'firebase-messaging.js');
    const token = await msg.getToken(msg.getMessaging(app), { vapidKey: VAPID_KEY, serviceWorkerRegistration: reg });
    if (!token) return { err: 'token' };
    const tokens = [...(student.pushTokens || []).filter(x => x !== token), token].slice(-5);
    await fs.setDoc(fs.doc(db, STUDENTS_PATH, student.id), { pushTokens: tokens }, { merge: true });
    student.pushTokens = tokens;
    try { localStorage.setItem(PUSH_KEY, token); } catch (e) {}
    // Si el token quedó en otro alumno (tablet compartida), se lo quita el servidor
    // (functions/index.js → dedupePushTokens): el alumno ya no puede leer los docs de otros.
    return { ok: true };
  }
  async function pushOff(student) {
    let mine = null; try { mine = localStorage.getItem(PUSH_KEY); } catch (e) {}
    try { localStorage.removeItem(PUSH_KEY); } catch (e) {}
    if (!mine || isDemo) return { ok: true };
    const { fs, db } = await firestore();
    const tokens = (student.pushTokens || []).filter(x => x !== mine);
    await fs.setDoc(fs.doc(db, STUDENTS_PATH, student.id), { pushTokens: tokens }, { merge: true });
    student.pushTokens = tokens;
    return { ok: true };
  }

  // Cómo le dicen Yostin y Brayan: el apodo que el alumno escoge en Más (o el teacher en
  // students.html); si no hay, su primer nombre. Siempre con mayúscula ("eli" → "Eli").
  function nameOf(data) {
    const n = String((data && data.nickname) || '').trim() || String((data && data.name) || '').trim().split(/\s+/)[0] || 'carnal';
    return n.charAt(0).toLocaleUpperCase('es-MX') + n.slice(1);
  }

  window.PERIPLO_COMBUSTIBLE_STORE = {
    isDemo, nameOf,
    withTimeout,
    isStandalone, isIOS, pushState, pushOn, pushOff,
    load: () => (isDemo ? loadDemo() : loadStudent()),
    saveRound: (key, errors) => {
      const at = Date.now();
      return saveImpl(key, { at, errors }, at);
    },
    resetDemo: () => { try { localStorage.removeItem(DEMO_KEY); } catch (e) {} },
    fillDemo: (keys) => {
      const at = Date.now();
      const rounds = Object.fromEntries(keys.map(key => [key, { at, errors: 0 }]));
      // Conserva lo del alumno (retos de los juegos, lecciones, agenda): solo rellena los temas
      const cur = readDemo();
      try { localStorage.setItem(DEMO_KEY, JSON.stringify({ ...cur, rounds, lastAt: at, flags: { intro: true, tour: true } })); } catch (e) {}
    },
    saveFlag: (flag) => flagImpl(flag),
    // Escribe campos del doc del alumno (merge). En demo, solo en este navegador.
    updateStudent: (patch) => updateImpl(patch),
    // Retos pendientes en el cel (ver arriba): los usa periplo-book-progress.js.
    queueReto, clearReto,
    queueLesson, clearLesson,
    // Demo: deja el avance y borra lo que se haya escogido de agenda.
    resetDemoAgenda: () => {
      const cur = readDemo();
      try { localStorage.setItem(DEMO_KEY, JSON.stringify({ ...cur, student: {} })); } catch (e) {}
    },
    firestore,
    signOut: () => signOutImpl()
  };
})();
