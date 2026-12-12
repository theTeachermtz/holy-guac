# Fortress

`fortress.html` · en uso (A1 semana 1, Río Bravo "Sencilla", casilla `A1-1-1-5`; "can + will", Mall del Norte, casilla `A1-1-2-2`, script `scripts/_a1-s1-fortress-will.mjs`, will acepta going to; "Repaso de la semana", Estadio, casilla `A1-1-6-4`, script `scripts/_a1-s1-fortress-repaso.mjs`, todo revuelto con favores e I'll) · también lo usan los bancos viejos de `dashboard-fortress.html`

Cada frase bien escrita pone un bloque en una torre. Tres torres = una fortaleza.

## 1. Qué entrena
Por niveles, de menos a más, en un solo juego:
- Nivel 1 · peldaño 3 (frase: encontrar el error): corrige una frase mal escrita.
- Nivel 2 · peldaño 4 (producción guiada): traduce del español.
- Nivel 3 · peldaño 5 (producción libre) + oído: dictado sin casillas de guía.

## 2. Modos
- **Por niveles** (plan nuevo): basta con que las frases del banco traigan `kind`. **Cada torre es un nivel.** Cada nivel se baraja en cada partida y juega `content.play[kind]` frases (3 / 6 / 9 por defecto).
  - **Reto = cerrar el nivel 2.** En ese momento sale el aviso: "Si no tienes tiempo o no puedes oír, vete tranquilo", con dos botones: "Seguir al nivel 3" y "Lo hago después".
  - Punto de guardado igual que Carriles: al cerrar un nivel, la próxima vez arranca en el siguiente. La bienvenida dice "Sigues en el nivel N" y ofrece "Empezar desde el nivel 1". Al ganar el último se borra.
  - Desde el libro (`?from=book&slot=…`) el reto y el guardado viven en la cuenta del alumno (`periplo-book-progress.js`). Fuera del libro, en el navegador.
  - **Estrellas** (25-nov, regla común en `motores/README.md`): error = medio corazón perdido; ayuda = andamio o ver la respuesta. Cerrar el nivel 2 = ⭐⭐ limpio / ⭐ con algo; terminar el 3 = ⭐⭐⭐ limpio / ⭐⭐. Arrancar en el nivel 1 = cuenta nueva; desde el ckpt sigue la del intento.
  - Un nivel sin frases se salta.
- **Viejo** (sin `kind`): orden del teacher, sin azar, hasta 24 frases, con las torres repartidas por tamaño. Así siguen jugando los bancos de `dashboard-fortress.html`.
- **El español del nivel 2 va sin pronombre y se aceptan todas las personas que caben:** "Puede…" → He / She / It / You (usted; it = 3ª persona del singular, va siempre con he y she, Israel 22-nov), "Pueden…" → They / You (ustedes). Israel, 19-nov: usted y ustedes sí van. Solo queda una persona cuando el verbo en español ya la dice (puedes, puedo, iremos).
  - **Ya no existe "Una sola respuesta"** (Israel, 24-nov): nada de pistas inventadas para fijar la persona ("Ella…", "Ellos…"). En la vida real "puede" es he, she, it o you y el alumno decide; con la lista completa, la caché y Gemini no cuesta nada aceptarlas todas.

## 2b. La pantalla de partida (19-nov-2026)
Una sola pantalla del alto visible, **sin scroll**: encabezado · HUD en una fila (corazones, torre y bloque, barra) · **la obra**, con el pergamino en la tierra al pie de las torres · barra de respuesta `💡 andamio · input · ➤`.
- **Sin acordeón** (25-nov-2026, Israel): las torres NO se aplastan con el teclado. La fila de torres guarda el alto de la escena sin teclado y queda pegada abajo; con teclado (o con la hoja abierta) la escena es una ventana más chica, lo de arriba sale de cuadro y la vista baja lo justo para que se vea el hueco en turno o el bloque recién puesto. Sin teclado se ve todo.
- **Compás del acierto:** moneda → el bloque cae (.25s de retraso) → retumbo al aterrizar → la voz dice la frase (~1.15s).
- Al acertar, el teclado baja y sube una **hoja desde abajo** con la frase, la nota, 🔊 y Siguiente. La hoja va EN EL FLUJO, en lugar de la barra: la ventana de la obra se achica encima de ella y se ve caer el bloque. Flotando encima, tapaba la base de la torre. La misma hoja sirve para ver la respuesta, el rescate y "sin monedas".
- La barra se esconde con `display:none` y nunca se desmonta, porque el input no se remonta. Siguiente y "Entendido, escribirlo" sueltan el candado con `flushSync` y enfocan dentro del mismo toque, porque iOS solo abre el teclado así. ➤ y 💡 hacen `preventDefault` en mousedown para no cerrar el teclado.
- Tras fallar, la franja de arriba del input dice qué hacer y muestra la pista y "ver la respuesta". La pista sigue a la vista mientras el alumno corrige.
- **A la 2ª falla en la misma frase** (ya vio la pista y aun así falló) baja el teclado y "ver la respuesta" se vuelve pastilla amarilla que palpita: que pare a pensar qué está haciendo mal. Tocar el input lo vuelve a abrir. Mismo gesto que Spell the Phrase a la 3ª letra (Israel, 25-nov-2026).
- **Torre completa** (25-nov-2026): aplausos + fanfarria y confeti de los dos lados, también en la última torre.
- **Audio en iOS:** el AudioContext se despierta de cualquier estado que no sea `running` (iOS lo deja en `interrupted`, no solo `suspended`) y otra vez al revisar cada respuesta (Enter o botón cuentan como gesto). Sin eso la moneda y la piedra se quedaban mudas mientras la voz sí sonaba.
- **Sonido del acierto** (25-nov-2026): moneda (dos notas que suben) y enseguida una piedrota que cae a tierra, retumbo con estallido. El golpe seco de antes se oía a error.
- **Torres de piedra:** sillares de tamaño fijo, puerta, ventanas que se encienden y techos alternados (cono, almenas, cono). El color de cada torre va en el techo, el estandarte y el letrero. Colores en `SCENE`, con las mismas llaves en los dos temas.
- El ancho de las torres y el espacio entre ellas van **en línea**, no con clases `w-[19vw]`. Tailwind CDN genera esas clases después del primer pintado y la cámara medía mal: la torre en turno quedaba cargada a un lado.
- En pantalla ancha: la obra a la izquierda; el pergamino, la barra y la hoja a la derecha.

## 3. El banco
Doc `FORTRESS` en `quizzes`, con `bank: { mod, week, name }`. Las frases van en la **raíz** del doc, no en `content`:
```
phrases: [
  { kind: 'fix',       wrong: 'I can to play soccer.', en: ['I can play soccer'], tip },
  { kind: 'translate', es: 'Puede nadar en el mar',    en: ['He can swim in the sea', 'She can swim in the sea'], tip },
  { kind: 'dictation', en: ['I can drive to work'], tip: '' }
]
content: { play: { fix: 3, translate: 6, dictation: 9 } }
```
- `en[0]` es la canónica: se revela, se lee en voz alta y es lo que suena en el dictado.
- *wanna · gotta · gonna* se aceptan solos, sin anotarlos (ver `motores/README.md`).
- `en` es la lista **completa** de lo aceptado. El juego no completa nada: compara normalizado (sin mayúsculas, puntuación ni apóstrofes; el acento ´ o ` del teclado en español cuenta como apóstrofe, y el árbitro de Gemini también lo sabe: `cant`, `can´t` = `can't`).
- Los typos de dedo (`G.typoCheck`) no cuestan corazón, pero el alumno tiene que corregirlos antes de seguir. Una palabra real nunca cuenta como typo.
- **Faltas de oído** (1-dic-2026, Israel): las que casi todos cometen porque aprendieron la palabra de oído (*cementery* por *cemetery*) viven en `KNOWN_MISSPELLINGS` de `periplo-grammar.js`. Se tratan como typo (no cuestan corazón, hay que corregir) pero el cartel dice "Ojo con esta palabra" y la nota explica la palabra. Darts igual. Para agregar una: `mal: { ok, why }`.
- Al dar **Siguiente** se corta la frase acertada que sonaba o iba a sonar (1-dic-2026): contestando rápido se oía la anterior encima de la nueva.
- `tip` se abre al fallar (como pista gratis) y al acertar (como nota). **Si el acierto fue por el árbitro** (forma propia, `ok` o `near`), el tip no sale: su mensaje ya es la nota, y el tip junto a otra forma parece corrección ("they o you" cuando puso *they*; Israel, 25-nov-2026).
- **Pregunta ↔ afirmación** (`G.formCheck`, 21-nov-2026, Israel): si la armó como pregunta y va afirmativa, o al revés, se avisa igual que un typo: no cuesta corazón, tiene que corregirla, y no se llama a Gemini. La de referencia es pregunta si `en[0]` termina en `?` o el `es` trae `¿?`. La del alumno, si termina en `?` o empieza con auxiliar (cuando va afirmativa se pide auxiliar + pronombre, para que "Do your homework" no cuente como pregunta). Corre en los tres niveles, después del typo.

## 3b. Árbitro con IA (nivel 2 · traduce) — 19-nov-2026
- **Tres veredictos (21-nov-2026, Israel):**
  - `ok` → acierto normal.
  - `near` → inglés correcto, misma estructura y mismo sentido, pero con otra palabra en lugar de la enseñada (*She can prepare/make dinner* por *cook*). Cuenta como acierto y no cuesta corazón. La hoja dice, con el texto de Israel: *"¡Se entiende y está bien dicho! :D Recuerda que "cocinar" es **cook** ;) Keep going 💪"*. Gemini da el par en `word: {es, en}`. Queda en la bitácora como `near` y **no va al banco**: si entrara a `en`, el recordatorio dejaría de salir.
  - `no` → error, y Gemini da `why`: una oración en español de qué revisar y por qué, sin escribir la respuesta. Sale en la franja de pista en lugar del `tip`. Ejemplo: *We're gonna dinner together* → "«dinner» es el sustantivo 'cena', así que necesitas un verbo como «have» para decir 'cenar'".
  - Las `auto-no` guardadas antes de esto (sin `verdict`) se vuelven a juzgar una vez, porque ahí quedaron las `near` sin su porqué.
  - Costo: la salida pasó de ~15 a ~50 tokens. Darts (transforma) tiene su propio `near` desde el 25-nov (ver abajo); su `why` sale abajo del aviso de fallo ("Casi. Te quedan 2 dardos." o el de la respuesta revelada) desde el 21-nov-2026.
- Si `G.matches` rechaza y no es typo ni de forma, en una frase `kind: 'translate'`, el juego dice "Gemini está revisando tu respuesta…" (así el alumno sabe que la está considerando la IA) y llama a la función `judgeAnswer` (`functions/arbiter.js`, **Gemini 3.8 Flash**, key en el secreto `GEMINI_API_KEY`).
- Si Gemini dice `ok`, cuenta como acierto normal (bloque, monedas) y la hoja agrega "Tu forma también está bien: «…»". Arriba sigue `en[0]`, que es la que suena. Si dice que no, tarda más de 12 s o falla, es error como siempre (fallar cerrado).
- El criterio del prompt: inglés correcto y bien escrito, que diga lo mismo que el español **y con la misma estructura que enseñan las anotadas**. *I am able to cook dinner* no pasa para "Puedo cocinar la cena".
- Cada veredicto queda en `users/<uid>/arbiter/<hash(quizId|es|respuesta)>`. Es caché (no se paga dos veces) y bitácora. Las aceptadas quedan `pending` hasta que Israel las revisa con `cd scripts && node arbiter-review.mjs` (`--approve id` las mete al final de `en` en el banco, `--reject id` las deja en "no" para siempre, `--all` muestra también las rechazadas y las `near`, marcadas con `~`).
- **Tope (27-nov-2026):** quien no paga (prueba gratis, demo, anónimo) tiene 40 consultas a Gemini al día, y 1500 entre todos; el caché no cuenta. Teachers y alumnos con `paidAt`, sin tope. Pasado el tope la función contesta `resource-exhausted` y el juego lo cuenta como error (igual que si Gemini falla). Contador en `arbiterQuota/<día de Ontario>`; los números en `QUOTA` de `functions/arbiter.js`.
- Mientras revisa, el input NO se deshabilita (cerraría el teclado en iOS): solo se frena ➤ con el estado `judging`.
- Costo medido: ~200 tokens de entrada, ~15 de salida y 0–450 de razonamiento. Sale entre US$0.0002 y 0.002 por consulta y tarda 1.5–5 s.
- Niveles 1 y 3 no lo usan: en *corrige* la lista ya es cerrada y en el dictado hay una sola respuesta.
- (20-nov-2026) Primera prueba en vivo: *She can bring the check* sí (aprobada al banco); *He can pay the check* no (pagar no es traer, Israel de acuerdo); *I am able to cook dinner* no.
- **Darts también lo usa** (20-nov-2026), con `kind: 'transform'`: manda `original` + la consigna completa (etiqueta, `note` si la consigna la necesita y la parte que se queda igual) en vez de `es`. El prompt es hermano: "que haga lo que pide la consigna y que siga hablando de lo mismo que la oración". **Regla de Israel (25-nov-2026): lo que está bien no se castiga.** Cambiar el sujeto por su pronombre (*The doctors → Do they…?*) es `ok` (antes "conserva lo demás" lo rechazaba). `near` en Darts = bien hecha pero menos común o con un detalle fuera (*Do they work in an office?* sin *busy*): acierto en el anillo de ese dardo, y Gemini da `tip`, una oración que empieza reconociendo que está bien y cuenta lo demás como dato extra, nunca como "hazlo así"; sale junto a "Tu forma también está bien". Los `auto-no` de Darts sin `rev` se vuelven a juzgar una vez. Va **solo en modo solo** y solo con `?id=` (sin banco no hay caché); arena no lo usa porque la espera se nota en la carrera (decisión de Israel). Se consulta en cada dardo fallado que no fue typo, antes de cobrarlo; si dice que sí, es acierto en el anillo de ese dardo. Prueba local 7/8: la única que falló fue de estricto (*I won't send an email to you* por cambiar el orden). En la bitácora salen con `[Darts]` y `--approve` las mete al final de `rounds[].expected`. **Desplegado y probado en vivo (20-nov-2026)** con un banco real (*Sub Conj. + Present Continuous*): acepta *He's not flying because he is traveling for work* (faltaba esa mezcla de contracciones) y rechaza las que cambian palabras (*since*, *taking a flight*) o no niegan; ~2 s por respuesta.

## 4. Reglas para armar contenido
- **Palabra de otra semana en `translate`** (Israel, 29-nov-2026; desahogo del vocab cerrado en `motores/README.md`): se le da en el `es`, en inglés entre paréntesis justo después de la palabra: *Mi papá se va a dormir tarde (late)*. Si traduce toda la frase y falla por una palabra que no le enseñamos, la culpa es nuestra. En `fix` y `dictation` no hace falta: la frase ya llega en inglés o se oye. El español del prompt no se oye, así que el paréntesis no sale en el audio. Máx. una por frase, ~1 de cada 5.
- **Producir 2 de más por nivel:** 5 / 8 / 11, que dan 24, justo el tope de bloques.
- **Nivel 1:** un solo error por frase, y del tema (o de uno de los temas de la mezcla). La frase va en inglés con sujeto explícito, así que he/she no son ambiguos. **La regla de fondo es que `en` traiga TODOS los arreglos válidos.** Preferir un solo arreglo es para que esa lista sea corta y segura. Hay dos tipos de error:
  - **De forma** (dentro de la estructura: *can to*, *cans*, *can goes*): tienen un solo arreglo. Son los más fáciles de armar.
  - **De elección** (entre dos estructuras: "They are play" → *playing* o *play*): tienen dos arreglos. O se mete una pista de contexto que deje solo uno ("They are play **right now**" → *playing*), o se aceptan los dos en `en`. En una mezcla de temas, la pista de contexto convierte esto en práctica del contraste.
  - **Corregir = arreglar SIN cambiar lo que dice** (Israel, 19-nov). Para *"I can to play soccer"*, la respuesta *"I can't play soccer"* cambia afirmación por negación, y eso es error. Lo mismo quitar el modal (*"He goes to school"*) o cambiar de estructura (*"They are cooking"*). En `en` solo van los arreglos que conservan el sentido. Si la frase admite dos de esos, van los dos. En este nivel el juego no pinta "También se acepta".
  - **Concordancia sujeto + to be = dos arreglos** (Israel, 12-dic, A1-5-6-2): *My friends is sitting outside* se arregla con *are* o cambiando el sujeto (*My friend is…*). Los dos van en `en`, y el tip dice los dos (*con varios va are; con uno, is*). Lo mismo *Is you…?* → *Are you…?* o *Is he / she…?*.
  - Si una frase sigue aceptando arreglos que no alcanzamos a enumerar, no sirve para corregir: va mejor en el nivel 2.
- **Nivel 2:** aquí es donde hay más de una respuesta correcta. Enumerar todas las personas que caben y las variantes de lo enseñado. Si dudas de una variante (*play guitar* / *play the guitar*), pregúntale a Israel.
- **Nivel 3:** una sola respuesta, la que se oye. Puede llevar he/she porque el audio decide. Hay que generar su audio (abajo).
- **Tip del nivel 2 = la trampa de la frase, no la regla que ya aplicó.** Si el alumno acierta, no necesita que le repitan lo que hizo bien; si falla sin árbitro, lo que le sirve es el contraste con lo que probablemente puso. Ejemplo (Israel, 25-nov-2026): "Me levanto = I get up · me despierto = I wake up. En el día a día se dice más get up", y no "Me levanto = I get up. Always va entre la persona y el verbo".
- En los tips, nada de comparar con temas que el alumno quizá no ha visto. Ejemplo: "como en el diccionario", no "sin -s".

## 5. Cómo se generan los bancos
- `scripts/_a1-s1-fortress.mjs`: el banco y la casilla.
- Sueltas (👥 Alumnos): `scripts/_alumnos-fabian-fortress.mjs` y `scripts/_alumnos-virgilio-fortress.mjs` (presente vs pasado regular + object pronouns), y los tres del diagnóstico de Elizabeth en `scripts/_alumnos-elizabeth-diagnostico.mjs` (can/will/going to · pasado simple/continuo · present perfect vs pasado). `update-voice-map.mjs` también lee los FORTRESS sueltos.
- Luego `cd scripts && node update-voice-map.mjs`, que ya lee los bancos FORTRESS de las casillas (`en[0]`) y solo genera lo que no existe en el caché.

El árbitro con IA del nivel 2 está en § 3b.
