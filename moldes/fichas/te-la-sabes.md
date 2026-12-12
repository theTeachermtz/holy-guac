# ¿Te la sabes?

> Aprobado por Israel el 1-dic-2026 para la primera clase de Eli (entró en San Antonio). Juego de clase en vivo, fuera del plan: no usa casillas ni `bookSlots`.

Archivo: `te-la-sabes.html` · bancos: `te-la-sabes-bancos.js` · URL: `te-la-sabes.html?bank=A1-2`.

## 1. Qué entrena

Diagnóstico del vocabulario de una semana: cuáles palabras ya trae el alumno y cuáles no. Sirve para la primera clase de un alumno nuevo o para el que no ha hecho la app. Lo que sale ✗ lo va a ver en la app; lo que sale ✓ no hace falta repasarlo en la clase.

## 2. Cómo se juega

- Israel abre la página en su compu y **comparte pantalla**. El alumno contesta **en voz alta**; Israel marca.
- Rondas por categoría, con pantalla de entrada para cada una (en San Antonio: pronombres y preguntas → verbos → sentimientos).
- Cada pregunta trae un **tipo**, y los tipos se alternan dentro de la ronda para que no se sienta como una lista:
  - 🔁 **Español → inglés**
  - 🧩 **Completa la oración** (hueco en una frase corta, con la respuesta del otro como pista). Israel la lee como en un concurso: "Eli, completa la oración: He ___ (va) to the gym".
  - 🔤 **Conjuga** (la persona y el verbo en español, lo demás en inglés: "Mi mamá trabaja in a bank." → *My mom works in a bank.*). Para la gramática de la semana en afirmativo.
  - 📖 **Adivina por la historia** (una situación en español que dice la frecuencia o la necesidad sin decir la palabra)
  - 🔗 **¿Qué verbo va con…?** (los complementos de la semana)
  - 💡 **Dilo por la pista** (inglés sencillo o un emoji)
- **Reloj visual** (8 s; 10 s para "va con"; 14 s para las historias): solo da ritmo. Al acabarse se pone naranja y no cuenta nada; Israel decide.
- Teclado del profe: → sí · ← no · Espacio enseña la respuesta · Retroceso deshace la anterior. También hay botones.
- Al marcar, sale la respuesta (verde o rosa) un segundo y pasa sola.
- **Resultado:** cuántas de cuántas, y por ronda las que se sabe y las que no ("📚 Aún no"). **Repasar las que faltan** vuelve a preguntar solo esas; las que saca en el repaso salen en amarillo. **Copiar resultado** deja el texto listo para pegar en las notas.
- **No guarda nada** (decisión del 1-dic): el resultado vive en pantalla.
- **Por turnos (grupo, 7-dic, Israel):** en la entrada, *👥 Por turnos* recibe los nombres (se quedan guardados en el navegador para la siguiente clase). Con 2 o más, cada pregunta le toca a uno en orden ("🎤 Le toca a Ana") y abajo va el marcador con el turno resaltado. Deshacer regresa también el turno. El resultado trae 🏆 Marcador con lo que le falta a cada quien (y va en *Copiar resultado*); en *Repasar*, a cada quien le vuelven las suyas. Con uno o ninguno se juega como siempre.

## 3. El banco

Un banco por semana en `te-la-sabes-bancos.js`, con la llave `<mod>-<week>`:

```js
'A1-2': { title: 'A1 · San Antonio', rounds: [
  { name: 'Pronombres y preguntas', emoji: '🧭', items: [
    { a: 'Where', es: '¿dónde?', type: 'gap', q: '___ do you live?', hint: '— In Mexico.' },
    …
```

`a` respuesta · `es` significado (sale al revelar) · `type` es/gap/conj/story/with/clue · `q` pregunta · `hint` línea chica opcional · `secs` para cambiar el reloj de una pregunta · `label` para cambiar el letrero de una pregunta ("Adivina la profesión").

## 4. Reglas para armar contenido

- Las palabras salen de la cinta de la semana (`periplo-cinta.js`): extras (WH, frecuencia, want/need/have to…), verbos de `vocab.verbs` y adjetivos de `vocab.adjectives`. No se agregan palabras de fuera.
- El inglés de las preguntas (huecos, pistas) usa solo palabras de la semana: el alumno aún no sabe nada más.
- Las historias van en **español**: lo que se evalúa es que produzca la palabra en inglés, no que entienda la historia.
- **Una sola respuesta posible** por pregunta. Donde dos palabras quepan (often / usually), se pregunta en español en vez de con historia.
- Revueltos los tipos dentro de cada ronda; las difíciles (`vocab.hard`) no van al principio.
- **Vocab primero, gramática al final** (Israel, 7-dic): rondas de verbos y palabras de la semana, y la de gramática cierra.
- **La pista entre paréntesis de un hueco va en español ya conjugado** ("(va)", "(largas)"), nunca el infinitivo ("(ir)") ni algo que haya que deducir ("(12 horas al día)" para *long*).
- **Afirmativos de la gramática → 🔤 Conjuga**; negativas y preguntas → hueco. Si son dos palabras, dos huecos: "___ ___ have a car?" → *Does he*.
- Una "historia" que nomás traduce ("Es la hermana de Pedro") va como español → inglés.
- Profesiones por emoji: con `label: 'Adivina la profesión'` y, si el emoji no basta, una pista en español ("(trabaja en el campo)").
- Bancos nuevos: Israel dice la semana y Claude lo arma.

## 5. Modo alumno (en la cinta) · aprobado por Israel el 3-dic · construido el 3-dic, a prueba

Archivo: `te-la-sabes-show.html` · juego `telasabes` en `GAMES` · banco `TELASABES` · primera casilla: `A1-1-1-6` (Río Bravo, *Deportes y tiempo libre*, `scripts/_a1-s1-telasabes-rio.mjs`). El juego de clase (`te-la-sabes.html`) no cambia.

**Para qué:** sumar casillas de vocabulario (la afinación agrega palabras a todas las semanas) sin repetir memoria, carriles y ninja. **Suma, no reemplaza** (Israel, 3-dic). Funciona por recuperación (el alumno saca la palabra) en vez de por repetición; por eso sirve para meter vocab (paradas 0–1) y también más adelante.

**Carátula: game show** (Israel, 3-dic). El showman es **Yostin con otro sombrero**, no un personaje nuevo. Es un show propio: nada del nombre ni la cara de concursos reales. Casino no: apostar choca con alumnos jóvenes y con los papás.

**Lo que no cambia:** el mismo banco por rondas temáticas (pronombres y WH → verbos → adjetivos…) y los mismos tipos de pregunta (es, gap, story, with, clue). Se agrega 🔊 **oír** (suena la palabra o frase y el alumno la reconoce).

**Lo que cambia (lo decidió Israel el 3-dic):**
- **Nadie marca: califica la app.** Cuatro formas de responder, mezcladas en el mismo juego:
  - **Escoger** (opción múltiple)
  - **Ordenar** letras o palabras
  - **Escribir** (con el mismo detector de typos de darts y fortress)
  - **Decirlo**: con el reconocimiento del navegador (el modo `browser` de `chat.html`), **sin Azure**. Solo revisa si la palabra se entendió, no qué tan bien sonó. El permiso del micrófono se pide **una sola vez, en la pantalla de instrucciones**. Si el alumno no lo da, o el navegador no tiene reconocimiento de voz, esas preguntas pasan a escoger.
- **Lineal, de menos a más:** dentro de cada ronda, primero lo **nuevo de la semana en fácil** (escoger, emoji muy claro, pista extra) y luego lo **ya visto en difícil** (escribir, decir). La dificultad no se ajusta a los aciertos.
- **Se juega por fichas del show, sin vidas.** El castigo es perder fichas o un bonus; el juego nunca te saca.
- **Comodines, uno de cada uno por juego:** **50/50** (solo en escoger) · **primera letra** (escribir y ordenar) · **cambiar pregunta** (sale otra del mismo tipo) · **llamar al teacher** (da la respuesta gratis, pero la palabra se va al reporte como fallada, para repasarla). **Van arriba, entre el reloj y la pregunta**, con la etiqueta 🃏 Comodines (3-dic, Israel: abajo se escondían y con el teclado abierto no se veían). **Cada uno de un color** (50/50 amarillo, primera letra azul, cambiar verde, teacher rosa) y con letra blanca (4-dic). **En escribir van debajo de la tarjeta**, para que con el teclado abierto se vea reloj + pregunta + barra de respuesta (la vista se va ahí sola al abrir el teclado).
- **Pantalla (4-dic, Israel):** las respuestas van **justo debajo de la pregunta**, sin hueco. Un emoji solo como pregunta sale enorme (84 px) y los emojis dentro de la pregunta o la pista, más grandes que el texto. En ordenar, **borrar** es un botón redondo rosa con un borrador, a la derecha de lo que se va armando.
- **Reloj: casi siempre solo visual**, como en Carriles. **Cuenta solo cuando el alumno acepta la apuesta de Yostin:** de vez en cuando, en la parte de lo ya visto, ofrece *"esta vale doble, pero con reloj de verdad y sin comodines, ¿te avientas?"*. A tiempo = doble; si no, pierde ese bonus, nunca el avance. Si no acepta, se juega normal. **Nunca reloj** en lo nuevo de la semana ni en *decirlo* (el micrófono del navegador tarda).
- **Las que falla van al reporte**, igual que en la versión de clase: cuántas sacó bien, cuáles falló, y tres botones: **repasar las N que fallé · volver a empezar · terminar**.

**La casilla:** banco `WORDPACK` + `bookSlots`, como los demás motores. **15 preguntas** por casilla.

**Nueva o ya vista (aprobado, 3-dic):** no se marca a mano. Al armar la casilla, el script la calcula con la libreta de la semana: si la palabra ya salió en una casilla de una parada anterior, es **vista**; si no, es **nueva**. Queda escrita en cada pregunta (`new: true`) para que la casilla sea fija (nada al azar), y la revisión la compara contra la libreta. En las paradas 0–1 casi todo sale nuevo, y está bien.

**El banco (`TELASABES`):** `content.rounds = [{ name, emoji, items: [...] }]`, 15 preguntas en total. Cada pregunta:

```js
{ type: 'clue', how: 'choose', a: 'tennis', es: 'tenis', q: '🎾', options: ['tennis', 'soccer', 'piano', 'sports'],
  hint?, accept?: [...], say?, bet?: true, new: true /* lo pone markNew */, alt?: { …otra pregunta del mismo tipo } }
```

`type` es/gap/story/with/clue/listen (en `listen` suena `say` o `a`) · `how` choose/order/write/say · `options` obligatorio en choose y en say (en el banco la respuesta puede ir primero: el motor las revuelve, fijo por pregunta) (sin micrófono, say pasa a escoger) · `bet` = Yostin ofrece la apuesta (solo en lo visto, nunca en say) · `alt` = la que sale con el comodín de cambiar pregunta (sin `alt`, ese comodín no se puede usar en esa pregunta). La pista (`hint`) puede llevar español entre paréntesis: la revisión lo salta. **En escribir, la pista lleva la palabra en español** si el hueco admite otra (`I can swim in deep ___` → `💧🏊🏽 (agua)`; sin ella valía sea, ocean, pool). **La pista no repite lo que ya está en la frase** (Israel, 4-dic): si el artículo ya va escrito (`I take a ___`), la pista va sin él: `(siesta)`, no `(una siesta)`; el alumno escribía *a nap* y fallaba.

**Cómo califica (lo que decidió Claude al construirlo, para que Israel lo revise):** buena a la primera = 100 fichas · con 50/50 o primera letra = 50 · apuesta a tiempo = 200 (fuera de tiempo, 100) · llamar al teacher = 0 y se va al repaso. Escribir: si es typo (`G.typoCheck`) da una segunda oportunidad; si no, la revisa **Gemini** (`judgeAnswer`, kind `word`, 3-dic, Israel): *ok* = acierto · *near* = otra palabra en inglés que también contesta (ocean por water) → acierto y Yostin recuerda la de la semana · *no* = error, con su porqué. El acento (´ `) cuenta como apóstrofe. Decir: dos intentos; revisa que la palabra salga en lo que oyó el navegador. Ordenar: se revisa al poner la última pieza. Estrellas = % de preguntas a la primera y sin comodines (`BP.pctStars`: ≥90 % ⭐⭐⭐ · ≥70 % ⭐⭐). Las buenas pasan solas; en las malas, el alumno toca *Siguiente* (ve la buena y la oye). El repaso no da estrellas.

**Quién arma el borrador:** las 2–3 primeras casillas, **Claude todo** (motor nuevo; Gemini no tiene banco de molde). Después, reparto por tipo como en Ninja y Carriles: **Gemini** `es` y `clue` (de palabra) · **Claude** `gap`, `story` y `with` (una sola respuesta posible). Se mide con la bitácora como siempre.
