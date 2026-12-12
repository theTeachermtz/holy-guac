# Estándares de un renderer (juego)

> Sacado de `CLAUDE.md` el 1-dic-2026 para no cargarlo en cada mensaje. **Léelo antes de crear un juego nuevo o tocar el encabezado, la safe area, el teclado o el modo alumno de uno existente.**

## Encabezado estándar de un RENDERER (juego)

> **Ojo: hay DOS encabezados distintos en Periplo y no son intercambiables.**
> El banner oscuro de Tailwind (`bg-zinc-950`, badge indigo) es el de los
> **dashboards viejos** (`docs/legacy.md`). Los **juegos** usan otro
> completamente distinto, el que se describe aquí. Por confundirlos, Pirate Race
> nació con el encabezado equivocado. **No inventar headers propios ni copiar
> el del dashboard.**

**Referencias vivas:** `fortress.html`, `darts.html`, `spell-the-phrase.html`.
Copiar de ahí, no de este .md.

### Cómo es

Claro (sigue el tema del alumno, no es fijo oscuro), con estilos **en línea**
—no clases de Tailwind—, y cuatro piezas siempre en el mismo orden:

```
[ P ]  Nombre del juego            [ marcador ]  [ ⏸ ]
       subtítulo del modo
```

```jsx
<header style={{
    flexShrink: 0, display: 'flex', alignItems: 'center', gap: 8,
    paddingTop: 'max(12px, calc(env(safe-area-inset-top, 0px) + 20px))',
    paddingRight: 12, paddingBottom: 10, paddingLeft: 12,
    background: t.navBg, borderBottom: `1px solid ${t.navEdge}`, backdropFilter: 'blur(8px)'
}}>
    <PBadge t={t} onClick={goBack}/>
    <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ fontFamily: FRED, fontWeight: 700, fontSize: 17, color: t.ink, lineHeight: 1.1 }}>Nombre</p>
        <p style={{ fontFamily: NUN, fontWeight: 700, fontSize: 12, color: t.ink2, marginTop: 2 }}>Subtítulo</p>
    </div>
    {/* marcador: pastilla de 44px de alto — monedas, vidas, turno… */}
    <RoundBtn t={t} onClick={() => window.PeriploGamebar.open()} label="Pausa">
        <Ico d={P_PAUSE} size={20} sw={3} color={t.ink2}/>
    </RoundBtn>
</header>
```

`PBadge`, `RoundBtn` e `Ico` se copian tal cual del juego de referencia (44px:
el mínimo que un dedo acierta; clase `g-tile` para el rebote).

### Lo que NO va en el encabezado

Tema, sonido, pistas, reiniciar, salir. **Todo eso vive en la hoja de Pausa
compartida (`periplo-gamebar.js`)**, que se abre con el botón ⏸. Entre botones
de 44px y la isla del iPhone no cabe nada más, y así el alumno no tiene que
volver a buscar dónde quedó cada control en cada juego.

```html
<script src="periplo-sound.js"></script>   <!-- primero, si el juego tiene audio -->
<script src="periplo-gamebar.js"></script> <!-- ambos al final, antes de </body> -->
```

Banderas útiles (setear en un `<script>` plano ANTES del de la hoja — un
`type="text/babel"` corre después y llegaría tarde):
`PERIPLO_GAMEBAR_NO_SOUND` (juegos sin audio), `PERIPLO_HOME_URL`,
`PERIPLO_GAMEBAR_FLOATING`, `PERIPLO_NO_GAMEBAR`. La hoja ya manda sola al
alumno (`?student=true`) a `student_portal.html`.

### Tema claro / oscuro

El juego **no** trae su propio interruptor: escucha. El tema se comparte con el
portal en `localStorage['periplo-portal-theme']` y se cambia desde la hoja de
Pausa.

```jsx
const THEMES = { light: {...}, dark: {...} };   // MISMAS llaves en los dos
if (window.PERIPLO_SKY) window.PERIPLO_SKY.tint(THEMES);   // fondo = cielo de la hora del libro
useEffect(() => {
    const onTheme = e => setThemeKey(e.detail === 'dark' ? 'dark' : 'light');
    window.addEventListener('periplo:theme', onTheme);
    return () => window.removeEventListener('periplo:theme', onTheme);
}, []);
```

Dos trampas reales:

- **Una llave que exista solo en `light` sale `undefined` en oscuro y no
  truena: pinta el elemento invisible.** Los dos temas deben tener exactamente
  el mismo juego de llaves, incluidas las propias del juego (islas, zonas,
  fondos de carta).
- **La safe area la pinta el `<html>`, no el `<body>`.** Sin el `paintChrome` +
  el `<script id="paint-chrome-boot">` del `<head>`, el primer cuadro deja la
  muesca en blanco y en iOS se alcanza a ver.

**Fondo = el cielo de la hora (11-dic-2026).** Ya no hay fondo crema: el juego
carga `<script src="periplo-sky.js">` en el `<head>` (antes del
`paint-chrome-boot`) y llama `PERIPLO_SKY.tint(THEMES)` después de declararlo.
Eso cambia fondo, tarjetas, bordes y tinta (claro y oscuro) por los de la fase
de la hora (amanecer, día, tarde, noche) en la ciudad que guardó el libro; los
colores de botones no se tocan. El boot pinta la safe area con
`(d ? S.dark : S.light)[S.now()]`. Los tintes viven solo en `periplo-sky.js`
(el libro los lee de ahí). Chat y Escena traen su fondo propio y no lo usan.

---

## Estándares obligatorios de TODO renderer (juego)

Aplican a todos los juegos nuevos y se deben ir aplicando a los existentes. Referencia viva: `carriles.html` (instrucciones) y `spell-the-phrase.html` (los tres juntos).

### 1. Pantalla de instrucciones (`gameState === 'welcome'`)

Todo juego abre en una pantalla de instrucciones antes de jugar — nunca arranca directo.

- Estado inicial `gameState = 'welcome'`; botón "Entendido, ¡A jugar!" → `startGame()` → `'playing'`.
- **Un solo molde para todos (11-dic-2026), el de `carriles.html`:** velo `rgba(43,45,66,.5)` con blur sobre el juego; tarjeta blanca con borde tinta `#2b2d42` de 4px, radio 28 y sombra `0 8px 0` tinta; emoji de 54px; título **"Instrucciones de la dinámica"** (27px); filas lila `#f1f4ff` con emoji de 24px y texto Fredoka 500 de 16px **dentro de un `<p>`** (si no, una `<b>` se sale de la frase); botón coral `#ff4d6d` con borde tinta, pegado abajo de la tarjeta (`position: sticky`). **Nada de crema ni de colores por juego.** Los de React lo traen hecho: `WelcomeScreen` de `periplo-join.js` (prop `heading` para el título en inglés de A2+).
- **Bonus crítico en móvil:** el tap del botón "Entendido" es un *gesto de usuario* — aprovecharlo para enfocar el input de captura (iOS solo abre el teclado tras un gesto).

### 2. Safe area (isla dinámica arriba + barra de gestos abajo)

> **La isla del iPhone tapa lo que haya en los primeros ~59px y esa zona NO recibe
> taps.** Un botón ahí no es un problema estético: es un botón que no existe. Se
> ha roto tres veces en juegos distintos, siempre por una de las cuatro razones
> de abajo. Antes de dar por buena una pantalla nueva, revísalas.

**Las utilidades viven en `periplo.css`** (`.pt-safe`, `.pb-safe`, `.screen-center`).
Todo renderer debe importarlo. Si un archivo no lo importa, el inset va inline:
`style={{paddingTop:'max(12px, calc(env(safe-area-inset-top, 0px) + 20px))'}}`.

| Regla | Por qué |
|---|---|
| `<meta viewport ... viewport-fit=cover>` siempre | Sin esto `env(safe-area-inset-*)` vale **0** y ninguna de las demás reglas hace nada |
| El inset lo lleva el elemento **más arriba de la pantalla**, sea `<header>`, `<div>` o `<nav>` | No es cuestión de la etiqueta. En la familia `dashboard-pc` lo tenía el `<header>` de la segunda fila mientras la barra de compañía —la que sí toca el borde— iba sin nada |
| **Solo UNO** por pantalla | Ponerlo en dos filas apiladas suma ~120px de hueco muerto |
| Nunca junto a un alto fijo (`h-16`, `h-[64px]`) | Con alto fijo el padding no baja el contenido: lo aplasta. Usa `min-h-*` |
| `.pt-safe` va con clase doble en `periplo.css` (`.pt-safe.pt-safe`) | Tailwind CDN inyecta su hoja **después** con `document.head.append()`; con especificidad igual, un `p-4` o `py-3` en el mismo elemento anulaba la clase sin avisar |
| Forma única: `max(12px, calc(env(safe-area-inset-top, 0px) + 20px))` | El `max()` da el mínimo en escritorio y Android (`env()` = 0). Los **20px de más** bajo la isla: desde iOS 26 el iPhone difumina una franja DEBAJO de la barra de estado; pegado al inset, el encabezado se ve borroso (Israel, 10-dic-2026). |
| `pb-safe` en CUALQUIER fila de botones pegada abajo | La barra de gestos de iOS los tapa |
| `apple-mobile-web-app-status-bar-style` = `default` en **todas** las páginas de la app instalada (login, portal, libro) | Si la página de arranque y el libro traen estilos distintos, iOS 26 deja la vista 59px más corta y abajo sale una franja negra (ticket 10-dic-2026). `black-translucent` no: la hora sale blanca y en modo claro no se lee |

**Cómo comprobarlo sin un iPhone:** por cada pantalla, localiza el primer elemento
que pinta algo (normalmente el que lleva el badge P) y confirma que él —y no un
hijo ni el de abajo— tiene el inset. Buscar solo `<header>` NO basta: así se
coló la barra de partida de `connect4.html`, que es un `<div>` suelto.

### 3. Input de captura para teclado en móvil (juegos que se teclean)

Sin un `<input>` enfocado, iOS/Android **no abren el teclado**. Patrón:

- Un `<input class="capture-input">` transparente (`opacity:0`, `font-size:16px` para no hacer zoom iOS, `caret-color:transparent`) posicionado `absolute inset-0` **encima del área de respuesta**; los elementos visuales debajo llevan `pointer-events-none` para que el tap caiga en el input.
- Captura con `onChange` (lee `e.target.value`, procesa el último carácter, luego `e.target.value=''`) — funciona en móvil. Borrar: `onKeyDown` Backspace (desktop) + `e.nativeEvent.inputType === 'deleteContentBackward'` (móvil).
- `autoCapitalize/autoCorrect/autoComplete="off"`, `spellCheck={false}`, `inputMode="text"`.
- Re-enfocar (`focusInput()`) tras cada gesto: `onClick` del contenedor, tras pista/saltar, al cambiar de ítem. **No** poner `disabled` al input entre ítems (deshabilitarlo cierra el teclado en iOS).
- **Nunca remontar el input.** Si usas `key={...}` para reproducir animaciones (ej. shake al fallar), ese `key` debe ir en un nodo **hermano** del input (solo lo visual), nunca en un ancestro que lo contenga — remontarlo le quita el foco (en desktop deja de escribir, en móvil cierra el teclado).

### 4. Modo alumno (`?student=true`)

Cuando el link lleva `student=true`, el alumno **no puede llegar al hub de ninguna forma**: la badge P es un `<div>` (no botón), se ocultan reinicios globales y el "Salir al hub". En la pantalla final, en vez de "Salir", instrucción: **"Para salir, solo cierra esta pestaña de tu navegador."** El hub ya añade `student=true` al link de alumno.

