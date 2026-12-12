# Holy Cow

`holycow.html` · en uso (A1 semana 1)

El alumno arma la frase en inglés con fichas a partir del español. El corte en fichas vive en `periplo-grammar.js`, no en el juego.

## 1. Qué entrena
Peldaño 4 · Producción guiada.

## 2. Modos
Uno solo (cinta). `?id=<banco>`; sin banco usa un MOCK interno.

**Con banco de Darts "Responde sí / no"** (Israel, 11-dic): arriba sale la pregunta en inglés y la consigna (*Contesta que ✅ SÍ / ❌ NO, con la frase completa*), y el alumno arma la respuesta completa (*Yes, I can swim in the pool*). Solo toma las rondas `AFFIRMATIVE` y `NEGATIVE_ANSWER`. Está en Laredo · 1.4 Museo · casilla 25 (`A1-1-4-3`), que antes era Darts.

**Reto (libro) = ganar** (que quede al menos una vaca). **Estrellas (25-nov, Israel):** % de frases perfectas (sin error ni pista): ≥90 % ⭐⭐⭐ · ≥70 % ⭐⭐ · ganar ⭐ (`BP.pctStars`). La pantalla final enseña las estrellas y qué falta.

## 3. El banco
Doc `HOLYCOW`: `phrases [{ es, en, alt? }]` (`alt` = otra forma correcta en inglés), `play` (cuántas se juegan por partida), `seconds` (0 = sin tiempo), `bank: { mod, week, name }`.

También lee un doc `DARTS` de respuesta sí / no (`rounds [{ original, transform, expected }]`, `motores/darts.md`): de `expected` toma la respuesta completa (la primera con 2 palabras o más que la corta), así que no hay que producir nada. En `GAMES` va con `bank: ['HOLYCOW', 'DARTS']`. **El banco de Revueltas (`HOLYCOW`) también lo lee El Puente** (`motores/puente.md`).

## 4. Reglas para armar contenido
- Se producen ~17 frases y cada partida juega 10 al azar, respetando el orden de corta a larga.
- Español sin pronombre: las fichas dicen quién.
- Avanza con la gramática de la semana (ej. semana 1 = can, solo afirmativa: negación y preguntas van en paradas después).
- Ya vistas la negativa y la pregunta, el Holy Cow puede ir **revuelto**: preguntas, negativas y afirmativas mezcladas, y un poco del Combustible (familia, días, la hora, profesiones). No solo yes/no questions (Israel, 23-nov).
- Con día u hora, el orden con el día al frente va como segunda forma en `en` (*On Monday we will…*). En las preguntas no se pone.
- En tercera persona, variar: a veces a secas (*¿Dónde puede nadar?*, las fichas ya dicen quién) y a veces con un sujeto con nombre (*¿Dónde puede nadar el turista?*), que expone al vocab. Nunca el pronombre, ni entre paréntesis (Israel, 23 y 29-nov).

## 5. Cómo se generan los bancos
`scripts/_a1-s1-holycow.mjs` (Puente, I can) · `scripts/_a1-s1-holycow-revueltas.mjs` (Museo 4-2, revueltas: 6 preguntas · 6 negativas · 5 afirmativas) · `scripts/_a1-s1-holycow-wh.mjs` (Lago 5-3, "Pregunta qué, dónde, cuándo": WH con can y will revueltas, 5 What · 6 Where · 6 When).
