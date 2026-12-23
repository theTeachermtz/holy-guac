# Relevo — qué sigue

> Una sección por proyecto (los 7 de `agenda/decisiones.md` § Proyectos). Cada sección: **Estado** (se reescribe, no se apila) · **Falta** · **Siguiente paso** · **Lee primero**.

---

## Anita · Auditoría del plan (lo primero)

**Estado:** auditoría completa y decisiones marco en **`agenda/auditoria.md`** (**A1 + A2 en 32 semanas** = 16 A1 + 16 A2, revisión de 2 en 2 semanas; lore México → LatAm; ortografía integrada; interrogativas en desbloqueo progresivo; `muy` vs. `mucho` en 3 escalones; cápsulas de pronunciación S1–S5; analogía del Carro + acelerador de la tónica). **Nivel A1 completo aprobado por Anita (Semanas 1 a 16 de 32)** y publicado en **`agenda/plan-resumen.md`** y **`agenda/plan-detallado.md`** (**A1 · Bloque 1 *Cómo suena* S1–S4**, **A1 · Bloque 2 *Componentes de la palabra* S5–S8**, **A1 · Bloque 3 *La oración en presente* S9–S12** y **A1 · Bloque 4 *Mi día, gustos y planes* S13–S16**): S15 (Hidalgo) cierra la Regla de los 2 Verbos directos sin `a` (`querer / necesitar + infinitivo`, `hacer` en infinitivo, `conmigo / contigo` y contraste de registro entre informal `¡Qué padre!` y formal `¡Qué bueno! / ¡Qué bien!`); S16 (Veracruz) cierra A1 con `ir`, `al`, destino vs. planes (`ir a + infinitivo` en contraste con S15 sin `a` y S13 sin gerundio futuro), `¿A dónde…?` completando la tríada `¿De dónde? / ¿Dónde? / ¿A dónde?` y el cuadro resumen completo de interrogativas de A1 en la Libreta. Además quedó anotado en **`agenda/auditoria.md` § 8** el cruce con la presentación de verbos irregulares de Anita para **A2 · Bloque 1 (*Los que cambian*, S17–S20)**: asegurar los 4 subtipos de bota (`e→ie`, `o→ue`, `jugar u→ue`, `e→i` con `seguir → sigo`), ampliar `-zco` como grupo (*conocer + parecer/traducir/conducir*), adelantar al presente como *Special Yo-Rebels* a **`saber (sé)`** (`saber vs. conocer`), **`ver (veo)`** y **`dar (doy)`**, e incluir los mixtos `venir / decir`.

**Falta:**
1. Armar y aprobar de 2 en 2 semanas las **16 semanas del nivel A2** (**Semanas 17 a 32**), empezando por **Semana 17 y Semana 18** (primera mitad de **A2 · Bloque 1: *Los que cambian***), sumando cada par aprobado a `agenda/plan-resumen.md` y `agenda/plan-detallado.md`.
2. **Decisión de Anita (21-dic):** primero terminar de diseñar y aprobar las **16 semanas de A2** en `agenda/plan-resumen.md` y `agenda/plan-detallado.md`, y **hasta el final pasar las 32 semanas completas de un solo jalón** a la pantalla del Hub del maestro (`agenda/cinta.md` y `hg-cinta.js`, cuidando no romper las paradas `ar-1` y `er-1` que Israel ya usa).

**Siguiente paso:** presentar a Anita el cuadro detallado de **Semana 17 (Puebla)** y **Semana 18 (Tlaxcala)** — arranque de **A2 · Bloque 1: *Los que cambian***, siguiendo `agenda/auditoria.md` § 8 (S17: mecanismo de la bota `e → ie` con el acelerador de la sílaba tónica, compras/tiendas y centenas `100–1,000`; S18: bota `o → ue`, `jugar u → ue` y `e → i` con nota `yo sigo`, salud/cuerpo y `me duele / me duelen`).

**Dos sugerencias de Claude sobre el A1 (23-dic).** Son de Claude, que leyó las 16 semanas; Israel no las ha revisado personalmente. El A1 está completo y tapó los huecos importantes. Sin prisa, y decide Anita:
1. **La S12 se ve muy cargada** (*estar*, *hay / está*, preposiciones, *ser / estar / tener* y 28 casillas), y de la S5 a la S12 todas traen de 26 a 30 casillas, sin una semana ligera. ¿Se podría pasar algo de la S12 a otra semana?
2. **¿Dónde cabría una semana de repaso en el A1?** Las 16 traen tema nuevo; el repaso va dentro de cada semana.

**No toques sin hablar con Israel:** las paradas -ar y -er que ya se juegan (`es/libro.html`), ni los motores de juego. Israel va a hacer una semana completa de juegos tipo la semana 1 para traerse todos los motores de Periplo (§ 7).

**Lee primero:** `CLAUDE.md`, `agenda/auditoria.md` (decisiones, cápsulas, joyas y § 8), `agenda/plan-resumen.md`, `agenda/plan-detallado.md`, `agenda/cinta.md`, `docs/juegos.md`.

---

## 1 · Mudanza y Firebase propio

**Estado:** repo propio (`github.com/theTeachermtz/holy-guac`) y deploy propio en **https://holy-guac.vercel.app**. Nombres separados de Periplo (`hg-*`, 🥑). **Firebase propio listo (12-dic):** proyecto `holy-guac`, config en `hg-config.js` y `scripts/holyguac-voz.mjs`; los 311 mp3 de `es/israel-voz.json` copiados al bucket nuevo (`scripts/mudar-audio.mjs`, una sola vez) y revisados por URL y por `/fbs/`; Firestore bajo `artifacts/hg-app-v1/`; reglas en `firebase/*.rules`, ya publicadas por Israel. Auth: anónimo habilitado; **Google pendiente** (no urge: habilitarlo con correo de soporte y agregar `holy-guac.vercel.app` en Dominios autorizados). Lo único que sigue apuntando a Periplo: el link del Party en `es/libro.html` (proyecto 5).

**Falta:**
1. Israel: abrir https://holy-guac.vercel.app en el cel y jugar una parada completa (voz, pausa, sonido, tema). Las alumnas siguen entrando por `proyecto-periplo.vercel.app/es/libro.html`.
2. **El avance no se muda solo:** `hg-name` y `hg-progress` viven en el navegador por dominio; con URL nueva las alumnas arrancan en ceros. Decidir: ¿se mudan cuando arranque la cinta nueva (por sonidos) o se les pasa su avance?
3. Ya mudadas las alumnas: en Periplo, congelar o borrar `es/`, `scripts/holyguac-voz.mjs`, el `mod: 'HG'` de `periplo-al-aire.js` y la línea `hg=1` de `periplo-join.js`, y dejar `docs/espanol.md` apuntando aquí. Los mp3 viejos de `tts-cache/` en Periplo se pueden quedar (no estorban).

**Lee primero:** `CLAUDE.md`, `hg-config.js`.

---

## 2 · Planeación (temario y cinta)

**Estado:** **el esqueleto de A1 + A2 está completo y aprobado (13-dic)**. Son 24 semanas más 4 de vuelta 2 por nivel, y todas tienen gramática, escenario, estado del viaje y cajón de vocab. Está en `agenda/cinta.md` (§ Los niveles, los cajones del A1, del A2 y de la vuelta 2, § La vuelta 2) y en `hg-cinta.js`, y se ve en el hub (la vuelta 2 se abre en el bloque Mi día y en Cómo era). Reglas del vocab: gramática pesada → vocab ligero; una casilla = una palabra = un audio; lo nuevo va aparte del repaso, con su origen; cada palabra es nueva una sola vez (con un script se revisó que no hubiera repetidas ni repaso sin origen). Los verbos los elige Claude con el benchmark, salvo los de ar-1 y er-1. Solo hay plan de 3 clases: clase 1 reconoce · 2 arma · 3 dice. **La vuelta 2 del A1 va antes de la S13**, así que estrena 12 palabras que el A2 ahora repasa (las piezas de la casa, grande / pequeño, la ropa / camisa / zapatos, mandar). Israel lo va a enseñar a Anita, que vuelve al proyecto en producción.

**Falta:** qué juego va en cada peldaño; los 6 guías; las ciudades de la vuelta 2 del A2; pegarles los -ir a los juegos de er-1 (proyecto 7).

**Siguiente paso:** la auditoría de Anita (§ Anita, arriba) puede cambiar esto. Después: **qué juego va en cada peldaño** (empezando por las semanas que siguen a er-1, para que producción tenga qué hacer), o el lore (los 6 guías: nombre, de dónde son, cómo hablan, ficha de voz).

**Lee primero:** `agenda/cinta.md`, `hg-cinta.js` (BLOCKS), `docs/juegos.md` (si toca peldaños), `agenda/ruta.md` (si toca lore).

---

## 3 · Hub, agenda y alumnos

**Estado:** primera versión de **`hub.html`** (12-dic), con el de Periplo de molde. **Reacomodado el 13-dic en nivel → bloque → semana** (como `periplo-cinta.js`): a la izquierda ⛽ Combustible y luego A1 / A2 con sus 6 bloques y las 24 semanas numeradas (-ar es la sem 8 y -er la 9, con ▶ Probar); cada semana enseña sus tres brújulas (gramática + peso, escenario, parada del viaje por definir) y 👥 Grupos y alumnas (por construir); a la derecha lo que tiene cada bloque y lo que falta definir. Todo sale de **`hg-cinta.js`** (la cinta en datos; `es/libro.html` ya lee de ahí sus `STOPS`). Combustible **aprobado por Israel el 12-dic** (👍 en el hub): 8 temas × 3 rondas calcados del STARTER de Periplo y volteados para angloparlantes, cada uno con su ⚠️ "donde se atora quien habla inglés"; personaje: Brayan (ver § 2). Solo lectura y **sin login** por ahora.

**Falta:**
1. ~~Revisar Combustible~~ (aprobado). ~~PCIC~~ (aprobado, `agenda/decisiones.md` § Referencias); al hub le tocará mostrar el "I can…" (ACTFL) y la casilla del PCIC por bloque.
2. Login de Israel: cuando esté Google en Firebase (§ 1), portar `periplo-auth.js` como `hg-auth.js` (modo teacher + lista de correos).
3. Grupos: platicar qué ve Israel por grupo (quién está, en qué parada va el grupo, cómo va cada alumna) y guardarlo en Firestore `artifacts/hg-app-v1/`.
4. Armar el lesson plan desde el hub (en Periplo: casillas juego + banco por semana). Hoy el hub solo muestra.

**Siguiente paso:** login de Israel (cuando haya Google en Firebase) o platicar Grupos. El Combustible ya aprobado y con personaje pasa a programarse (proyecto 6).

**Lee primero:** `hub.html`, `hg-cinta.js`, `agenda/decisiones.md`.

---

## 4 · Libro y portal (lo que abre la alumna)

**Estado:** `es/libro.html` es el portal provisional: paradas en orden (`STOPS` en `hg-cinta.js`, las mismas que ve el hub), Notebook, In class; avance en `localStorage`. Ver `docs/juegos.md`.

**Siguiente paso:** cuando exista el hub (proyecto 3), que el libro lea lo que Israel arma ahí, como el `student_book.html` de Periplo.

**Lee primero:** `docs/juegos.md`, `es/libro.html`.

---

## 5 · Actividades para clase

**Estado:** lo que hay: `es/te-la-sabes-clase.html` y la pestaña In class del libro, que abre el Party **de Periplo**. Al aire y el Party hablado (`AuB2bZvK5WN0zPc7Lvya`) siguen viviendo en Periplo.

**Siguiente paso:** con el Firebase propio, decidir con Israel qué se porta a Holy Guac (Party, Al aire) y cómo se usa en clase grupal.

**Lee primero:** `docs/juegos.md` (fila "En clase").

---

## 6 · La cinta en la app (single player)

**Estado:**
- **Combustible:** temas aprobados el 12-dic (`hg-cinta.js`, se ven en el hub). Personaje: **Brayan** en Tijuana, con más inglés que español (`agenda/ruta.md`). Ya se puede programar; falta decidir sus víctimas. Va antes de la cinta y vive solo en la app. Molde: `moldes/combustible.html`, `moldes/fichas/combustible-guion.md`.
- **Sonidos:** sin empezar. Sílaba, tónica, tilde, agudas/graves/esdrújulas.
- **Conjugaciones (lo que ya existía):** paradas -ar y -er completas en `es/libro.html`. Pendiente de antes de la mudanza: que Israel pruebe la parada 2 (Lectura, Chat, ¿Te la sabes?) y cuente cómo salió la clase del 12-dic; decidir la parada 3 (-ir); Ninja de -er (`er-1-ninja`).

**Siguiente paso:** sale de la planeación (proyecto 2): primero se define el bloque, luego sus paradas y qué juego va en cada peldaño de la escalera.

**Lee primero:** `agenda/cinta.md`, `docs/juegos.md`, `hg-cinta.js`.

---

## 7 · Producción (juegos, bancos, voces)

**Estado:** juegos ya portados en `es/` (lista en `docs/juegos.md`); 49 juegos de Periplo como plantilla en `moldes/` (fichas en `moldes/fichas/`). Bancos en `es/hg-bancos.js`; voz con `node scripts/holyguac-voz.mjs` (`es/israel-voz.json`).

**Siguiente paso:** Israel: una semana completa de juegos tipo la semana 1, para traerse todos los motores de Periplo. Luego Anita produce con esos motores (y crea los suyos para Al aire). Cada juego que se porte se limpia de Periplo (regla en `CLAUDE.md` § Juegos).

**Lee primero:** `CLAUDE.md` § Juegos, `docs/juegos.md`.
