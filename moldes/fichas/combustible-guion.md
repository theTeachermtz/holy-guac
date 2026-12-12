# Combustible — guion completo (24 rondas)

> Guion listo para programar: cada línea, cada ítem, cada opción incorrecta y cada maldad.
> Contenido base de cada capítulo = `STARTER.basic` en `periplo-cinta.js`.
> `{nombre}` = nombre del alumno.

---

## 1. Personajes

**Brayan** (así, mal escrito). Quién es, dónde vive y cómo habla: ver `agenda/personajes.md` (fuente única). Dice que vive en el gabacho, pero es mentira: vive en Tijuana.

| Cara | Cuándo |
|---|---|
| 😏 | burlón — default, entradas, maldades |
| 😲 | sorprendido — cuando le sabes más de lo que esperaba |
| 😤 | picado — cuando le arruinas la maldad o te repasa de mala gana |
| 🫡 | respeto — a partir del capítulo 6 y en ronda limpia |
| 👋 | despedida |

**Las víctimas:** Doña Cuca (la principal: cap. 1, 4, 7 y 8) · Doña Lencha, siempre tendiendo ropa (cap. 2 y 6) · Don Goyo, el dormilón (cap. 3) · Doña Toña, la de la tiendita (cap. 5).

**Regla de tono:** la carrilla va contra la situación, contra el inglés o contra Brayan mismo. Nunca contra el alumno.

**La palabra "combustible" es solo nuestra.** El alumno nunca la ve: su página se llama Inicio.

**Presentación** (lo primero que ve un alumno nuevo, antes de su página de inicio):
1. 😏 "¿Qué onda? **Bienvenido a Periplo.** ¿Apoco quieres aprender inglés?"
2. 😏 "¿Seguro que esto es pa' ti? Yo sí sé, eh. Vivo en el gabacho 🇺🇸."
3. 😏 "Me llamo Brayan. Así, con la A. No me preguntes por qué."
4. 😏 "Te voy a enseñar lo más básico: 8 temas, de 3 rondas cada uno. A ver si aguantas."
5. 😏 "Dale a **Continuar** y te enseño dónde vamos a estar."

**Tutorial** (la primera vez que vuelve a Inicio tras la ronda 1; Brayan señala cada cosa y el alumno da Continuar):
1. Botón verde: 😏 "Este **botón verde** te lleva a lo que sigue. ¿No sabes qué hacer? Dale aquí."
2. Puntito amarillo: 😏 "El **puntito amarillo** que parpadea es donde vas."
3. Puntito verde: 🫡 "Los **verdes** ya los hiciste. Si quieres repetir una ronda, le picas."
4. Contador: 😏 "Aquí ves cuántas llevas de las 24 rondas."
5. Pestaña Libreta: 😏 "¿La tabla que te enseñé? Se guardó en tu **Libreta**."
6. Primera tabla: 😏 "Aquí está. Le picas y se abre, cuando quieras. Las del candadito te las ganas jugando."
7. Pestaña Más: 😏 "Y en **Más** está lo demás."
8. Modo oscuro: 😏 "Si te arde la vista, aquí le pones **modo oscuro**."
9. Hablar con Israel: 🫡 "Y si de plano te atoras, aquí le escribes al teacher."
10. Botón verde: 😏 "Ya estuvo, {nombre}. Cuando quieras, dale al **verde** y seguimos."

---

## 2. Cómo funciona cada capítulo

### Ronda 1 · Te enseña

```
Gancho (un dato que sorprende)
   ↓
Reto (contestas todo, bloqueas y se califica al final)
   ├─ LIMPIO (0 errores) → "pura chiripa" → Confirmación (3–4 ítems) → Tabla → Adelanto
   └─ CON ERRORES        → Corrige lo que fallaste → Tabla → Reintento → Adelanto
```

- **Reto:** máximo 8 pares o ítems. Sin correcciones mientras contestas; se califica todo junto. Matching = la versión del examen de nivelación (`QMatching`).
- **Corrige lo que fallaste:** una burbuja por error, usando la confusión exacta (máximo 3; el resto lo cubre la tabla).
- **Tabla:** la ven TODOS, también el que salió limpio. Brayan dice que la copie o le tome screenshot, y además se guarda sola en su Libreta.
- **Reintento:** uno solo, con el reto completo revuelto. Si vuelve a fallar, avanza igual con una línea del pool SEGUNDO FALLO: nadie se queda atorado.

### Ronda 2 · ¿Te acuerdas? — siempre con audio

Entrada → audioQuestion → Adelanto. Corrección ítem por ítem. Lo que falla regresa al final de la ronda. Si acierta 4 seguidas al inicio, la ronda termina antes.

### Ronda 3 · El reto — con maldad

Entrada → anuncia la maldad → juego → final de la maldad → cierre del capítulo.

| Errores | Final |
|---|---|
| 0–1 | **Salvada** |
| 2–3 | **A medias** |
| 4+ | **Completa** (puro chiste; Brayan te invita a repetir) |

**Dos formatos de ronda 3:**

- **Lluvia de objetos (cap. 1, 4, 6 y 7).** Arriba, la frase con el hueco (y su imagen si lleva). Abajo, las 4 opciones vuelan por la pantalla malabareándose sin parar, sin límite de tiempo, a velocidad lenta, hasta que el alumno aplasta una.
  - **Correcta:** palomita y la palabra se revela en el hueco de la frase. Siguiente ítem.
  - **Incorrecta:** pierde una vida, sale el tip de esa confusión sin detener el juego, y esa opción desaparece: ahora vuelan 3. El ítem sigue hasta que aplaste la buena.
  - **4 vidas**, y cada una perdida es un objeto que cae sobre la víctima. A 0 vidas la maldad queda completa, pero la ronda sigue hasta el final.
- **Normal (cap. 2, 3, 5 y 8).** Cada fallo muestra la respuesta, sale el tip y suma una unidad al medidor. El ítem regresa al final.

### "¿Practicaste?" (rondas 2 y 3)

- **Pasaron menos de 6 horas desde su última ronda:** no pregunta. Sale una línea de OTRA VEZ y va directo al reto.
- **Pasaron 6 horas o más:** pregunta PRACTICASTE, con botones **Sí** y **No 😅**. Con No: línea NO → repaso del capítulo → AHORA SÍ.
- **Repetir una ronda ya terminada:** sin diálogo, directo al juego.

### Cómo se elige el tip cuando fallas

Se compara lo correcto contra **lo que el alumno eligió**.

1. Si esa opción tiene una confusión asignada (`[id]`), sale el tip de esa confusión (sección 4).
2. Si no tiene, sale el **respaldo** del ítem, que siempre explica la respuesta correcta: `La buena es **{correcta}**: {significado}.`
3. **Deletrear / ordenar:** se compara letra por letra o palabra por palabra. Si el error es el que describe el tip del ítem, sale ese tip; si no, el respaldo.

En los ítems, la respuesta correcta va en **negritas** y las incorrectas después, con su confusión entre corchetes.

---

## 3. Pools globales (al azar, sin repetir seguido)

**OTRA VEZ** (menos de 6 horas)
1. 😲 "¿Otra vez tú? ¿Tan rápido? A ver si te acuerdas."
2. 😏 "Uy, ¿ya de regreso? Va, sin calentar."
3. 😏 "No te cansas, ¿verdad? Órale."
4. 😲 "¿Tú otra vez? Bueno, a darle."

**PRACTICASTE**
1. 😏 "¿Qué onda, {nombre}? ¿Practicaste lo del otro día?"
2. 😏 "Ey, {nombre}. ¿Sí le practicaste o nomás viniste a ver?"
3. 😏 "¿Otra vez tú? A ver, ¿practicaste o qué?"
4. 😏 "{nombre}, {nombre}… ¿le echaste ganas a lo de la otra vez?"
5. 😏 "Ya llegó quien andaba buscando. ¿Practicaste?"

**SÍ · ronda 2**
1. 😏 "A ver si es cierto."
2. 😏 "Eso dicen todos. Demuéstralo."
3. 😲 "Uy, qué seguridad. Va."
4. 😏 "Ok, ok. Sin ayuda entonces."

**SÍ · ronda 3** (después va la maldad)
1. 😏 "Ah, ¿sí? Entonces vamos a ponerle sabor…"
2. 😏 "Perfecto, porque hoy traigo plan…"
3. 😏 "Qué bueno, porque hoy no vengo solo a platicar…"
4. 😏 "Va. Pero esta vez hay apuesta…"

**NO**
1. 😤 "Ash, ta' bien, te lo repaso rapidito…"
2. 😏 "Me lo imaginaba. Ponte abusado…"
3. 😤 "¿Neta? Bueno, va de nuez, pero nomás porque me caes bien…"
4. 😏 "Ni modo, a repasar. Pon atención…"

**AHORA SÍ**
1. 😏 "Ahora sí. A ver."
2. 😏 "Ya, ¿listo? Va."
3. 😏 "Ahí está. Ahora demuéstralo."

**CORRIGE** (antes de las correcciones de la ronda 1)
1. 😏 "A ver, te enseño lo que se te fue:"
2. 😏 "Nel, unas no. Fíjate:"
3. 😏 "Casi. Mira, estas se te cruzaron:"

**TABLA**
1. 😏 "Ahí te va todo. Cópialo en una libreta o tómale screenshot, pa' que no se te olvide. También te lo dejo guardado en tu Libreta."
2. 😏 "Esto es lo que tienes que traer en la cabeza. Apúntalo o tómale foto. Y te lo guardo en tu Libreta, de volada."

**REINTENTO**
1. 😏 "Ahora sí, otra vez. Te las revolví."
2. 😏 "Va de nuez, ya con todo a la mano."
3. 😏 "Otra pasada. Ya viste la tabla, no hay excusa."

**REINTENTO BIEN**
1. 😲 "¿Ves? Ya salió."
2. 😏 "Ahí está. No estaba tan difícil, ¿verdad?"
3. 😏 "Mucho mejor. Te dije."

**SEGUNDO FALLO** (avanza igual)
1. 😏 "Tranqui, esto cuesta. Te lo vuelvo a preguntar más adelante."
2. 😏 "Yo también batallé al principio… poquito. Seguimos y luego lo retomamos."
3. 😏 "No pasa nada. Ya lo viste, y aquí te lo voy a repetir hasta que salga."

**BIEN** (rondas 2 y 3, 1–3 errores)
1. 😏 "Nada mal. Unas se te fueron, pero ahí la llevas."
2. 😲 "Mmm… pensé que ibas a batallar más."
3. 😏 "Pasable. Yo lo hubiera hecho mejor, pero pasable."
4. 😏 "Ok, aprobado. De panzazo, pero aprobado."

**ÁNIMO** (rondas 2 y 3, 4+ errores)
1. 😏 "Tranqui, yo también batallé al principio… poquito."
2. 😏 "Así se aprende. Cuando quieras le damos otra vez."
3. 😏 "No pasa nada. Lo importante es que ya lo viste."

**LIBRO** (la frase de Brayan en el mapa; siempre dice qué sigue. {tema} = los pronombres, los números…)
- Primera vez: 😏 "Qué onda, {nombre}. Vamos a empezar con {tema}. Dale a **Continuar**."
- Sigue ronda 1: 😏 "¿Listo, {nombre}? Hoy toca {tema}. Dale a **Continuar**." · 😏 "Ya estuvo lo anterior, {nombre}. Ahora sigue esto: {tema}. Dale a **Continuar**."
- Sigue ronda 2: 😏 "Qué onda, {nombre}, ¿tienes tiempo para practicar {tema} de nuez? Dale a **Continuar**." · 😏 "{nombre}, ¿te acuerdas de {tema}? A ver si es cierto. Dale a **Continuar**."
- Sigue ronda 3: 😏 "Qué onda, {nombre}. Falta el reto de {tema}, y hoy traigo plan… Dale a **Continuar**." · 😏 "{nombre}, ya viste {tema}. ¿Le entras al reto? Dale a **Continuar**."
- Sin capítulo disponible: 😏 "Por ahora es todo, {nombre}. Regresa pronto por {tema}."

**ACIERTAS en maldad**
1. 😤 "¡Ash!"
2. 😤 "¡No manches!"
3. 😤 "¡Esa no se vale!"
4. 😲 "¿Cómo supiste?"
5. 😤 "¡Me lleva!"

**FALLAS en maldad**
1. 😏 "¡Jajaja, uno más!"
2. 😏 "¡Esa es mía!"
3. 😏 "¡Gracias, gracias!"
4. 😏 "¡Sigue así, sigue así!"
5. 😏 "¡Ya casi!"

---

## 4. Confusiones (un tip por confusión, se reusan entre capítulos)

**Pronombres**
| id | Tip |
|---|---|
| `he-she` | "**He** es él y **she** es ella. No te los cruces." |
| `he-she-oido` | "**She** suena 'shi' y es ella. **He** suena 'ji' y es él." |
| `we-they` | "Si tú estás incluido, es **we**. Si tú no estás, es **they**." |
| `you-we` | "**You** eres nomás tú. Tú y yo juntos somos **we**." |
| `i-you` | "**I** soy yo. **You** eres tú." |
| `it-persona` | "**It** es para cosas y animales, no para personas." |
| `uno-varios` | "Una persona es **he** o **she**. Varias son **they**." |
| `they-oido` | "**They** suena 'dei', con la lengua entre los dientes, y es ellos." |
| `we-oido` | "**We** suena 'güi' y es nosotros." |

**Frases**
| id | Tip |
|---|---|
| `how-old` | "**How are you?** es cómo estás. **How old are you?** es cuántos años tienes." |
| `name-from` | "**What's your name?** pide tu nombre. **Where are you from?** pide de dónde eres." |
| `where-what` | "**Where** pregunta dónde. **What** pregunta qué." |
| `do-work` | "**What do you do for work?** es a qué te dedicas. Se contesta con tu trabajo." |
| `old-mom` | "Te preguntan por ella, por eso contestas **She's**, no **I'm**." |
| `what-how` | "Fíjate en la primera palabra: **what**, **where** o **how**. Esa te dice de qué te preguntan." |

**Números**
| id | Tip |
|---|---|
| `teen-ty` | "**-teen** pega fuerte al final: fif-TEEN, 15. **-ty** pega al principio: FIF-ty, 50." |
| `11-12` | "**Eleven** es 11 y **twelve** es 12. Son rebeldes: no llevan -teen." |
| `12-20` | "**Twelve** es 12. **Twenty** es 20." |
| `3-13-30` | "**Three** 3, **thirteen** 13, **thirty** 30." |
| `4-14-40` | "**Four** 4, **fourteen** 14, **forty** 40. Forty no lleva u." |
| `5-15-50` | "**Five** 5, **fifteen** 15, **fifty** 50." |
| `compuesto` | "Se arman con decena + unidad: **forty-five** es 40 + 5." |

**Familia**
| id | Tip |
|---|---|
| `parents` | "**Parents** son papá y mamá juntos. No son parientes." |
| `mother-father` | "**Mother** es mamá y **father** es papá." |
| `son-daughter` | "**Son** es hijo y **daughter** es hija." |
| `brother-sister` | "**Brother** es hermano y **sister** es hermana." |
| `husband-wife` | "**Husband** es esposo y **wife** es esposa." |
| `genero` | "**She's** es mujer. **He's** es hombre." |
| `edad` | "Checa la edad: con esos años, no cuadra." |
| `plural` | "**They're** es para varios: **parents**." |

**Profesiones**
| id | Tip |
|---|---|
| `lawyer` | "**Lawyer** es abogado. Suena 'lóyer'." |
| `accountant` | "**Accountant** es contador. Viene de count, contar." |
| `nurse-doctor` | "**Nurse** es enfermera y **doctor** es doctor." |
| `chef-mechanic` | "**Chef** cocina y **mechanic** arregla carros." |
| `a-an` | "Si el oficio empieza con sonido de a, e, i, o, u, va **an**: an engineer. Si no, **a**." |
| `sin-articulo` | "En inglés no dices 'soy doctor'. Dices 'soy **un** doctor': **I'm a doctor**." |

**Días**
| id | Tip |
|---|---|
| `tue-thu` | "**Tuesday**, T-U, es martes. **Thursday**, T-H, es jueves." |
| `sat-sun` | "**Saturday** es sábado y **Sunday** es domingo." |
| `today-tomorrow` | "**Today** es hoy. **Tomorrow** es mañana, el día que sigue." |
| `weekend` | "Sábado y domingo juntos son el **weekend**." |

**La hora**
| id | Tip |
|---|---|
| `orden-hora` | "Primero la hora y luego los minutos: **seven thirty**." |
| `en-punto` | "En punto nomás dices la hora: **It's nine**." |
| `at-in` | "**At night**, pero **in the morning**, **in the afternoon** e **in the evening**." |
| `manana-tarde` | "**Morning** es la mañana y **afternoon** es la tarde." |
| `tarde-noche` | "**Afternoon** es la tarde con sol. **Evening** es cuando ya va oscureciendo." |

**Clase**
| id | Tip |
|---|---|
| `hear-me-you` | "**Can you hear me?** es '¿me oyes?'. **I can't hear you** es 'no te oigo'." |
| `repeat-understand` | "**Repeat** es repetir. **I don't understand** es 'no entiendo'." |
| `say-mean` | "**How do you say…?** cuando la sabes en español. **What does… mean?** cuando la oíste en inglés." |
| `situacion` | "Primero piensa qué te pasa: ¿no oyes, no entiendes o no sabes una palabra?" |

---

## 5. Los 8 capítulos

### Capítulo 1 · Pronombres · Doña Cuca

**Ronda 1 · matching**
- Gancho:
  1. 😏 "A ver, esto es lo más básico de lo básico: los pronombres. Sin esto no armas ni una oración."
  2. 😏 "Te doy uno gratis: **I** es yo, y siempre va en mayúscula, aunque esté a media oración. Los demás, a ver si te los sabes."
- Reto: I ↔ yo · you ↔ tú · he ↔ él · she ↔ ella · it ↔ eso · we ↔ nosotros · they ↔ ellos
  - Confusiones: he/ella y she/él `he-she` · we/ellos y they/nosotros `we-they` · you/nosotros `you-we` · I/tú y you/yo `i-you` · he o she/eso `it-persona`
- Limpio: 😲 "¿Todas? Mmm… pura chiripa. A ver, ahora escríbelas."
- Confirmación · deletrear (ves el español, ordenas letras):
  1. ellos → **they** · tip: "**They** empieza con th."
  2. ella → **she** · tip: "**She** empieza con sh."
  3. nosotros → **we**
  4. tú → **you** · tip: "**You** lleva tres letras: y-o-u."
- Tras confirmar: 😤 "Osh, sí te las sabías."
- Tabla: I yo · you tú / ustedes · he él · she ella · it eso (cosas y animales) · we nosotros · they ellos / ellas
- Adelanto: 😏 "Bueno, ya me voy. A la otra vemos si las reconoces al oírlas."

**Ronda 2 · audioQuestion** (oyes → eliges en español)
- Repaso: 😏 "I yo, you tú, he él, she ella." · 😏 "It eso, we nosotros, they ellos. Ya, no es tan difícil."
- Reto: 😏 "Ahora sin leer. Nomás oreja."
- Ítems:
  1. she → **ella** · él `he-she-oido` · ellos · yo
  2. he → **él** · ella `he-she-oido` · nosotros · tú
  3. they → **ellos** · nosotros `they-oido` · él · eso
  4. we → **nosotros** · ellos `we-oido` · tú · ella
  5. I → **yo** · tú `i-you` · él · eso
  6. you → **tú** · yo `i-you` · nosotros `you-we` · ellos
  7. it → **eso** · él `it-persona` · ella `it-persona` · yo
- Limpio: 🫡 "Tienes oído, eh. No me lo esperaba."
- Batallaste: 😏 "El oído se entrena. Escúchalos otra vez y verás."
- Adelanto: 😏 "A la otra traigo plan. Y a Doña Cuca más le vale estar lista."

**Ronda 3 · lluvia de 🧻** (frase arriba, emoji de la persona como pista)
- Repaso: 😏 "Para un hombre, **he**. Para una mujer, **she**. Para varios, **they**." · 😏 "Si tú estás incluido, **we**. Y las cosas, **it**."
- Maldad: 😏 "¿Ves la casa de Doña Cuca? Le voy a tirar un rollo de papel de baño por cada que falles. Jejeje."
- Ítems:
  1. Ana → **She** · He `he-she` · They `uno-varios` · It `it-persona`
  2. Luis → **He** · She `he-she` · We · It `it-persona`
  3. Ana y Luis → **They** · He `uno-varios` · She `uno-varios` · We `we-they`
  4. Tú y yo → **We** · They `we-they` · You `you-we` · I `you-we`
  5. Yo → **I** · You `i-you` · He · We
  6. El celular → **It** · He `it-persona` · She `it-persona` · They
  7. Tú → **You** · I `i-you` · We `you-we` · He
  8. Mi mamá y yo → **We** · They `we-they` · She `uno-varios` · I `you-we`
- Salvada: 😤 "Ash. Bueno, hoy te salvaste tú y Doña Cuca."
- A medias: 😏 "Quedó medio decorada la casa. Bonito, ¿no?"
- Completa: 😏 "¡Jajaja, quedó como momia la casa! Va, échale otra vez antes de que salga Doña Cuca."
- Cierre: 😏 "No estuvo tan mal. Practícale. La próxima te enseño a presentarte."

---

### Capítulo 2 · Frases personales · Doña Lencha

**Ronda 1 · matching (pregunta ↔ respuesta)**
- Gancho:
  1. 😏 "Ya que te sabes los pronombres, hoy te enseño a presentarte como gente."
  2. 😏 "Si alguien te dice **What's your name?**, te está preguntando cómo te llamas. Tú dices **My name is…** y tu nombre."
  3. 😏 "Las demás, a ver si las sacas. Une cada pregunta con su respuesta."
- Reto:
  - How are you? ↔ I'm good, thanks. And you?
  - What's your name? ↔ My name is Brayan.
  - Where are you from? ↔ I'm from Texas.
  - How old are you? ↔ I'm 12.
  - How old is your mom? ↔ She's 40.
  - What do you do for work? ↔ I'm a doctor.
  - Confusiones: How are you?/I'm 12 y How old are you?/I'm good `how-old` · What's your name?/I'm from Texas y Where are you from?/My name is `name-from` · How old are you?/She's 40 y How old is your mom?/I'm 12 `old-mom` · What do you do for work? con cualquier otra `do-work`
- Limpio: 😲 "¿Ya te sabías esto? Ok, ok… pero fue pura chiripa. A ver, ordena estas."
- Confirmación · ordenar la frase:
  1. you / How / are → **How are you?**
  2. your / What's / name → **What's your name?**
  3. are / from / Where / you → **Where are you from?** · tip: "La pregunta empieza con la palabra de pregunta y **from** se va hasta el final."
  4. old / How / you / are → **How old are you?** · tip: "**How old** van juntas."
- Tras confirmar: 😤 "Osh, sí te las sabías."
- Tabla:

| Pregunta | Qué significa | Respondes |
|---|---|---|
| How are you? | ¿Cómo estás? | I'm good, thanks. And you? |
| What's your name? | ¿Cómo te llamas? | My name is … |
| Where are you from? | ¿De dónde eres? | I'm from … |
| How old are you? | ¿Cuántos años tienes? | I'm … |
| How old is your mom / dad? | ¿Cuántos años tiene tu mamá / papá? | She's … / He's … |
| What do you do for work? | ¿A qué te dedicas? | I'm a … |

- Adelanto: 😏 "Ya me voy. A la otra te las digo yo y vemos si las entiendes de oído."

**Ronda 2 · audioQuestion** (oyes la frase → eliges qué significa)
- Repaso: 😏 "**What's your name?** — **My name is…** · **How are you?** — **I'm good, thanks.**" · 😏 "**Where are you from?** — **I'm from…** · **How old are you?** — **I'm** y tu edad. · **What do you do for work?** — **I'm a…**"
- Reto: 😏 "Te las digo como las dicen allá. Tú me dices qué significan."
- Ítems:
  1. How are you? → **¿Cómo estás?** · ¿Cuántos años tienes? `how-old` · ¿De dónde eres? `what-how` · ¿Cómo te llamas? `what-how`
  2. What's your name? → **¿Cómo te llamas?** · ¿De dónde eres? `name-from` · ¿A qué te dedicas? `what-how` · ¿Cómo estás? `what-how`
  3. Where are you from? → **¿De dónde eres?** · ¿Cómo te llamas? `name-from` · ¿Dónde estás? `where-what` · ¿Cuántos años tienes?
  4. How old are you? → **¿Cuántos años tienes?** · ¿Cómo estás? `how-old` · ¿De dónde eres? · ¿A qué te dedicas?
  5. How old is your mom? → **¿Cuántos años tiene tu mamá?** · ¿Cuántos años tienes? `old-mom` · ¿Cómo está tu mamá? `how-old` · ¿De dónde es tu mamá?
  6. What do you do for work? → **¿A qué te dedicas?** · ¿Qué estás haciendo? `do-work` · ¿Cómo te llamas? `what-how` · ¿De dónde eres?
- Limpio: 🫡 "Ya hasta entiendes a los gringos."
- Batallaste: 😏 "Fíjate en la primera palabra: where, how, what. Esa te dice todo."
- Adelanto: 😏 "A la otra vas a platicar conmigo. Y Doña Lencha ya está tendiendo ropa… jejeje."

**Ronda 3 · normal · dialogueFill** (Brayan te habla, eliges qué decir)
- Repaso: 😏 "Si te preguntan, contestas. **What's your name?** — **My name is…**" · 😏 "**Where are you from?** — **I'm from…** · **How old are you?** — **I'm…**"
- Maldad: 😏 "¿Ves a Doña Lencha tendiendo su ropa? Traigo una cubeta de globos de agua. Cada que falles, ¡splash!"
- Medidor: 🎈
- Ítems:
  1. "Hi! How are you?" → **I'm good, thanks. And you?** · I'm 12. `how-old` · My name is {nombre}. `what-how`
  2. "What's your name?" → **My name is {nombre}.** · I'm from Mexico. `name-from` · I'm good, thanks. `what-how`
  3. "Where are you from?" → **I'm from Mexico.** · My name is {nombre}. `name-from` · I'm 12. `what-how`
  4. "How old are you?" → **I'm 30.** · I'm good, thanks. `how-old` · I'm from Mexico. `what-how`
  5. "How old is your mom?" → **She's 60.** · I'm 60. `old-mom` · I'm good, thanks. `how-old`
  6. Brayan te contesta "I'm a doctor." ¿Qué le preguntaste? → **What do you do for work?** · How are you? `do-work` · Where are you from? `do-work`
- Salvada: 😤 "¡No manches, Doña Lencha se salvó! Ya hasta platicas…"
- A medias: 😏 "Mojé nomás las sábanas. Algo es algo."
- Completa: 😏 "¡Toda la ropa empapada! Jajaja. Va, otra vez, que Doña Lencha ya viene con la chancla."
- Cierre: 😏 "Ya te sabes presentar. La próxima, números: ahí es donde todos la riegan."

---

### Capítulo 3 · Números · Don Goyo

**Ronda 1 · matching (cifra ↔ palabra)**
- Gancho:
  1. 😏 "Ya te sabes presentar. Ahora números, pa' que digas cuántos años tienes."
  2. 😏 "Del 1 al 10 ya los has oído. El 11 y el 12 son rebeldes: **eleven** y **twelve**."
  3. 😏 "Del 13 al 19 acaban en **-teen**: thirteen, fourteen, fifteen…"
  4. 😏 "Las decenas acaban en **-ty**: thirty, forty, fifty. Y se arman fácil: **twenty** + **one** = **twenty-one**."
  5. 😏 "Ah, y aquí está la trampa: **fifteen** y **fifty** suenan casi igual. A ver si te los sabes."
- Reto (muestra de cada tipo): 3 ↔ three · 11 ↔ eleven · 12 ↔ twelve · 15 ↔ fifteen · 20 ↔ twenty · 30 ↔ thirty · 50 ↔ fifty · 45 ↔ forty-five
  - Confusiones: 11/twelve y 12/eleven `11-12` · 12/twenty y 20/twelve `12-20` · 3/thirty y 30/three `3-13-30` · 15/fifty y 50/fifteen `5-15-50` · 45 con otra `compuesto`
- Limpio: 😲 "Mira nomás, sabes contar. Pura chiripa, seguro. A ver estas, que son las tramposas."
- Confirmación · elegir la escrita:
  1. 40 → **forty** · fourteen `4-14-40` · four `4-14-40` · fourty `4-14-40`
  2. 13 → **thirteen** · thirty `3-13-30` · three `3-13-30` · twelve
  3. 50 → **fifty** · fifteen `5-15-50` · five `5-15-50` · sixty
  4. 21 → **twenty-one** · twelve-one `12-20` · one-twenty `compuesto` · twenty `compuesto`
- Tras confirmar: 😤 "Osh, sí te los sabías."
- Tabla:

| | |
|---|---|
| 0–10 | zero, one, two, three, four, five, six, seven, eight, nine, ten |
| 11–12 (rebeldes) | eleven, twelve |
| 13–19 (-teen) | thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen |
| Decenas (-ty) | twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety |
| Cien | one hundred |
| Cómo se arman | decena + unidad: twenty-one, forty-five, sixty-eight |

- Adelanto: 😏 "Ya me voy. A la otra te los digo y vas a ver lo que es bueno: los tramposos."

**Ronda 2 · audioQuestion** (oyes → eliges la cifra)
- Repaso: 😏 "1 al 12 te los aprendes. **Eleven** 11, **twelve** 12." · 😏 "Del 13 al 19, **-teen**. Decenas, **-ty**. Y se arman: **twenty-one**." · 😏 "Fifteen es 15, fifty es 50. Oreja."
- Reto: 😏 "Ahora te los digo y tú eliges. Y sí, te puse los tramposos."
- Ítems:
  1. thirteen → **13** · 30 `teen-ty` · 3 `3-13-30` · 33
  2. forty → **40** · 14 `teen-ty` · 4 `4-14-40` · 44
  3. fifteen → **15** · 50 `teen-ty` · 5 `5-15-50` · 55
  4. sixty → **60** · 16 `teen-ty` · 6 · 66
  5. seventeen → **17** · 70 `teen-ty` · 7 · 77
  6. eighty → **80** · 18 `teen-ty` · 8 · 88
  7. nineteen → **19** · 90 `teen-ty` · 9 · 99
  8. twelve → **12** · 20 `12-20` · 11 `11-12` · 2
- Limpio: 🫡 "Ni los gringos los oyen tan bien, la neta."
- Batallaste: 😏 "Esta trampa la cae todo mundo. Escucha dónde pega la fuerza."
- Adelanto: 😏 "A la otra, a escribirlos. Y Don Goyo está bien jetón… jejeje."

**Ronda 3 · normal · deletrear** (oyes el número, ordenas letras)
- Repaso: 😏 "Eleven 11, twelve 12, y del 13 al 19 **-teen**." · 😏 "Las decenas: twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety." · 😏 "Y **forty** no lleva u, aunque **four** sí. Se arman con guion: **forty-five**."
- Maldad: 😏 "¿Ves la casa de Don Goyo? Está bien jetón. Cada que falles, le toco el timbre y corro. ¡Ding dong!"
- Medidor: 🔔
- Ítems (con su tip de deletreo):
  1. **seven** · "Se-ven: lleva v."
  2. **twelve** · "**Twelve** lleva una v antes de la última e."
  3. **fifteen** · "**Fifteen** lleva doble e al final."
  4. **fifty** · "**Fifty** acaba en -ty, con una sola f en medio."
  5. **thirty** · "**Thirty** empieza con th y lleva i."
  6. **eleven** · "**Eleven** tiene tres e."
  7. **twenty** · "**Twenty** empieza con tw."
  8. **forty-five** · "**Forty** no lleva u."
- Salvada: 😤 "¡Ash! Don Goyo sigue dormido. Me arruinaste el plan."
- A medias: 😏 "Ya se movió en la cama. Jejeje."
- Completa: 😏 "¡Don Goyo salió en calzones! ¡Corre, corre! Jajaja. Va, otra vez."
- Cierre: 😏 "Ya puedes decir cuántos años tienes. Aunque mientas. La próxima, tu familia."

---

### Capítulo 4 · Familia · Doña Cuca

**Ronda 1 · matching con imagen**
- Gancho:
  1. 😏 "Ya sabes números. Ahora tu familia."
  2. 😏 "Te voy a contar algo que casi nadie sabe: **mother** es mamá, **father** es papá… y los dos juntos son **parents**."
  3. 😲 "Sí, carnal: **parents** no son parientes, son tus papás."
  4. 😏 "A ver cuáles más te sabes."
- Reto (imagen ↔ palabra): mother · father · parents · son · daughter · brother · sister · wife
  - Confusiones: mother/father `mother-father` · parents con otra `parents` · son/daughter `son-daughter` · brother/sister `brother-sister` · wife con otra `husband-wife`
- Limpio: 😲 "¿Te sabes a toda la familia? Pura chiripa. A ver, ¿cuál no va?"
- Confirmación · oddOne:
  1. mother · sister · wife · **brother** · tip: "Fíjate: el único hombre."
  2. father · son · husband · **daughter** · tip: "Fíjate: la única mujer."
  3. sister · daughter · mother · **son** · tip: "Fíjate: el único hombre."
  4. brother · father · son · **wife** · tip: "Fíjate: la única mujer."
- Tras confirmar: 😤 "Osh, sí te los sabías."
- Tabla:

| Mujer | Hombre | Juntos |
|---|---|---|
| mother (mamá) | father (papá) | parents (papás) |
| daughter (hija) | son (hijo) | |
| sister (hermana) | brother (hermano) | |
| wife (esposa) | husband (esposo) | |
| | | family (familia) |

- Adelanto: 😏 "Ya me voy. A la otra te los digo yo y me enseñas quién es quién."

**Ronda 2 · audioQuestion** (oyes → eliges la imagen)
- Repaso: 😏 "Mujeres: mother, daughter, sister, wife." · 😏 "Hombres: father, son, brother, husband. Y mamá y papá juntos: **parents**."
- Reto: 😏 "Nomás oreja. Te digo uno y me enseñas cuál es."
- Ítems (opciones en imagen):
  1. mother → **mamá** · papá `mother-father` · hermana · hija
  2. father → **papá** · mamá `mother-father` · hijo · esposo
  3. parents → **mamá y papá** · hermanos `parents` · hijo `parents` · familia `parents`
  4. son → **hijo** · hija `son-daughter` · papá · hermano
  5. daughter → **hija** · hijo `son-daughter` · hermana · mamá
  6. brother → **hermano** · hermana `brother-sister` · hijo · papá
  7. husband → **esposo** · esposa `husband-wife` · hijo · hermano
  8. wife → **esposa** · esposo `husband-wife` · hermana · mamá
- Limpio: 🫡 "Nada que hacer contigo hoy."
- Batallaste: 😏 "Son pocos. Oye otra vez y les agarras."
- Adelanto: 😏 "A la otra hay reto. ¿Te acuerdas de Doña Cuca? Tiene un gato… jejeje."

**Ronda 3 · lluvia de 🧶** (arriba, la imagen de la persona y la frase)
- Repaso: 😏 "**How old is your mother?** — **She's 45.**" · 😏 "Si es hombre, **he's**. Si es mujer, **she's**. Si son varios, **they're**."
- Maldad: 😏 "Doña Cuca tiene un gato, el Pelusa. Por cada que falles, le aviento una bola de estambre más lejos y allá se va el Pelusa."
- Ítems:
  1. How old is your ___? — She's 45. → **mother** · son `genero` · brother `genero` · father `genero`
  2. How old is your ___? — He's 8. → **son** · father `edad` · husband `edad` · daughter `genero`
  3. How old is your ___? — He's 50. → **father** · son `edad` · daughter `genero` · sister `genero`
  4. How old is your ___? — She's 6. → **daughter** · wife `edad` · mother `edad` · brother `genero`
  5. How old are your ___? — They're 70 and 72. → **parents** · son `plural` · sister `plural` · father `plural`
  6. How old is your ___? — She's 30. → **wife** · husband `genero` · father `genero` · son `genero`
  7. How old is your ___? — She's 12. → **sister** · mother `edad` · husband `genero` · brother `genero`
  8. How old is your ___? — He's 35. → **husband** · daughter `genero` · son `edad` · wife `genero`
- Salvada: 😤 "¡Encontraste al Pelusa! Doña Cuca te va a dar un taco."
- A medias: 😏 "El Pelusa anda en el techo. Ahí se queda un rato."
- Completa: 😏 "¡El Pelusa está en la otra colonia! Jajaja. Va, otra vez, que Doña Cuca ya lo anda gritando."
- Cierre: 😏 "Ya presentas a tu familia. La próxima, a qué te dedicas."

---

### Capítulo 5 · Profesiones · Doña Toña

**Ronda 1 · matching con imagen**
- Gancho:
  1. 😏 "Ya presentaste a tu familia. Ahora: **What do you do for work?**"
  2. 😏 "No es '¿qué haces?', es '¿a qué te dedicas?'. Primera trampa del día."
  3. 😏 "A ver cuántos oficios te sabes."
- Reto (imagen ↔ palabra): teacher · doctor · nurse · lawyer · accountant · chef · mechanic · police officer
  - Confusiones: lawyer con otra `lawyer` · accountant con otra `accountant` · nurse/doctor `nurse-doctor` · chef/mechanic `chef-mechanic`
- Limpio: 😲 "Te sabes todos. Pura chiripa. A ver, escríbelos."
- Confirmación · deletrear (ves la imagen, ordenas letras):
  1. **nurse** · tip: "**Nurse** lleva u y r: n-u-r-s-e."
  2. **chef** · tip: "**Chef** se escribe igual que en español."
  3. **doctor** · tip: "**Doctor** acaba en -or."
  4. **teacher** · tip: "**Teacher** lleva ea y acaba en -er."
- Tras confirmar: 😤 "Osh, sí te los sabías."
- Tabla:

| Oficio | Se dice |
|---|---|
| maestro/a | I'm a teacher |
| doctor/a | I'm a doctor |
| enfermero/a | I'm a nurse |
| abogado/a | I'm a lawyer |
| chef, cocinero/a | I'm a chef |
| mecánico/a | I'm a mechanic |
| policía | I'm a police officer |
| desarrollador/a | I'm a software developer |
| ingeniero/a | I'm **an** engineer |
| contador/a | I'm **an** accountant |

  Nota de Brayan: 😏 "¿Tu chamba no está? Escríbela aquí y te la guardo en tu Libreta."
- Adelanto: 😏 "Ya me voy. A la otra te los digo y me enseñas cuál es."

**Ronda 2 · audioQuestion** (oyes → eliges la imagen)
- Repaso: 😏 "Teacher maestro, doctor doctor, engineer ingeniero, nurse enfermera." · 😏 "Lawyer abogado, accountant contador, chef cocinero, mechanic mecánico." · 😏 "Police officer policía y software developer el de las compus."
- Reto: 😏 "Te los digo y tú me enseñas cuál es."
- Ítems (opciones en imagen):
  1. teacher → **maestra** · doctor · chef · abogada
  2. doctor → **doctor** · enfermera `nurse-doctor` · maestro · mecánico
  3. engineer → **ingeniera** · contadora · mecánica · maestra
  4. nurse → **enfermera** · doctora `nurse-doctor` · maestra · policía
  5. lawyer → **abogado** · contador `lawyer` · doctor · policía
  6. accountant → **contadora** · abogada `accountant` · ingeniera · maestra
  7. chef → **cocinero** · mecánico `chef-mechanic` · doctor · maestro
  8. mechanic → **mecánica** · cocinera `chef-mechanic` · ingeniera · policía
- Limpio: 🫡 "Buen oído, eh."
- Batallaste: 😏 "Escúchalos otra vez, sobre todo los largos."
- Adelanto: 😏 "A la otra, a presentarte con tu chamba. Y ya compré plumón… jejeje."

**Ronda 3 · normal · dialogueFill** (ves la imagen, What do you do for work? — I'm ___)
- Repaso: 😏 "**What do you do for work?** — **I'm a teacher.**" · 😏 "No dices 'soy maestro', dices 'soy **un** maestro'. Y si empieza con sonido de a, e, i, o, u, es **an**: **I'm an engineer**."
- Maldad: 😏 "¿Ves la tiendita de Doña Toña? Traigo un plumón. Cada que falles, le pinto un bigote al letrero."
- Medidor: 🖊️
- Ítems:
  1. (doctor) → **a doctor** · an doctor `a-an` · doctor `sin-articulo`
  2. (ingeniero) → **an engineer** · a engineer `a-an` · engineer `sin-articulo`
  3. (maestra) → **a teacher** · an teacher `a-an` · teacher `sin-articulo`
  4. (contadora) → **an accountant** · a accountant `a-an` · accountant `sin-articulo`
  5. (enfermera) → **a nurse** · an nurse `a-an` · nurse `sin-articulo`
  6. (chef) → **a chef** · an chef `a-an` · chef `sin-articulo`
  7. (policía) → **a police officer** · an police officer `a-an` · police officer `sin-articulo`
  8. (mecánico) → **a mechanic** · an mechanic `a-an` · mechanic `sin-articulo`
- Salvada: 😤 "¡Ash! El letrero de Doña Toña quedó limpiecito."
- A medias: 😏 "Le salió un bigotito. Le queda, la neta."
- Completa: 😏 "¡Ya parece Pancho Villa el letrero! Jajaja. Va, otra vez, que Doña Toña ya salió con la escoba."
- Cierre: 🫡 "Ya te presentas completito: nombre, de dónde eres, edad, familia y a qué te dedicas. No está mal, {nombre}. La próxima, los días."

---

### Capítulo 6 · Días · Doña Lencha

**Ronda 1 · matching**
- Gancho:
  1. 🫡 "Ya te presentas completo. Ahora los días, pa' que sepas cuándo te toca clase."
  2. 😏 "Dato: en inglés los días siempre van con mayúscula. **Monday**, no monday."
  3. 😏 "A ver cuántos te sabes."
- Reto: Monday ↔ lunes · Tuesday ↔ martes · Wednesday ↔ miércoles · Thursday ↔ jueves · Friday ↔ viernes · Saturday ↔ sábado · Sunday ↔ domingo · tomorrow ↔ mañana
  - Confusiones: Tuesday/jueves y Thursday/martes `tue-thu` · Saturday/domingo y Sunday/sábado `sat-sun`
- Limpio: 😲 "Ni titubeaste. Pura chiripa. A ver, escríbelos."
- Confirmación · deletrear:
  1. **Wednesday** · tip: "**Wednesday** lleva una d escondida: Wed-nes-day."
  2. **Thursday** · tip: "**Thursday** empieza con th."
  3. **Saturday** · tip: "**Saturday** lleva u después de la t."
  4. **tomorrow** · tip: "**Tomorrow** lleva doble r."
- Tras confirmar: 😤 "Osh, sí te los sabías. ¿Wednesday sin errores? Respeto."
- Tabla: Monday lunes · Tuesday martes · Wednesday miércoles · Thursday jueves · Friday viernes · Saturday sábado · Sunday domingo · today hoy · tomorrow mañana · weekend fin de semana. Los días siempre con mayúscula.
- Adelanto: 😏 "Ya me voy. A la otra te los digo y a ver si los cachas."

**Ronda 2 · audioQuestion** (oyes → eliges en español)
- Repaso: 😏 "Monday, Tuesday, Wednesday, Thursday, Friday. Y el weekend: Saturday y Sunday." · 😏 "Today hoy, tomorrow mañana."
- Reto: 😏 "Nomás oreja. Y ojo con Tuesday y Thursday, que se oyen parecidos."
- Ítems:
  1. Tuesday → **martes** · jueves `tue-thu` · lunes · viernes
  2. Thursday → **jueves** · martes `tue-thu` · miércoles · viernes
  3. Saturday → **sábado** · domingo `sat-sun` · lunes · jueves
  4. Sunday → **domingo** · sábado `sat-sun` · lunes · viernes
  5. Wednesday → **miércoles** · martes · jueves · lunes
  6. today → **hoy** · mañana `today-tomorrow` · fin de semana · lunes
  7. tomorrow → **mañana** · hoy `today-tomorrow` · domingo · fin de semana
  8. weekend → **fin de semana** · semana `weekend` · hoy · domingo
- Limpio: 🫡 "Ya hasta sabes qué día es."
- Batallaste: 😏 "Tuesday y Thursday confunden a todos. T-U martes, T-H jueves."
- Adelanto: 😏 "A la otra hay reto. Doña Lencha ya volvió a tender… jejeje."

**Ronda 3 · lluvia de 🧦**
- Repaso: 😏 "Van en orden: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday." · 😏 "Si today es Monday, tomorrow es Tuesday. Sábado y domingo: el weekend."
- Maldad: 😏 "Doña Lencha ya volvió a tender ropa. Por cada que falles, le vuelo un calcetín."
- Ítems:
  1. Monday, ___, Wednesday → **Tuesday** · Thursday `tue-thu` · Sunday · Friday
  2. Thursday, ___, Saturday → **Friday** · Sunday `sat-sun` · Tuesday `tue-thu` · Monday
  3. Today is Friday. Tomorrow is ___. → **Saturday** · Sunday `sat-sun` · Thursday `today-tomorrow` · Monday
  4. Today is Sunday. Tomorrow is ___. → **Monday** · Saturday `today-tomorrow` · Tuesday · Friday
  5. Saturday and Sunday = the ___. → **weekend** · today `weekend` · tomorrow `weekend` · Friday `weekend`
  6. Wednesday, ___, Friday → **Thursday** · Tuesday `tue-thu` · Monday · Saturday
  7. Today is Tuesday. Tomorrow is ___. → **Wednesday** · Monday `today-tomorrow` · Thursday `tue-thu` · Sunday
  8. Friday, Saturday, ___ → **Sunday** · Monday · Thursday · weekend `weekend`
- Salvada: 😤 "No le faltó ni un calcetín. ¿Cómo le haces?"
- A medias: 😏 "Le faltan dos calcetines. Uno de cada par, pa' que duela."
- Completa: 😏 "¡Doña Lencha se quedó sin calcetines! Jajaja. Va, otra vez."
- Cierre: 🫡 "Ya tienes los días. La próxima, la hora."

---

### Capítulo 7 · La hora · Doña Cuca

**Ronda 1 · multipleChoice con reloj** (corrige al momento; la que falles regresa al final de la cola hasta sacarla bien; sin reintento)
- Gancho:
  1. 🫡 "Ya tienes los días. Ahora la hora: **What time is it?**"
  2. 😏 "Fácil, ¿eh? Nada de 'son las siete y media'. Aquí nomás dices hora y minutos: 7:30 es **seven thirty**."
  3. 😏 "Ves el reloj y eliges."
- Reto:
  1. 7:00 → **seven** · seven thirty `en-punto` · seventeen `teen-ty` · eleven
  2. 7:15 → **seven fifteen** · seven fifty `teen-ty` · fifteen seven `orden-hora` · seven thirty
  3. 7:30 → **seven thirty** · seven thirteen `teen-ty` · thirty seven `orden-hora` · seven fifteen
  4. 7:45 → **seven forty-five** · seven fifty-four `compuesto` · forty-five seven `orden-hora` · seven fourteen `4-14-40`
  5. 9:00 → **nine** · nine thirty `en-punto` · ninety `teen-ty` · nineteen `teen-ty`
  6. 12:30 → **twelve thirty** · twenty thirty `12-20` · thirty twelve `orden-hora` · twelve thirteen `teen-ty`
  7. 3:15 → **three fifteen** · three fifty `teen-ty` · thirteen fifteen `3-13-30` · fifteen three `orden-hora`
  8. 10:45 → **ten forty-five** · ten fifty-four `compuesto` · forty-five ten `orden-hora` · eleven forty-five
- Limpio: 😲 "Ni te tardaste. Pura chiripa. A ver, ordena estas."
- Confirmación · ordenar la frase:
  1. time / What / is / it → **What time is it?** · tip: "**What time** van juntas, y luego **is it**."
  2. seven / It's / thirty → **It's seven thirty.**
  3. nine / in / It's / the / morning → **It's nine in the morning.**
- Tras confirmar: 😤 "Osh, sí te la sabías."
- Tabla:

| | |
|---|---|
| ¿Qué hora es? | What time is it? |
| 7:00 | It's seven. |
| 7:15 | It's seven fifteen. |
| 7:30 | It's seven thirty. |
| 7:45 | It's seven forty-five. |
| A las siete | at seven |
| En la mañana | in the morning |
| En la tarde | in the afternoon |
| Al anochecer | in the evening |
| En la noche | at night |

- Adelanto: 😏 "Ya me voy. A la otra te digo la hora y me enseñas el reloj."

**Ronda 2 · audioQuestion** (oyes la hora → eliges el reloj)
- Repaso: 😏 "Hora y minutos: 7:15 es seven fifteen, 7:30 seven thirty, 7:45 seven forty-five." · 😏 "Y si es en punto, nomás la hora: **It's nine**."
- Reto: 😏 "Te digo la hora y tú me enseñas el reloj."
- Ítems (opciones en reloj):
  1. seven → **7:00** · 7:30 `en-punto` · 11:00 · 7:15 `en-punto`
  2. seven fifteen → **7:15** · 7:50 `teen-ty` · 7:30 · 7:45
  3. seven thirty → **7:30** · 7:13 `teen-ty` · 7:15 · 7:45
  4. seven forty-five → **7:45** · 7:54 `compuesto` · 7:15 · 7:30
  5. nine → **9:00** · 9:30 `en-punto` · 5:00 · 9:15 `en-punto`
  6. twelve thirty → **12:30** · 12:13 `teen-ty` · 20:30 `12-20` · 12:15
  7. three fifteen → **3:15** · 3:50 `teen-ty` · 3:30 · 13:15 `3-13-30`
  8. ten forty-five → **10:45** · 10:54 `compuesto` · 10:15 · 11:45
- Limpio: 🫡 "Puntual como reloj suizo."
- Batallaste: 😏 "Los números otra vez. Escucha el final: fif-TEEN, FIF-ty."
- Adelanto: 😏 "A la otra hay reto. Doña Cuca tiene misa el domingo… jejeje."

**Ronda 3 · lluvia de ⏰** (arriba, el reloj o el dibujo del momento del día y la frase)
- Repaso: 😏 "**In the morning** en la mañana, **in the afternoon** en la tarde, **in the evening** al anochecer y **at night** en la noche." · 😏 "Ojo: night va con **at**, los demás con **in**."
- Maldad: 😏 "¿Ves el reloj de la iglesia? Por cada que falles, lo adelanto un cuarto de hora. Doña Cuca va a llegar tarde a misa."
- Ítems:
  1. (7:30) It's seven ___. → **thirty** · thirteen `teen-ty` · fifteen · forty-five
  2. (sol saliendo) It's eight in the ___. → **morning** · afternoon `manana-tarde` · evening · night `at-in`
  3. (luna) It's ten ___ night. → **at** · in `at-in` · on `at-in` · of `at-in`
  4. (sol de tarde) It's four in the ___. → **afternoon** · morning `manana-tarde` · evening `tarde-noche` · night `at-in`
  5. What ___ is it? → **time** · name `what-how` · old `what-how` · day
  6. (9:45) It's nine ___. → **forty-five** · fourteen `4-14-40` · fifty-four `compuesto` · fifteen
  7. (atardecer) It's seven in the ___. → **evening** · morning · afternoon `tarde-noche` · night `at-in`
  8. (12:15) It's twelve ___. → **fifteen** · fifty `teen-ty` · thirty · five `5-15-50`
- Salvada: 😤 "El reloj sigue a tiempo. Doña Cuca llega a misa. Ni modo."
- A medias: 😏 "Va a llegar tarde, pero poquito. Nomás al sermón."
- Completa: 😏 "¡Doña Cuca llegó cuando ya estaban dando la bendición! Jajaja. Va, otra vez."
- Cierre: 🫡 "Ya casi, {nombre}. Nomás nos falta una."

---

### Capítulo 8 · Frases de clase · Doña Cuca y todo el barrio

**Ronda 1 · matching (situación ↔ frase)**
- Gancho:
  1. 🫡 "Ya casi, eh. Esto es pa' cuando estés en clase y no entiendas algo."
  2. 😏 "Regla número uno: nada de quedarte callado. Si algo te falla, lo dices en inglés."
  3. 😏 "A ver cuáles sacas."
- Reto:
  - No oyes al maestro ↔ I can't hear you.
  - Quieres saber si te oyen ↔ Can you hear me?
  - No entendiste ↔ I don't understand.
  - Quieres que lo diga otra vez ↔ Can you repeat, please?
  - No sabes cómo se dice "cuchara" ↔ How do you say "cuchara" in English?
  - No sabes qué es "fridge" ↔ What does "fridge" mean?
  - Confusiones: las dos de oír cruzadas `hear-me-you` · repetir/no entender cruzadas `repeat-understand` · cuchara/fridge cruzadas `say-mean` · cualquier otra `situacion`
- Limpio: 😲 "Ya hasta pareces alumno de verdad. Pura chiripa. A ver, ordena estas."
- Confirmación · ordenar la frase:
  1. repeat / you / Can / please → **Can you repeat, please?**
  2. hear / Can / me / you → **Can you hear me?**
  3. understand / don't / I → **I don't understand.**
  4. mean / does / What / it → **What does it mean?** · tip: "**What does** va al principio y **mean** al final."
- Tras confirmar: 😤 "Osh, sí te las sabías."
- Tabla:

| Te pasa esto | Dices |
|---|---|
| Quieres que repita | Can you repeat, please? |
| Quieres saber si te oyen | Can you hear me? |
| No oyes | I can't hear you. |
| No entiendes | I don't understand. |
| La sabes en español | How do you say … in English? |
| La oíste en inglés y no sabes qué es | What does … mean? |

- Adelanto: 😏 "Ya me voy. A la otra te las digo como te las diría el teacher."

**Ronda 2 · audioQuestion** (oyes la frase → eliges qué significa)
- Repaso: 😏 "Can you hear me? ¿me oyes? · I can't hear you, no te oigo · I don't understand, no entiendo." · 😏 "Can you repeat, please? ¿lo repites? · How do you say…? ¿cómo se dice? · What does… mean? ¿qué significa?"
- Reto: 😏 "Te las digo como te las diría el teacher. Tú me dices qué significan."
- Ítems:
  1. Can you hear me? → **¿Me oyes?** · No te oigo `hear-me-you` · No entiendo · ¿Lo repites?
  2. I can't hear you. → **No te oigo.** · ¿Me oyes? `hear-me-you` · No entiendo · ¿Qué significa?
  3. I don't understand. → **No entiendo.** · ¿Lo repites? `repeat-understand` · No te oigo · ¿Cómo se dice?
  4. Can you repeat, please? → **¿Lo repites, por favor?** · No entiendo `repeat-understand` · ¿Me oyes? · ¿Qué significa?
  5. How do you say "spoon" in English? → **¿Cómo se dice "spoon"?** · ¿Qué significa "spoon"? `say-mean` · ¿Lo repites? · No entiendo
  6. What does "fridge" mean? → **¿Qué significa "fridge"?** · ¿Cómo se dice "fridge"? `say-mean` · No entiendo · ¿Me oyes?
- Limpio: 🫡 "Listo pa' clase."
- Batallaste: 😏 "Escúchalas otra vez, que en clase te van a salvar."
- Adelanto: 😏 "A la otra es la última, {nombre}. Y traigo la más grande de todas…"

**Ronda 3 · normal · dialogueFill** (clase simulada: el maestro habla y eliges qué decir)
- Repaso: 😏 "Si no oyes: **I can't hear you**. Si no entiendes: **I don't understand**." · 😏 "Si quieres que lo repita: **Can you repeat, please?** Si no sabes una palabra: **How do you say…?** o **What does… mean?**"
- Maldad: 😏 "Esta es la última y la más grande: si fallas, le lleno el jardín a Doña Cuca de flamingos de plástico. De esos rosas."
- Medidor: 🦩
- Ítems:
  1. El maestro dijo algo muy rápido y quieres que lo diga otra vez → **Can you repeat, please?** · What does it mean? `situacion` · How do you say it in English? `situacion`
  2. (audio muy bajito) → **I can't hear you.** · Can you hear me? `hear-me-you` · I don't understand. `situacion`
  3. El maestro te habla y no entiendes nada → **I don't understand.** · I can't hear you. `situacion` · Can you hear me? `situacion`
  4. Quieres decir "cuchara" y no sabes cómo → **How do you say "cuchara" in English?** · What does "cuchara" mean? `say-mean` · Can you repeat, please? `situacion`
  5. El maestro dice "fridge" y no sabes qué es → **What does "fridge" mean?** · How do you say "fridge" in English? `say-mean` · I can't hear you. `situacion`
  6. Se te corta el micrófono y quieres saber si te oyen → **Can you hear me?** · I can't hear you. `hear-me-you` · I don't understand. `situacion`
- Salvada: 🫡 "…Ya ni modo. Hoy no hay flamingos. Te ganaste mi respeto, {nombre}."
- A medias: 😏 "Quedaron unos cuantos flamingos. Le dan color, la neta."
- Completa: 😏 "¡Parece zoológico el jardín de Doña Cuca! Jajaja. Tranqui, tú ya la armaste."

**Despedida (al terminar el capítulo 8)**
1. 🫡 "Sí le sabes, carnal."
2. 😏 "La neta yo no soy maestro, pero te recomiendo que busques al teacher. Ese man es el chido."
3. 👋 "Ya me tengo que ir a darle a la talacha. Ahí nos vemos. Good luck!"

→ Se activa: **mandar mensaje a Israel → elegir paquete → pago → agendar.**

---

## 6. Notas para programar

- **Vocabulario cerrado dentro del combustible:** cada capítulo usa lo suyo y lo de los anteriores (el orden es fijo). Excepciones a propósito: en el capítulo 2 las respuestas de ejemplo traen una cifra y un oficio porque son la frase completa, y en el capítulo 8 "cuchara", "spoon" y "fridge" son justo la palabra que el alumno no sabe.
- **Las cifras (12, 40)** aparecen desde el capítulo 2, antes de enseñar los números en palabras: se leen igual en cualquier idioma.
- **Audio (TTS):** todos los ítems de audioQuestion y las palabras de las tablas. Las burbujas de Brayan van sin voz por ahora.
- **Imágenes:** familia y profesiones (matching y rondas 2 y 3), relojes y momentos del día.
- **Medidores / objetos:** 🧻 🎈 🔔 🧶 🖊️ 🧦 ⏰ 🦩. Arrancan con emoji.

## Pendientes

- Cómo funciona hoy el pago y la elección de paquete (¿dentro de Periplo o por fuera?).
- Que Israel lea el tono de todas las líneas y marque las que no le suenan.
