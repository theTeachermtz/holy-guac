# Volcán

`volcan.html` · construido el 11-dic-2026, **falta que Israel lo pruebe** · escena y bots de `party3d/volcan.js` (El Volcán de Party, en modo `bare`)

Sale una pregunta arriba. Después de **3, 2, 1** suben 4 plataformas de colores con respuestas en inglés. Tocas una y tu monito salta; mientras corre el reloj (6 s) puedes cambiarte. Al cerrar, las incorrectas **y el centro** se hunden en la lava. Juegas contra **3 bots** (🐼 Marco, 🦄 Sofia, 🐸 Lee).

**Sin fantasmas (Israel, 11-dic):** en Party, el que cae sigue como fantasma; aquí, el que cae vuelve al centro en la siguiente pregunta (cae desde arriba), para que nadie se quede sin practicar.

## 1. Qué entrena
Palabra y frase, con niveles como Ninja (Israel, 11-dic):
- **Nivel 1 · peldaño 2 (palabra):** pista o español arriba, 4 plataformas en inglés. **Terminarlo = reto.**
- **Nivel 2 · peldaño 3 (frase):** frase con hueco. Prestigio ("por el orgullo"); queda guardado como en Ninja (`ckpt`) y la siguiente vez abre ahí, con botón de empezar desde el 1.
- **Nivel 3 · oído** (Israel, 11-dic, "como Carriles"): suena la palabra en inglés al salir la tarjeta y otra vez en ¡YA!; tocar la tarjeta la repite. Con banco WORDPACK, las plataformas traen el **español** (como el nivel 3 de Carriles); con banco NINJA, sus preguntas de solo audio tal cual (plataformas en inglés, como el nivel 3 de Ninja). Prestigio, igual que el 2. Al revelar suena otra vez el inglés.

**Para qué casillas:** alterna con **Ninja** y **Carriles**, sustituyendo a uno de los dos en la semana para no repetir (Israel, 11-dic). Lee el mismo banco, así que no hay que producir nada nuevo: la casilla que pase a Volcán se queda con su banco.

**Casillas donde está:** A1 semana 1 (Laredo) · 1.1 Río Bravo · casilla 9, Cosas en carretera (`A1-1-1-3`, antes Carriles; banco WORDPACK de sustantivos con las frases de Carriles: 29 palabras = nivel 1, 12 frases = nivel 2). Se escogió para que de la casilla 1 a la 12 no se repita juego (salvo Yostin explica): Ninja nuevo en la 8, Volcán nuevo en la 9 (Israel, 11-dic). Primero estuvo en la casilla 3 (Verbos), que regresó a Carriles: ahí solo jugaba nivel 1. **Al escoger casilla, mejor una con frases**, para que haya nivel 2. **A1 S5–S11 (Afinación, Israel 11-dic):** una por semana, en la **parada 1 · actividad 4** (la de vocab) en lugar de su Carriles, con el mismo banco; Carriles sigue en las paradas 0, 4 y 5. **Excepción S8 Galveston:** va en la **4-4** (*Qué llevas*), porque el Carriles de la 1-4 es *some o any* y con dos respuestas no se llenan 4 plataformas. S2–S4 no lo llevan.

## 2. Partida
- **8 preguntas por nivel** (`PLAY`), al azar del banco y sin repetir respuesta; `content.play` del banco puede bajarlo. Cada pregunta: 2.5 s para leer + 3, 2, 1 + **6 s para elegir** (Israel, 11-dic: antes 8; en Party siguen 8: `CHOOSE_SECS` de `party3d/volcan.js` es 6 solo en modo `bare`).
- **Duración fija:** el reloj no se adelanta aunque todos ya hayan saltado, y equivocarse no alarga nada. Cada pregunta ≈ 17.7 s (11.5 de pregunta + 3.5 de revelar + 2.7 de regresar al centro; la última, 15 s). **Un nivel de 8 preguntas ≈ 2 min 20 s**; con el nivel 2, otros 2 min 20 s (más lo que tarde el alumno en tocar Empezar).
- Con los 3 niveles: ≈ 7 min si el alumno juega todo; el reto sigue siendo solo el nivel 1 (≈ 2 min 20 s).
- Monedas como en Party: 2 por caer bien, +1 al primero en llegar. El lugar (🥇…) sale por monedas; **el reto no depende de ganarles**, solo de terminar.
- Bots: `BOT_SKILL` en `party3d/volcan.js` (normal = 68 % de acierto, a veces se corrigen). `?bot=easy|normal|hard` para afinar.
- Al revelar suena la respuesta en inglés (voz del voice map, la del navegador si no hay mp3). **En Party también** desde el 11-dic (Israel: que sean iguales): el tablero y el laboratorio le pasan `say` y las preguntas de oído (`listen`) funcionan allá igual. Lo que se queda distinto a propósito: fantasmas y 8 s en Party.
- En la pantalla final: el podio, las estrellas y las palabras de hoy (toca para oír); las que te tiraron, con ❗.

**Estrellas (propuesta de Israel, 11-dic):** las da el nivel 1 (el reto) por cuántas veces caíste: ninguna ⭐⭐⭐ · 1–2 ⭐⭐ · más ⭐. El nivel 2 no las cambia. *(Difiere de Ninja, donde terminar todos los niveles da ⭐⭐⭐; si se prefiere igual que Ninja, se cambia `starsOf` en `volcan.html`.)*

Del nivel 1 al 2 y del 2 al 3 sale la pantalla de en medio (seguir por el orgullo o volver más tarde, con el punto de guardado). **🏠 Volver al portal** sale en la pantalla final y en la de en medio siempre, salvo en el link suelto de alumno (`?student=true` fuera del libro), que dice cerrar la pestaña. *(Hasta el 11-dic en la final solo salía si se abría desde el libro, y desde el hub o el mock no había cómo salir.)*

Parámetros: `?id=` banco · `?lvl=2|3` arranca en ese nivel (pruebas) · `?bot=` · `?from=book&slot=` desde el libro · `?student=true`. Sin `?id` abre un ejemplo (no es de ninguna semana).

## 3. El banco
El mismo que Ninja, y también WORDPACK. En `GAMES` (`periplo-book-content.js`) va con `bank: ['NINJA', 'WORDPACK']`.
- **NINJA:** `content.items [{ audio?, cue?, sentence?, emoji?, answer, wrong: [3], es? }]` (formato completo en `motores/ninja-fruit.md` § 3). Con `sentence` = nivel 2; con `cue` = nivel 1; solo `audio` = nivel 3. Si una pregunta trae menos de 3 falsas, se completan con otras respuestas del mismo nivel.
- **WORDPACK:** `content.cards [{ wordEn, wordEs }]` → nivel 1 (español arriba); las 3 falsas salen de otras palabras del mismo banco. Si trae `content.sentences [{ text, answer, no? }]` (las del nivel 2 de Carriles), esas son el nivel 2: las 3 falsas salen de las palabras del banco **fuera de `answer` y `no`**, así que `no` tiene que traer todas las que también caben (igual que en Carriles). Las `cards` otra vez son el nivel 3: suena `wordEn` y las plataformas traen `wordEs` (las falsas, el español de otras palabras del banco).
- Un nivel con menos de 3 preguntas se salta; si el banco es chiquito, todo va en un nivel.

## 4. Reglas para armar contenido
Las de Ninja (§ 4 de `motores/ninja-fruit.md`) más:
- Las respuestas caben en una plataforma: una palabra o un bloque corto (*wake up*). Nada de frases como opción.
- Vocabulario cerrado de la semana (reglas comunes del README).

## 5. Cómo se generan los bancos
No se generan: la casilla que pase a Volcán usa el banco NINJA (o WORDPACK) que ya tiene. Para cambiar una casilla de Ninja o Carriles a Volcán basta con cambiar `game` en `bookSlots` (como hizo `scripts/_a1-memoria-a-pares.mjs` con Pares).
