# Pares

`pares.html` · en casillas desde el 10-dic-2026 (A1 sem 1–5, casilla 0-1) · escena y bots de `party3d/memorama.js` (el Memorama 3D de Party)

Memorama 3D **1 contra 1** con un bot (🐼 Marco). Al principio se ven todas las cartas 7 s; los últimos 3 cuenta **3, 2, 1** con las cartas abiertas y en el **GO!** se tapan y arranca. Tocas una carta, tu monito camina y la voltea, y vas por su pareja. Gana la ronda quien junte más pares. **Gana el juego quien gane 2 rondas** (si ganas las 2 primeras, se acaba).

Se llama Pares y no Memorama para no confundirlo con Memoria (el Simon auditivo).

## 1. Qué entrena
Peldaño 2 · Palabra. Palabras sueltas, **nunca frases** (Israel, 10-dic).

## 2. Modos

El modo lo dice el banco (`content.mode`); sin banco, `?mode=` abre un ejemplo para probar.

| Modo | Qué se empareja | Suena |
|---|---|---|
| `tr` | inglés ↔ español (también cualquier WORDPACK) | solo el inglés |
| `s` | verbo ↔ con -s (*work · works*) | las dos |
| `past` | presente ↔ pasado (*go · went*) | las dos |
| `part` | pasado ↔ participio (*went · gone*) | las dos |
| `opp` | opuestos (*hot · cold*) | las dos |
| `syn` | sinónimos (después) | las dos |

Parámetros: `?id=` banco · `?lvl=easy|normal|hard` dificultad del bot (por default `normal`; para afinar). Los números viven en `BOT_LEVELS` de `party3d/memorama.js`: `memory` = probabilidad de recordar una carta que vio, `think` = segundos que piensa antes de ir por otra. `speed` = qué tan rápido camina (el alumno, 5.8). `normal` = 0.38 / 1.5 s / 4.5 (Israel, 10-dic: "que gane, pero que pierdas por poquito"; original 0.6 / 1.1 / 4.8; con 0.5 / 1.25 y con 0.42 / 1.4 / 4.5 Israel ganaba 1 de 5, aunque reñidas. Meta: ganar 2–3 de 5) · `?from=book&slot=` desde el libro · `?student=true`.

**Audio (Israel, 10-dic):** cada carta en inglés suena al voltearse, la voltee quien la voltee. El español no suena. En la pantalla final, tocar un par lo dice (en los modos de puro inglés, las dos palabras).

**Ritmo:** 8 pares por ronda (16 cartas, 4 filas completas de 4; Israel, 10-dic), elegidos al azar del banco en cada ronda, **primero los que aún no salieron en la serie** (Israel, 11-dic): con un banco de 10, en 2 rondas se ven todos; los lugares que sobran se llenan con ya vistos (repaso). Si quedan empatados (4–4, o se acaba el reloj de 60 s parejos), la ronda se repite. Un par que no es pareja se queda a la vista 1.6 s antes de taparse. Entre ronda y ronda, una pantalla con el marcador y el botón de la siguiente.

**Toques:** un toque mientras tu monito camina no le cambia el destino: la carta queda formada y va después (antes, con dos toques rápidos la primera nunca se volteaba; por eso "los bots me ganaban todo y el mío apenas abría una", Israel, 10-dic). Esto también quedó en el Memorama de Party. Las instrucciones dicen "toca una carta y espera a que tu monito la voltee" (no "toca dos", que confundía).

**Ganarle la carta al otro:** si el otro tiene abierta la pareja de tu carta abierta, puedes ir por ella y el par es tuyo (el bot también lo hace). Sin esto, en el último par cada quien se quedaba parado en su carta y nadie cerraba la ronda (Israel, 10-dic: "tuve que rendirme"). También en Party.

**Estrellas:** ganar 2–0 ⭐⭐⭐ · ganar 2–1 ⭐⭐. Perder la serie no marca el reto. *(Propuesta; Israel la confirma al probarlo.)*

## 3. El banco
- **PARES:** `content: { mode, title?, pairs: [{ left, right }] }`. `left` siempre en inglés; en `tr`, `right` en español. Mínimo 4 pares; lo ideal, 10 para que cada ronda salga distinta.
- **WORDPACK:** `content.cards [{ wordEn, wordEs }]` se juega como `tr`.
- En `GAMES` (`periplo-book-content.js`) va con `bank: ['PARES', 'WORDPACK']`: el hub acepta los dos tipos.

## 4. Reglas para armar contenido
- Palabras sueltas o un bloque corto (*wake up*); nada de sujeto ni frase.
- Que cada carta tenga **una sola pareja** en la ronda: nada de dos verbos con el mismo pasado (*read · read* no) ni dos traducciones iguales.
- Vocabulario cerrado de la semana (reglas comunes del README).

## 5. Cómo se generan los bancos
**Casillas en uso:** la primera Memoria de cada semana del A1 (casilla 0-1, semanas 1–5) pasó a Pares con el **mismo banco WORDPACK** (Israel, 10-dic-2026; `scripts/_a1-memoria-a-pares.mjs` revisa traducciones repetidas antes de guardar). Esos bancos ya tenían voz de cuando eran Memoria. La semana 5 era Memoria auditiva (*waiting, sitting…*, 9 cartas) y ahora se juega escrita. **Semanas 6–11 (camino del mock, 11-dic):** Pares va en la **parada 1** (la primera de vocab), en lugar de su Memoria auditiva; y la Memoria auditiva de la **parada 4** también pasó a Pares (Israel, 11-dic: *Memoria auditiva solo puede ceder a Pares*), así que S5–S11 llevan dos Pares y una sola Memoria auditiva (S5 en la 1-1, S6 en la 0-2, S7–S11 en la 0-1). Las dos de una semana no repiten palabras. No va en la parada 0 porque ahí es verbo + pronombre/posesivo (*text her*, *his passport*) y en español sale con dos lecturas (*mándale*, *su*). El banco de esas semanas se arma al producirlas: palabras sueltas del vocab (la lista va en la nota de cada casilla del mock).

Para semanas nuevas: usar el WORDPACK de la Memoria si cumple el § 4. Si hace falta otro modo (`s · past · part · opp`), banco `PARES` con un script que cierre con `casilla()` (~10 pares) y revisar que `scripts/update-voice-map.mjs` les dé voz (las formas *works, went, gone* quizá no estén en el voice map; sin mp3 suena la voz del navegador).
