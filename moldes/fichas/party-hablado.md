# Party hablado

`periplo-party-3d.html` (tablero San Periplo, `periplo-party-board.js`) · programado 10-dic-2026 (falta probarlo en clase) · contenido en el doc `PARTY3D` de cada partida, `content.retos` · prueba sin partida: `periplo-party-3d.html?demo=1&hablado=1` (usa los ejemplos de § 5) · primera partida: **Austin A1-3** `bzk2mJSbgPfQvtslPYQo` (fuente `scripts/party/a1-3-austin-hablado.mjs`)

**Es un doc aparte del Party de minijuegos, y los dos se quedan** (Israel, 10-dic): el de minijuegos repasa en clase lo de la app (por si no la jugaron) y el hablado los pone a platicar. En Al aire salen los dos el jueves.

El Party de clase sin minijuegos: el cel reparte **retos que se dicen en voz alta** en las casillas, los alumnos se los ponen entre ellos e Israel guía y tiene la última palabra. Tablero, monedas, estrellas, Tiendita y Llorona/Charro se quedan como están. Don Hipólito tiene su propio recorrido para el Party hablado (`GUION.hablado` en `party3d/tour.js`, 9 paradas: estrella a 20, moradas, rojas, Chamuco); su voz se hace con `node scripts/hipolito-voz.mjs hablado [n…]`. Prueba sola: `party-tour.html?hablado=1`. Los minijuegos 3D se fueron a la cinta en single player (ver [pares.md](pares.md)).

**Por qué:** en clase el Party se volvía clics y espera. En clase Israel guía y evalúa; el cel solo reparte y lleva la cuenta.

## 1. Qué entrena
Hablar y escuchar en clase, con lo de la semana. Clase de **1 h**, de **1 a 4 alumnos** (VIP siempre solo, contra Israel).

**La partida dura lo que tenga que durar** (Israel, 10-dic): si se equivocan mucho o van lentos, no se acaba en la hora y sigue la siguiente clase. Se acaba cuando los alumnos están listos. Por eso el host ve "retomar partida" hasta 14 días después, guardado por partida (abrir otro Party en medio no lo borra); el alumno vuelve a su lugar metiendo el código en el mismo cel.

**Cómo se prende:** si el doc trae `content.retos`, el juego es Party hablado; si no, es el Party de siempre (el de los jueves no cambia).

## 2. El turno

**Casillas:**
| Casilla | Qué pasa |
|---|---|
| Azul | +3, sin reto |
| **Morada** (reto, 💬) | reto normal · son 8, la `M` en los tramos de `periplo-party-board.js` (en el Party de siempre son azules) |
| Roja (🔥) | reto difícil (más que la morada si sale bien, y resta si sale mal) |

Si ya no quedan retos de ese color, la morada paga como azul y la roja resta como siempre. **Estrella a 20 🪙** (`RULES.hablado.starCost`): sin minijuegos entran menos monedas.

**Quién hace qué en un reto:**
- **Retado:** el que cayó. Su cel solo dice "escucha a Ana" (o le muestra su tarjeta, si el tipo trae una para él).
- **Guía:** otro jugador, al azar. Ve la tarjeta completa con la respuesta esperada y las preguntas de apoyo, pone el reto y califica.
- **Respondedor** (solo en algunos tipos): un tercero que contesta lo que le preguntan. Con 2 alumnos, la guía también responde.
- **Israel** puede cambiar cualquier calificación: en la pantalla del reto (antes de "Seguir") o después en la tabla 📋 (devuelve las monedas de antes y da las nuevas). El turno sigue solo cuando Israel toca "Seguir".
- **Bot en reto:** el reto lo hace Israel y se juega las monedas del bot; los alumnos se lo ponen, con la respuesta a la vista.
- **Con 1 alumno:** sus retos: la guía y los otros papeles los hace Israel. Cuando cae un bot, el reto lo hace Israel y **el alumno es la guía: él se lo pone a Israel, y su guía también es reto** (Israel lo califica con las 4 medidas y las monedas van al alumno). Nada de guiones en inglés solo para leer.

**Calificación: 4 medidas** (Israel da mucha ayuda, así que no es ✔/✘):

| Medida | Morada | Roja |
|---|---|---|
| ✨ Perfect! | +6 | +10 |
| Con poca ayuda | +5 | +7 |
| Con ayuda | +3 | +4 |
| Con mucha ayuda | +2 | −5 |

Los montos son el punto de partida (los decidió Claude); los afina `scripts/party-sim.mjs`.

**Reto del Chamuco**, al final de cada ronda: Israel es el Chamuco y pone un reto que involucra a todos, con un formato al azar entre los que caben según cuántos juegan:
- `todos-roleplay`: roleplay de todos, en inglés; cada uno escoge una tarjeta de `papeles` (los datos en español; el profe ve el inglés).
- `contra-lider`: todos contra el que va ganando.
- `lider-pone`: el que va ganando pone los retos.
- `2vs2`: dos contra dos (solo con 4 jugadores, contando bots).

Cómo van los formatos (Israel, 10-dic):
- `contra-lider`: el líder recibe en su cel **5 cosas de un personaje (Don Beto…) en español, 1 marcada como mentira** (solo él la ve). Las dice en inglés. Los demás tienen **tantos intentos como alumnos adivinan** (3 alumnos, 3 intentos) para decir cuál es la mentira. Si le atinan, ganan ellos; si no, el líder.
- `lider-pone`: el líder le dice a cada uno, en español, la oración que tiene que decir en inglés: **una oración doble, negativa y luego afirmativa** (*Mi papá no arregla teléfonos, pero arregla carros*). Si **al menos uno** la dice mal, pierden todos.
- `2vs2`: sale un verbo y cada equipo dice *My father doesn't fix phones, but he fixes cars*: mismo verbo, otro complemento. La tarjeta trae los complementos a la vista. Pierde el equipo que se traba o repite.

Israel escucha y en su pantalla marca 🏆 quién gana (puede ser más de uno; +10). Si el reto trae `castiga: true`, marca 💀 quién pierde (−5). Los alumnos ven el formato y el `texto`. Si ya no quedan retos del Chamuco que quepan, se pasa directo a la siguiente ronda.

## 3. Tipos de reto

| Tipo | Dónde sale | Cómo va |
|---|---|---|
| `preguntar` | morada, roja | Preguntas con seguimiento (ver abajo). Junta "traducir" y "preguntar" en uno solo. |
| `contar` | morada, roja | El retado habla de su vida unos 40 s (su rutina, su familia…). Se califica si cumplió. |
| `roleplay` | morada, roja | El retado conoce a un personaje (su roomie, en Austin) y los demás le preguntan por él (ver abajo). |
| `escuchar` | morada, roja | La guía lee una vez un texto **del largo de un "¿Qué te conté?" (50–60 palabras)** (Israel, si el retado lo pide) y el retado dice lo que escuchó y recuerda. **La guía no pregunta nada**: ve los puntos del texto y califica cuánto recordó. |
| `pronunciar` | morada, roja | Palabras difíciles o un trabalenguas. |
| `definicion` | **solo roja** | La guía lee una definición en inglés y el retado dice qué es. Es roja porque **puede romper el vocab cerrado** (si hace falta, Israel la lee o se lee en español). |

**`preguntar`: 3 pasos con seguimiento en la morada, 4 en la roja**
1. La tarjeta del retado dice, en español: *Pregúntale: ¿tu mamá hace yoga los sábados?* El retado la dice en inglés.
2. El respondedor tiene en su tarjeta qué contestar: *No, she doesn't.*
3. La guía ve la pregunta esperada (*Does your mom do yoga on Saturdays?*) y dice si estuvo bien. Si no, la guía la lee, el retado la repite y el respondedor repite su respuesta.
4. Sigue la siguiente pregunta de seguimiento, igual (*¿qué arregla?* → *¿cuándo arregla computadoras?*). Morada: 3 preguntas; roja: 4.

Se califica el reto completo al final, con las 4 medidas.

**`roleplay`: el personaje y las preguntas** (Israel, 10-dic)
- El retado recibe un texto **en inglés** de **50–60 palabras** (el tamaño de "¿Qué te conté?"), en tercera persona y con la gramática de la semana. En Austin: *Your roomie is Lupe. She's 24 years old and she doesn't work. She always sleeps long hours…*
- El texto **sí puede traer palabras fuera del vocab**: el retado las identifica de oído y de vista y las repite en voz alta con su respuesta. Sigue habiendo práctica. (Es la excepción a propósito del vocab cerrado, junto con `definicion`.)
- **6 preguntas por texto**, predeterminadas (en español en el cel de quien pregunta; la guía ve la pregunta y la respuesta en inglés), repartidas **al azar: 1 o 2 por alumno** (el juego las reparte al caer: cada cel ve solo las suyas; las que sobran, y todas con VIP, las hace Israel). La guía y el profe ven todas, con quién pregunta cada una.
- Van preguntas de Combustible **en tercera persona** (*What's her name? How old is she? Where is she from?*; *her name / his name* son de Austin) y luego las de la semana.

## 4. Reglas para armar contenido
- **Vocabulario cerrado** de la semana (libreta) más Combustible. Excepciones a propósito: `definicion` (solo roja) y el texto del `roleplay`.
- **Sin `opinar` por ahora** (10-dic): en A1 no hay con qué opinar (*why, better, think*). Puede volver en niveles más altos.
- **Nada que dependa de que al alumno "se le ocurra"**: a la raza se le pone la mente en blanco. Todo reto trae los datos en la tarjeta (en español si el alumno tiene que armar el inglés), también los del Chamuco.
- **Cada semana puede ser la primera.**
- **Sujeto implícito** en lo que se dice en español; sin he/she ambiguos (ver `motores/README.md`).
- Instrucciones y tarjetas en **español** en A1.
- La roja usa la misma gramática que la morada, pero más larga o con negativa o pregunta.
- En una partida **no se repite ningún reto**.

## 5. El banco
Dentro del doc `PARTY3D` de la partida, en `content.retos` (reemplaza a `content.volcan / pinata / …`). Un set por semana (`A1-3`…).

```js
retos: {
  morada:  [ /* ~16 */ ],
  roja:    [ /* ~8, aquí van las definicion */ ],
  chamuco: [ /* ~10 */ ],
}

{ tipo: 'preguntar', pasos: [
    { pide: '¿Tu mamá hace yoga los sábados?', answer: ['Does your mom do yoga on Saturdays?'], responde: "No, she doesn't." },
    { pide: '¿Qué hace los sábados?', answer: ['What does she do on Saturdays?'], responde: 'She works.' },
  ] }
{ tipo: 'roleplay', personaje: 'Rosa', texto: 'Me llamo Rosa, soy de Monterrey…',
  preguntas: [{ es: 'Pregúntale de dónde es', en: 'Where are you from?', answer: "I'm from Monterrey." }] }
{ tipo: 'escuchar', texto: 'Ana is a nurse, and she works at night…', puntos: ['Es enfermera y trabaja de noche', '…'] }
{ tipo: 'definicion', texto: 'You go to a store and buy something. You are a…', answer: ['customer'] }
{ tipo: 'opinar' | 'contar', pide: '…', apoyo: [{ en: 'Why?', es: '¿Por qué?' }] }
{ tipo: 'pronunciar', palabras: ['…'] }   // o trabalenguas: '…'
{ tipo: 'escuchar', texto: '50–60 palabras…', puntos: ['Es mecánico', '…'] }   // sin pregunta: la guía palomea los puntos
// roleplay: texto en inglés, tercera persona (Your roomie is Lupe…); 6 preguntas, la 1ª con el nombre (¿Cuántos años tiene Lupe?)
// chamuco: { formato, castiga: true|false, texto: '…' } y además, según el formato:
//   contra-lider:   personaje, cosas: [{ es, en }] ×5, mentira: 0–4     (la mentira solo la ven el líder y el profe)
//   lider-pone:     oraciones: [{ es, en }] ≥3                           (el líder ve el español; el profe, los dos)
//   2vs2:           verbo, ejemplo, complementos: [≥6]                   (todos los ven)
//   todos-roleplay: papeles: [{ es, en }]                                (todos ven el español; el profe, el inglés)
```

Qué ve cada cel: el retado, su tarjeta (en `preguntar`, los `pide` en español; en `roleplay`, el `texto`); la guía y el profe, todo (respuestas incluidas); el respondedor, los `pide` con su `responde`; los demás, en `roleplay` las preguntas en español para entrevistar y en lo demás "escucha a …".

Simulador (`HABLADO=1 MORADAS=8 node scripts/party-sim.mjs`): con 8 moradas y estrella a 20 caben ~11 rondas con 2 jugadores, 9 con 3 y 8 con 4 en 1 h (el reloj real va un poco más lento, según Israel; no importa, la partida sigue la otra clase). Se compran ~2.5 estrellas por partida.

**Holy Guac (español, Israel 12-dic-2026, switch solo para esto):** con `content.idioma: 'es'` las tarjetas dicen "en español" donde dicen "en inglés" (y al revés; `lang()` en `cardHTML` y `chamucoData`; el host lo manda en la foto del tablero). El contenido va al revés: `pide` en inglés, `answer`/`responde` en español; en el Chamuco `es` = lo que ve la líder (inglés) y `en` = el español esperado. Partida: `scripts/party/hg-1-hablado.mjs`.

## 6. Cómo se generan
La primera (Austin) la armó **Claude** a mano en `scripts/party/<mod>-<week>-<ciudad>-hablado.mjs`, con la libreta de la semana y los roomies de `roomies-bancos.js`. QA y guardado: `node scripts/party-save.mjs <archivo> [--save]` (cuenta tipos, pasos, preguntas, palabras de los textos y los datos del Chamuco; lo que no caza —inglés natural, vocab cerrado, español con dos lecturas— se revisa leyendo). Si conviene pasarlo a Gemini, se decide cuando se arme la segunda.
