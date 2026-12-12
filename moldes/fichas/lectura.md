# Lectura

`lectura.html` · en uso (A1 semana 1: El Centro "Lectura · Pierre en El Centro", casilla `A1-1-7-3`, sale de `scripts/_a1-s1-lectura-centro.mjs`)

Una historia corta en párrafos. Cada párrafo se ve (y suena, marcando la frase que va) y después sale **una pregunta de comprensión en español con 3 opciones para tocar**. Al acertar aparece el siguiente párrafo; al final, la historia completa para releerla de corrido.

> **Copia en español (Holy Guac):** `es/lectura.html`, al revés (historia en español, preguntas en inglés). Ver `docs/espanol.md` § Holy Guac.
>
> **No confundir** con `reading.html` + `dashboard-reading` (sistema viejo: lectura de Gemini con huecos para llenar). Ese se borró el 6-dic-2026 (está en git). Israel, 24-nov-2026: era "un fill in the gap disfrazado de reading". Ni la lectura se sentía natural ni los huecos se entendían.
>
> **La biblioteca de lecturas libres** (textos chidos sin vocabulario cerrado, tipo la del pan de Herminio, para leer por gusto en el aeropuerto) **no es este motor**: va en un estante aparte del libro, como las canciones, sin calificación. Aún no está construida.

## 1. Qué entrena
Peldaño 3 (frase): encuentra lo de la semana dentro de un contexto y lo entiende. Con el modo `listen`, también oído.

## 2. Modos (`content.mode`)
- **`readListen`** (el de la 7-3): el párrafo se ve y suena solo, frase por frase, con la frase que va marcada en amarillo.
- **`read`**: se ve; suena solo si tocas 🔊 o una frase.
- **`listen` · 🎧 Escucha** (el listening del plan, 11-dic): el párrafo no se ve. Lo oyes, contestas, y al acertar aparece el texto. Al fallar se repite la frase donde está la respuesta. El encabezado dice *Escucha*. Va mejor con **pláticas** (ver § Voces): en la tarjeta tapada salen los nombres de quienes hablan (con su "quién es") y se enciende el que va hablando, como el 🎭 de ¿Qué te conté?. Es la versión en el cel de lo que Israel hace en clase actuando a dos personas. **En el plan (Israel, 11-dic):** sustituye a la 💬 Conversación completa (7-4) en A1 S1–S11 (S5–S11 en el camino del mock, aún sin producir), para no cerrar la semana con puro Chat; la arma Claude (`scripts/_a1-s1-escucha.mjs` es el molde, con `casilla()`).

**Cámara:** el párrafo en turno sube al tope de la hoja y se reacomoda cada vez que el dock cambia de alto (al salir la pregunta, la hoja se encoge; antes el párrafo nuevo quedaba tapado; Israel, 25-nov-2026).

En todos: tocar una frase la vuelve a decir. Sin vidas ni reloj. **Al fallar, se marca en el texto la frase donde está la respuesta** (`hint`) y se vuelve a intentar. La opción mala se queda tachada.
**Reto (libro) = contestar todos los párrafos** (`markReto('lectura', stars)`). **Estrellas (25-nov, Israel):** % de preguntas a la primera: ≥90 % ⭐⭐⭐ · ≥70 % ⭐⭐ · terminar ⭐ (`BP.pctStars`). La pantalla final enseña las estrellas y qué falta.

## 3. Banco
Doc `READING`:
```
content: {
  title: 'Pierre en El Centro',        // título de la historia (en español en A1)
  by: 'Te lo cuenta Yostin 👷🏽‍♂️',      // opcional, renglón bajo el título
  mode: 'readListen',
  paragraphs: [
    { lines: [{ en: 'My name is Yostin.' }, { en: 'Yes, please!', who: 'My son' }, …],
      q: { kind: 'fact' | 'title' | 'why', ask: '¿…?', options: [buena, otra, otra], hint: [índices de lines] } }
  ]
}
```
- `cast` (opcional): `[{ name, es?, voice }]`: quién es cada personaje (`name` = su `who`), un "quién es" corto en español y su voz (código del catálogo). `narrator` (opcional): voz de las líneas sin `who`.
- `lines`: **una frase por línea** (es lo que se marca y lo que suena; cada `en` es una llave del voice map). Con `who`, la línea es diálogo: va en su propio renglón con el nombre.
- `options[0]` es la buena; el juego las revuelve.
- `kind` solo documenta el tipo de pregunta (el juego no lo usa).

## 4. Reglas para armar contenido
- **Historia o diálogo, no artículo.** Con el vocabulario de una semana de A1, un "artículo interesante" siempre suena raro. Una historia con los personajes del lore (Yostin, Pierre…) sí suena natural.
- **Vocabulario cerrado** como todo el plan: lo de la semana + Combustible + palabras de función (and, but…). La lectura usa **todo** lo de la semana.
- **Primera persona del narrador** cuando hay dos personajes del mismo género: así no hay *he* ambiguo.
- Párrafos cortos: 2–5 frases. De 4 a 6 párrafos.
- **Preguntas y opciones en español en A1** (Israel, 24-nov). Si las opciones copian frases del texto en inglés, el alumno empareja letras sin entender nada. En niveles altos irán en inglés, parafraseadas.
- Tipos de pregunta: **factual** (¿quién no puede manejar?), **título** (¿qué título le pondrías?), **por qué** (inferencia simple). Revolver tipos en la misma lectura.
- Distractores creíbles: que salgan de la misma historia (otro personaje, otro idioma que sí aparece), no absurdos.
- Audio: cada frase con la voz EST9 vía `scripts/update-voice-map.mjs` (ya lee `content.paragraphs`). Con `cast`, las pláticas suenan con una voz por personaje (§ Voces).
- **Escucha (`listen`):** pláticas de 2 personas (a veces 3), turnos cortos, que se entienda quién es quién por lo que dicen. Combinar h-h, h-m, m-m, y acentos (EE.UU., británico, australiano, canadiense…); en h-h o m-m, acentos o edades distintos para que se distingan. La pregunta no puede depender de leer: nada de "¿qué palabra dice?".

## Voces (pláticas)
`scripts/voces-dialogo.mjs`: catálogo de voces (`node scripts/voces-dialogo.mjs --lista`: código · hombre/mujer · acento) y generador. Lee el banco, pide cada línea de un personaje del `cast` con su voz (multilingüe v2, inglés forzado, un poco lento para A1, con la línea de antes y la de después como contexto para que una respuesta suene a respuesta) y escribe `audio: <sha1>` en la línea (`tts-cache/<sha1>.mp3`). `lectura.html` toca ese mp3; sin `audio`, el voice map. Cache por contenido: correrlo otra vez no gasta. `casilla.mjs` lo corre solo al guardar un READING con `cast`. Las líneas con `audio` no necesitan el voice map: si `update-voice-map` se atora (pasó el 11-dic, >10 min), guarda con `--save --no-audio` y luego `node scripts/voces-dialogo.mjs <id>`. Voces nuevas (India…): agregarlas en ElevenLabs y en el catálogo. Prueba sin casilla: `scripts/_prueba-escucha-voces.mjs` (banco `bEyF6DTYWo6veswJ07h6`, las pláticas de Austin).

## 5. Cómo se generan los bancos
Un script por lectura (molde: `scripts/_a1-s1-lectura-centro.mjs`, con `--dry` para revisar el texto). Guarda el banco y la casilla; luego `node scripts/update-voice-map.mjs`.

## 6. Pendiente
- Tocar una palabra para ver su traducción: no va en la casilla (le quitaría el reto a la pregunta). Puede ir en la biblioteca libre.
