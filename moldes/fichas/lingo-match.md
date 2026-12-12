# Lingo Match

`lingo-match.html` · en uso (A1 semana 2, desde 27-nov-2026)

Tres columnas de tarjetas revueltas. El alumno toca una de cada columna; si las tres van juntas, se van del tablero. Es la mecánica del LingoMatch viejo de clase (`lingomatch.html`, con arena en vivo, dado y salas; se borró el 6-dic-2026, está en git). El motor del libro es solo el modo de un jugador, sin reloj.

## 1. Qué entrena
Peldaño 3 · Frase: reconocer la estructura dentro de una frase y lo que va con ella.

## 2. Modos
Uno solo. `?id=<banco>`; sin banco juega un tablero de respaldo. `?auto=1` juega solo (falla una vez a propósito) para probar.

- Sin reloj ni vidas (en el viejo, fallar sumaba segundos).
- Al tocar una tarjeta de inglés (columnas 2 y 3) suena; al unir la terna suenan las dos.
- Fallo: las tres se sacuden y se sueltan. Si dos de las tres sí iban juntas, dice "Casi 👀 dos sí van juntas".
- Se acepta por **texto**: si dos filas comparten tarjeta (mismo texto), cualquiera de las dos vale.
- Los tableros salen en otro orden cada partida y las columnas, revueltas.

**Reto (libro) = unir todas las ternas.** **Estrellas:** % de ternas a la primera (sin fallar desde la anterior): ≥90 % ⭐⭐⭐ · ≥70 % ⭐⭐ · terminar ⭐ (`BP.pctStars`, `markReto('lingo', st)`).

## 3. El banco
Doc `LINGO`:
```
content: {
  cols: ['Español', 'Inglés', 'Lo que haces'],      // títulos de las columnas
  boards: [ { rows: [ { es, en, then }, … ] }, … ]   // cada tablero = una ronda (Firestore no guarda arreglos dentro de arreglos)
}
cardCount: total de ternas · bank: { mod, week, name }
```
`es` = columna 1 (español, sin voz) · `en` = columna 2 (inglés) · `then` = columna 3 (inglés: lo que haces, la respuesta…). `update-voice-map.mjs` les da voz a `en` y `then`.

## 4. Reglas para armar contenido
- **4 filas por tablero** (5 como máximo): con más, en un cel de 375 px las columnas ya no caben sin scroll. 2–3 tableros.
- **Dentro de un tablero, cada tarjeta casa con una sola fila.** Es lo que más cuidado pide: si dos filas aceptan la misma tercera columna (cansado → *I take a nap* / enfermo → *I take a nap*), el alumno acierta y el juego le dice que no. Lo que no tiene una pareja única se deja fuera o va en otro tablero.
- La columna 1 ↔ 2 es la traducción exacta; la 3 es lo que se practica con ella (la acción, la respuesta corta).
- **Preguntas y respuestas cortas:** cada tablero trae cada sujeto una sola vez (tú · yo · ellos · ustedes), así *Yes, I do / Yes, you do / Yes, they do / Yes, we do* casan con una sola pregunta. Sin sujeto, *¿Viven en una casa?* vale para *ellos* y *ustedes*: el sujeto va entre paréntesis al final, *¿Viven en una casa? (ellos)* (regla común de `README.md`).
- Las respuestas cortas y la frase del pack (*I feel tired.*) se repiten a propósito; la revisión las marca como repetidas y está bien.
- Español en masculino, como la memoria de la misma semana (*Me siento cansado*).

## 5. Cómo se generan los bancos
Lo arma Claude (Gemini no conoce este motor), con `casilla()`:
- `scripts/_a1-s2-lingo-feelings.mjs` → A1-2-1-5 "Siento y hago" (River Walk): 2 tableros × 4, cómo te sientes | I feel… | lo que haces. Fuera *sad* y *angry* (sin acción única del vocab) y *quiet* / *busy* (van con sustantivo).
- `scripts/_a1-s2-lingo-catedral.mjs` → A1-2-3-3 "Pregunta y respuesta" (Catedral): 3 tableros × 4, pregunta en español | Do you / Do I / Do they… | Yes, I do / No, you don't…
- `scripts/_a1-s3-lingo-ut.mjs` → A1-3-3-3 "Pregunta y respuesta" (UT Tower): **3 tableros × 3** (he · she · it una vez por tablero: un cuarto sujeto sería I/you/they con *do*, que es de la parada siguiente), ¿Tu mamá…? | Does your mom…? | Yes, she does / No, it doesn't…
