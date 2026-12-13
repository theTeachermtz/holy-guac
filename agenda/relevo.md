# Relevo — qué sigue

> Una sección por tema. Cada sección: **Estado** (se reescribe, no se apila) · **Falta que Israel pruebe** · **Siguiente paso** · **Lee primero**.

---

## Mudanza (de Periplo a este repo)

**Estado:** 12-dic-2026: repo propio (`github.com/theTeachermtz/holy-guac`) y deploy propio en **https://holy-guac.vercel.app** (Vercel; cada push a `main` publica). Revisado por URL: `/` redirige a `/es/libro.html`, `es/`, runtime y `vendor/` responden, y el audio sale por `/fbs/` (proxy a `tts-cache/`). Contra la copia de Periplo: los `../hub.html` de `es/` van a `libro.html` (aquí no hay hub), la salida de la hoja de Pausa sin destino cae en `libro.html`, y el Party de "In class" apunta con URL completa al de Periplo. **Las alumnas siguen entrando por `proyecto-periplo.vercel.app/es/libro.html`; todavía no se les pasa la URL nueva.**

**Falta:**
1. Abrir https://holy-guac.vercel.app desde el cel y jugar una parada completa (que suene la voz).
2. **El avance no se muda solo:** `hg-name` y `hg-progress` viven en el navegador por dominio; con URL nueva las alumnas arrancan en ceros (y el Party de Periplo les vuelve a pedir el nombre). Decidir: ¿se mudan cuando arranque la cinta nueva (que de todos modos empieza por sonidos) o se les pasa su avance?
3. Ya con el deploy nuevo probado: en Periplo, congelar o borrar `es/`, `scripts/holyguac-voz.mjs`, el `mod: 'HG'` de `periplo-al-aire.js` y la línea `hg=1` de `periplo-join.js`, y dejar `docs/espanol.md` apuntando aquí. El "En clase" (Al aire, Party hablado `AuB2bZvK5WN0zPc7Lvya`) sigue allá hasta que se decida si se porta.

**Lee primero:** `CLAUDE.md`, `docs/juegos.md`.

---

## Combustible

**Estado:** sin empezar. Va antes de la cinta y vive solo en la app.

**Siguiente paso:** platicar con Israel los temas, el personaje y el formato (molde: `moldes/combustible.html`, `moldes/fichas/combustible-guion.md`).

**Lee primero:** `agenda/cinta.md` § 0.

---

## Cinta · sonidos

**Estado:** sin empezar. Arranque de la cinta: sílaba, tónica, tilde, agudas/graves/esdrújulas.

**Siguiente paso:** con Israel, el orden de las paradas y qué juego de `moldes/` va en cada peldaño de la escalera.

**Lee primero:** `agenda/cinta.md` § 1.

---

## Conjugaciones (lo que ya existía)

**Estado:** paradas -ar y -er completas en `es/libro.html` (ver `docs/juegos.md`). Pendiente de antes de la mudanza: que Israel pruebe la parada 2 (Lectura, Chat, ¿Te la sabes?) y cuente cómo salió la clase del 12-dic; decidir la parada 3 (-ir); Ninja de -er (`er-1-ninja`).

**Siguiente paso:** cuando Israel traiga su plan de Gemini, acomodar estas paradas dentro del bloque 3 de `agenda/cinta.md`.

**Lee primero:** `docs/juegos.md`, `es/libro.html` (`STOPS`), `es/hg-bancos.js` (cabeza).
