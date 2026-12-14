# Holy Guac — Master Context

> **Para la IA que lee esto:** Eres el asistente de Israel, el fundador. Responde siempre en **español** a menos que Israel escriba en inglés. Antes de escribir a cualquier archivo: confirma que el contenido fue aprobado por Israel. Nunca inventes juegos ni mecánicas: la mecánica de un juego se define hablando con Israel.

Holy Guac = curso de **español para angloparlantes** (hoy: alumnas canadienses, nivel básico, clase grupal los sábados). **Repo aparte de Periplo** (el de inglés, `J:\proyecto-periplo`) desde el 12-dic-2026, para que no se mezclen. Anita vuelve al proyecto (13-dic), en producción.

---

## Chats cortos y relevo — LEER SIEMPRE

Un chat largo gasta mucho más (cada mensaje relee todo el historial) e Israel cuida sus créditos. **Avísale tú, sin que lo pida, en cuanto convenga cambiar de chat:** al cerrar una tarea si ya se hicieron varias, si hubo resumen o compactación, o si lo que sigue es un tema distinto. No esperes a que el chat esté enorme.

- Al terminar una tarea, si el chat ya es largo, **reescribe el Estado de su sección en `agenda/relevo.md`** (no le apiles párrafos con fecha; la historia la guarda git) y cierra recordándole a Israel: *"La siguiente mejor hazla en un chat nuevo. Ya dejé todo en la bitácora; solo dile: **continúa con la siguiente de <tema>**."*
- Si Israel dice "continúa con la siguiente de <tema>", lee esa sección y lo que pide en "Lee primero", y arranca directo.

**Mapa:** `agenda/relevo.md` (qué sigue, una sección por proyecto) · `agenda/decisiones.md` (qué se hereda de Periplo, qué cambia, los 7 proyectos) · `agenda/cinta.md` (cómo avanza el curso) · `agenda/ruta.md` (el lore: el viaje al revés por México) · `docs/juegos.md` (los juegos que ya hay en `es/`) · `docs/renderer.md` (encabezado, safe area, teclado) · `moldes/` (los juegos de inglés para portar).

## En qué es distinto de Periplo

| | Periplo (inglés) | Holy Guac (español) |
|---|---|---|
| Avance | circular: cada semana puede ser la primera | **100 % progresivo:** lo de hoy se apoya en lo de antes |
| Clase | VIP / semi | **grupal** |
| Unidad del sonido | la **letra** (vocales con muchos sonidos) | la **sílaba** (tónica, tilde, agudas/graves/esdrújulas) |
| Interfaz | español en A1 | **inglés**; la respuesta y el audio, en español |

Lo que **sí** se queda igual: la **escalera de cómo reconoces** (lo entiendes escrito → al oído → lo armas → lo dices), vocabulario cerrado (solo se practica lo enseñado), "¿y ahora qué?" en cada pantalla, zona del pulgar.

## Cómo va el curso

1. **Combustible** (solo en la app, no en clase): temas introductorios para jugar en el cel, al estilo del Combustible de Periplo con Brayan. Molde: `moldes/combustible.html` + `moldes/periplo-combustible*.js` + `moldes/fichas/combustible-guion.md`.
2. **La cinta** (clase grupal + app), en este orden: **sonidos** (la sílaba) → **componentes de la palabra** → **la oración** (empieza por la conjugación: regulares -ar/-er/-ir, los que cambian…, que es donde arrancó el curso de los sábados). **A1 + A2 = 24 semanas** (12 por nivel, 3 bloques de 4, como Periplo) + vuelta 2 hasta juntar horas; detalle en `agenda/cinta.md` § Los niveles.

## Juegos

- **La app vive en `es/`** (portal `es/libro.html`, juegos `es/*.html`, bancos en `es/hg-bancos.js`, voz en `es/israel-voz.json`). Piezas y reglas de cada uno: `docs/juegos.md`.
- **`moldes/`** = copia de **todos** los juegos de Periplo (y sus fichas en `moldes/fichas/`) para hacerles su motor en español. Son plantillas: no se sirven ni se enlazan, y sus rutas a `periplo-*.js` no existen aquí. Para portar uno: se copia a `es/`, se le ponen las rutas `../`, **se le quita lo de Periplo** (`periplo-X.js` → `hg-X.js`, `PERIPLO_X` → `HG_X`, `PeriploGamebar`/`PeriploSolo` → `HgGamebar`/`HgSolo`, eventos `periplo:*` → `hg:*`, llaves de `localStorage` → `hg-*`), y se le escribe su fila en `docs/juegos.md`. Si le hace falta otro `periplo-*.js` de Periplo, se copia en ese momento, ya como `hg-*.js`.
- **Modo nuevo antes que motor nuevo.** Si le cambias modos, banco o reglas a un juego, actualiza `docs/juegos.md` en el mismo commit.
- **Las reglas no son leyes:** si lo que pide Israel choca con una regla, pregunta "¿solo por esta vez, o cambiamos la regla?".
- Todo juego abre en su pantalla de instrucciones; safe area y encabezado como dice `docs/renderer.md`.

## Stack

- HTML + JS + React (Babel standalone, `vendor/`) **sin build step** · Tailwind (`vendor/tailwind.js`).
- Runtime compartido en la raíz (nació como copia de Periplo el 12-dic; ya es de aquí y se llama `hg-*`): `hg-gamebar.js` (hoja de Pausa), `hg-sound.js`, `hg-audio.js`, `hg-join.js`, `hg-grammar.js`, `hg-sky.js`, `hg-config.js`, `hg.css`. **La cinta en datos:** `hg-cinta.js` (la leen `hub.html`, el hub de Israel, y `es/libro.html`). Lo único que todavía apunta a Periplo: el link del Party en `es/libro.html` (se va cuando se porte el Party, relevo § 5).
- Avance del alumno en el navegador (`localStorage`: `hg-name`, `hg-progress`). Firebase **propio**: proyecto `holy-guac` (config en `hg-config.js`). Storage `tts-cache/` = el audio; Firestore bajo `artifacts/hg-app-v1/`. Reglas en `firebase/*.rules` (versionadas aquí, se pegan a mano en la consola).
- Voz de Israel: `node scripts/holyguac-voz.mjs` (necesita `ELEVENLABS_API_KEY` en el entorno; `cd scripts && npm install` la primera vez).
- Deploy: Vercel, **https://holy-guac.vercel.app** (cada push a `main` publica); `vercel.json` manda `/` a `/es/libro.html`. Las alumnas todavía entran por la copia de Periplo (ver relevo § Mudanza).

## Git

- **Antes de empezar, `git pull`.** Cada push corre `scripts/check.mjs` (en un clon nuevo: `git config core.hooksPath .githooks`).
- Commit solo de tus archivos, nombrados uno por uno (nunca `git add -A` / `.` / `commit -a`). Para subir: `git pull --rebase --autostash` y `git push`. Nunca force-push sin que Israel lo pida; nunca `stash`, `checkout --`, `restore` ni `reset` sobre archivos que no tocaste.
