# Roomies

> Aprobado por Israel el 2-dic-2026 (modo secretos) y el 8-dic-2026 (modo hábitos). Juego de clase en vivo, fuera del plan: no usa casillas ni `bookSlots`. Sala por código en Firebase, como *¿Cuál es la mentira?*. En la sala de espera, **🔗 Copiar link para alumnos** (trae el código: el alumno solo entra).

Archivo: `roomies.html` (host) · alumnos: `roomies.html?student=true` · mazos: `roomies-bancos.js` · `?deck=A1-3` escoge el mazo al crear la sala (sin él, el más nuevo).

**Un modo por semana.** Cada mazo trae su `mode` y cada semana puede pedir uno nuevo según su gramática (Israel, 8-dic: así con casi todos los juegos de Al aire). Hoy:

| Modo | Mazo | Semana / gramática |
|---|---|---|
| **hábitos** (§ 0) | A1-3 · Austin | he/she/it: -s, does, doesn't |
| **secretos** (§ 1–4) | A1-2 · San Antonio | Do you…? + frecuencia + need/want/have to |
| **hizo** (§ 0b) | SUELTAS-pasado · suelto (Fabián) | Did…? + pasados irregulares + WH en pasado |

Idea pendiente: Waco (there is / there are) → otro modo.

## 0. Modo hábitos (Austin)

Nació porque el modo secretos traía tantos botones que Israel se perdió en clase. Es medio *Adivina quién*, medio *battleship*: en vez de coordenadas, preguntas sobre hábitos.

- **Reparto:** a cada jugador le toca un **roomie personaje** (Sarah, Mike, Lupe…; con su he/she). Rueda como siempre: cada quien pregunta por el roomie del siguiente (con 2, entre ellos).
- **El cel no scrollea (9-dic-2026, Israel):** todo cabe en una pantalla. Los 20 hábitos van en una **cuadrícula de 4×5** (ícono + el hábito en español, sin ¿?) que llena el espacio entre la franja del turno y el borde de abajo. Al tocar una casilla sube una **hojita desde abajo** (zona del pulgar); tocar afuera la cierra. Animaciones: hojita 250 ms, la casilla se voltea a su color al marcarla (450 ms), el tablero se voltea como tarjeta al cambiar de lado (400 ms), el aviso de la última pregunta baja encima de la franja (3.5 s). Etiquetas de más de 3 renglones en un cel chico → se acortan en el mazo.
- **Antes de jugar:** la cuadrícula de su roomie; toca en secreto los **3 que NO hace** (se ponen rojas con ✗ y **NO** abajito). Sin escribir nada. **🔒 Listo** (se prende al llevar 3); el juego empieza solo cuando todos están listos.
- **Sin pestañas: el turno decide el tablero.** Si te toca → el roomie que cazas; si le toca a otro → **tu** roomie. Al cambiar el turno el tablero se voltea solo (si acabas de preguntar, tras ~1.2 s para que veas tu casilla). En la franja, un botón 🏠/🔍 para asomarte al otro lado.
- **Cazar:** la franja dice a quién le preguntas y cuántos llevas (*Llevas 1/3 🎯*). Tocas un hábito y la hojita trae la pregunta en inglés (*Does she snore?*) y, si es tu turno, **✓ Yes, she does · ✗ No, she doesn't**. Marcas y el turno pasa solo (**una pregunta y pasa**). Lo preguntado se queda en su lugar: ✓ atenuado, ✗ rojo, 🎯 verde. Tocar una ya marcada → la hojita trae **Deshacer**. **Tu roomie (10-dic-2026, Israel):** tus 3 NO en rojo con **NO** abajito (🎯 si ya te los cazaron) y todo lo demás en verde con **YES**, para contestar sin abrir la hojita; lo que ya te preguntaron, atenuado; la franja dice cómo contestar (*Yes, she does. · No, she doesn't.*) y la hojita trae la frase en inglés.
- **Ganador:** tarjeta encima del tablero con 🏆 y **Seguir jugando ▶**.
- **Marcador:** 🎯 cuenta solo los ✗ que de veras son NO (si marca ✗ algo que sí hace, no cuenta). La última pregunta baja **flotando unos segundos** encima de la franja y se va (no ocupa lugar): *Tú preguntaste / Eli te preguntó / Eli preguntó: Does she snore? → No, she doesn't 🎯*. En el cel no hay fila de marcador; el completo, en 📺. **Gana** el primero con los 3; se puede seguir.
- **Tablas:** un mazo puede traer varias tablas de 20 (`sets`). La primera ronda usa la tabla 1 y cada **🏠 Ronda nueva** pasa a la siguiente (y vuelve a la 1). A1-3 trae 3.
- **Host:** si juega (✍️ Yo también juego), ve su cel como alumno; la barra trae solo ☰ sala · **Saltar turno** · **🏠 Ronda nueva** · 📺 (marcador para compartir pantalla, nunca los NO). Ronda nueva = roomies nuevos y todo en cero.

**Banco:** `{ id, mode: 'habitos', nos: 3, name, city, scene, roomies: [{ id, name, emoji, p: 'he'|'she' }], sets: [[{ k, ico, es, base, s }, …20], …] }` (o `habits: [...]` si es una sola tabla). El juego arma solo *Does {p} {base}?*, *{P} {s}.* y *{P} doesn't {base}.*

**Reglas para armar un mazo de hábitos:**
- **20 hábitos, mitad de la cinta de la semana y mitad vocab nuevo** (Israel, 8-dic; rompe a propósito la regla de "todo nuevo" del modo secretos, para reforzar la gramática con lo que ya vieron). Que la parte de la cinta traiga las -s difíciles (has, goes, studies, washes, watches, fixes).
- **Varias tablas:** se pueden repetir verbos, pero nunca el complemento (*watch the news* en una, *watch TV* en otra). Sin posesivos his/her en el complemento (chocan con el he/she del roomie).
- Todos deben poder ser sí o no de cualquier roomie (nada que choque con el nombre o el he/she).
- Pregunta en español sin pronombre (*¿Tiene perro?*, nunca *¿Ella tiene perro?*).
- Tantos roomies como jugadores máximo (6). Mezcla he/she.

## 0b. Modo hizo (pasados irregulares, 12-dic-2026, Israel, para Fabián)

El tablero de hábitos **volteado**: el roomie casi no hizo nada de la lista *last weekend*; cada quien toca en secreto las **3 que SÍ hizo** y se cazan esas. Así casi todo sale *No, she didn't.*, y eso obliga a la plática que sigue en pasado: el que pregunta lanza la WH (*Where did she go?*) y el que contesta dice qué hizo en vez de eso con el verbo en pasado (*She went to the mountains.*), inventado en el momento.

- Mismo motor que hábitos (`HAB()` cubre los dos; `HIZO()` voltea textos y lo que cuenta: 🎯 = marcó ✓ y de veras es de los 3).
- Hojita del que pregunta: *Did she go to the beach last weekend?* y abajo *Si dice no → Where did she go?*. Tras marcar ✗ la casilla queda atenuada y la hojita repite la WH.
- Tablero del que contesta: sus 3 en verde con **YES**; las otras 17 en blanco con un **NO** chiquito en rosa (17 en rojo serían un mar rojo). Al tocar una NO: *No, she didn't.* + *Luego di qué hizo en vez de eso, con **went**: Where did she go? → She went…*
- **Banco:** como hábitos, con `mode: 'hizo'`, `when` (se pega al final de la pregunta) y por casilla `{ k, ico, es, base, s (pasado), wh ({p} = he/she), v (pasado que contesta la WH) }`. Mazo `SUELTAS-pasado`: 2 tablas de 20, solo irregulares, sin posesivos. Link: `roomies.html?deck=SUELTAS-pasado`.

## Modo secretos (San Antonio)

## 1. Qué entrena

Preguntar y contestar sobre la rutina en presente simple (Do you…? + la WH que sigue), con frecuencia (always…never) y **need to / want to / have to**. Un perfil a secas no lleva a nada; aquí cada pregunta caza algo: **los 2 no negociables del otro**. Y la plática cierra en una negociación (reglas de la casa).

**Vocab nuevo a propósito** (como *¿Cuál es la mentira?*): la gramática es la de la semana, pero los verbos y complementos **no** salen de la cinta de esa semana. La app ya repite ese vocab; la clase da palabras nuevas (terreno de Descubre). Las preguntas salen **en español** y el alumno las dice en inglés.

## 2. Cómo se juega

- **Escena:** van a compartir un depa chiquito (en el mazo A1-2, junto al River Walk: un baño, una cocina, paredes delgadas).
- **No depende de pantalla compartida.** Todo pasa en los celulares: turno, marcador de secretos (*Eli · 1/2 🎯*), ganador y reglas.
- **Host** (el device que crea la sala, compu o cel): escoge el mazo y toca **Repartir tarjetas**. Si solo hay un alumno, **✍️ Yo también juego** lo agrega como "Profe". Si el host juega, ve su cel igual que un alumno, con una barra abajo (☰ sala · 🏠 Reglas / ◀ Al juego · 📺). **📺** abre la vista para compartir pantalla (quién pregunta, secretos 🔒 hasta que se adivinan, nunca las tarjetas), con *🪪 Mi tarjeta* para volver.
- **Reparto:** cada quien recibe una tarjeta distinta. En rueda: cada uno investiga al siguiente (con 2, se investigan entre ellos). En rondas nuevas se prefieren tarjetas que aún no salieron.
- **Tarjeta** (cel del alumno, pestaña *Mi tarjeta*): los mismos temas en todas las tarjetas del mazo, cada uno con ícono, verbo en inglés con su español chiquito, respuesta corta (con ayuda en español si trae palabra nueva) y barra de frecuencia. Abajo, tapados, **2 secretos** con las pistas de la tarjeta que los delatan; se tapan con un botón grande (*🙈 Tapar mis secretos*).
- **Su tarjeta** (pestaña *Su tarjeta*): por tema, la etiqueta del verbo (*snore · roncar*), la pregunta de sí o no **en español** (*¿Roncas?*) y la WH que sigue (*→ ¿Qué tan seguido roncas?*). Tocando la pregunta se ve en inglés, por si se atora. Botón para marcar ✓/✗ lo que va descubriendo (solo en ese cel).
- **Turno:** cada cel dice de quién es el turno; al que le toca le sale **Listo, pasa el turno ▶**. El host también puede pasarlo (en 📺, **Siguiente turno** o barra espaciadora). Por turno: una de sí o no y, si dice *yes*, una WH. O adivinar: *"You need…"* / *"You don't want…"*. Si falla, pierde el turno (de palabra; el juego no lo cuenta).
- **Adivinar:** el dueño del secreto toca **✅ Me lo adivinó**. En la pantalla del host el 🔒 se vuelve la frase. **Gana** el primero que destapa los 2 secretos de su investigado; se puede seguir jugando.
- **Reglas de la casa:** el host toca **🏠 Reglas de la casa**. Cada quien escribe reglas en su cel con moldes (*You have to… · I have to… · We don't have to… · I need to…*) y les da 👍 a las de los demás. Una regla queda aceptada cuando todos los demás le dan OK. Con **3 aceptadas**: *¡El depa es suyo!*
- **Ronda nueva:** reparte otra vez (tarjetas nuevas, secretos y reglas en cero).

Encabezado, pantalla de instrucciones, safe area, tema claro/oscuro y modo alumno según el CLAUDE.md.

## 3. El banco

`window.ROOMIES_BANCOS = { decks: [{ id, name, city, scene, topics: [{ k, ico, verb, es, yn: { es, en }, wh: { es, en } }], cards: [{ id, emoji, sub, rows: { [k]: { t, es, f } }, secrets: [{ say, clues: [k] }] }] }] }`

- `topics`: los mismos para todas las tarjetas del mazo (así cualquiera investiga a cualquiera con las mismas preguntas). `verb` + `es` = la etiqueta; `yn` = pregunta de sí o no, `wh` = la que la sigue, cada una en español (la que se ve) e inglés (la que se destapa).
- `rows[k].f`: 0–4 = never · sometimes · often · usually · always (opcional). `t`: respuesta corta en inglés (opcional si basta la frecuencia); `es`: su ayuda en español cuando trae palabra nueva.
- `secrets`: exactamente 2. `clues` = temas de la misma tarjeta que los delatan.
- Primer mazo: **A1-2 · San Antonio · vida de roomies**, 10 temas de vida en un depa (go to bed, snore, watch series, play video games, order food, clean the bathroom, invite friends, have pets, smoke, use the AC) y 6 tarjetas (gamer, roncador madrugador, fiestera que fuma, ordenado alérgico, calurosa con perico, aire fresco sin humo). Alcanza para 6 jugadores.

## 4. Reglas para armar contenido

- **Vocab nuevo:** ningún verbo ni complemento de la cinta de la semana (en A1-2 nada de live, work, eat, drink, like, listen to, take, get up, do, feel ni sus complementos). Lo que sí se repite es la estructura: Do you…?, frecuencia, What time / How often, need to / want to / have to.
- Temas de **vida compartida** que den pleito (ruido, limpieza, mascotas, humo, temperatura, visitas). La ciudad entra en la escena (en San Antonio: el calor → el AC).
- Cada secreto se tiene que poder deducir de **2–3 renglones** de la tarjeta; uno por tarjeta puede ser fácil (un solo renglón). Los secretos se escriben como el alumno los adivinaría: *I need… / I need to… / I don't want…*
- **Los secretos chocan entre tarjetas** (silencio de noche vs música de noche, cocina limpia vs no lavo platos, perro vs no me gustan los perros, regadera a la misma hora…). El choque es lo que da de qué hablar en las reglas de la casa.
- Sin dos secretos iguales dentro de un mazo.
- Un mazo necesita tantas tarjetas como jugadores; 6 alcanza para 2–3 alumnos con 2 rondas sin repetir.
- Mazos nuevos: por semana, cuando Israel lo pida. Claude los arma (no Gemini) y los revisa con Israel.
