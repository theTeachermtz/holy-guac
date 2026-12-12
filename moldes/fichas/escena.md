# Escena

`escena.html` · **v1 construida; primera casilla: A1 3.5 casilla 3 "Cambia el dueño"** (en lugar del Darts, `scripts/_a1-s3-escena-franklin.mjs`) (ficha aprobada con Israel, 29-nov-2026). Sin `?id=` juega una escena de respaldo (his / her / 's); `?auto=1` la juega sola.

**Tres tipos de escena (`kind`):** `owner` (tapetes por persona, his / her / 's), **`action`** (am / is / are + -ing; construido 2-dic, primera casilla A1 5.0 casilla 2 "¿Cuál oíste?", `scripts/_a1-s5-escena-reunion.mjs`; § 3c) y **`place`** (un solo dibujo de lado, cuarto o calle, para preposiciones; aprobado con Israel el 30-nov, primera casilla A1 4.4 casilla 2 "¿Dónde está?", `scripts/_a1-s4-escena-elm.mjs`). Abajo, § 3b y § 4b.

Arriba, un dibujo: de 2 a 4 personas, cada una en su tapete de color y con sus cosas. Abajo, una frase o un audio sobre la escena. El alumno contesta **tocando**, sin teclado. El dueño (o el lugar, o la cantidad) **se ve**, no se lee: así no hace falta una consigna en español con dos lecturas ("cámbialo: es de él" → ¿de quién?).

Nació del Darts de la parada 3.5 (Franklin Barbecue, casilla 3) de A1 semana 3 (*his / her / 's*). El Darts ya no tenía espacio en pantalla para imagen + frase + teclado, y además la escena se puede reusar para otros temas visuales (§ 6).

## 1. Qué entrena
- **Completa:** peldaño 3 · Frase. Elegir la palabra que va según lo que se ve.
- **Oído:** peldaño 2–3 + oído. Entender la frase dicha y ubicarla en la escena (*his* contra *her*, *this* contra *these*…).

## 2. Modos
`?id=<banco>` · `?mode=completa|oido` (por defecto `completa`) · `?auto=1` juega solo para probar.

### Completa (lee y toca)
```
┌─────────────────────────────────┐
│ [P] Escena          🪙 12   [⏸] │
├────────────────┬────────────────┤
│  👨 Tom        │  👩 Ana        │
│  🚗  🐶        │  🚲            │
├────────────────┼────────────────┤
│  👴 Mr. Lee    │  👧 Sofi       │
│  📱            │  🎸  🐱        │
├────────────────┴────────────────┤
│   Ana likes ____ guitar. 🎸✨   │
├─────────────────────────────────┤
│  [ his ]   [ her ]   [ Sofi's ] │
└─────────────────────────────────┘
```
- La cosa de la que habla la frase **se ilumina** en la escena.
- 2 a 4 botones de respuesta, abajo, en la zona del pulgar.
- Acierto: una línea une la cosa con su dueño, suena la frase completa y sigue la siguiente.
- Fallo: el botón se sacude, la línea apunta al dueño correcto y suena la frase bien dicha. Ese ítem vuelve al final de la escena (una sola vez).

### Oído (escucha y toca)
- La escena se ve igual, pero las cosas no están en los tapetes: la cosa aparece sola en el centro.
- Suena la frase (*"This is her bike."*), sin texto. 🔊 para repetir.
- El alumno toca el tapete del dueño y la cosa vuela ahí.
- Con dos mujeres en la escena, *"This is her bike"* no dice de cuál: la frase primero nombra a alguien y luego lo retoma (*"Sofi is here. This is her bike."*) o usa el `'s` (*"This is Ana's bike."*). Así sí hay una sola respuesta.
- Cada personaje tiene **su voz**. A futuro, su acento (ver § 7).

**Reto (libro) = terminar todas las escenas.** **Estrellas:** % de ítems a la primera: ≥90 % ⭐⭐⭐ · ≥70 % ⭐⭐ · terminar ⭐ (`BP.pctStars`, igual que Lingo Match).

## 3. El banco
Doc `ESCENA` (propuesta, se confirma al construir):
```
content: {
  kind: 'owner',                      // qué tema usa la escena: owner | place | count … (§ 6)
  scenes: [                           // cada escena = una ronda (Firestore no guarda arreglos dentro de arreglos)
    {
      people: [                       // 2–4
        { id: 'tom', name: 'Tom', emoji: '👨🏽', voice: 'm1',
          things: [ { id: 'car', emoji: '🚗', en: 'car' }, { id: 'dog', emoji: '🐶', en: 'dog' } ] },
        …
      ],
      items: [                        // modo Completa · ~5 por escena
        { thing: 'car',               // la cosa que se ilumina
          text: 'Ana washes ____ car.',
          options: ['his', 'her', "Tom's"],
          answer: 'his',
          say: 'Ana washes his car.' } // la frase completa (suena al contestar)
      ],
      listen: [                       // modo Oído · ~5 por escena (opcional)
        { thing: 'bike', say: "This is Ana's bike." }   // el dueño sale de quién tiene esa cosa en people
      ]
    }
  ],
  modes: ['completa', 'oido']         // qué se juega y en qué orden (por defecto: los que tengan ítems)
}
cardCount: total de ítems · bank: { mod, week, name }
```
Oído lleva sus propias frases (`listen`) porque una frase de Completa, oída sin la escena llena, puede tener dos lecturas (*"Ana fixes her bike"*: ¿la de Ana o la de Sofi?). `?mode=completa|oido` en la URL juega solo uno (para probar). Las cosas (`id`) no se repiten dentro de una escena.

`voice` por persona queda reservado: en la v1 todo suena con la voz normal del voice map (una voz por texto). Para que cada persona tenga la suya, el voice map tendría que aceptar voz por frase; se hace cuando lleguen los acentos (§ 7).

## 3b. Banco tipo lugar (`kind: 'place'`)
```
content: { kind: 'place', modes: ['completa', 'oido'], scenes: [
  { kind: 'place', tag: '🛋️ La sala', bg: 'room' | 'street',     // room = pared + piso · street = cielo + banqueta
    things: [ { id, emoji, x, y, s, z, back, label } ],            // x, y = centro en % del dibujo; s = tamaño (1 = 46px); z = capa
                                                                    // shape: 'table' | 'fridge' en vez de emoji (no hay emoji bueno)
    items:  [ { thing, ref, text: 'There are two keys ____ the sofa.', options, answer, say } ],   // Completa
    listen: [ { thing, ref, say, decoys: [ { x, y }, … ] } ] }    // Oído: el bueno es el x, y de la cosa
] }
```
- **Completa:** brilla la cosa (`thing`), el lugar de referencia (`ref`) se marca con contorno y se toca la preposición.
- **Oído:** las cosas que se preguntan arrancan fuera del dibujo; la cosa espera en medio, suena la frase y el dibujo enseña 2–3 círculos punteados (el bueno + `decoys`). Al tocar, la cosa vuela a su lugar y se queda.

## 3c. Banco tipo acción (`kind: 'action'`)
```
content: { kind: 'action', modes: ['oido'], scenes: [
  { kind: 'action', tag, people: [ { id, name, emoji, act } ],      // 1–4 personas; act = emoji de lo que hace (solo Completa)
    items:  [ { who, text: 'What is Ana doing?', options: ["She's dancing", …], answer, say } ],  // Completa: la manita 👇 señala a who
    listen: [ { who?, say: "She's waiting for a taxi.", answer: 'taxi', choices: [ { id, emoji } ×4 ] } ] }  // Oído
] }
```
- **Oído:** arriba la persona (o la pareja, para *they*); suena la frase y abajo salen 4 acciones en emoji (2×2). Se toca la que se oyó. Cada ítem trae sus propias 4.
- **Completa:** cada persona con el emoji de su acción; la manita señala a una, sale la pregunta y se escoge la frase. Opciones largas → botones en columna.

## 4. Reglas para armar contenido
- **Dos niveles por banco (Israel, 29-nov):**
  - **Nivel 1 · Completa:** 2 escenas de **4 personas (2 hombres, 2 mujeres)**, 1 o 2 cosas cada una, ~5 ítems por escena. La segunda escena cambia la gente y las cosas.
  - **Nivel 2 · Oído:** **5 escenas de un hombre y una mujer, una frase cada una** (solo `listen`, sin `items`). Con uno de cada género, *his / her* ya dice de quién; la trampa es que el sujeto no sea el dueño (*Tom washes **her** car* → se toca a la mujer). Solo la persona dueña trae la cosa.
  - El motor ya lo hace solo: una escena con `items` se juega en Completa y una con `listen` en Oído; primero todas las de Completa, luego las de Oído.
- Gente nueva con nombre corto de una palabra (Tom, Ana, Sofi, Max), no Yostin ni los personajes del lore. Los nombres salen como "de fuera" en la revisión: se dejan, van escritos en el tapete.
- **Las trampas son el ejercicio:** la mitad de los ítems, el sujeto de la frase **no** es el dueño (*Ana washes **his** car*: el carro es de Tom). **Revuelto en los dos modos:** también en Oído van frases donde el dueño es el mismo sujeto (*Eva likes **her** TV* → se toca a Eva), para que no aprendan "siempre es el otro" (Israel, 29-nov).
- Personas con tono de piel, nunca amarillas (`README.md` § Emojis de personas).
- **Cada ítem tiene una sola respuesta que se ve en la escena** (en los dos modos).
- **¿Cuándo va *his / her* y cuándo el `'s`?** El pronombre solo es la respuesta si (a) el dueño es el sujeto (*Ana fixes **her** bike*, la bici de Ana) o (b) el dueño es **el único de su género** en la escena (*Ana washes **his** car* con un solo hombre). Si hay dos hombres y el carro es de Tom pero lo lava Ana, *his* no dice de cuál: la respuesta es *Tom's*, y entre las opciones **no** va *his* (sería una respuesta "medio buena" marcada mal).
- Las cosas que se nombran (*car, dog, bike…*) salen del vocabulario ya visto (vocabulario cerrado, `README.md`). Un emoji sin palabra vista no se usa.
- Emojis que se distingan a 375 px y en claro/oscuro. Nada de dos cosas parecidas en la misma escena (🐶 y 🐕).

### 4c. Tipo acción (-ing)
- Una acción = verbo + su complemento de la semana (*for a taxi* 🚕, *in line* 🧍🏽🧍🏻‍♀️🧍🏿, *for the elevator* 🛗, *on the phone* 📱, *about the weather* 🌦️, *to the manager* 👔, *on a project* 💻, *outside* 🪑🌳). Si el complemento no tiene emoji claro (*on the floor*, *in the back*), no se usa.
- Las 4 opciones de un ítem tienen emojis que no se confunden entre sí.
- **Hace vs. es** (A1-5-4-4, Deep Ellum, Israel 2-dic): en la misma escena, 2 personas con su acción (`act` = emoji de lo que hace, *🎤🎸 singing in a band*) y 2 con su emoji de cómo son (*🙈 shy*, *😐 serious*). Preguntas: *What is Ana doing?* (con el adjetivo de otro como trampa: *He's funny.*), *Is Eva shy?* y *Is Eva dancing?* → *No, she isn't.* Nunca *Is Max funny?* a quien se ve serio (que sea serio no dice que no sea chistoso). Emojis parecidos (😆 funny / 😂 laughing) nunca en la misma escena.
- Oído: 4 escenas × 2 frases, revueltas con nombre y con pronombre (*Ana is… / She's…*).

### 4b. Tipo lugar (preposiciones)
- **Casa y calle, Completa + Oído** (Israel, 30-nov): 3 escenas de Completa (sala · cocina · calle, 3–4 ítems) y 2 de Oído (calle · sala, 3 frases).
- **Dibujo de lado:** *behind* = más arriba, más chico y tapado (`z` bajo, `back: true`); *in front of* = más abajo y encima (`z` alto); *on* = encima de la mesa o el sofá; *in* = chiquito sobre el refri; *at* = gente junto a la parada.
- **Las opciones nunca traen otra que también se vea cierta:** la gente *at the bus stop* también está *next to*, así que *next to* no sale entre sus opciones.
- En Oído, los `decoys` no caen encima de algo que ya está en el dibujo (ojo con las cosas que ya aterrizaron en ítems anteriores) y las cosas del piso van en el piso.
- `label` (la palabra en inglés debajo) solo en los lugares grandes que sirven de referencia (bank, hotel, table, door…), no en las cosas chiquitas.
- Frases distintas a las de la tabla del Yostin y a las de otras casillas de la semana (la revisión las caza).

## 5. Pantalla y estándares
- Encabezado estándar de juego (`docs/renderer.md`), hoja de Pausa, pantalla de instrucciones, `?student=true`.
- Escena en la mitad de arriba: cuadrícula de tapetes (1×2, 1×3 o 2×2) sin scroll. Frase en medio. Botones abajo con `pb-safe`. Sin teclado: no lleva `capture-input`.
- Tapetes con color propio por persona; las mismas llaves de color en el tema claro y el oscuro.
- Imágenes: **emojis** para arrancar. Si después se quieren dibujos, el banco no cambia (se agrega `img` opcional junto a `emoji`).

## 6. Otros temas que caben (sin construir, ideas)
| `kind` | Tema | Qué muestra la escena |
|---|---|---|
| `owner` | his / her / 's | cosas en el tapete de cada dueño |
| `near` | this / that / these / those | cosas cerca y lejos del que habla |
| `place` ✅ | in / on / at / next to / behind / in front of | cuarto o calle de lado, cada cosa en su lugar (construido 30-nov, § 3b) |
| `count` | there is / there are | cuántas cosas hay |
| `family` | Ana's brother… | árbol de familia como escena |
| `receive` | me / him / her / us / them (object pronouns) | quién hace y quién recibe: Oído (suena *Call him*, tocas a quien recibe) y Completa (se iluminan los dos; botones he/him, she/her, it/them). **Aprobado construirlo (30-nov)** cuando se produzca Fort Worth (A1-6); puede servir después para otros temas de *a quién* |
| `action` ✅ | am / is / are + -ing (lo que está pasando ahorita) | cada persona con un emoji de acción. **Completa:** una flecha señala a alguien, sale *What is Ana doing?* y se escoge con botones (*She's dancing* / *She's cooking*…). **Oído:** una persona y 4 acciones en emoji; suena *She's waiting* y se toca la que se oyó. **Aprobado (30-nov)** para Dallas (A1-5): parada 0 casilla 2 (Oído) y parada 3 casilla 5 (Completa), de más, sin quitar ninguna |

Cada uno se arma cuando llegue su semana y se define con Israel.

## 7. Voces y acentos
Cada persona de la escena trae `voice`. Hoy son voces de la paleta normal. A futuro, Israel quiere acentos de otros países (India y otros) porque muchos alumnos trabajan con gente de varios países: la escena es buen lugar para meterlos, una persona = un acento.

## 8. Pendiente de decidir con Israel
- Nombre del juego (*Escena* es provisional).
- ¿Fallar regresa el ítem al final, o solo se marca? (v1: regresa una vez)
- Quién arma el borrador: por ahora **Claude** (script con `casilla({...})`), como Lingo Match.
