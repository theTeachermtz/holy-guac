# Darts

`darts.html` · en uso (A1 semana 1: Catedral "A negativa", casilla `A1-1-3-1`, script `scripts/_a1-s1-darts-neg.mjs` · Museo "A pregunta", casilla `A1-1-4-1`, script `scripts/_a1-s1-darts-q.mjs` · Museo "Responde sí / no", casilla `A1-1-4-3`, script `scripts/_a1-s1-darts-yesno.mjs` · Lago "Pregunta WH", casilla `A1-1-5-1`, script `scripts/_a1-s1-darts-wh.mjs` · El Centro "Revuelto", casilla `A1-1-7-2`, script `scripts/_a1-s1-darts-revuelto.mjs` · semana 2 con Gemini: 2-1, 3-1, 4-1 "Pregunta WH" con do) · también lo usan los bancos viejos de `dashboard-darts.html` y la Arena en vivo de clase

Le dan una frase y una consigna de color ("Transforma a NEGATIVA"); el alumno la escribe transformada. Cada intento es un dardo: 3 por frase.

## 1. Qué entrena
Peldaño 4 (producción guiada): la frase original es el apoyo, el alumno solo cambia la estructura (negar, preguntar, cambiar de tiempo). No es traducir ni producir libre.

## 2. Modos
- **Solo** (el del libro): rondas en el **orden del banco**, sin azar, se juegan todas. 1er dardo +10 · 2º +9 · 3º +8; con pista (esqueleto) la ronda baja a 8. Si falla los tres, se revela la respuesta y la tiene que copiar, sin puntos. No se pierde.
- **Arena**: carrera en vivo con código de sala (clase). No usa árbitro.
- Desde el libro o el hub (`?mod=` o `?solo=1`) entra directo a Solo, sin el menú Solo / Arena.
- **Pantalla final (Solo):** cada tiro enseña la frase original y abajo la ★, con un 🔊 para oírla en la voz EST9 (voice map), por si el alumno la quiere escuchar.
- **Reto (libro) = terminar la ronda.** Al llegar a la pantalla final se marca en la cuenta del alumno (`periplo-book-progress.js`) y sale "🏠 Volver al portal".
- **Estrellas (25-nov, Israel):** monedas ganadas del total posible (10 por ronda): ≥90 % ⭐⭐⭐ · ≥70 % ⭐⭐ · terminar ⭐ (`BP.pctStars`). La pantalla final enseña las estrellas y qué falta para la siguiente.

## 3. Banco
Doc `type: 'DARTS'`, las rondas en la raíz (`rounds`; también lee `content.rounds`):

```js
{ original: 'I will cook dinner.', transform: 'NEGATIVE', expected: ["I won't cook dinner.", 'I will not cook dinner.'], note: '…' }
```

- `transform`: `NEGATIVE` · `AFFIRMATIVE_FROM_NEG` · `QUESTION` · `WH` · `AFFIRMATIVE` · `NEGATIVE_ANSWER` · `TENSE` · `CUSTOM` (enum: el color y la etiqueta salen de ahí).
- `note`: en `WH`, `TENSE` y `CUSTOM` **es la consigna** (se ve antes de tirar, obligatoria). En los demás se revela **después** del tiro: va un tip corto.
- `expected[0]` es la ★: la que suena al acertar o fallar, la del esqueleto de la pista y la del voice map (`update-voice-map.mjs` ya la recoge).
- **Botones bajo la respuesta** (25-nov-2026): una sola fila, *💡 No sé* (pista) a la izquierda y *Lanzar* (naranja) a la derecha. Sin pista disponible (ya la pidió, copiando o en espera), el botón principal ocupa todo el ancho.
- **Slang:** *wanna · gotta · gonna* se aceptan solos (ver `motores/README.md`, reglas comunes); no se anotan en `expected`.
- **Las contracciones no se aceptan solas:** `can't` no acepta `cannot`. El script las agrega con `expandContractions` de `periplo-grammar.js` (lo mismo que hace `dashboard-darts.html` al guardar). Mayúsculas y punto final no importan.
- Si la lista rechaza y no es typo, en Solo con `?id=` pregunta al árbitro (Gemini, `kind: 'transform'`): ver `motores/fortress.md` § 3b. Sujeto ↔ pronombre cuenta como bien, y lo bien dicho pero menos común es acierto con consejo (`near` + `tip`), nunca fallo.
- Apóstrofes (3-dic, Israel): la lista compara sin apóstrofe y el acento ´ o ` del teclado en español cuenta como apóstrofe (`G.normalize`); el árbitro tiene la misma regla. `cant`, `can´t` y `can't` valen igual.

## 4. Reglas para armar contenido
- Vocabulario cerrado: solo verbos y combinaciones ya vistos en la semana.
- La frase original es inglés, así que he / she / they sí van (no hay ambigüedad como en traducir).
- Un solo tipo de transformación por casilla en A1 (la que enseñó Yostin justo antes); revueltos, después.
- **Si la casilla mezcla dos gramáticas (can / will…), cambia cuál abre** respecto a los darts anteriores de la semana, y en las revueltas altérnalas (Israel, 4-dic-2026). El patrón ayuda, pero si siempre es igual se acostumbran y contestan sin pensar.
- Orden por contenido, de lo fácil a lo revuelto (p. ej. 3 con can → 3 con will → 4 mezcladas). ~10 rondas para una casilla de 3 min.
- **Responder sí / no** (A1): la original es pregunta y la consigna `AFFIRMATIVE` (Sí) o `NEGATIVE_ANSWER` (No). ★ = la corta (*Yes, I can* · *No, I won't*); también se acepta la completa (*Yes, I can swim in the pool*, con *me → you*), pero no sin *Yes/No* ni *Yes, I'll* a secas. Mitad sí, mitad no.
- **De una estructura a otra** (23-nov, Israel, diagnóstico de Elizabeth): `CUSTOM` con la consigna en lenguaje de alumno: *"Cámbialo a lo que IBAS A HACER (was going to)"* sobre *I am calling my sister.* Sirve para presente ↔ continuo ↔ going to ↔ will ↔ can, y en pasado para was + -ing, was going to y used to. La consigna dice la estructura entre paréntesis y, si cambia el tiempo, el marcador (*tomorrow*, *next Monday*). En un diagnóstico, el banco va **de básico a advanced dentro del mismo juego** (niega/pregunta → cambia de tiempo → cambia de estructura). Script: `scripts/_alumnos-elizabeth-diagnostico.mjs`.
- **Present perfect:** `expandContractions` no hace *I've / she's + participio*; el script los agrega después de expandir (si se agregan antes, expand lee *she's* como *she is* y saca *She is worked*).
- **Pregunta WH** (A1): la original es la respuesta completa (*You can swim in the pool.*) y el `note` es la consigna **en español, como pregunta indirecta**: `Pregunta dónde puedes nadar` (*We can swim…* → `Pregunta dónde podemos nadar`). **Nada de la WH en inglés ni el dato entre paréntesis** (Israel, 26-nov-2026: con `Pregunta ¿DÓNDE? (in the pool)` creían que lo del paréntesis era lo que iba, no lo que se quita; y sacar la WH en inglés es parte del reto, ya la vieron con Yostin). ★ = WH + auxiliar (can / will / do) + persona + acción, sin el dato y con la misma persona (*Where can you swim?* · *Where do you live?*). Tiempo solo con lo ya visto (*tomorrow*, *at seven*). Sin What con verbos donde suena raro (*What can she speak?*).
- **Revuelto** (24-nov, Israel, El Centro 7-2): cada ronda con su propia consigna (negativa, pregunta, afirmativa, WH, sí/no) y algunas de **cambio can ↔ will** con `CUSTOM`. En el revuelto de A1 la consigna dice solo el verbo en español (*Cámbialo a lo que ENTENDERÁ* · *a lo que PUEDEN* · *a lo que NO PUEDO*), **sin la estructura entre paréntesis**: si no sale, que pidan pista.
