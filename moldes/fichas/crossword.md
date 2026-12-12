# Crucigrama

`crossword.html` · en uso (A1 semana 1: Museo "Crucigrama", casilla `A1-1-4-4` · El Centro "Crucigrama", casilla `A1-1-7-0`; los dos salen de `scripts/_a1-s1-crucigramas.mjs`) · también lo abren los bancos viejos desde el portal (sin cuadrícula guardada, ver § 3)

La pista viene en español (con su emoji) y el alumno escribe la palabra en inglés en la cuadrícula. Ve todo el mapa y escoge el orden. Palabra bien escrita = se pone verde y sus letras ayudan con las que se cruzan.

## 1. Qué entrena
Peldaño 2 (palabra) **de vocabulario solo**, pero producida sin ayuda: de la palabra en español a escribirla completa en inglés, sin opciones. Lo único que ayuda es el largo de la palabra y las letras que se cruzan. Sirve para que el alumno practique el vocabulario de la semana sin estructura encima (Israel, 23-nov: "hace mucho no les ponemos a practicar vocab solo").

## 2. Cómo se juega
- Toca un cuadrito y escribe; en un cruce, volver a tocarlo cambia de horizontal a vertical. Flechas de la barra de abajo = ir a la pista anterior / siguiente sin resolver (opcional).
- **📋 Pistas** abre la lista completa (horizontales / verticales).
- Zoom manual (+ / − / ⤢ ver todo) y arrastrar con el dedo. Nunca se mueve solo, salvo para que el teclado no tape la casilla.
- Sin vidas ni reloj: no saber alarga el juego.
- **La cámara cuida la palabra entera** (30-nov, Israel): al escoger una palabra, la vista se mueve lo mínimo para que quepa **completa** entre el encabezado y el letrero de la pista (que va sobre el teclado), sin cambiar el zoom. Antes solo cuidaba la casilla: en las verticales el resto de la palabra quedaba bajo el letrero hasta bajar y subir el teclado. Si la palabra no cabe entera con ese zoom, manda la casilla donde se escribe (`ensureVisible`).
- **Reto (libro) = resolver todo el crucigrama.** Se marca en la cuenta del alumno (`periplo-book-progress.js`) y sale "🏠 Volver al portal". Desde el libro **no sale el botón "Respuestas"** de la lista de pistas (destapaba todo). La hoja de Pausa sí deja "Ver el banco de palabras" (lista con su traducción): sigue habiendo que escribirlas bien.
- **Estrellas (25-nov, Israel):** ⭐⭐⭐ sin abrir "Ver el banco de palabras" durante el juego · ⭐⭐ abriéndolo (no hay errores que contar: las letras se corrigen solas). Abrirlo ya en la pantalla final no cuenta.

## 3. Banco
Doc `WORDPACK` normal (`content.cards`: `wordEn` · `wordEs` · `emojis`). La pista es `wordEs`; el emoji va al lado.

- **`content.layout` (obligatorio en el plan nuevo):** la cuadrícula ya armada, `[{ i, x, y, h }]` (`i` = índice de la tarjeta, `x, y` = primera casilla, `h` = horizontal). La arma el script del banco una sola vez (miles de intentos con semilla fija, se queda el más compacto y angosto) y el juego la usa tal cual: **todos ven el mismo crucigrama, completo, y es el mismo que se ve en el hub.**
- Sin `layout` (bancos viejos), el juego lo arma en vivo con un tope de 1.2 s y **puede dejar fuera palabras sin avisar** si no le da tiempo o no se cruzan. Por eso en el plan nuevo siempre va guardado.
- Una palabra por tarjeta (los espacios se pegan: evitar combinaciones de dos palabras).
- **Ninguna palabra encima de otra en la misma dirección** (25-nov): EAT quedó dentro de MEAT en la Catedral porque el armador solo revisaba vecinos y puntas. Ahora todos los armadores (scripts y `crossword.html`) rechazan dos letras seguidas ya puestas. `scripts/_a1-s2-crucigramas.mjs 3-4` rearma solo esa casilla.

## 4. Reglas para armar contenido
- Vocabulario cerrado: solo palabras vistas en la semana.
- Se pueden mezclar verbos y sustantivos en la misma cuadrícula. **Repartir por familias** (el verbo con sus cosas) se siente conectado.
- Tamaño probado: **23–24 palabras → 13×16 / 13×17**, que caben enteras en el cel en chiquito, con zoom. Más que eso ya pide mucho zoom.
- La pista en español puede repetirse o quedar ambigua (*comida* = lunch); las letras que se cruzan lo resuelven. Si un verbo tiene dos traducciones, van las dos (*jugar · tocar* = play).
- **Formas irregulares** (23-nov, diagnóstico de Elizabeth): la pista lleva el español y el verbo base, *fui (go)* → WENT, *comido (eat)* → EATEN. Así se mide si sabe la forma, no la traducción. Dos tableros: pasados y participios, 22 cada uno (`scripts/_alumnos-elizabeth-diagnostico.mjs`).
- Banderas como emoji (🇲🇽 🇺🇸) no se pintan en Windows (salen "MX"); en iPhone y Android sí.

## 5. Pendiente
- Los numeritos de las pistas son muy chiquitos y quedan afuera del cuadro (diseño viejo); si molestan en el cel, se rehacen.
- Encabezado: botón "📋 Pistas" con texto, no el marcador estándar de 44px.
