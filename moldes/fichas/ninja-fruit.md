# Ninja (gatitos y aliens)

`ninja.html` · construido el 18-nov-2026, rediseñado el mismo día (falta probarlo con alumnos)

Nació de las maldades de Brayan en Combustible (minijuego `rain`), con vuelo tipo Fruit Ninja. **Lore actual (Israel, 18-nov):** en el patio de una casa, desde atrás de la cerca saltan gatitos que suben en arco, cruzan y caen; varios a la vez, y si el bueno ya pasó, vuelve a salir. Solo **uno es gato de verdad**: el que trae la respuesta correcta. Los otros 3 son **aliens disfrazados de gato** (la nave flota en el cielo, mismo universo que Holy Cow). **Se rescata tocando**, no se corta. Al gato de verdad lo tocas y se mete a la casa. Si tocas uno falso, se destapa (👽 y etiqueta roja) y desaparece.

Fondo: el patio en SVG plano dentro del archivo, con la casa, la cerca, un árbol, la nave y el sol o la luna. Los colores son llaves del tema: de tarde en claro y de noche en oscuro. Se descartó three.js porque no aportaba nada a un juego de tocar en 2D.

## 1. Qué entrena
- **Banco, con niveles como Carriles:**
  - Nivel 1 · peldaño 2 (palabra): preguntas con pista o traducción (`cue`). Terminarlo = **reto**.
  - Nivel 2 · peldaño 3 (frase): frase con hueco (`sentence`). Prestigio.
  - Nivel 3 · oído: solo `audio`. Prestigio, y avisa que requiere poder oír.
- **Pronunciación:** paso 3 de la misión (oyes y reconoces la palabra escrita entre su pareja).

## 2. Modos
- **Banco:** `?id=<banco NINJA>`.
  - Cada nivel juega las preguntas de su tipo, topadas en `PLAY` (15 por nivel, o `content.play` si es menor), barajadas: cada partida sale distinta.
  - Un nivel con menos de 3 preguntas se salta.
  - Punto de guardado igual que Carriles: tras el nivel 1 la próxima vez arrancas en el 2, y al ganar el último se borra.
    - Desde el libro vive en `students.retos[casilla].ckpt`; fuera del libro, en el navegador (`periplo-ninja-ckpt-<id>`).
  - **Estrellas (25-nov):** con niveles, regla común del README: el nivel 1 = reto, los demás = opcional, **cada alien tocado o tiempo agotado = error** (se guarda con el ckpt). Nivel 1 limpio ⭐⭐ / con errores ⭐ · todos limpio ⭐⭐⭐ / con errores ⭐⭐. Con un solo nivel (pronunciación `?ph=` o banco chiquito): % a la primera, ≥90 % ⭐⭐⭐ · ≥70 % ⭐⭐ · terminar ⭐. La pantalla final enseña las estrellas y por qué.
    - La bienvenida dice "Sigues en el nivel N" y ofrece "Empezar desde el nivel 1".
  - Sin banco juega una muestra (`SAMPLE`, 3 preguntas por nivel).
- **Pronunciación:** `?ph=<subtema>`. Un solo nivel de oído, 15 preguntas, sin punto de guardado.
  - La mitad son palabras con pareja (hat → entre los aliens va hate).
  - El resto de las opciones alterna otra cara y misma cara, para que no baste con notar "es la de cake".
- **Pruebas:** `?go=1` (sin bienvenida) · `?lvl=2` (fija el punto de guardado) · `?preview=1` o `?preview=alien` (congelado para capturas) · `window.__ninja()` (estado).

## 3. El banco
Doc `NINJA`:
- `content.items [{ audio?, cue?, sentence?, emoji?, answer, wrong: [3], tip?, es? }]`: mismo formato de pregunta que `rain` y La Piñata. `wrong` acepta `[texto, idConfusión]` como en `rain`.
  - El **nivel** sale del tipo de pregunta: con `sentence` = 2; solo `audio` (sin `cue`) = 3; lo demás = 1.
  - `audio` = texto que suena (voz del voice map).
  - `cue` = pista ("past of **go**") o palabra en español.
  - `sentence` = frase con `___`.
  - `es` = traducción de la respuesta, para la lista del final. En el nivel 1 no hace falta (la pista ya es el español); en los niveles 2 y 3 sí.
- `content.play` (opcional) = tope de preguntas por nivel.

## 4. Reglas para armar contenido
- **Dos intentos por pregunta y sin vidas**, como Carriles:
  - Si fallas los dos o se acaba el tiempo, la pregunta se va al final de la cola. No saber alarga el juego, saber lo termina.
  - Estrellas = aciertos sin ningún alien de por medio.
- 12 s por pregunta; cada gatito tarda 3.4 s en cruzar.
- **Palabra suelta** (Israel, 2-dic, Dallas; el peldaño dice "reconoce y recuerda la palabra suelta"): niveles 1 y 3 son una palabra o un bloque cortito (*tall*, *a jacket*, *on the phone*), nunca la frase completa que hay que traducir; para frases están otros juegos. El nivel 2 (hueco) también se responde con una palabra.
- Salen de 4 carriles y nunca dos por el mismo a la vez (encimados, las etiquetas no se leían).
- Los 3 aliens deben ser confusiones reales (la pareja, la forma parecida), nunca relleno.
- **Oír otra vez:** las preguntas de oído llevan un botón visible "🔊 Oír otra vez" en la tarjeta (en el iPhone a veces no se alcanza a oír; picarle a la pantalla no es la solución).
- **Al terminar cada nivel** (panel entre niveles y pantalla final) sale la lista de TODAS las que se jugaron: inglés · español · toca para oír. Las que costaron llevan ❗. La pantalla final trae **🏠 Volver al portal** (o Salir) y abajo *Jugar de nuevo*; el alumno con link suelto ve "cierra esta pestaña". El panel se centra con `margin: auto`, no con flex centrado (con la lista larga se cortaba arriba).
- **Nivel 2 (frase con hueco): una sola respuesta posible.** Si los aliens son de la misma familia que la respuesta (*We like ___*: dogs / movies / music), todos caben. Los aliens van con **otro verbo** (*We listen to ___*: the radio · eggs · tea · yoga) o, en las frases de tiempo y lugar, son **la preposición equivocada** (*on Sundays* · in Sundays · at Sundays). Nada de *early/late* compitiendo en *I get up ___*.
- **Estándar (Israel, 18-nov): 20 preguntas por nivel en el banco, se juegan 15 al azar.** Es un juego gentil y rápido, aguanta más vocab que los demás.

## 5. Cómo se generan los bancos
Pronunciación sale sola de `periplo-phonics.js`. Bancos de la cinta: por script, ej. `scripts/_a1-s1-ninja.mjs` (sustantivos de A1 S1: 20 pistas · 20 frases · 20 de oído). Después `scripts/update-voice-map.mjs`, que ya junta `audio` y `answer` de los bancos NINJA en casillas.
