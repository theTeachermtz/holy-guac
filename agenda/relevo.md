# Relevo — qué sigue

> Una sección por tema. Cada sección: **Estado** (se reescribe, no se apila) · **Falta que Israel pruebe** · **Siguiente paso** · **Lee primero**.

---

## Mudanza (de Periplo a este repo)

**Estado:** 12-dic-2026: carpeta `J:\holy-guac` creada con copia de `es/` (la app), el runtime que usa (`periplo-*.js`, `periplo.css`, `vendor/`), el script de voz, `check.mjs` + hook, y todos los juegos de inglés en `moldes/`. Cambios contra la copia de Periplo: los `../hub.html` de `es/` ahora van a `libro.html` (aquí no hay hub), la salida de la hoja de Pausa sin destino cae en `libro.html`, y el Party de "In class" apunta con URL completa al de Periplo. **En Periplo todavía no se ha borrado nada:** las alumnas siguen entrando por `proyecto-periplo.vercel.app/es/libro.html`.

**Falta:**
1. Repo en GitHub y proyecto en Vercel para este folder (Israel decide nombre/URL).
2. Abrir `es/libro.html` desde el deploy nuevo y jugar una parada completa.
3. **El avance no se muda solo:** `hg-name` y `hg-progress` viven en el navegador por dominio; con URL nueva las alumnas arrancan en ceros (y el Party de Periplo les vuelve a pedir el nombre). Decidir: ¿se mudan cuando arranque la cinta nueva (que de todos modos empieza por sonidos) o se les pasa su avance?
4. Ya con el deploy nuevo probado: en Periplo, congelar o borrar `es/`, `scripts/holyguac-voz.mjs`, el `mod: 'HG'` de `periplo-al-aire.js` y la línea `hg=1` de `periplo-join.js`, y dejar `docs/espanol.md` apuntando aquí. El "En clase" (Al aire, Party hablado `AuB2bZvK5WN0zPc7Lvya`) sigue allá hasta que se decida si se porta.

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
