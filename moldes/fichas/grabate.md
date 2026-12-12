# Grábate

`grabate.html?ph=<subtema>` · construido el 18-nov-2026 (falta probarlo con alumnos)

La voz modelo dice 4 palabras (cada una se ilumina), el alumno se graba diciéndolas y se califica cada palabra; se marca la más débil y se dice qué mejorar. Bien = otra ronda de 4. Si no, se repite la misma (desde el 2º intento ya puede seguir). Al final, los trabalenguas. Sin récord ni nivel que suba.

## 1. Qué entrena
Peldaño 5 · Producción libre. Es el **reto** de la misión de pronunciación.

## 2. Modos
- **Palabras:** 5 rondas de 4, repartidas entre las caras (2 y 2 en 1.1), **sin que rimen** (no dos con la misma terminación: hat/cat, cake/lake) y sin repetir palabras entre rondas.
- **Trabalenguas:** los del subtema (`twisters`, hasta 3), en su orden: cada cara sola y al final las dos mezcladas.
- Parámetros de prueba: `?auto=1` (califica solo) · `?stt=self` (sin Azure) · `?preview=result|twister` (capturas).

## 3. El banco
No usa Firestore. Lee el subtema de `periplo-phonics.js`: `faces[].words` (palabras), `faces[].ipa` (el sonido a medir) y `twisters [{ face, text }]` (face = índice de la cara; -1 = las dos).

## 4. Reglas para armar contenido
- **Calificación:** función `transcribe` (Azure Pronunciation Assessment, la misma de Chat). Referencia = las 4 palabras separadas por comas. Por palabra: 🟢 ≥ 75 · 🔴 < 60 (mismos cortes que Chat; verde bajó de 80 a 75 el 19-nov porque una nativa sacó 79 en "clock"). Además se mide **el sonido del tema dentro de la palabra** (IPA de la cara → fonema de Azure: æ→ae, eɪ→ey, ɪ→ih, aɪ→ay, ɑ→aa, oʊ→ow, ʌ→ah, uː→uw, ɛ→eh, iː→iy, i→iy, ɑr→aa, ɔr→ao, ɝ→er, ɛr→eh, ɪr→ih).
- **El color sale siempre del número que se ve** (18-nov, tras la prueba con Virgilio: un 96 salía amarillo porque otra letra sacó < 70). El número es el de la palabra; solo si el sonido del tema cae < 45 (sonó a la otra cara) se muestra ese número, ya en rojo. El consejo apunta al sonido del tema si salió < 70, si no a la letra que más falló.
- La grabación espera a que el micro esté vivo (+250 ms) antes de "Grabando…" y deja 500 ms de cola al tocar ⏹️: se cortaban la primera y la última palabra.
- **Vocal cambiada (ship → "sheep"):** el número de Azure casi no la castiga (88 en la prueba de Israel). Por eso `transcribe` pide `NBestPhonemeCount` y regresa `h` = el sonido que Azure oyó de verdad. Si en el lugar del sonido del tema oyó otro, la palabra va en rojo con ✗ y el consejo dice a qué sonó. **Pendiente: deploy de la función y probarlo** (sin deploy, el juego sigue como antes).
- **Intentos por ronda según cuántas salieron mal** (`retriesFor`, Israel 19-nov; reemplaza el tope fijo de 3). "Mal" = no verde (roja o amarilla). 1er intento: todo verde → Siguiente, sin repetir · 1 mal → 1 🔁 más · 2+ mal → 2 más. En cada repetición: si sale **peor** (más mal que la anterior) se acaba ahí, con aviso "puede haber mucho ruido alrededor o la IA se equivocó, le pasa hasta con nativos"; si mejora o queda igual, gasta uno de los que quedan. Nunca más de 3 en total. El último intento se marca "(última)". Al acabarse sin perfección: "la IA también se equivoca… compárate con tu grabación y confía 😉" y solo Seguir. Motivo: repetir casi nunca arreglaba la mala y sí descomponía otras; una nativa sacó 79 (amarillo) en "clock". Mejor no frustrar. 🎧 Tu grabación usa un solo reproductor (antes se encimaban).
- `?debug=1`: debajo de cada palabra, los fonemas que oyó Azure con su número (para ver por qué una palabra sale baja).
- **iPhone y micro (causa real del `InvalidStateError`):** `periplo-audio.js` pone `audioSession = playback` (para el switch de silencio), y en ese modo iOS prohíbe el micro. Ahora `periplo-audio.js` cambia la sesión a `play-and-record` mientras haya un micro abierto y la regresa al soltarlo; aplica a todo juego con micro (Chat incluido).
- **Grabadora de respaldo:** si MediaRecorder truena (Chrome en iPhone daba `InvalidStateError`), graba con Web Audio y arma el WAV a mano; se queda así el resto de la partida. `?rec=webaudio` la fuerza para probar. Si el micro llega "terminado" se pide otra vez.
- La ✗ de vocal cambiada solo cuenta si Azure le dio < 85 a ese sonido (para que no salga siempre una roja de más).
- Si el micro falla, el mensaje dice por qué (y en qué paso: micro / start / respaldo) (bloqueado → dónde se activa en iPhone; sin micro; ocupado).
- **Pasa** la ronda de palabras sin ningún 🔴; el trabalenguas con máximo un 🔴. En el trabalenguas solo cuentan las palabras con la letra del tema (sin a, the, of…); su cara la dicen los sonidos que regresa Azure.
- Probado el 18-nov con EST9: diciendo bien, todo ≥ 88; con "rate" donde se esperaba "rat", la /æ/ cae a 6 → 🔴. Sí distingue las caras.
- Sin micrófono o si falla Azure: el alumno oye el modelo y su grabación y decide (👍 / 🔁).
- **Trabalenguas:** 1–3 por subtema, **aprobados por Israel antes de entrar**. Su audio sale de `update-voice-map.mjs` (ya los incluye).
- Rondas: 5 de palabras + los trabalenguas (aprobado 18-nov). Puede variar por tema.
- **Tres caras (1.7, la Y):** las rondas de palabras se reparten entre las tres (el código ya lo hace con N caras). Como Grábate toma máx. 3 trabalenguas, van dos caras solas y la tercera (la más rara) entra en el mezclado.
- **Subtemas sin un sonido por cara** (1.6 abierta/cerrada: `ipa: ''`): no se mide el sonido del tema ni se caza la vocal cambiada; cuenta solo el número general de cada palabra. Si el título no empieza con "La X", en el trabalenguas cuentan todas las palabras menos las funcionales. Israel lo aceptó así (21-nov).
- **Tocar una palabra mientras suena el modelo** (o pausar con ⏸) ya no traba la ronda (22-nov): tocar una palabra corta el modelo y pasa directo a *Tu turno*; con la Pausa, al reanudar se repite la palabra donde iba. Toda voz modelo pasa por `sayOne()`, que se suelta con `cutModel()`: si agregas otro sonido que interrumpa al modelo, llama `cutModel()` antes.

- **Estrellas en el libro** (Israel, 25-nov): terminar las rondas = ⭐⭐⭐ siempre (`markReto('grabate', 3)`). No se califica con la nota de Azure: no es 100 % confiable y buscar la perfección quemaría créditos.

## 5. Cómo se generan
Agregar `twisters` al subtema en `periplo-phonics.js` → `cd scripts && node update-voice-map.mjs`.
