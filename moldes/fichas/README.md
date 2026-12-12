# Motores de Periplo — fichas

Mientras no haya dashboards, **la ficha es el dashboard**: el lugar donde vive lo que un juego sabe hacer y cómo se le arma contenido. Cuando algún día se construya el dashboard de un juego, se arma leyendo su ficha.

Un **motor** es un juego que no trae contenido propio: lee un **banco** (doc en Firestore) y lo juega. En el hub, una **casilla** = motor + banco (ver `GAMES` en `periplo-book-content.js`).

## Cómo se trabaja con las fichas

1. **Antes de tocar un juego, lee su ficha.** Antes de armarle contenido, también.
2. **Si le cambias modos, banco o reglas, actualiza la ficha en el mismo commit.** Una ficha vieja es peor que no tener ficha.
3. **Modo nuevo o motor nuevo:** si la mecánica es la misma y solo cambia de dónde salen las preguntas u opciones, es un **modo** del motor que ya existe (ej. Memoria en modo pronunciación). Motor nuevo solo cuando la mecánica es distinta (ej. Ninja). Antes de crear uno, revisa la tabla de "Los motores".
4. **Las reglas no son leyes.** Si Israel pide algo que choca con una regla de una ficha (o con las reglas comunes), **no lo hagas callado ni lo rechaces: pregunta.** "Esto va contra la regla X: ¿solo por esta vez, o cambiamos la regla?" Si es solo esta vez, se hace y la regla se queda. Si se cambia, se edita la ficha.

## Armar contenido: en qué orden se lee

1. **Las reglas comunes de abajo, de arriba abajo.** Van en el orden en que se arma una frase: qué gramática → qué palabras → quién → cuántas. Cada paso da por hecho el anterior.
2. **La ficha del juego, § 4.** Lo propio del juego. **Si la ficha resuelve algo, manda la ficha**: lo común es para cuando el juego no dice nada. (Ej.: en Holy Cow las fichas ya dicen quién, así que no hace falta nada del paso 3.)
3. **La libreta de la semana** (`libreta/<mod>-<week>.md`): lo que ya se usó, para no repetir.

## Reglas comunes para armar contenido

Cada ficha solo anota lo que es propio de su juego; esto vale para todos.

### Paso 1 · Qué gramática

- Solo la gramática de la parada (lo que dice el encargo). Lo de paradas posteriores no se adelanta.
- **No comparar con temas que el alumno quizá no ha visto** ("sin -s", "sin to"): la cinta es global y alguien entra en la semana 4.
- **Futuro:** en los prompts en español, el futuro en -ré ("iré, cocinará") para *will*; "voy a" queda para cuando se enseñe *going to*.

### Paso 2 · Qué palabras

- **Vocabulario cerrado:** lo que se practica es lo que se enseñó. Solo vocab de **esta** semana + kit inicial (STARTER) + palabras funcionales (a, the, to…). **Las semanas anteriores no cuentan:** la cinta no es sumatoria y nada garantiza que el alumno de la semana 3 pasó por la 2 (el *early* de *get up* es de la semana 2). Si faltan palabras, se repite o se reduce; nunca se rellena con palabras de fuera. Excepción: **pronunciación**, donde las palabras están por cómo suenan, no como vocab.
- **Palabras difíciles** (`vocab.hard` en `periplo-cinta.js`): todas las palabras aparecen; si hay que repetir, se repiten primero las difíciles.
- **Prestadas** (`vocab.borrowed`, palabras de un bloque anterior que la semana declara): sí valen, pero salen **menos** que las nuevas. Se usan para completar, nunca para repetir. En juegos con cupo (Memoria elige 9) no entran mientras haya 9 nuevas.
- **Desahogo (Israel, 29-nov-2026):** cuando forzar el vocab cerrado deja una frase que no suena natural (*"Mi hija desayuna temprano"* sin *temprano* ya no es la misma frase), la palabra de fuera se queda, pero **el juego se la da**: no se le pide al alumno lo que no sabemos si sabe; se le expone. Si ya se la sabía, la lee, la oye y la pronuncia otra vez.
  - Cómo se la da cada juego: **Spell** fuera del corchete (`[My daughter has breakfast] early`) · **Fortress translate** y **Chat say** con el inglés entre paréntesis justo después de la palabra en español (*Mi papá se va a dormir tarde (late)*) · **Darts, Holy Cow, Chat build/listen, Fortress fix/dictation, lecturas** ya se la dan (la frase llega en inglés, está en las fichas o se oye).
  - Vocab cerrado sigue siendo la primera y la segunda opción. El desahogo: **máx. una palabra de fuera por frase y ~1 de cada 5 frases**. Lo decide la revisión, no quien arma: Gemini arma solo con las palabras de la semana.
  - La revisión (`scripts/_lib/casilla.mjs`) lo marca: ⚠️ *pedida sin darse* (hay que dársela o cambiar la frase) · 🫴 *de fuera, dada* · 📢 si pasa del límite.

### Paso 3 · Quién (el sujeto)

**El español va sin pronombre:** "puede comer rápido", no "ella puede comer rápido". Así se quita la maña de leer con el pronombre adelante (Israel, 27-nov-2026). Para saber si hace falta decir quién, se pregunta en este orden y se para en el primer sí:

1. **¿El juego ya dice quién?** Entonces no hace falta nada. Holy Cow: las fichas (sale *She* y no *He*). Spell: el largo de las casillas (*He* = 2, *She* = 3; tabla de parejas en `spell-the-phrase.md` § 4). Darts, Fortress fix y Chat build/listen: la frase llega en inglés. Aun así, de vez en cuando un sujeto con nombre (*el turista*) suma exposición al vocab: variar.
2. **¿Lo dice el contexto o un sujeto con nombre?** *Mi hermana*, *el turista*, *los doctores*. Además de que sirve, es bueno revolver de vez en cuando familia y profesiones como sujeto.
3. **Último recurso: el pronombre entre paréntesis, al final**, nunca al frente: *¿Viven en una casa? (ellos)*. Solo en los juegos donde el alumno produce en blanco (Fortress translate, Chat say). Si además va una palabra de fuera, primero la palabra y el pronombre al final: *Se va a dormir tarde (late) (él)*.

La revisión (`checkPronouns` en `scripts/_lib/casilla.mjs`) lo marca: ⚠️ cualquier *yo / tú / él / ella…* de sujeto en el español del banco. No cuenta lo que va tras preposición (*su hermano (de ella)*), ni lo que platica Yostin en Chat (`bot`), ni las pistas (`tip`). El *(ella)* al final sale como ℹ️ en Fortress y Chat, y como ⚠️ en los demás juegos.

Y en las opciones: **sin ambigüedad he/she/it.** Ante un "puede", las opciones en inglés nunca obligan a elegir entre he y she. Se arman con I / you / we / they.

### Paso 4 · Cuántas

- **Producir más de lo que se juega** (ej. 12 frases, se juegan 10) y opciones al azar: rejugar se siente distinto.

### Emojis de personas

- **Con tono de piel, nunca el amarillo** (Israel, 29-nov-2026): 👨🏽 👩🏻 🧔🏿 👧🏾 👴🏾 👵🏽… Revueltos entre personas, y la misma persona con el mismo tono en todo el banco. Aplica a todo juego que pinte gente.

### Lo que no se anota en el banco

- **Slang aceptado** (25-nov-2026): en las respuestas tecleadas (Darts, Fortress: `G.matches` de `periplo-grammar.js`) y en la voz del Chat, *wanna* = want to / want a, *gotta* = have to / has to / have got to, *gonna* = going to. Se traduce la respuesta del alumno a la forma larga, así que **no se anota slang en los bancos** y la gramática se sigue pidiendo (*he wanna go* y *I gonna go* no pasan). Por ahora solo esos tres; si se agregan más, van en `SLANG`.
- **Audio:** lo pone `--save`. Inglés con la voz modelo EST9 y español con el clon de Israel, vía `periplo-voice-map.json`. Correr `scripts/update-voice-map.mjs` cuando entre vocab nuevo (ver la ficha de cada juego si lo necesita).

## Quién arma el borrador (Gemini o Claude)

Para gastar menos créditos de Claude (Israel, 25-nov-2026), **el contenido de una casilla lo arma Gemini** con `scripts/gemini.mjs` (instrucciones en su cabecera). Claude escribe el encargo, lee la revisión y corrige el borrador. Claude solo lo arma desde cero donde Gemini no puede.

| Juego | Arma | Ojo al revisar |
|---|---|---|
| Holy Cow · Memoria · Wordcascade | Gemini | ~40–46 % corregido (14–15 casillas cada uno). |
| Ninja · Carriles (reparto por nivel) | Gemini los niveles de palabra (Ninja N1 y N3 · letreros de Carriles); **Claude el nivel 2** (frase con hueco) | Israel, 2-dic-2026: el hueco iba en 53–54 % corregido y lo de palabra en 32–46 %. Lo que falla es el criterio: una sola respuesta y frase que se entienda sin historia. `gemini.mjs` le pide a Gemini solo su parte, avisa ✍️ lo que falta y no guarda sin eso; Claude lo escribe en el `doc` del borrador. |
| Darts | Claude | Israel, 2-dic-2026: ~55 % corregido en 16 casillas. Script con `casilla()`. |
| Spell the Phrase | Gemini, a prueba | ~49 % pero disparejo: sale casi limpio (1–4 de 15) o casi todo mal (14–15). Se ve dos semanas más; si sigue así, pasa a Claude. Lo que se le escapa: español con dos lecturas (*¿Qué haces?*), repetir complementos, copiar el ejemplo. |
| Fortress de un tema (reparto por nivel) | Gemini *fix* y *dictation*; **Claude *translate*** (nivel 2) | Israel, 2-dic-2026: traduce iba en 59 %, dictado en 38 %. Mismo aviso ✍️ de `gemini.mjs`. |
| Fortress de repaso (todo revuelto) | Claude | Israel, 25-nov-2026: el repaso de la semana 2 (6-4) Gemini lo cargó casi todo a un tema y se rehizo al 100 %; los de un tema salieron con 33–38 %. |
| Chat | Claude | Israel, 25-nov-2026, tras 4 casillas con Gemini: 100 · 91 · 36 · 89 % corregido (promedio 79 %). Fallaba el criterio: reacciones de Yostin que suponen la respuesta, preguntas que no casan con lo que se contesta, hilo de la visita. |
| Lectura · 🎧 Escucha (modo `listen`) | Claude | Igual que el Chat: que se entienda quién habla y que la pregunta se conteste solo oyendo. Molde `scripts/_a1-s1-escucha.mjs`. |
| Lectura | Gemini, con revisión a fondo | Escena, lore y voz de Yostin (`agenda/personajes.md`). Si la bitácora dice que se rehace casi todo, pasa a Claude como el Chat. |
| Lingo Match | Claude | Gemini no conoce el motor; lo difícil es que cada tarjeta case con una sola fila del tablero. |
| Escena | Claude | Motor nuevo (29-nov-2026); lo difícil es que cada pregunta tenga una sola respuesta que se vea en la escena (¿pronombre o 's?). |
| ¿Te la sabes? (show) | Claude | Motor nuevo (3-dic-2026). Las 2–3 primeras casillas Claude todo; después, reparto por tipo (ficha § 5). Script con `markNew` + `report` de `scripts/_lib/telasabes.mjs` y `casilla()`. |
| Yostin se equivoca | Claude | Motor nuevo (3-dic-2026). Lo difícil: que cada error de Yostin tenga una sola corrección en la tarjeta. Script con `R()` + `casilla()` (ver `scripts/_a1-s1-equivoca-cajon.mjs`). |
| Crucigrama | Claude | La cuadrícula la calcula `scripts/_a1-s1-crucigramas.mjs`. |
| Yostin explica | Claude | No es banco: es la lección en `periplo-yostin-a1.js`. |

**Cómo se decide si un juego pasa a Claude:** `--save` anota en `borradores/bitacora.md` cuántos ítems se corrigieron. Después de 3 casillas de un juego, si en promedio se corrige más del 40%, ese juego lo arma Claude y se cambia esta tabla. Si se corrige poco, Claude puede revisarlo más ligero.

## Los motores

| Motor | Archivo | Pasos | Modos | Ficha |
|---|---|---|---|---|
| Deep Breath | `deep-breath.html` | 1 | pronunciación (vocab de antes de clase: por hacer) | [deep-breath.md](deep-breath.md) |
| Memoria auditiva | `demo-memoria.html` | 2 | cinta · pronunciación | [memoria.md](memoria.md) |
| Pares | `pares.html` (escena de `party3d/memorama.js`) | 2 | memorama 3D 1 vs 1 bot, gana 2 de 3 rondas · inglés↔español · verbo↔-s · presente↔pasado · pasado↔participio · opuestos | [pares.md](pares.md) |
| Volcán | `volcan.html` (escena de `party3d/volcan.js`) | 2–3 | 4 plataformas sobre la lava contra 3 bots · nivel 1 palabra (reto) · nivel 2 frase con hueco · banco de Ninja o WORDPACK · alterna con Ninja y Carriles | [volcan.md](volcan.md) |
| El Puente | `puente.html` (escena de `party3d/puente.js`) | 4 | cruza el río pisando las palabras de la frase, en orden, 1 vs 1 contra 🐼 Marco (Marco en barra de carrera; tiburones, cocodrilos y gradas) · trampas: la contraria (can ↔ can't…), una palabra de más adelante o del banco · sin prisa · banco de Holy Cow · a veces en lugar de Holy Cow | [puente.md](puente.md) |
| Carriles | `carriles.html` | 3 · 4 (+ oído) | cinta · pronunciación · sonidos | [carriles.md](carriles.md) |
| Holy Cow | `holycow.html` | 6 | cinta | [holycow.md](holycow.md) |
| Wordcascade | `wordcascade.html` | 4 | por verbo (tramos configurables) | [wordcascade.md](wordcascade.md) |
| Chat | `chat.html` | 6 · 7 | cinta | [chat.md](chat.md) |
| Fortress | `fortress.html` | 4–5 · 6 · 7 (+ oído) | por niveles (corrige → traduce → dictado) · viejo | [fortress.md](fortress.md) |
| Darts | `darts.html` | 6 | transformar (negativa, pregunta, WH, tiempo…) · solo · arena en vivo | [darts.md](darts.md) |
| Spell the Phrase | `spell-the-phrase.html` | 6 | traducir · dictado · mezcla | [spell-the-phrase.md](spell-the-phrase.md) |
| Lingo Match | `lingo-match.html` | 3 | une las tres columnas (traducción + lo que va con ella), por tableros | [lingo-match.md](lingo-match.md) |
| Escena | `escena.html` | 3 (+ oído) | completa (lee y toca la palabra) · oído (escucha y toca al dueño); personas con sus cosas en tapetes | [escena.md](escena.md) |
| Ninja | `ninja.html` | 3 | pronunciación · banco en 3 niveles (pista → frase con hueco → oído), gatitos vs aliens | [ninja-fruit.md](ninja-fruit.md) |
| Lectura | `lectura.html` | 4 (+ oído) | lee y escucha · lee · 🎧 escucha (historia o plática en párrafos, pregunta de comprensión en español tras cada uno; en escucha, pláticas con una voz de ElevenLabs por personaje) | [lectura.md](lectura.md) |
| Crucigrama | `crossword.html` | 7 | vocabulario solo (pista en español → palabra en inglés), cuadrícula guardada en el banco | [crossword.md](crossword.md) |
| Grábate | `grabate.html` | 7 | palabras · trabalenguas | [grabate.md](grabate.md) |
| Tell me about | `tell-me-about.html` | clase en vivo (fuera del plan) | sala por código: cada alumno le escoge el tema al otro, cuenta en pasado con los verbos de la tarjeta; el compañero pregunta (español → inglés); el host marca verbos y errores | [tell-me-about.md](tell-me-about.md) |
| Mini review | `mini-review.html` (guiones en `mini-review-guiones.js`) | clase en vivo · 8 min | la semana entera como reel en vivo: diagramas por parada en la pantalla compartida; guion, reloj y Siguiente en otra ventana | [mini-review.md](mini-review.md) |
| ¿Te la sabes? | `te-la-sabes.html` | clase en vivo (fuera del plan) | diagnóstico de vocab de la semana: Israel comparte pantalla, el alumno contesta en voz alta, 5 tipos de pregunta revueltos, reloj sin castigo, resultado ✓/✗ por ronda | [te-la-sabes.md](te-la-sabes.md) |
| ¿Te la sabes? · el show | `te-la-sabes-show.html` (juego `telasabes`, banco `TELASABES`) | 2 rondas · 15 preguntas | modo alumno en la cinta: game show con Yostin, califica la app (escoger · ordenar · escribir · decir), fichas sin vidas, 4 comodines, apuesta con reloj; reporte con repaso | [te-la-sabes.md](te-la-sabes.md) § 5 |
| Yostin se equivoca | `yostin-se-equivoca.html` (juego `equivoca`, banco `EQUIVOCA`) | 6 | corrige: Yostin dice algo mal de una tarjeta (❌/✅ por renglón) y el alumno escribe lo que no es + lo que sí es; 10 rondas, 2 intentos, la falla regresa al final; árbitro Gemini | [yostin-se-equivoca.md](yostin-se-equivoca.md) |
| ¿Cuál es la mentira? | `mentira.html` | clase en vivo (fuera del plan) | sala por código: cada quien arma en su cel 5 frases de rutina (I/We · don't · verbo · complemento, vocab abierto por ámbitos) y marca cuáles son mentira; en la pantalla del host salen una por una con un clic y luego la mentira; el host también puede jugar | [mentira.md](mentira.md) |
| Roomies | `roomies.html` | clase en vivo (fuera del plan) | sala por código, todo en los celulares; un modo por semana. **Hábitos** (Austin): a cada quien le toca un roomie personaje que hace 20 cosas menos 3 que el dueño escoge en secreto; el otro pregunta (Does she…?), marca yes/no y caza los 3 NO, como battleship. **Secretos** (San Antonio): tarjeta de rutina con 2 secretos no negociables + 3 reglas de la casa | [roomies.md](roomies.md) |
| ¿Qué te conté? | `que-te-conte.html` | clase en vivo (fuera del plan, sala por código) | listening: Israel lee un párrafo corto (o un diálogo) y el alumno, sin verlo, le pone título, dice la idea central, la secuencia o qué entendió (tarea fija por párrafo); los alumnos lo siguen en su cel: escuchan → contestan → ven el texto | [que-te-conte.md](que-te-conte.md) |
| Leemos | `leemos.html` | clase en vivo (fuera del plan, sala por código) | lectura libre de la biblioteca (`lecturas/**.md` → `lecturas-bancos.js`): cada parte la ve y la lee en voz alta uno; el que solo la escuchó cuenta de qué trató; luego la ven todos y cambian (rueda; con 1 alumno, el profe cuenta). Glosario tocable (inglés + español) y hot takes con votación | [leemos.md](leemos.md) |
| ¿Dónde está? | — se construye en el Tema 9 de pronunciación | 4 | sílaba tónica · sílaba que se come | — |
| Cocina | `demo-cocina.html` | — | — | ficha pendiente |
| Mansión | `demo-mansion.html` | — | — | ficha pendiente |
| Party hablado (antes Party 3D) | `periplo-party-3d.html` + `party3d/` | — | retos hablados en las casillas (sin minijuegos) | [party-hablado.md](party-hablado.md) |

Fuera del plan nuevo (siguen vivos para clase, sin ficha por ahora): flashcards, anagram, memorama, emojispell (banco WORDPACK, `dashboard-fc.html`).

## Cómo se conecta un motor con el libro

Esto no es para armar contenido: es para quien programa un motor.

- **Escalera (peldaños, 25-nov):** cada casilla está en un peldaño (1 Entender · 2 Palabra · 3 Frase · 4 Producción guiada · 5 Producción libre, `STEPS` en `periplo-book-content.js`); oír / ver / decir van dentro de cada peldaño. Cada parada se abre hacia algo (`move`: nuevo · más vocabulario · discriminar · diversificar · úsalo · todo junto, `MOVES`). Para cambiar el juego de una casilla, el nuevo tiene que estar en el mismo peldaño. Detalle en `agenda/plan-decisiones.md`.
- **Avance** (`periplo-book-progress.js`): el libro abre el juego con `?from=book&slot=<casilla>` y el juego llama `markReto(<juego>)` al superar el reto; queda en `students/{id}.retos[casilla] = { at, game, ckpt? }` y todas las salidas regresan al libro (`PERIPLO_HOME_URL`, conservando `demo`/`mock`). Se conecta a la cuenta al abrir el juego, y `markReto` anota la casilla en el cel (`periplo-retos-pendientes`) antes de mandarla: si la señal falla o el alumno sale antes, la siguiente pantalla que carga su cuenta (el libro u otro juego) la sube (`periplo-combustible-store.js`). Ningún juego tiene que esperar antes de salir.
- **Pronunciación** usa el mismo camino con la casilla `ph-<subtema>-<paso>` (ej. `ph-2.5-mem`; pasos `db · mem · ninja · lanes · dict · rec`, `PH_STEPS` en `student_book.html`). Qué cuenta como reto en el modo `?ph=` (23-nov-2026): Deep Breath = escuchar la sesión completa · Memoria = etapa 1 · Ninja = su nivel · Carriles = terminar la carrera (desde 25-nov; el lugar da las estrellas) · Dictado = terminar las 10 · Grábate = terminar las rondas. El sonido de hoy es el primero listo al que le falte un paso.
- **Estrellas (25-nov):** `markReto(<juego>, stars)` con 1–3 guarda la mejor en `retos[casilla].stars` y el libro las pinta bajo la postal; una postal ganada sin estrellas (de antes) sale con ⭐. La regla de cada juego va en su ficha.
  - **Juegos que se retoman (Fortress, Wordcascade, Carriles), aprobado por Israel:** un **intento** va del nivel 1 hasta terminar todo o volver a empezar desde el 1; sus errores y ayudas se guardan con el ckpt (`retos[casilla].att = { e, h }`, `BP.attempt()`), así salirse no los borra. Solo lo obligatorio (el reto): limpio ⭐⭐, con errores o ayudas ⭐. Todo, con lo opcional: limpio ⭐⭐⭐, con errores ⭐⭐. La pantalla final dice por qué ("Te falta el nivel 3…", "Tuviste 2 errores…").
  - **Deep Breath y Grábate = ⭐⭐⭐ automáticas al terminar** (Grábate no usa la nota de Azure para estrellas).
  - **Memoria y Ninja (25-nov)** usan la misma regla: etapa/nivel 1 = reto, los demás = opcional; perder una vida (Memoria) o tocar un alien / agotar el tiempo (Ninja) = error.
  - **Juegos de una sola ronda (25-nov):** % de rondas a la primera sin pista, ≥90 % ⭐⭐⭐ · ≥70 % ⭐⭐ · terminar ⭐ (`BP.pctStars` / `BP.pctWhy`): Holy Cow, Spell the Phrase y su Dictado, Chat, Lectura, Ninja de un nivel. Darts va por monedas del total posible con los mismos cortes. Crucigrama: ⭐⭐⭐ sin abrir el banco de palabras · ⭐⭐ abriéndolo. El detalle de qué cuenta como limpia, en cada ficha.
- **Botón de regreso (25-nov, Israel):** el lugar con el librero se llama **el portal**; todo juego dice **"🏠 Volver al portal"** (nunca "Volver al libro" ni "a tu libro").
- **Pantalla final (26-nov, Israel):** la acción de seguir jugando ("Jugar de nuevo", "Otra ronda"…) va **arriba y en color**; "🏠 Volver al portal" va **debajo, del mismo tamaño, en blanco** (molde de Carriles y Chat; en los juegos de React, `portalBtn(t)` junto a `Btn3D`).

## Actividades de alumnos (cuarto 👥 Alumnos del hub, antes "Sueltas")

Banco sin semana, armado para un alumno fuera del plan (19-nov-2026; por alumno desde 21-nov). **Temporal:** desaparece cuando el plan nuevo cubra a todos. Mismo banco de siempre, con `bank: { mod: 'SUELTAS', game: <llave de GAMES, 'party3d' o 'yostin'>, name, student?, params? }`. `student` = nombre de pila tal como está en `ALUMNOS` de `hub.html` (vacío = "Para cualquiera"); `params` se agrega a la URL (p. ej. un modo); con `game: 'yostin'`, `params: { id: <lección>, loose: '1', name }` abre Yostin explica suelto. El hub las agrupa por alumno con ▶ Probar, 🔗 Copiar link de alumno y 👤 Asignar/Cambiar de alumno. Se crean por script (molde: `scripts/_sueltas-pasado.mjs`; ponle `student`) y `update-voice-map.mjs` ya les da voz. No van en casillas ni en el libro. El contenido sale de la taxonomía + el perfil del alumno en `alumnos/students.md` (privado: `.vercelignore` lo saca de la web; solo nombres de pila en el código, nunca datos del perfil dentro del juego).
**Mini-cintas** (23-nov-2026): caminos cortos que se activan por necesidad (viaje, entrevista), con vocabulario propio. Viven en `cintas/` (la primera: `cintas/viajero-express.md`) y por ahora se cuelgan aquí, asignadas al alumno.

## Plantilla de una ficha

```
# Nombre
Archivo · estado
## 1. Qué entrena        (peldaño o peldaños de la escalera)
## 2. Modos              (cuáles y cómo se abren: ?param=…)
## 3. El banco           (forma del doc en Firestore, campo por campo)
## 4. Reglas para armar contenido   (solo las propias del juego)
## 5. Cómo se generan los bancos    (script o fuente, mientras no hay dashboard)
```
