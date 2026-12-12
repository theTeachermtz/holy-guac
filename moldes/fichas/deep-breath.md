# Deep Breath

`deep-breath.html?id=<subtema>` · listo para 1.1–1.7, 2.1 y 2.2 · parámetros aprobados por Israel el 17-nov-2026

Sesión de audífonos en calma, tipo Lozanov sin lo que no tiene respaldo: la voz de Israel guía, las palabras se iluminan y suenan, silencio para repetir, ojos cerrados y anticipa. Ambiente a elegir (lluvia, cuenco, fogata, campanas de viento, nada; ese orden lo pidió Israel; la fogata reemplazó al mar el 22-nov). Al abrir ya suena el que estaba elegido (si el navegador pide un toque, el primero en cualquier parte lo despierta); tocar otro en la bienvenida lo cambia. El cuenco arranca en el segundo 5.8 (antes había 6 s de silencio). En iPhone, `audioSession = playback` para que el switch de silencio no calle los ambientes (22-nov).

## 1. Qué entrena
Peldaño 1 · Entender (y algo de producción: repiten en voz alta).

## 2. Modos
- **Pronunciación:** paso 1 de cada misión, sustituye a "Yostin explica".
- **Vocab de antes de clase:** mismo motor, por hacer.

## 3. El banco
No usa Firestore. Los guiones viven en `periplo-deep-breath.js` (`SESSIONS[id].steps`). Tipos de paso: `guide` (la guía habla; `en` = palabra que suena después; `breath` = respiraciones; `show` = varias palabras juntas en pantalla que la voz modelo dice seguidas, cada una iluminada al sonar), `listen`, `pairs`, `eyes`, `exit`, `anticipa`.

## 4. Reglas para armar contenido
- **Parámetros aprobados, no se tocan sin que Israel lo pida:** guía con el clon de Israel (speed 1.02, stability 0.55, similarity 0.8, style 0.3); 0.3 s entre oraciones, 0.7 s entre frases; palabra normal → 1.5 s → lenta → 2.5 s → siguiente; pares 0.9 / 0.4 / 3.0 s; 2 respiraciones de 8 s con "Inhala / Exhala" en voz.
- El saludo va en UNA oración (un arranque lento confunde).
- La guía nunca habla del círculo.
- Sin puntos suspensivos en los textos de la guía (la voz hace pausas raras).
- Palabras sueltas en inglés: si alguna sale con algo pegado ("and bag"), se agrega a `SAY_AS` en `update-voice-map.mjs`.
- Letras sueltas en la guía: el clon lee raro la "Y" sola. `guideSay` (en `update-voice-map.mjs`) le manda "la i griega" al audio y deja "la Y" en pantalla; si otra letra suena rara, se agrega ahí (22-nov). Tampoco empezar una oración con "Y": la lee "Yco" (23-nov, 2.3).
- **Presentar varias palabras de golpe con `show`** (Israel, 23-nov): "Solas ya las conoces" + bed · sit · cup juntas, en vez de "La E de… / La I de… / La U de…" frase por frase; las pausitas entre frases cortas confundían más de lo que guiaban.
- Duración ≈ 5 min, con salida a la mitad.
- **Pasito extra cuando la regla casi no tiene palabras** (1.5, Israel 19-nov): primero se cierra la regla con las pocas que hay (pares incluidos), la guía dice "con la e muda, eso es todo" y abre las otras grafías que suenan igual (ee / ea), con su propio `listen` y sus pares. Revuelto desde el inicio, confunde.
- **Estrellas en el libro** (Israel, 25-nov): escuchar la sesión completa = ⭐⭐⭐ siempre (`markReto('deep-breath', 3)`).

## 5. Cómo se generan
Escribir el guion en `periplo-deep-breath.js` → `cd scripts && node update-voice-map.mjs` (genera guía y palabras, cachea en Storage). Ambientes: loops de ElevenLabs Sound Effects en `sounds/ambiente-*.mp3`.
