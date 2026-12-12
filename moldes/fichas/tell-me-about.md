# Tell me about

> Aprobado por Israel el 30-nov-2026. Juego de clase en vivo, fuera del plan: no usa casillas ni `bookSlots`. Reemplaza en espíritu a `talktime.html` (borrado el 6-dic-2026), pero se hace desde cero.

Archivo: `tell-me-about.html` (sala por código) · bancos: `tell-me-about-bancos.js`.

## 1. Qué entrena

Hablar de corrido en pasado (simple y continuo, regulares e irregulares) sobre algo que le pasó al alumno. El compañero practica **preguntar**: le salen las preguntas en español y las tiene que decir en inglés.

## 2. Cómo se juega

Tres pantallas: **host** (Israel, en su compu) y un **cel por alumno**, todos con el mismo código de sala.

1. **Entrar:** Israel abre la sala y los alumnos entran con el código y su nombre.
2. **Repartir:** a cada alumno le salen **5 títulos al azar** ("…a trip you remember"), solo el título, en lista. Escoge uno **para su compañero**. Con 2 alumnos se escogen entre ellos; con 3 o más va en rueda (A → B → C → A).
3. **Quién empieza:** desde el host, Israel tira una moneda, elige él o pasa el que se apunte.
4. **Turno del que cuenta:** en su cel le sale la tarjeta completa: tema, regulares, irregulares, combinaciones y el esqueleto (When/where → background con *was …ing* → what happened: first, then, finally → the end). Tiene un tiempo para preparar, que Israel escoge en el host (30 · 60 · 90 · 120 s; arranca en 60). Luego cuenta, sin reloj.
5. **El que pregunta:** en su cel le salen **6 preguntas en español**: las 3 de la tarjeta, en el orden de la plática (arrancar · en medio · cerrar), y 3 **comodines** iguales en todas las tarjetas para cuando el otro se atora (*¿Y luego qué pasó? · ¿Qué estabas haciendo cuando pasó? · ¿Cómo te sentiste?*). Las traduce y se las hace al final, o a media plática para guiarlo.
6. **Host:** Israel ve la tarjeta completa y las preguntas **en inglés** (para checar la traducción). Va tocando los verbos de la tarjeta que sí dijo el que cuenta y apunta errores en un toque. Al terminar el turno sale la lista para la corrección en voz alta.
7. **Siguiente turno / siguiente ronda:** cambian de papel. En cada ronda nueva, cada alumno recibe 5 títulos nuevos: las tarjetas ya usadas no vuelven, y se prefieren las que aún no ha visto nadie.

**Sin puntos ni marcador.** Pura plática; si acaso se califican en voz alta.

Encabezado, pantalla de instrucciones, safe area, tema claro/oscuro y modo alumno según el CLAUDE.md.

## 3. El banco

Un banco = un mazo de tarjetas en `tell-me-about-bancos.js`. Israel escoge el mazo al abrir la sala y, si quiere, apaga las tarjetas marcadas como **familia** (`family: true`) para que no entren al reparto. Cada tarjeta:

```js
{ id, title: '…a trip you remember',
  regular: ['traveled', …], irregular: ['drove', …],
  combos: ['got lost', …, 'was driving when…'],
  family: false,   // true si habla de papás, hermanos, pareja o hijos
  followUps: [{ es: '¿Cuál fue el mejor momento?', en: 'What was the best moment?' }, …] }   // exactamente 3
```

Primer mazo: **Pasados · 20 tarjetas** (las 10 de la clase del 27-nov + 10 nuevas).

## 4. Reglas para armar contenido

- Cada tarjeta: 5 regulares, 5 irregulares, 3–4 combinaciones (al menos una con *was …ing when…*) y **3 preguntas de seguimiento** en orden (arrancar · en medio · cerrar), en español natural con su inglés de referencia. Los 3 comodines son del motor, no de la tarjeta.
- El título empieza con "…" y completa *Tell me about a time…* o *Tell me about…*.
- Temas abiertos y cotidianos, para que cualquier alumno tenga algo que contar. Las que tocan papás, hermanos, pareja o hijos llevan `family: true`: hay alumnos que no tocan esos temas (Herminio, Israel CDMX) y el host las apaga cuando están en la sala.
- Mazos nuevos: Israel dice el tema o la gramática y Claude arma el mazo. Él no los escribe a mano.
- Un mazo necesita mínimo 10 tarjetas por alumno en la sala para que nunca se repitan opciones en dos rondas.
