# Carriles

`carriles.html` · en uso (A1 semana 1)

Juego de carreras: los letreros son las opciones y te metes al carril de la correcta. Sin vidas: no saber alarga el juego, saber lo termina. Detalle de tiempos, ventaja y puntos de guardado en el encabezado del archivo.

## 1. Qué entrena
- Nivel 1 · peldaño 2 (palabra): español arriba, 3 letreros en inglés. Juega hasta `PLAY1` = 12 palabras al azar del banco (arrancas en el lugar 13; las opciones falsas salen de todo el banco). Llegar al 1er lugar = **reto**.
- **Estrellas** (25-nov, regla común en `motores/README.md`): error = cada `miss()` (letrero equivocado o chocar en el nivel 1; los rezagados del 3 no cuentan). Ganar el nivel 1 = ⭐⭐ limpio / ⭐; ganar el nivel 3 (llegar en 1°) = ⭐⭐⭐ limpio / ⭐⭐. **Pronunciación y sonidos:** terminar la carrera ya pasa la misión y el lugar da las estrellas: 1° ⭐⭐⭐ · 2° ⭐⭐ · más atrás ⭐.
- Nivel 2 · peldaño 3 (frase): frase con hueco. Prestigio.
- Nivel 3 · oído: oyes el inglés, letreros en español.

## 2. Modos
- **Cinta:** `?id=<banco>` (sin banco: verbos de la cinta, `?mod=&week=`).
- **Pronunciación** (`?ph=<subtema>`, 18-nov): paso 5 de la misión (distinguir). Un solo nivel con la mecánica del nivel 3: oyes la palabra (tocar la tarjeta la repite) y los letreros van **en inglés**: la palabra, su pareja casi igual (plan · plane) y otra de la otra cara que empiece con la misma letra (pack). 10 palabras, casi todas con pareja; arrancas en 4° (`PH_START`), cada acierto te sube uno. Terminar la carrera cuenta (desde 25-nov); en 1° = ⭐⭐⭐. Sin banco y sin puntos de guardado.
- **Sonidos** (banco con `content.sounds`, 19-nov): oyes la palabra y te metes al carril de su **sonido**, no de la palabra (primer uso: la -ed de los regulares, /t/ · /d/ · /ɪd/, suelta "Past simple · los 3 sonidos de la -ed"). Cada letrero = el sonido grande + una palabra de ejemplo chiquita abajo. **El orden de los carriles no se baraja** (el carril se vuelve parte de lo aprendido). Misma mecánica que pronunciación (arrancas en 4°, cada acierto sube uno); se juegan `SND_PLAY` = 12 al azar; sin puntos de guardado. La pantalla final solo enseña las que salieron.

**Copia de Holy Guac** (`es/carriles.html`, 9-dic-2026): banco en `es/hg-bancos.js` (`cards [{ es, en }]`, no Firestore), al revés que aquí: nivel 1 = arriba el inglés y letreros en español; nivel de oído = Israel dice el español y letreros en inglés. Por ahora sin nivel 2 (el de oído se ve como "level 2"). Interfaz en inglés, sin libro ni estrellas; ganar el nivel 1 marca `hg-progress`. Reglas en `docs/espanol.md` § Holy Guac. Un cambio aquí no pasa solo a la copia.

## 3. El banco
Doc `WORDPACK`: `content.cards [{ wordEn, wordEs }]` (mínimo 3; en modo sonidos cada carta lleva además `sound`, y el banco `content.sounds: [{ key: '/t/', ex: 'walked' }, …]`, 2 o 3) y, para el nivel 2, `content.sentences [{ text: 'Can you ___ me the salt?', answer: 'pass', no: ['bring'] }]`. `no` = palabras del banco que también cabrían en esa frase; nunca salen como opción.

## 4. Reglas para armar contenido
- **Letreros cortos:** lo que se lee de un vistazo. Casi siempre una palabra, a veces un bloque corto de 2–3 (wake up, look for, will go). La combinación completa (verbo + complemento) va en la frase del nivel 2, nunca en el letrero: leer tres de esas mientras manejas no da tiempo.
- El banco puede traer más palabras de las que se juegan (ej. 29 sustantivos, se juegan 12).
- Nivel 2: se producen 12 frases, se juegan 10 (`PLAY2`).
- El complemento de la frase es lo que deja UNA sola respuesta posible.
- **Letreros sujeto + to be** (A1-5-0-3, Israel 2-dic): *I am · you are · he is · she is · it is · we are · they are*, una conjugación por letrero; la pregunta del nivel 1 dice solo el español (*estás*, *está (él)*: el pronombre entre paréntesis y después). En el nivel 2 la frase en inglés no decide sola (*___ waiting for a taxi*), así que el banco lleva `content.showEs: true` y cada frase su `es` (*Estás esperando un taxi.*), que el motor enseña arriba en chiquito.
- **Adjetivos de cómo es (*friendly, funny, shy…*) no van de respuesta en Carriles** (Israel, 2-dic, A1-5-4-4): en *The doctor is ___* cabe cualquiera y ni el `showEs` lo salva. Eso va en Escena, donde el emoji de la persona lo decide.
- **Frases que se entienden sin contexto:** nada que pida imaginar una historia para tener sentido (*The manager is crying at the end*: ¿al final de qué?). Se lee en 2 segundos manejando.
- **Ojo con `no`:** son las que TAMBIÉN caben, no los distractores. En *She's ___* (tall) caben los otros adjetivos y también los -ing (*She's working*): todos van en `no`.
- **Si el tema es un par** (is / are, a / an…): el motor pide mínimo 3 letreros y con 2 se va a la cinta sin avisar. Se agrega un tercero que tenga sus propios huecos (A1-4-0-2: *There is · There are · some*, con *There are ___ keys*).
- **El perseguidor** (el carro que te sigue yendo en 1°, niveles 2 y 3) esquiva a los demás carros; si no tiene carril libre, frena detrás. Nunca los atraviesa.
- **No tocar los tiempos** de lectura y respuesta hasta que Israel lo pruebe con alumnos.
- Frases largas (second conditional, conectores) quizá piden otro juego: pensarlo cuando lleguen.

## Decisiones de Israel (no cambiarlas sin preguntar)
- **El carro que sale en tu carril** tras acertar es para que el alumno no se quede quieto en el centro durante el respiro entre preguntas.
- **Velocidad real lenta en niveles 2 y 3:** ahí hay que leer o escuchar. La prisa es solo visual (lente más abierta, líneas de viento). Números en `SPEED_*` del archivo.
- **Nivel 2, letreros desde antes** (29-nov): hay más que leer (frase, tres letreros y razonar cuál queda), y no daba tiempo de maniobrar. Ahí los letreros salen más lejos (`SPAWN_Z_L2`) y sin niebla, con un fundido de entrada; la velocidad no cambia. Niveles 1 y 3 igual que antes.
- **Turbo** (29-nov): botón ⚡ TURBO abajo a la derecha, solo mientras se juega, en todos los niveles y modos. Se mantiene presionado (pedal): todo avanza al doble (`TURBO_X`) y se suelta para volver a la velocidad normal. Teclado: ↑ / W / espacio. Sirve para no esperar cuando ya sabes la respuesta y estás en su carril; si chocas o fallas por ir rápido, cuenta igual. El toque del botón no cambia de carril.
- **Instrucciones cortas** (12-dic): 3–4 filas por pantalla (`L1_ROWS`, `L2_ROWS`, `L3_ROWS`, fonética y sub). Español si el banco es A1 o no trae `bank.mod`; inglés del A2 en adelante (título How to play, botón Let's race!). El nivel sale de `bank.mod` del banco (el libro abre con `?id=`), o de `?mod=` si no hay banco. Fonética y sub, solo en español. El TURBO ya no se explica: el botón se ve solo.
- **Ventaja yendo en 1°:** un solo error no te rebasa tras una racha ("es irreal y tiltea"); solo te rebasan cuando ya no tienes ventaja. El nivel 2 arranca con +1 de premio.
- **Nivel 3:** el primer tramo va sin rezagados (que aparecieran de golpe molestaba).
- **Pantalla:** la pregunta va arriba, justo debajo de los avisos; los avisos (rebasaste, etc.) chiquitos arriba. Israel lee de abajo hacia arriba y los avisos grandes lo distraían.
- **La tarjeta nunca tapa los letreros** (29-nov): en el nivel 2 una frase larga bajó sobre los letreros y Israel tuvo que fallar hasta atinarle. Ahora la tarjeta va arriba aunque no quede centrada (margen fijo, solo deja sitio al aviso), las frases de más de 34 letras salen con letra menor, y si aun así un letrero pasa por detrás (cel corto) la tarjeta se vuelve casi transparente mientras pasa (`.see-through`, se calcula en `tick`).
- **Opciones al azar y más frases de las que se juegan:** rejugar se siente un poco distinto.
- **Respuesta antes de la siguiente** (25-nov): al pasar la puerta, la tarjeta se queda con la respuesta marcada en verde (*¡Así es!* / *Era esta*) mientras la voz la repite (1.3 s palabra, 2.2 s frase: `REVEAL_*`) y luego sale la siguiente. Antes la voz decía una palabra con la otra ya en pantalla.

## Pruebas
`?auto=1` / `?auto=mal` (piloto automático; `mal` falla y choca 1 de 4), `?fast=3`.

## 5. Cómo se generan los bancos
`scripts/_a1-s1-carriles.mjs` (verbos, Puente) y `scripts/_a1-s1-sustantivos.mjs` (sustantivos, Río Bravo): banco, frases del nivel 2 y casilla.
