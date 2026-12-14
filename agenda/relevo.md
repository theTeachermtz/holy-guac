# Relevo — qué sigue

> Una sección por proyecto (los 7 de `agenda/decisiones.md` § Proyectos). Cada sección: **Estado** (se reescribe, no se apila) · **Falta** · **Siguiente paso** · **Lee primero**.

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

**Estado:** **A1 + A2 en 24 semanas, aprobado (13-dic)** en `agenda/cinta.md` § Los niveles: un nivel = 12 semanas = 3 bloques de 4, como en Periplo. A1: Cómo suena (son-1…3 + comp-1) · Raíz + terminación (comp-2…4 + -ar) · Mi día (-er+-ir · estar + gerundio con ser/estar · gustar · ir a). A2: Los que cambian (bota ×2 · yo-go + tener que · reflexivos) · Lo que pasó (pretérito -ar · -er/-ir · comparativos · irregulares) · Cómo era (imperfecto · lo/la/le · perfecto como frase · imperativo con la receta del guacamole). Cada semana tiene **tres brújulas**: gramática + escenario + estado del viaje (1 semana = 1 estado, 1 bloque = 1 región con su guía, `agenda/ruta.md` § Serpenteo). **Vuelta 2** como en Periplo: misma gramática en otro escenario hasta juntar horas; Sonidos y Componentes van de pista.

**Los cajones de vocab del A1 y del A2 están aprobados (13-dic)**, en `hg-cinta.js` (se ven en el hub, cada semana con su **Trampa / pista**). Regla: gramática pesada → vocab ligero. Formato de Israel: una casilla = una palabra = un audio, lo nuevo aparte del repaso (con su origen), cada palabra nueva una sola vez en la cinta (se revisó con un script). **Regla nueva:** los verbos ya no esperan listas de Israel; los elige Claude con el benchmark (PCIC + frecuencia), salvo ar-1 y er-1, que ya se juegan. Así entraron los -ir de er-1 y los verbos de S13-S16. Escalera repartida en la semana: clase 1 reconoce · 2 arma · 3 dice.

**Solo plan de 3 clases por semana (Israel, 13-dic):** no se ofrece el de 2. Por eso la vuelta 2 dura **4 semanas por nivel** y la escalera siempre es clase 1 reconoce · 2 arma · 3 dice. **La vuelta 2 está aprobada (13-dic)** en `cinta.md` § La vuelta 2 y en `vuelta2` de `hg-cinta.js`, y se ve en el hub. Son 4 semanas por nivel, una por cada grupo de gramática de la oración, con un escenario nuevo. A1: el celular y las redes · la casa: ¿dónde está? · ropa y colores · el camión y la hora (Guanajuato → Querétaro → Hidalgo → Veracruz). A2: roomies · la reseña del hotel · antes y ahora · las direcciones (Yucatán ×2 → Quintana Roo ×2, termina en Cancún).

**Falta:** los cajones de vocab de las 8 semanas de la vuelta 2; qué juego va en cada peldaño; los 6 guías; las ciudades de la vuelta 2 del A2; pegarles los -ir a los juegos de er-1 (proyecto 7).

**Siguiente paso:** **los cajones de la vuelta 2** (8 semanas, misma regla y formato que los de la cinta: una casilla = una palabra = un audio, nuevo aparte del repaso, cada palabra nueva una sola vez; se revisa con el script de repetidas). Otra opción, si Israel quiere lore primero: los 6 guías (nombre, de dónde, cómo hablan, ficha de voz).

**Lee primero:** `agenda/cinta.md` (§ Los niveles, los dos cajones y § La vuelta 2), `agenda/ruta.md`, `hg-cinta.js` (BLOCKS).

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

**Siguiente paso:** según lo que pida la cinta. Cada juego que se porte se limpia de Periplo (regla en `CLAUDE.md` § Juegos).

**Lee primero:** `CLAUDE.md` § Juegos, `docs/juegos.md`.
