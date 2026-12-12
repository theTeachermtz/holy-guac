# Mini review

> Aprobado por Israel el 7-dic-2026 (cinta 📡 Al aire, Austin lunes, casilla 1). Clase en vivo, fuera del plan: no usa bancos ni `bookSlots`. Lo ve el grupo; lo lee el teacher.

Archivo: `mini-review.html` · guiones: `mini-review-guiones.js` (llave `<mod>-<week>`) · URL: `mini-review.html?id=A1-3`. En el hub: 📡 Al aire → semana → día.

## 1. Qué es

Toda la semana en **8 minutos**, como un reel en vivo: Israel habla y da clic; en pantalla salen diagramas con el mismo lenguaje visual de los reels (azul marino de puntitos, Anton + JetBrains Mono, naranja = inglés, verde = español, rojo tachado = lo que no va). Una lámina por parada: lo esencial de cada Yostin explica. Cierra con "¿Preguntas? → ¡A jugar!": no se abren preguntas, lo que no salió sale jugando.

## 2. Cómo se usa

- **Dos ventanas.** El show (`?id=…`) es lo que se comparte. **📜 Abrir guion** (arriba a la derecha; se esconde si no mueves el mouse) abre la ventana del guion (`&guion=1`), que **no** se comparte: el renglón que toca leer en grande, el que sigue en chico, la miniatura de lo que ven, la lista de láminas y el reloj. Las dos se mueven juntas (BroadcastChannel + localStorage).
- **→ / Espacio / clic en el show** = siguiente · **←** = atrás · en la lista del guion se brinca a una lámina.
- **Reloj para que el teacher no se extienda** (Israel: "hablo un chingo"): arranca con el primer Siguiente. Arriba, el de la lámina y el de todo el review; verde → naranja al 80 % → rojo parpadeando al pasarse, con letrero "🤐 Ya. Lee la que sigue y pásale". Si va más de 10 s atrás del plan acumulado: "🐢 Vas N atrasado". Al pasar los 8 min: "⏰ Se acabó el review. ¡A jugar!".
- Al abrir el show arranca de cero; el guion se une a donde va.
- **Cambio de tema:** cuando cambia el letrero de la esquina (el `tag`), destella una vez en amarillo: es la señal para el teacher de que empieza otro tema.

## 3. El guion

```js
R['A1-3'] = { title, sub, slides: [
  { name: 'La -s', tag: 'PARADA 0 · 🏛️ CAPITOLIO · LA -S', secs: 60,
    html: `…diagrama…`, say: ['clic 0', 'clic 1', …] } ] }
```

Cada renglón de `say` es un clic. En el `html`, un elemento con `data-b="n"` aparece en el clic n (`data-fx`: pop · up · drop · slam · fade · strike); `data-glow="n"` hace brillar una letra en el clic n; `data-out="n"` la tacha (la -s que se va a doesn't). Ayudantes al principio del archivo: `en()` naranja, `es()` verde, `no()` rojo tachado, `arr()` flecha, `S()` la letra que importa, `mono()` etiqueta.

## 4. Reglas para armar un guion

- **Una lámina por parada** con gramática nueva (sus Yostin explica), más portada, "toda la semana en una persona" y el cierre. Suma de `secs` = 480.
- **Los verbos de la semana** van en su propia lámina **antes** de la gramática de la parada 0 (ahí se aprenden): verbo en naranja y su significado en verde abajo. **Las cosas de la semana** (los complementos de `vocab.verbs` de la cinta, verbo + lista) cierran la parada 1, antes de los negativos.
- **Nada aparece de golpe:** en un par español → inglés, primero sale el verde y en el clic siguiente baja la traducción (`drop`).
- El guion es **lo que dice Yostin**, condensado: mismos ejemplos y mismas palabras de la semana (vocab cerrado), sin abrir temas nuevos. Frases cortas, para leerse como reel.
- Cada lámina parte de lo que ya saben y llega a lo nuevo (she works → she doesn't work → Does she work? → Where does she work?).
- Los errores típicos van en rojo tachado (los de `confusions` de la lección).
- Guiones nuevos: Israel dice la semana y Claude lo arma con las lecciones de `periplo-yostin-a1.js`.
