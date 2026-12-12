# Chat

`chat.html` · en uso (A1 semana 1: casilla #5 "Dilo tú", `A1-1-2-3` "Oye y ordena", `A1-1-3-3` "¿Puede o no?", `A1-1-6-1` "Pide un favor" `A1-1-6-3` "En el mostrador" `A1-1-7-4` "Conversación completa" y `A1-1-7-5` "Sobre ti")

Una plática por WhatsApp que avanza: cada mensaje cambia la forma de contestar. Nada se repite.

## 1. Qué entrena
Peldaño 4 · Producción guiada (build, listen) y peldaño 5 · Producción libre (say).

## 2. Modos
Uno solo, con tres formas de contestar por mensaje (campo `mode`):
- `build` — ves el español y tocas las palabras en inglés.
- `listen` — oyes tu respuesta **en inglés** y la armas **en español** (fichas de `es`; las sobrantes salen del español de las otras respuestas). Al enviarse, la burbuja enseña el inglés y vuelve a sonar en inglés (Israel, 22-nov-2026). Antes se ordenaba en inglés.
- `say` — la dices en voz alta. Califica la función `transcribe` (Azure Pronunciation Assessment, 🟢🟡🔴 por palabra; si falla, ElevenLabs; si no hay, reconocimiento del navegador o "ya lo dije").

En `build` y `listen`, el renglón de arriba **aparta desde el inicio el lugar de la frase completa** (palabras con color transparente que aparecen al acertar; con `visibility` el iPhone no las pintaba hasta el siguiente toque): si la respuesta ocupa dos renglones, las fichas no se bajan a media jugada (Israel, 25-nov-2026: tocaba *but* y subía otra palabra). Al armar, sin *No, / Yes,* de más cuando el español solo dice *No. / Sí.* (*I don't. I get up at ten*).

Sin `mode`, la plática sube sola: primer tercio build, luego listen, al final say. Botón "Ahorita no puedo hablar": los `say` que faltan se arman. Depuración: `?auto=1`, `?stt=browser|self`.

**Instrucciones (Israel, 12-dic-2026):** una fila por forma de contestar que trae la plática (+ ✍️ si alguna frase trae "…"), máx. 4. En español si el banco es A1 o sin `bank.mod` (título *Instrucciones de la dinámica*, botón *Entendido, ¡a platicar!*); del A2 en adelante en inglés (*How to play*, *Got it, let's chat!*). Textos en `MODES[k].short` / `shortEn` de `chat.html`. Los avisos entre formas de contestar y el final siguen en español.

## 3. El banco
Doc `CHAT`: `{ scene, contact: { name, emoji, status }, content: { flow: [{ bot, botEs, es, en: [canónica, ...alternativas], mode?, trap? }], outro, outroEs } }`.

**Slang en la voz** (25-nov-2026): *wanna · gotta · gonna* cuentan como *want to · have/has to · going to* (el transcriptor los escribe así). Misma lista que `SLANG` de `periplo-grammar.js`.

**Hueco libre** (`…` en `en`, 24-nov-2026, Chat "Sobre ti"): `en: ["My name is …"]` califica la parte fija y lo que diga en el hueco (1 a 6 palabras) cuenta como bueno; la burbuja enseña lo que dijo. Solo para `mode: 'say'`. Esas respuestas van sin Azure (la función solo transcribe, porque Azure necesita la frase exacta), así que no traen colores de pronunciación. `sample` (opcional) = ejemplo completo para "Escúchala"; sin él suena la parte fija. Con "Ahorita no puedo hablar" se arma la parte fija y el `…` es una ficha más. Si el banco trae algún hueco, las instrucciones agregan la fila ✍️ *"Si la frase trae «…», complétala con algo tuyo y real… Si te detienes en los tres puntitos, no cuenta"* y el aviso del micro dice *"completa el «…» con tu info real"* (25-nov-2026: cortar en "I live in…" no pasa y el alumno no sabía por qué).

`trap: { en: [...], es: [...] }` (opcional, 22-nov-2026): fichas trampa que **siempre** salen entre las sobrantes, la forma que se confunde con la buena (`en` al armar, `es` al oír). Sin `trap`, las 2 sobrantes salen al azar de las otras respuestas. Es lo que vuelve una plática de **discriminar** (can't ↔ won't, puedo ↔ -ré).

## 4. Reglas para armar contenido
- **Palabra de otra semana en lo que dice el alumno** (Israel, 29-nov-2026; desahogo del vocab cerrado en `motores/README.md`): en `build` y `listen` ya se la dan (está en las fichas o se oye). En `say` va en el `es`, en inglés entre paréntesis justo después de la palabra (*Desayuno temprano (early)*), y ese mensaje lleva `mode: 'say'` **explícito**: sin `mode` puede caer en `listen`, donde el `es` se vuelve fichas y el paréntesis saldría como ficha. Máx. una por frase, ~1 de cada 5.
- **Cada casilla de Chat trae SU plática y SU escenario**; no se reciclan.
- **Gramáticas mezcladas, no en bloque** (Israel, 4-dic-2026): si la plática usa dos gramáticas (can / will…), no van cuatro de una y luego cuatro de la otra. Entre más cerca del cierre de la semana, más revueltas (*will · can · can · won't · will…*).
- Personaje y lore en `agenda/personajes.md` (ej. Yostin escribe en español/spanglish en A1; el alumno contesta en inglés).
- Escenario: hoy solo el teléfono. Los escenarios 3D (mostrador de comida rápida, oficina, casa) se agregan cuando los pida una casilla. "En el mostrador" (`A1-1-6-3`) se quedó en teléfono con los roles al revés (Israel, 23-nov-2026): el alumno en el mostrador, Yostin le escribe.
- Las keys de transcripción (Azure, ElevenLabs) viven como secreto de la función `transcribe`, nunca en el navegador.
- Reto = terminar la plática diciendo en voz alta los `say`; si se brincó alguno con "Ahorita no puedo hablar", no cuenta.
- **Estrellas (25-nov, Israel):** % de respuestas a la primera: ficha equivocada, "🔊 Oír otra vez" en oír, o repetir la de voz = no limpia. ≥90 % ⭐⭐⭐ · ≥70 % ⭐⭐ · terminar ⭐ (`BP.pctStars`). Con "Ahorita no puedo hablar" no hay reto ni estrellas.

## 5. Cómo se generan los bancos
- `scripts/_a1-s1-chat.mjs`: la plática de la casilla #5 vive una sola vez, en el respaldo (FALLBACK) de `chat.html`, y el script la lee de ahí.
- `scripts/_a1-s1-chat-will.mjs`: "Oye y ordena" (Mall del Norte, casilla `A1-1-2-3`). Yostin está en el mall y le llega visita de su familia. Sube sola como la #5 (4 armar · 4 oír · 3 decir) y la plática vive en el script.
- `scripts/_a1-s1-chat-cant.mjs`: "¿Puede o no?" (Catedral, casilla `A1-1-3-3`, discriminar). Boda de la prima de Yostin; can / can't / will / won't revueltas, afirmativas y negativas (Israel: "no tiene que ser full negativo"), con `trap` en las de armar y oír. Par central: *No nadaré en el mar* → *No puedo nadar*.
- `scripts/_a1-s1-chat-favor.mjs`: "Pide un favor" (Estadio de los Tecolotes, casilla `A1-1-6-1`). Noche de partido: pedir (*Can you… me?*) y ofrecer (*Can I… you?*), y contestar a un favor (*Yes, I can / No, I can't*) o a lo que te ofrecen (*Yes, please*). `trap` de pedir ↔ ofrecer (I/you, me/te) y de favor ↔ ofrecimiento (*can* junto a *Yes, please*, *gracias* junto a *No, no puedo*).
- `scripts/_a1-s1-chat-mostrador.mjs`: "En el mostrador" (Estadio, casilla `A1-1-6-3`). Medio tiempo: el alumno está en la tiendita y Yostin en las gradas. Decidir al momento con *I'll* (*I'll have a glass of water*, *I'll lend you money*, *I'll open the door*); el español va en presente (*Yo pido*, *Yo abro*). Revuelta con 6-1 para distinguir: *Yes, I can* ↔ *Yes, please*, y *Yo hago la cena* (I'll) ↔ *Sí, puedo cocinar la cena* (can). `trap` I'll ↔ can, me ↔ you, presente ↔ puedo.
- `scripts/_a1-s1-chat-completa.mjs`: "Conversación completa" (El Centro, casilla `A1-1-7-4`, sin ayudas). Yostin anda en El Centro de Laredo y quedan para mañana con Pierre, un turista que habla francés. De principio a fin: saludo del Combustible → can / can't → *I'll go* / *Yes, I will* → *I won't understand the tourist* → *When will we go home?* → favor (*lend me*) → ofrecer (*Can I help you?*) → la hora (*I can go at seven*). `trap` can ↔ won't, puedo ↔ -ré, Cuándo ↔ Dónde, me ↔ te.
- `scripts/_a1-s1-chat-sobre-ti.mjs`: "Sobre ti" (El Centro, casilla `A1-1-7-5`, cierre de la semana). Todo en voz alta con hueco libre: nombre, de dónde es, trabajo, qué idiomas puede hablar, qué no puede hacer, qué hará mañana; cierra con *Yes, I can help you* y *Yes, I will* (Yostin lo invita a San Antonio, semana 2). En los huecos el alumno puede decir verbos fuera de la semana: es el precio del hueco.
- En las de `say`, pon las contracciones como alternativas (*I'll*, *We'll*): el alumno las dice así.
- El español de `es` es lo que se arma en `listen`: que sea la traducción natural y con el orden que se acepta (solo hay una forma correcta de acomodar las fichas).
- Las respuestas pueden mezclar frases del combustible (STARTER: saludo, frases de clase, familia, la hora) con la gramática del tramo, y la plática queda más natural (Israel, 22-nov). El mensaje de Yostin puede ir libre, porque el alumno tiene el botón de traducir.
- Después de guardar: `node update-voice-map.mjs` (respuestas y mensajes con la voz EST9).
