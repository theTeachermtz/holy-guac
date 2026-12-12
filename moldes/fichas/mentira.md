# ¿Cuál es la mentira?

> Aprobado por Israel el 1-dic-2026 (primera clase de Eli). Juego de clase en vivo, fuera del plan: no usa casillas ni `bookSlots`. Sala por código en Firebase desde el 1-dic (tras la primera clase).

Archivo: `mentira.html` (host) · alumnos: `mentira.html?student=true` · verbos y complementos: `mentira-bancos.js`.

## 1. Qué entrena

Hablar de la rutina propia en presente simple (I / We, afirmativa y con don't) y preguntar para cazar la mentira. **Aquí sí se rompe el vocabulario cerrado a propósito**: verbos y complementos de muchos ámbitos (salud, oficina, productividad, casa…), con su español a la vista. No es un reto: es darle palabras para que hable de su vida real y no sienta que en clase repite las mismas 10 de la app.

## 2. Cómo se juega

- **Sala por código** (como Tell me about). Por qué: en la primera clase, sin sala, cada alumna tenía que compartir pantalla desde su dispositivo, se coordinaban mal y si alguien le picaba mal había que empezar de nuevo.
  - **Host** (Israel, en la compu que comparte pantalla): crea la sala y ve a los jugadores con su estado (✍️ armando · ✅ lista · ✔ ya leyó).
  - **Alumnos:** entran con código, nombre y avatar, y arman sus frases en su cel. Desde el libro (🎮 Juegos de la clase, `&book=1`) el nombre es el de su cuenta y el avatar el que ya escogieron: solo ponen el código (`periplo-join.js`).
  - **El host también juega:** *✍️ Yo también juego* abre el mismo armador en la compu y lo agrega como "Profe". Ojo: si está compartiendo pantalla, sus mentiras se ven; armarlas antes de compartir.
- **5 filas = 5 frases.** Cada fila tiene sus pestañas:
  1. **Pronombre:** I / We. A quién incluye el *We* (esposo, papás, familia) lo explica en voz alta.
  2. **don't** (opcional, se prende y se apaga).
  3. **Verbo:** se abre a pantalla completa con las categorías arriba; cada verbo trae su español.
  4. **Complemento:** los del verbo escogido, en inglés y español, o **escribir uno propio**. Al escoger el verbo pasa solo al complemento.
- Cada fila tiene **¿Mentira?**: el jugador marca en secreto cuál o cuáles son mentira. Mínimo una. **Mandar mis frases** las sube a la sala; mientras no le toque puede cambiarlas.
- **Turno:** el host toca **▶ Que lea** en un jugador. En la pantalla compartida salen las frases **una por una con un clic** (o barra espaciadora); un solo botón lleva todo: siguiente frase → **revelar la mentira** (🤥 / ✅) → **sigue el próximo** que ya mandó. Al que lee le salen sus 5 en el cel, con la que toca marcada; a los demás, las que ya se mostraron.
- **Ronda nueva:** borra las frases de todos y cada quien arma otras.
- Las frases de cada device se guardan en `sessionStorage` (si se recarga no se pierden) y al recargar regresa solo a la sala.

## 2b. Modo "de alguien de tu vida" (Austin · he/she/it, 7-dic, Israel)

URL del host: `mentira.html?modo=3p` (la sala guarda `mode: '3p'` y los alumnos lo heredan al entrar con el código).
- **Cada frase trae su sujeto** (7-dic, Israel: "no me gusta que todas sean de la misma persona"). La primera pestaña de la fila es **Sujeto**, y como el verbo abre su vista a pantalla completa: 👤 una persona (my mom, my boss… → he/she) · 👥 tú y alguien más (*My mom and I*, *My husband and I*… → we) · ✏️ otra persona con she / he / … and I. **Sin pronombres** (ni I, we, he, she): en este modo no se quieren. Al escoger el sujeto pasa solo al verbo.
- Las 4 pestañas (sujeto · don't/doesn't · verbo · complemento) van **en una sola fila**, compactas. La negación dice **doesn't** o **don't** según el sujeto. Con he/she el verbo se conjuga solo (`third()`: works · has · goes · does · watches · studies; con doesn't va sin -s); con we va sin -s. El **my** del complemento pasa a **his/her** con he/she y a **our** con we (*mi* → *su* / *nuestro(a)* en el español).
- El host tiene **🔗 Copiar link para alumnos** (con el código ya puesto) para mandarlo por WhatsApp.
- Los demás cazan la mentira preguntando con **Does she…?** / **Where does he…?**

## 3. El banco

`window.MENTIRA_BANCOS = { pronouns: [{en, es}], categories: [{ id, name, emoji, verbs: [{ en, es, comps: [[en, es], …] }] }] }`. Un verbo puede repetirse en varias categorías con otros complementos (*work* en Salud: *at a hospital*; en Oficina: *from home*).

Un complemento puede traer **versión para la negativa** con 4 elementos: `['some problems with my boss', 'algunos problemas con mi jefe', 'any problems with my boss', 'ningún problema con mi jefe']`. Con don't/doesn't prendido, el juego usa la segunda pareja (en la ficha y en la frase).

**Más opciones, no menos** (7-dic, Israel): la gracia es que el alumno vea su frase terminada en español y se ría (*My boss sleeps in meetings*, *My mom watches TikTok until 2 a.m.*). Se suman complementos realistas o chistosos; los que ya están no se quitan. La categoría Ingeniería pasó a **Productividad** (sus verbos se quedaron ahí). Verbos de Austin ya en el banco: like, love, study, teach.

## 4. Reglas para armar contenido

- Cada complemento tiene que sonar natural tanto con **I** como con **We**, y también con **don't** delante (*I don't take care of patients*). Si con don't pide otra palabra (*some → any*), usa los 4 elementos.
- Nada de dos verbos en el complemento (*make a list and lose it*): en el modo 3p el segundo verbo se quedaría sin -s.
- Nada que obligue a conjugar con -s a mano: en el modo 3p lo conjuga el juego (`third()` ya cubre todos los verbos del banco; un verbo nuevo irregular va en su lista `irr`).
- Si un complemento lleva posesivo, que sea **my** (el modo 3p lo cambia a his/her/our); nada de *our* escrito en el banco.
- Complementos cortos, de la vida diaria; los que dicen cuándo (*on Saturdays*, *at night*) van pegados al complemento, no en otra pestaña.
- Categorías nuevas o más verbos: los pide Israel según los alumnos (sus trabajos están en `alumnos/students.md`).
