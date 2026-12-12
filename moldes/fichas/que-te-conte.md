# ¿Qué te conté?

> Aprobado por Israel el 1-dic-2026 (tercer y último juego de la clase de Eli). Juego de clase en vivo, fuera del plan: no usa casillas ni `bookSlots`. Sala por código en Firebase desde el 7-dic (antes, dos pestañas y compartir pantalla). Antes se llamaba "¿Qué te dije?" en el relevo; el nombre es **¿Qué te conté?**.

Archivo: `que-te-conte.html?bank=<id>` (host) · `que-te-conte.html?student=true` (alumnos; desde el libro, 🎮 Juegos de la clase, con `&book=1`) · párrafos: `que-te-conte-bancos.js`.

## 1. Qué entrena

Listening de corrido: Israel lee un párrafo corto y el alumno, **sin ver el texto**, demuestra que lo entendió. No es dictado ni huecos: es comprensión global.

## 2. Cómo se juega

- **Sala por código** (como Mentira; colección `rooms`, `game: 'que-te-conte'`). Por qué (Israel, 7-dic): para no tener que abrir otra pestaña y compartir pantalla.
  - **Host** (Israel, en su compu): al pasar las instrucciones crea la sala. Ve el código, **🔗 Copiar link para alumnos**, quiénes entraron, el texto para leer y los botones. Esta vista no se comparte.
  - **Alumnos:** entran con código, nombre y avatar (desde el libro solo el código, `periplo-join.js`). En su cel ven la tarea, quiénes hablan (si es diálogo) y la fase. Al recargar regresan solos a la sala (`sessionStorage`).
- **La tarea viene fija en cada texto** (decisión de Israel) y sale en el cel **antes** de leer, para que sepan qué escuchar: 🏷️ *What title would you give it?* · 💡 *What is it about?* · 🔢 *What happens first? And then?* · 👂 *What do you remember?*
- **El ritmo de la clase es siempre el mismo** (Israel, 7-dic): lo leo → me lo dicen en voz alta → platicamos si sí o si no → les enseño el texto completo para que lo lean → avanzamos. Por eso, tres fases y nada más:
  1. 🎧 **Listen!** · Israel lee. Botón: *🗣️ Ya lo leí: ¡a contestar!*
  2. 🗣️ **Your turn!** · contestan y platican. Botones: *🔁 Leer otra vez* · *📄 Mostrar el texto*.
  3. 📄 **El texto completo** en su cel. Solo en 🏷️ título y 💡 idea sale además, arriba del texto, **lo que sugiere el profe** (los títulos o la idea central del banco). Botón: *Siguiente ▶*.
- **No hay** revelar, pistas, conteo de ideas ni puntos: Israel los probó y no le gustaron. `steps` y `points` del banco no salen en pantalla (quedan como guía de quien arma el mazo).
- Arriba, los textos numerados con su emoji (🎭 = diálogo) para saltar a cualquiera.

## 3. El banco

`window.QUE_TE_CONTE_BANCOS = { banks: [{ id, title, sub, items: [...] }] }`. Se escoge con `?bank=<id>` (si no, el primero). Cada párrafo:

```js
{ id, task: 'titulo' | 'idea' | 'secuencia' | 'entendiste', text,
  titles: [{en, es}],   // titulo
  idea:   {en, es},     // idea
  steps:  [{en, es}],   // secuencia, en orden
  points: [{en, es}] }  // entendiste
```

**Diálogo** (7-dic, Israel): en vez de `text`, `lines: [{ who, en }]` y `cast: [{ name, es? }]`. Israel lee diciendo el nombre de quien habla y medio le actúa. En la vista del profe cada personaje sale con su color; en el cel sale **🎭 Who's talking?** con los nombres desde antes de leer, para que sepan a quién seguir. **Mezcla:** de cada mazo de 6, solo **1 o 2** en diálogo; el resto, párrafos.

Mazos: **A1 · San Antonio** (`A1-2`), 8 párrafos, 2 de cada tarea · **A1 · Austin** (`A1-3`), 4 párrafos y 2 diálogos (casilla 4 del lunes de Austin en Al aire).

## 4. Reglas para armar contenido

- **Con la gramática de la semana del alumno.** A1-2 = presente simple con do / don't, solo **I / we / they** (la -s de tercera persona aún no llega): el narrador habla en primera persona. A1-3 (Austin) = he / she / it, doesn't, Does…?, his / her: un narrador cuenta de alguien, o (en los diálogos) dos personas platican de una tercera.
- Vocabulario de la semana y de las anteriores; se colaron pocas palabras transparentes (park, beach, Texas…). Personas inventadas, vida diaria.
- 50–60 palabras por párrafo: que quepa en una escucha.
- Las respuestas en inglés van **en la voz del que cuenta** (*I get up at six*) mientras la tercera persona no haya llegado; desde A1-3 ya en tercera (*He gets up at five*). El español va abajo.
- Vocabulario cerrado lo más posible, con pocas excepciones para que no suene robótico (*know*, *boyfriend*, *hat*); cada texto con un remate chistoso al final.
- Secuencia: 5–6 pasos claros, con *first / then / at seven…* en el texto. ¿Qué entendiste?: 6–7 ideas sueltas, cada una se puede decir por separado.
- Mazos nuevos: Israel dice la semana o el tema y Claude los arma; mezclar las 4 tareas.
