# Spell the Phrase

`spell-the-phrase.html` · en uso (A1 semana 1, Río Bravo) · juego viejo que se está remodelando

El alumno escribe la frase en inglés con la guía de casillitas (una por letra). Teclado del cel resuelto con input de captura (ver estándares en CLAUDE.md). Con teclado físico, al quedar la frase en verde, **Enter = Siguiente** (no hay que ir al ratón).

**Pista sugerida y automática** (25-nov, reemplaza el bloqueo del 23-nov): con **3 fallos seguidos en la misma letra** la Pista se ilumina con el aviso *"¿Atorado? Pide una pista 👇 Si fallas 2 más, te la doy."*, y **se baja el teclado** (26-nov: tapaba el aviso y la Pista; tocar la caja lo vuelve a abrir), pero **no bloquea**: si ya sabe la letra, la puede poner (el bloqueo dejaba a una alumna sin poder escribir la respuesta que ya le habían dicho). Con **5 fallos seguidos** se le cobra la pista solo (−2 🪙, sin bajar de 0) y se le da la letra para que avance. Se ajusta en `ERRORS_TO_HINT` y `ERRORS_TO_AUTO`. La letra que dio la pista es la que se pinta amarilla (había un bug que pintaba la siguiente).

**Palabras largas** (25-nov-2026): las casillas de cada palabra se encogen para caber en el ancho (tope 34px; desde 9 letras, separación de 3px y letra de 17). Antes *understand* sacaba la U y la D de la pantalla.

## 1. Qué entrena
Peldaño 4 · Producción guiada.

## 2. Modos
- **Traducir**: ves el español (y emoji o imagen) y escribes la frase en inglés.
- **Dictado**: la frase suena sola al llegar (voz EST9 vía `periplo-voice-map.json`), con botones **Escuchar** y **🐢 Lento** (0.75x). El español aparece hasta que la terminas. Es también el paso de Dictado de las misiones de pronunciación.
- Una partida puede mezclar los dos. La mezcla la decide el banco (`content.mix`):
  - `translate`: todas escritas. Es el default, y así siguen jugando los bancos viejos.
  - `dictation`: todas de audio.
  - `alternate`: alternadas, empezando por traducir.
  - `blocks`: la primera mitad traducir y la segunda dictado.
- El modo se reparte por **posición en la partida**, después de elegir al azar cuáles se juegan. Un ejercicio con `mode` propio lo respeta siempre.
- Botón **"No puedo escuchar ahora"** (solo en dictado): los dictados que falten en esa partida pasan a traducir.
- `?mix=translate|dictation|alternate|blocks` en la URL pisa al banco (para probar).
- **Pronunciación** (`?ph=<subtema>`, 18-nov): el Dictado de la misión. No usa banco: arma 10 palabras de `periplo-phonics.js` repartidas entre las caras, con 2 parejas completas (hat y hate), todas de dictado. Al terminar cada una se ve su cara ("La A de cake") en el lugar del español. Sin "No puedo escuchar ahora" (sin audio no hay qué escribir). Ojo: las casillitas dicen cuántas letras lleva (hat 3, hate 4); se acepta porque Israel quiere la guía.
- **Reto (libro) = terminar todas.** **Estrellas (25-nov, Israel; igual en el Dictado de pronunciación):** % de frases limpias = terminadas sin una sola letra equivocada ni pista (saltada = no limpia; borrar no limpia el error): ≥90 % ⭐⭐⭐ · ≥70 % ⭐⭐ · terminar ⭐ (`BP.pctStars`). La pantalla final enseña las estrellas y qué falta.

## 3. El banco
Doc `SPELL_PHRASE`: `content.exercises [{ phrase, spanish, emoji?, imageData?, audioUrl?, mode? }]`, `content.play` (cuántas se juegan al azar respetando el orden; 0 o vacío = todas), `content.mix` (ver Modos), `cardCount`, `bank: { mod, week, name }`. `mode` = `translate` | `dictation` y fuerza ese ejercicio. Sin `audioUrl`, la voz sale del voice map. Sin `?id=` lee `spell-the-phrase.json`.

## 4. Reglas para armar contenido
- **Si el banco mezcla modos, nada de he/she ni "Pueden…"**: cualquier frase puede caer en traducir, y "Puede…" obliga a adivinar (he o she) y "Pueden…" (they o you). Usa I / you / we o sujetos explícitos (My mother, My parents).
  - **Excepción, frase completa tecleada** (Israel, 25-nov-2026): las casillas enseñan cuántas letras lleva el sujeto, así que *No toman siesta* va **sin "Ellos"**: *They* (4) no cabe donde va *You* (3), y quien sabe que ambas son posibles prueba la otra. **El sujeto explícito (Ellos, Ella…) es el último recurso.** Largo de cada sujeto: I 1 · He / It / We 2 · You / She 3 · They 4. Las parejas que de verdad caben en el mismo español:

    | Pareja | Español que cabe en las dos | ¿Las casillas las separan? | Qué hacer |
    |---|---|---|---|
    | They ↔ You | *-n*: ellos / ustedes (*No toman siesta*) | Sí (4 ≠ 3) | Sin pronombre |
    | He ↔ She | 3ª singular (*Come carne*) | Sí (2 ≠ 3) | Sin pronombre |
    | He ↔ It | 3ª singular | No (2 = 2) | Se deja: si no es una es la otra, y probar no cuesta monedas |
    | She ↔ You | 3ª singular = usted (*Come carne*) | **No (3 = 3)** | Aquí sí se confunden: primero que el contexto de la frase lo resuelva; si no, sujeto explícito |
    | He ↔ You | 3ª singular = usted | Sí (2 ≠ 3) | Sin pronombre |

    I (*-o*) y We (*-mos*) no chocan con nadie: la terminación ya los dice.
- **Sujetos revueltos** (Israel, 25-nov-2026): además de pronombres, de vez en cuando la familia o las profesiones como sujeto (*My parents don't listen to the radio*), como en la semana 1.
- **Frase completa tecleada** (peldaño 4 sin fichas): toda la frase va entre corchetes, `[I can cook dinner]`.
- **Palabra de otra semana = fuera del corchete** (Israel, 29-nov-2026; desahogo del vocab cerrado en `motores/README.md`): `[My daughter has breakfast] early`. Se teclea lo de la semana y lo de fuera viene puesto: se ve y suena, pero no se pide. Puede haber dos corchetes si la palabra cae en medio. Máx. una por frase, ~1 de cada 5 frases.
- **Orden por contenido, no por largo**: quien arma el banco agrupa (ej. I can → you/we → me/you → familia). La partida respeta ese orden.
- Producir ~15 y jugar 10.
Lo que el alumno teclea va entre corchetes dentro de `phrase` (ej. `If I had time, I [would go] to the beach.`). Reglas de los bancos que ya existen (revisar si siguen vigentes al remodelar):
- **Lo que se practica nunca va contraído dentro del corchete:** "would" completo, no "I'd" (si se contrae, el alumno no teclea la palabra que practica). wouldn't / didn't sí van contraídos.
- **Second Conditional:** dos corchetes (pasado del if + would + verbo); ~3 de cada 15 con *could* en lugar de *would* (a un nativo le suena más natural en frases de posibilidad); alternar el orden de las cláusulas (if primero con coma / would primero sin coma).
- **Drill de irregulares:** un ejercicio por verbo, cada verbo una sola vez por pack; un solo corchete con SOLO el pasado; solo afirmativas (en negativa y pregunta el verbo vuelve a la base); con marcador de tiempo; español en pretérito; 3ª persona singular para los que no cambian (cut, put, hit). Sin grammar en los tags.
- 1–2 frases raras por banco de 15 se aceptan: después del primer banco de muestra, Israel corrige en Firestore.

## 5. Cómo se generan los bancos
Plan nuevo: un script por banco, ej. `scripts/_a1-s1-spell.mjs` (guarda el banco y llena la casilla). Después correr `scripts/update-voice-map.mjs`, que ya junta las frases de los bancos SPELL_PHRASE puestos en casillas. Los bancos viejos: `dashboard-stp.html` (taxonomía vieja) y `scripts/update-spell-audio.js` (audioUrl por ejercicio).
