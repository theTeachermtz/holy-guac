# Wordcascade

`wordcascade.html` · en uso (A1 semana 1, Río Bravo) · juego viejo; el plan nuevo lo usa con bancos por script

Caen palabras una por una y abajo hay de 2 a 6 corrientes con nombre: arrastras cada palabra a la suya. Acierto = puntos y ves la traducción; fallar o dejarla escapar quita una vida (3). El río va por tramos y cada tramo es más rápido. El progreso (tramos completados) se guarda en el navegador por banco (`wc_prog_<id>`); desde el libro, en la cuenta del alumno (`retos[casilla].ckpt`).

**Libro y estrellas** (25-nov): conectado a `periplo-book-progress.js`. Terminar el último tramo obligatorio = **reto** (postal). Error = soltarla en otra corriente o dejarla escapar. Río completo = ⭐⭐ limpio / ⭐; con el tramo de oído (lo opcional) = ⭐⭐⭐ limpio / ⭐⭐. Sin `audioTramo` no hay opcional: el río completo ya es todo. El tramo 1 arranca intento nuevo. Regla común en `motores/README.md`.

## 1. Qué entrena
Peldaño 3 · Frase (clasificar rápido a qué grupo pertenece).

## 2. Modos
Uno solo. `?id=<banco>` (obligatorio). `content.direction`: `'en'` (default, cae el inglés y revela el español) o `'es'` (al revés).

**Copia de Holy Guac** (`es/wordcascade.html`, 9-dic-2026): banco en `es/hg-bancos.js` (no Firestore), voz de Israel en español, interfaz en inglés, sin libro ni estrellas. Reglas en `docs/espanol.md` § Holy Guac. Un cambio aquí no pasa solo a la copia.

## 3. El banco
Doc `DUAL_WORD`: `content.categories [{ name, items: [{ en, es, emoji?, say? }] }]` (2 a 6 corrientes; 6 se acomodan 3 + 3 en el cel, 5 salen 3 + 2), `content.direction?`, `content.audioTramo?` = largo del tramo opcional de oído (ej. 12; sin él no hay), `content.audioLang?` = `'es'` para que en el tramo de oído la caja diga el español (clon de Israel) en vez del inglés, `content.tandas?` = cuántas palabras caen en cada tramo, ya sumando todas las corrientes. Sin `tandas`: 4 × 12 = 48 turnos (los bancos viejos). Las palabras se reparten parejo entre corrientes y se reciclan si faltan.

**Frases largas** (25-nov-2026): la tarjeta que cae crece hasta el 88% del ancho (tope 520px) y ahí parte en renglones; antes iba en una línea y se salía de la pantalla.

**Si se escapa** (cae hasta abajo): pierde vida y sale en rojo, como al acertar, la palabra con su traducción y "Iba en <corriente>"; suena el inglés y luego cae la siguiente.

**Voz (EST9):** si cae inglés, lo dice al caer; si cae español, al acertar dice el inglés (nunca el español).

**Tramo opcional de oído** (`content.audioTramo`): al terminar el río aparece "🎧 Opcional · tramo de oído". Caen las mismas palabras pero como cajita 🔊 sin texto. Tocar y sostener la caja la detiene y suena; para oírla otra vez, soltarla y volver a tocarla. Al acertar sale la palabra con su traducción. No cuenta para terminar el río.

**Oído en español** (`audioLang: 'es'`, Israel 22-nov): para los contrastes de gramática, donde las corrientes ya traen el inglés (*THEY CAN*) y lo que falta es el verbo. La caja dice el español sin sujeto (*Pueden nadar*, *Nadaremos*) con el clon de Israel; al acertar sale solo el inglés (*They can swim*: el español ya lo oyó; Israel, 24-nov) y suena (EST9). `update-voice-map.mjs` genera ese español (`items[].es`) solo en los bancos que lo piden. Primero: "Puedo / -ré" (A1-1-2-1).

## 4. Reglas para armar contenido
- **Una palabra solo puede caber en UNA corriente.** Si cabe en dos, las dos cajas serían correctas y el juego la marca mal. Ej. "por verbo" en A1 S1: work va con drive y con go → fuera.
- **Plan nuevo: tramos cortos que crecen,** `tandas: [6, 8, 12]` (26 turnos) + `audioTramo: 12`. El vocab de una semana es chico; no necesita 48 oportunidades.
- Lo que cae debe estar en el voice map: `scripts/update-voice-map.mjs` junta `categories[].items[].en` de los bancos en casillas.
- Lo que cae es corto (palabra o bloque: *the door*, *a video*), igual que los letreros de Carriles.
- **Contraste de gramática** (ej. can vs will): las corrientes son sujeto + auxiliar (*They can*, *We will*) y cae el verbo conjugado en español, **sin sujeto** (*Pueden nadar*, *Nadaremos*). La caja es la pista para decir la frase completa en voz alta. **Sin You:** *pueden / puede / -rá* también son ustedes / usted y caerían en dos cajas; por eso We, He/She/It y They. Todos los verbos van en todas las corrientes, para que no adivine por el verbo.
- **Corrientes de forma con frases variadas**
- **Sujeto + to be con You aparte** (A1-5-1-5, Israel 2-dic): cajas *I'm · He's/She's · We're · They're/You're · You're*. *Están* (ellos o ustedes) va en They're/You're; *estás / eres / traes* (tú) en You're solito. Oído en español (`audioLang: 'es'`): en inglés *You're…* cabría en dos cajas. (A1-3-7-1, 29-nov-2026, Israel): el nombre de la caja es solo sujeto + forma, **sin verbo de ejemplo**: *He/She… · He/She doesn't… · Does he/she…? · I/You… · We/They…*. Con *She works / She doesn't work* y frases de *el abogado* o *trabajamos* el alumno se confundía. Si una caja junta mucho, se parte (hasta 6). Cae el español sin pronombre: la 3ª persona siempre con sujeto con nombre (*El chef…*), y yo/tú/nosotros por la conjugación; en We/They, ellos con sujeto (*Mis papás lavan*) porque *-an* a secas también es ustedes.

- **Contraste de tiempos** (23-nov, suelta de Virgilio): corrientes *Present · Past · Future* y cae una frase corta en español (*Empujé el trineo*); el alumno la dice en inglés en voz alta antes de soltarla (Israel lo pide en clase). Cada verbo va en las tres corrientes. **Sin "nosotros" con verbos en -ar:** *entrenamos* es presente y pasado y cabría en dos cajas. Sujetos: yo, ellos o uno explícito (*Mi coach*, *Joan*).
- **Por sonido de la -ed** (23-nov, diagnóstico de Elizabeth): corrientes */t/ · /d/ · /ɪd/*, cae el verbo en pasado en inglés (`direction: 'en'`) y revela el español en 1ª persona (*worked · trabajé*). Ojo: la voz lo dice al caer, así que mide oído además de saber la regla. Solo verbos de sonido seguro (nada que dude entre dos).
- **Siempre vs ahora** (A1-5-5-3, Israel 12-dic): corrientes *Siempre · Now / today* (sin verbo de ejemplo en la caja). La frase de ahora cae **sin "ahorita" ni "hoy"**: el alumno se guía por el verbo (*Estoy trabajando*, *El ingeniero trae puesta una gorra*), no por la palabra de tiempo. Para la ropa, *trae puesta(s)* o *está usando*; *trae* a secas no basta.
- **Pasado vs present perfect** (mismo diagnóstico): corrientes *Past simple · Present perfect*; la pista de tiempo del español (*el año pasado* / *dos veces*, *ya*, *nunca*, *desde*) deja una sola caja.
- **Frecuencias** (A1-2-5-1, 25-nov-2026): corrientes *always · usually · sometimes · never*, cae la frase en español sin pronombre (*Nunca como carne*). **El tramo de oído va en inglés** (`audioLang: 'en'`, Israel): se oye *I never eat meat* y se suelta en su corriente. Oído en español (`audioLang: 'es'`) solo en los contrastes de sujeto + auxiliar (2-1, 7-1 de la semana 1) y el *do o do* (A1-2-4-5), que Israel revisó y están bien.
- **Uno o varios** (A1-4-0-2, 30-nov-2026, Israel; reemplazó a un Carriles *is o are* que no le gustó): corrientes *There is · There are*, cae la cosa en inglés (`direction: 'en'`) con su artículo o número (*a banana · five bananas · some keys*) y revela el español. **Excepción al vocabulario cerrado aprobada por Israel:** el alumno no necesita saber qué significa, solo ver si es uno o varios; por eso frutas y cosas que en español se dicen casi igual (banana, tomato, piano, radio) más la casa de la semana. Singular siempre con *a/an*; plural con número o *some* y -s regular; nada de incontables, plurales irregulares ni singulares en -s. **Emoji doble en el plural** (🍌🍌): cuadra con lo que dice la tarjeta; el tramo de oído (🔊, sin emoji) sí mide la -s. **La voz dice la frase completa** (Israel, 30-nov): cada ítem trae `say: "There is a banana"`; al acertar o al escaparse suena `say`; al caer y en el tramo de oído suena solo la cosa (*a banana*), para no regalar la caja. `update-voice-map.mjs` genera también los `say`.
- **Sueltas (👥 Alumnos):** `update-voice-map.mjs` ya junta `items[].en` (y `items[].es` con `audioLang: 'es'`) también de los bancos sueltos.

## 5. Cómo se generan los bancos
Por script, ej. `scripts/_a1-s1-wordcascade.mjs` (5 verbos sin cruces: swim, cook, speak, open, play → 17 sustantivos) `scripts/_alumnos-elizabeth-diagnostico.mjs` (presente simple/continuo · -ed · pasado vs present perfect) `scripts/_a1-s1-wordcascade-will.mjs` (can vs will, 6 corrientes × 11 verbos, `tandas: [6, 12, 12]` = 5 por corriente) y `scripts/_a1-s1-wordcascade-centro.mjs` (El Centro 7-1, corrientes elegidas por Israel: She can · He can't · It won't · They can · They will · They won't; cada forma cabe en una sola caja porque no hay She can't ni He will; *It* con verbos de persona se deja, Israel: no hay lío). Los bancos viejos: `dashboard-wc.html` (taxonomía vieja).
