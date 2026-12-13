# Relevo — qué sigue

> Una sección por proyecto (los 7 de `agenda/decisiones.md` § Proyectos). Cada sección: **Estado** (se reescribe, no se apila) · **Falta** · **Siguiente paso** · **Lee primero**.

---

## 1 · Mudanza y Firebase propio

**Estado:** 12-dic-2026: repo propio (`github.com/theTeachermtz/holy-guac`) y deploy propio en **https://holy-guac.vercel.app** (Vercel; cada push a `main` publica). Revisado por URL: `/` redirige a `/es/libro.html`, todo responde y el audio sale por `/fbs/`. Los nombres ya se separaron de Periplo: runtime `hg-*.js` / `hg.css`, globals `HG_*`, `HgGamebar`, eventos `hg:*`, llaves `hg-*` en `localStorage`, logo 🥑 en todos los encabezados. **Sin probar en navegador:** pausa, sonido, tema claro/oscuro. Las alumnas siguen entrando por `proyecto-periplo.vercel.app/es/libro.html`; todavía no se les pasa la URL nueva.

**Decidido (Israel, 12-dic):** separar **todo**. Nada se comparte con Periplo: Firebase propio (Firestore + Storage), las voces que ya usan los juegos se **duplican al 100 %**, el Party también.

**Falta:**
1. Israel: abrir https://holy-guac.vercel.app en el cel y jugar una parada completa (voz, pausa, sonido, tema).
2. **Firebase propio:** Israel crea el proyecto en la consola de Firebase (Firestore + Storage). Luego Claude: nueva config en `hg-config.js` y `scripts/holyguac-voz.mjs`, copiar los mp3 de `tts-cache/` que usa `es/israel-voz.json` al bucket nuevo y reescribir sus URLs, cambiar las rutas `artifacts/periplo-app-v1` (`es/memoria.html`, `es/darts.html`, holycow, spell), el proxy `/fbs/` de `vercel.json` y el link del Party en `es/libro.html` (hoy apunta a `proyecto-periplo.vercel.app`; el Party se porta o se rehace aquí).
3. **El avance no se muda solo:** `hg-name` y `hg-progress` viven en el navegador por dominio; con URL nueva las alumnas arrancan en ceros. Decidir: ¿se mudan cuando arranque la cinta nueva (que empieza por sonidos) o se les pasa su avance?
4. Ya probado todo: en Periplo, congelar o borrar `es/`, `scripts/holyguac-voz.mjs`, el `mod: 'HG'` de `periplo-al-aire.js` y la línea `hg=1` de `periplo-join.js`, y dejar `docs/espanol.md` apuntando aquí.

**Lee primero:** `CLAUDE.md`, `hg-config.js`.

---

## 2 · Planeación (temario y cinta)

**Estado:** esqueleto aprobado el 12-dic (`agenda/decisiones.md`). La cinta tiene sus bloques en `agenda/cinta.md`, con varias cosas **por definir**, entre ellas una duda abierta: ¿género, número y artículo van dentro de "componentes de la palabra" o son bloque aparte?

**Siguiente paso:** con Israel, bloque por bloque desde el principio (Combustible → sonidos → la palabra → conjugaciones). El plan de la palabra en función lo trae Israel de su chat con Gemini.

**Lee primero:** `agenda/decisiones.md`, `agenda/cinta.md`.

---

## 3 · Hub, agenda y alumnos

**Estado:** sin empezar. Va a ser como en Periplo: login de Israel, un hub donde él arma el lesson plan, los grupos y las alumnas. Hoy no hay nada de eso aquí (lo de Periplo es `hub.html`, `login.html`, `students.html`; se toma de molde, no se comparte).

**Siguiente paso:** depende del Firebase propio (proyecto 1). Luego platicar con Israel qué necesita el hub para un curso **por grupos y progresivo** (en Periplo cada alumno va suelto).

**Lee primero:** `agenda/decisiones.md`.

---

## 4 · Libro y portal (lo que abre la alumna)

**Estado:** `es/libro.html` es el portal provisional: paradas en orden (`STOPS`), Notebook, In class; avance en `localStorage`. Ver `docs/juegos.md`.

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
- **Combustible:** sin empezar. Va antes de la cinta y vive solo en la app. Molde: `moldes/combustible.html`, `moldes/fichas/combustible-guion.md`.
- **Sonidos:** sin empezar. Sílaba, tónica, tilde, agudas/graves/esdrújulas.
- **Conjugaciones (lo que ya existía):** paradas -ar y -er completas en `es/libro.html`. Pendiente de antes de la mudanza: que Israel pruebe la parada 2 (Lectura, Chat, ¿Te la sabes?) y cuente cómo salió la clase del 12-dic; decidir la parada 3 (-ir); Ninja de -er (`er-1-ninja`).

**Siguiente paso:** sale de la planeación (proyecto 2): primero se define el bloque, luego sus paradas y qué juego va en cada peldaño de la escalera.

**Lee primero:** `agenda/cinta.md`, `docs/juegos.md`, `es/libro.html` (`STOPS`).

---

## 7 · Producción (juegos, bancos, voces)

**Estado:** juegos ya portados en `es/` (lista en `docs/juegos.md`); 49 juegos de Periplo como plantilla en `moldes/` (fichas en `moldes/fichas/`). Bancos en `es/hg-bancos.js`; voz con `node scripts/holyguac-voz.mjs` (`es/israel-voz.json`).

**Siguiente paso:** según lo que pida la cinta. Cada juego que se porte se limpia de Periplo (regla en `CLAUDE.md` § Juegos).

**Lee primero:** `CLAUDE.md` § Juegos, `docs/juegos.md`.
