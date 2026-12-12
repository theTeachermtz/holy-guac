# Memoria auditiva

`demo-memoria.html` · en uso (A1 semana 1) · modo pronunciación desde el 18-nov-2026

9 botones en el piso. Con luz verde "el amo" dice una secuencia de palabras; con luz roja el alumno pisa los botones en el mismo orden. La secuencia es acumulativa: empieza con 3 y cada ronda son las mismas + 1 nueva. 3 vidas (un error quita una y se repite la misma ronda).

## 1. Qué entrena
Peldaño 2 · Palabra (al oído).

## 2. Modos

| Modo | Cómo se abre | Etapas |
|---|---|---|
| **Cinta** | `?id=<banco>` (o `?mod=A1&week=1` sin banco: verbos de la cinta) | 3 etapas de 3 a 9 palabras (ver tabla de voz abajo). **Reto = terminar la etapa 1 (9/9)**; lo demás es prestigio. |
| **Pronunciación** | `?ph=<subtema>` (ej. `?ph=1.1`) | 2 etapas, las dos solo de oído (el amo nunca enseña la palabra escrita): (1) botones con la palabra + su cara ("A de cake") = **reto** (desde el libro marca la casilla `ph-<subtema>-mem`) · (2) solo la palabra. Récord aparte por subtema. |

**Molde de voz (Israel, 18-nov-2026) — así suena con CUALQUIER banco:**

| Etapa | La cinta enseña | El amo dice | Botones | Al pisar suena |
|---|---|---|---|---|
| 1 | inglés | inglés (EST9) | inglés + español | inglés |
| 2 | español | nada: solo un *tin* por tarjeta, para que no se pase sin notarla | inglés | inglés |
| 3 | 🔊 (nada escrito) | inglés | español | inglés |

- La cuenta (three, two, one), **Ready?** y **Go!** van con voz.
- Al fallar, el amo dice la correcta en inglés.
- El español no se oye en ninguna etapa (Israel, 18-nov).
- Al armar la partida se precargan todos sus audios (`PERIPLO_AUDIO.preload`).

**Punto de guardado** (como Ninja y Carriles): al terminar una etapa, la siguiente partida —"Jugar de nuevo", Reiniciar o volver otro día— arranca en la que sigue. Al acabarse el juego entero se borra. Desde el libro vive en `students.retos[casilla].ckpt`; fuera, en el navegador (`periplo-memoria-ckpt-<id>`). La bienvenida dice "Sigues en la etapa N" y ofrece "Empezar desde la etapa 1".

**Estrellas (25-nov, regla común del README):** etapa 1 = el reto, las demás = lo opcional, **perder una vida = error** (se guarda con el ckpt en `retos[casilla].att`; empezar desde la etapa 1 = intento nuevo). Etapa 1 sin perder vidas ⭐⭐, perdiendo ⭐ · todas las etapas sin perder vidas ⭐⭐⭐, perdiendo ⭐⭐. Se marcan al pasar la etapa 1 y al acabarse el juego (en pronunciación, la etapa 2 es la última). La pantalla final enseña las estrellas del intento y por qué.

## 3. El banco
- **Cinta:** doc `WORDPACK` → `content.cards [{ wordEn, wordEs }]`, mínimo 9 palabras distintas. Cada partida elige 9 al azar.
- **Pronunciación:** no usa banco de Firestore; lee el subtema de `periplo-phonics.js` (`faces[].words`, `pairs`).

## 4. Reglas para armar contenido
- Cinta: cada "Jugar de nuevo" elige 9 distintas de la semana; nada de "verbos 1–6 / 7–12".
- **Botones cortos:** una palabra o un bloque corto (wake up, look for), no la combinación completa. El banco trae unas cuantas más de las que se juegan (ej. 12, se juegan 9).
- **Memoria es para palabras, nunca frases** (Israel, 2-dic, Dallas): nada de sujeto ni to be. Semana de -ing: el verbo solo con -ing (*waiting*, *dancing*); adjetivos y ropa sueltos (*tall*, *a jacket*, *sunglasses*).
- Pronunciación: los 9 botones se reparten parejo entre las caras (1.1: 4 de cat + 5 de cake, cuál lleva 5 al azar; 1.7 con 3 caras: 3/3/3) y **entre ellos van 3 parejas completas** (hat y hate). Si la pareja no está en el piso, el alumno atina por memoria y no por oído.

## Escena y cámara (Israel, 16-nov-2026)
- Ambiente: plaza de Laredo al atardecer, Puente Internacional con las dos banderas, Nuevo Laredo al fondo, papel picado, gente que festeja o se lamenta, ojos del amo que siguen al alumno. El 3D enriquece el ambiente, no la mecánica.
- Botones rectangulares grandes (en el cel más altos que anchos) y el español con tamaño propio, legible.
- La cámara encuadra solo la tarima y el amo (los alrededores ocupaban demasiado); zoom con 🔍 y pellizco; mientras el amo habla la toma se abre. El letrero del amo le encantó: no cambiarlo.
- La traducción al español vive en el juego mientras la cinta no la traiga.
- En la cinta de Laredo, el hueco "Verbos 7–12" se llena con otro juego 3D nuevo, no con memoria.

## 5. Cómo se generan los bancos
Bancos de la cinta por script (ej. `scripts/_a1-s1-sustantivos.mjs`; `_a1-s1-combinaciones.mjs` es el diseño viejo de combinaciones completas, ya fuera de las casillas). Pronunciación sale sola de `periplo-phonics.js`; solo hace falta que sus palabras tengan audio (`scripts/update-voice-map.mjs`).
