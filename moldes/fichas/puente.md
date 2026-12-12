# El Puente

`puente.html` · construido el 11-dic-2026, **falta que Israel lo pruebe** · escena y bot de `party3d/puente.js` (El Puente de Party, en modo `bare`)

Arriba sale una frase en español. Tu monito cruza el río saltando de piedra en piedra: cada fila trae la palabra que sigue en inglés y **2 trampas**. Si pisas una trampa, la piedra se hunde, caes al agua y regresas a tu última piedra. Juegas **1 contra 1** con 🐼 Marco, cada quien en su río.

**La vista (Israel, 11-dic):** en la frase 1, durante la lectura, la cámara enseña **los dos carriles** (se ve que es carrera); luego viaja a **tu carril** y **ya estando ahí** empieza el 3-2-1 (antes el conteo pasaba en la vista de los dos y el viaje se comía el arranque); se queda en tu carril y ya no ves el río de Marco ni sus piedras (los carriles van separados), así las palabras se ven grandes. Cómo va Marco sale abajo como **barra de carrera** (tú y Marco, con 💦 cuando cae y 🏁 cuando llega).

**El agua (Israel, 11-dic):** tiburones que cruzan el río por los huecos entre filas, cocodrilos flotando a los lados que a ratos abren la boca, y si caes sale un cocodrilo a morder (de juego, sin miedo). Al final de cada río, **gradas flotantes**: dos chicas a los lados y una **grande atrás de la meta** (3 filas, de frente a ti; al llegar ya no se ve el agua vacía). La gente se mueve tranquila y, cuando te faltan 2 piedras o llegas primero, brinca y levanta los brazos. **Si llegas 2º, te abuchean** (de juego): brazos abajo sacudiéndolos, niegan con la cabeza, salen 👎 y suena un "buuu".

**Pausa:** con la hoja de Pausa abierta todo se congela: la lectura, el 3-2-1, el regreso entre frases, los saltos, Marco, los animales y las gradas (reloj del loop, `pwait` en `party3d/puente.js`; en Party sigue con setTimeout).

**Sonidos** (canal de ambiente: se apagan con el switch de la Pausa): 3-2-1 y ¡YA!, salto, piedra correcta, chapuzón, mordida del cocodrilo, Marco llegó, porras al cruzar primero, abucheo si llegas 2º. Viven en `party3d/sfx.js` (los mismos en la casilla, en Party y en el laboratorio): WebAudio, salvo el **abucheo, que es de ElevenLabs** (`sounds/puente-boo.mp3`, Israel, 11-dic; hecho con `scripts/sfx-eleven.mjs`; si no baja, suena el sintetizado).

**Party = casilla (Israel, 11-dic):** en Party El Puente se ve y suena igual: carriles separados con la vista de todos en la frase 1 y luego solo el tuyo, barra de carrera abajo (en relevos, `Tú + 🦄`), gradas a los dos lados de cada río, el abucheo si tu carril no llega 1º (o no alcanza a cruzar) y la frase en inglés con voz al final. Lo único solo de la casilla: la **Pausa** y el **sin prisa**.

**Sin prisa:** la frase se acaba cuando **tú** cruzas. Si Marco llega antes, solo se queda con el primer lugar de esa frase; a ti nadie te corta (en Party, al llegar el primero los demás tenían 2.6 s).

## 1. Qué entrena
Peldaño 4 · Producción guiada: arma la frase con piezas, como Holy Cow, pero palabra por palabra y con trampas (es un poco más difícil). **Para qué casillas:** a veces en lugar de **Holy Cow**, para darle respiro (Israel, 11-dic). Lee el mismo banco, así que no hay que producir nada.

**Casillas donde está:** A1 semana 1 (Laredo) · 1.4 Museo de la República del Río Grande · **casilla 24**, Revueltas (`A1-1-4-2`, antes Holy Cow; banco Holy Cow · Revueltas, 17 frases). El río aparece por primera vez ahí (Israel, 11-dic). Ese Holy Cow pasó a la casilla 25 con el banco de Darts "Responde sí / no" (`motores/holycow.md` § 2), para no tener dos Darts en la misma parada. **A1 S5–S11 (Afinación, Israel 11-dic):** uno por semana, en la **parada 3 · Revueltas** (S5–S10 la 3-2, S11 la 3-1), en lugar de su Holy Cow y con el mismo banco; Holy Cow se queda en las paradas 5 y 6. No va en la parada 5 porque en S6 es *he/him* y aquí la trampa nunca es otro sujeto. S2–S4 no lo llevan.

## 2. Partida
- **8 frases** (`PLAY`), al azar del banco pero **en su orden** (de corta a larga, como Holy Cow); `play` del banco puede bajarlo.
- Cada frase: 2.5 s para leer + 3, 2, 1 + lo que tardes en cruzar. Al cruzar suena la frase en inglés.
- **Trampas** (se arman en `puente.html`, `toItem`), 2 por piedra, en este orden:
  1. la **contraria** del auxiliar (*can ↔ can't / will*, *will ↔ won't / can*, *do / does / don't*, *is / are*…);
  2. una palabra que va **más adelante** en la misma frase (la trampa clásica: ordenar);
  3. una palabra de **otra frase del banco** (vocabulario cerrado).
  - **Nunca** un sujeto o posesivo de otra frase (*he, she, my…*): el español no siempre dice quién (*Puede manejar* = he / she / you).
  - Lo que también vale por otro orden correcto del banco (*On Monday we will…*) no sale de trampa.
- Las piedras van en minúscula, salvo *I* y los nombres propios (los que en el banco van con mayúscula a media frase: *Monday, French*). El punto y el signo final no van en piedra.
- Bot: `BOT_LEVELS` en `party3d/puente.js` (normal = 1.6 s por piedra, 76 % de acierto). `?bot=easy|normal|hard` para afinar.
- En la pantalla final: quién ganó más frases, las estrellas y las frases de hoy (toca para oír); en las que caíste, con ❗.

**Reto (libro) = cruzar todas las frases.** No depende de ganarle a Marco.

**Estrellas (aprobadas por Israel, 11-dic):** por cuántas veces caíste al agua en toda la partida: 0–2 ⭐⭐⭐ · 3–5 ⭐⭐ · más ⭐ (`starsOf` en `puente.html`). Son ~45 piedras por partida, por eso no se pide cero.

**Pantallas:** instrucciones al abrir; pantalla final con **🏠 Volver al portal** (salvo en el link suelto de alumno, `?student=true` fuera del libro, que dice cerrar la pestaña). Un solo nivel: no hay pantalla de en medio.

Parámetros: `?id=` banco · `?bot=` · `?from=book&slot=` desde el libro · `?student=true`. Sin `?id` abre un ejemplo (no es de ninguna semana).

## 3. El banco
El de Holy Cow: doc `HOLYCOW`, `phrases [{ es, en: [canónica, ...otros órdenes] }]` (`motores/holycow.md` § 3). La canónica (`en[0]`) es la que se cruza; los otros órdenes solo sirven para no ponerlos de trampa. En `GAMES` (`periplo-book-content.js`) va con `bank: 'HOLYCOW'`.

## 4. Reglas para armar contenido
Las de Holy Cow (§ 4 de `motores/holycow.md`). Además:
- Frases de hasta ~10 palabras (la más larga de Revueltas tiene 10): más largas, el río se hace muy largo en el cel.
- Como el banco es compartido, un banco de Holy Cow sirve para las dos casillas sin cambios.

## 5. Cómo se generan los bancos
No se generan: la casilla que pase a El Puente usa el banco HOLYCOW que ya tiene. Para cambiar una casilla basta con cambiar `game` en `bookSlots` (como `scripts/_a1-s1-puente-casilla24.mjs`).
