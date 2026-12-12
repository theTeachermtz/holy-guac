# Yostin se equivoca

> Diseñado con Israel el 3-dic-2026. Nació porque había **demasiados darts seguidos** (Laredo traía 7) y todos se sentían igual: leer la frase y reescribirla con *don't*. Es producción guiada como darts, pero lo que te dice qué escribir es una situación (la tarjeta), no una consigna. Construido el 3-dic, a prueba. Estreno: A1-1-3-4.

Archivo: `yostin-se-equivoca.html` · juego `equivoca` · banco `EQUIVOCA`.

## 1. Qué entrena

Negar y afirmar en la misma jugada, con la forma de la semana. El alumno corrige a Yostin: dice **lo que no es** y **lo que sí es**. Sirve en todo el temario: *can't / can*, *won't / will*, *don't / do*, *doesn't*, *isn't*, *didn't*, comparativos…

## 2. Cómo se juega

- Con el teclado abierto, la vista se centra en las dos cajas de respuesta (4-dic).
- Arriba va lo que dice Yostin; abajo, la **tarjeta** de alguien (Brayan, tus planes, unos vecinos…): 5 renglones, cada uno con un emoji, **❌ lo que no** y **✅ lo que sí**, en español.
- Yostin dice algo mal (en inglés, con audio): *"Brayan can play tennis, ¿verdad?"*. En su burbuja hay dos botones: **🔊 Escuchar** y **🐢 Lento** (rate 0.7). Israel lo pidió el 4-dic porque lo dice muy rápido.
- El alumno escribe **dos frases**, cada una en su renglón: ❌ *He can't play tennis.* · ✅ *He can play soccer.* Las cajas llevan la consigna de la tarjeta (`ask`): *❌ Lo que Brayan no puede · ✅ Lo que sí puede*, *❌ Lo que no vas a hacer · ✅ Lo que sí vas a hacer*.
- **Corregir ✓** revisa las dos. El "No," del principio se vale y no cuenta. Si una sale bien se queda con ✅ y solo se corrige la otra.
- **Typo** (G.typoCheck): se avisa una vez por renglón y no cuesta intento.
- Lo que la lista rechaza y no es typo lo revisa **Gemini** (`judgeAnswer`, kind `transform`, el mismo árbitro de Darts).
- **2 intentos por ronda.** Al segundo fallo Yostin enseña las dos frases y esa ronda **regresa al final**, una sola vez.
- **💡 Pista:** pone cómo empieza cada frase (*He can't …*). La ronda ya no cuenta como limpia.
- **10 rondas** por casilla (2 tarjetas de 5). Estrellas: rondas limpias (a la primera y sin pista) sobre el total, con `pctStars`.
- Reporte: cuántas limpias y la lista de las que se le enseñaron, para repasar.

## 3. El banco (`EQUIVOCA`)

```js
content: { fichas: [
  { emoji: '🧑🏽', title: 'Lo que Brayan puede',
    ask: { no: 'Lo que Brayan no puede', yes: 'Lo que sí puede' },   // consigna de las cajas (sin ask: "Lo que no es / sí es")
    rows: [{ e: '🎾', no: 'jugar tenis', yes: 'jugar fútbol' }, …],          // 5 renglones
    rounds: [{ row: 0, wrong: 'Brayan can play tennis.',
               no:  ["He can't play tennis.", "Brayan can't play tennis.", …],   // aceptadas (la 1ª = la ★)
               yes: ['He can play soccer.', 'Brayan can play soccer.', …] }] }
] }
```

El script arma las aceptadas con `R(row, wrong, no, yes, { subjects, tail })` (ver `scripts/_a1-s1-equivoca-cajon.mjs`): `subjects` = con qué puede empezar (pronombre o nombre), `tail` = lo que puede ir o no al final (*on Saturday*), y `expandContractions` para *cannot / will not*.

## 4. Reglas para armar contenido

- **Cada renglón = un verbo con su ❌ y su ✅.** La corrección tiene que ser única: lo que sí es sale del mismo renglón que el error de Yostin.
- **El ❌ es negar tal cual lo que dijo Yostin** (solo cambia lo que pide la gramática: *some → any*). Nada que el alumno tenga que cambiar además de negar: si Yostin dice *There are five chairs*, el ❌ no puede ser *There aren't any chairs* (Israel, 4-dic: rompe la dinámica). La ★ va completa, con el lugar que dijo Yostin.
- **Las rondas van revueltas respecto a los renglones**, para que el alumno tenga que buscar en la tarjeta.
- **El dueño de la tarjeta cambia según la semana**, para que el sujeto sea uno que ya se vio: *you → I* (Laredo, San Antonio), *ustedes → we*, *unos vecinos → they*; *he / she* donde la semana ya los tiene (con *can* sí se vale desde Laredo; con present simple, desde Austin).
- **Cada tarjeta lleva su `ask`**, la consigna con el verbo de la frase (*no puede*, *no vas a hacer*, *no hacen*…), nunca la genérica.
- Los renglones van **en español** (el alumno produce el inglés). Lo de la tarjeta tiene que leerse desde el dueño (*prestarle dinero a Yostin*, no *prestarme*).
- Lo que dice Yostin es lo dado: el vocab que trae ya está visto. Lo nuevo de la semana conviene en el ✅ (ahí lo produce sin que se lo den).
- Vocabulario cerrado como todos (`motores/README.md`). Pasa por la misma revisión de `casilla()`.
- **Quién arma:** Claude (motor nuevo).

## 5. Pendiente

- Que Israel lo pruebe en A1-1-3-4.
- Ideas que salieron al diseñarlo, sin construir: modo *pregunta* (la entrevista: escribir la pregunta para llenar la ficha) como segundo modo de este motor.
