# Leemos

> Aprobado por Israel el 8-dic-2026. Juego de clase en vivo, fuera del plan: no usa casillas ni `bookSlots`. Sala por código en Firebase, como *¿Qué te conté?*. Reemplaza los artifacts de lectura que se hacían a mano en Claude web.

Archivo: `leemos.html` (host; `?lectura=<id>` preescoge una) · alumnos: `leemos.html?student=true` (desde el libro, 🎮 Juegos de la clase, con `&book=1`) · biblioteca: `lecturas-bancos.js` (**no se edita a mano**: sale de `lecturas/**.md` con `node scripts/lecturas-banco.mjs`).

## 1. Qué entrena

Leer en voz alta un texto real (no de vocabulario cerrado) y, el que escucha, **contar de qué trató** sin haberlo visto. Al final, opinar y defender una postura con los hot takes. Es la "biblioteca libre" (ver memoria *Lectura = dos cosas*): textos interesantes de la ciudad de la ruta o de cualquier tema; no es la casilla de `lectura.html`.

## 2. Cómo se juega

- **Host** (Israel, en su compu): escoge la lectura de la biblioteca (por ciudad), crea la sala y pasa el código. En el lobby puede cambiar de lectura. **▶ Empezar** reparte los turnos.
- **La rueda** (se fija al empezar, por orden de entrada): la parte *i* la **lee** `order[i]` y la **cuenta** el siguiente. Con 2: A lee y B cuenta; luego B lee y A cuenta. Con 3+: A→B, B→C, C→A; los demás escuchan. **Con un solo alumno, el profe es el segundo** (`HOST` en la rueda): el alumno lee la 1 y el profe la cuenta; la 2 la lee el profe. Si entra alguien a media lectura, el host ve *🔄 repartir turnos otra vez*.
- **Cada parte = una sección del texto** (`## 1. …` del .md: una idea completa). Tres fases:
  1. 📖 **read** · solo el lector ve la parte (con glosario) y la lee en voz alta; el que cuenta ve *Listen!*. El lector toca **✅ Ya lo leí** (o el host *Ya lo leyó*).
  2. 🗣️ **tell** · el que cuenta ve *Your turn! What was it about?*; el lector sigue viendo su texto para ayudarle. Host: *🔁 Leer otra vez* · *📄 Mostrar a todos*.
  3. 📄 **text** · todos ven la parte. Host: *Siguiente parte ▶*.
  Si el profe es quien cuenta, su pantalla tapa el texto en read/tell (con *👀 Ver el texto (solo tú)*).
- **Glosario:** las palabras del `## Vocabulary` salen marcadas (también en el título de la parte); al tocarlas sale una hoja abajo con la palabra, el español y la definición en inglés simple. Se marca la raíz (*marinate* pinta *marinating*).
- **🔥 Hot takes** (los Opinion Statements): uno por uno, el host avanza. Cada quien vota **👍 Agree / 👎 Disagree** en su cel (puede cambiar); al votar ve cómo votó cada uno, por nombre. El host ve los votos en vivo (y vota si está en la rueda). Los que terminan en **?** (la pregunta personal) no se votan: se platican.
- **Fin:** a todos les queda la lectura completa en el cel. *📚 Otra lectura* regresa al lobby.
- **Sin puntos ni marcador.**

Encabezado, pantalla de instrucciones, safe area, tema claro/oscuro y modo alumno según el CLAUDE.md.

## 3. El banco (la biblioteca)

Una lectura = un `.md` en `lecturas/<ciudad>/<tema>.md` (la carpeta da la ciudad; `lecturas/_molde.md` es Route 66). El molde:

```
# Título
## 1. … (de 6 a 8 secciones numeradas; la última, "A Final Thought")
## Opinion Statements: Agree or Disagree?   → 1. … 8. (el 8 es una pregunta personal)
## Vocabulary                               → - **word:** definición en inglés fácil — *español*
## Sources                                  → no sale en clase
```

`scripts/lecturas-banco.mjs` lo convierte a `window.LECTURAS_BANCOS = { readings: [{ id, city, title, sections: [{ h, body }], statements, vocab: [{ word, def, es }] }] }` y avisa si una palabra del glosario no está en el texto o no trae español.

## 4. Reglas para armar contenido

- Las lecturas nuevas las arma **Gemini** con `node scripts/lecturas.mjs "<Ciudad>" "<tema>: <de qué trata>"` (investiga con fuentes, redacta en el molde, revisión mecánica de números y nombres). Al terminar, el script regenera `lecturas-bancos.js` solo. Claude lee la lectura completa antes de subirla.
- Texto real, **sin vocabulario cerrado**. Cada sección = una idea que se pueda contar en 2–3 frases.
- **Glosario:** 10–14 palabras, las que no son tan comunes o que vale la pena aprender en esa lectura; cada una tiene que salir en el texto (en alguna forma) y traer su español de México.
- **Hot takes:** 8, cortos y con pleito; uno conecta con México; el 8 es una pregunta personal.
- Después de editar un `.md` a mano: `node scripts/lecturas-banco.mjs`.
