# La ruta de Holy Guac — el viaje al revés

> Israel, 12-dic-2026. Lo **aprobado** es lo que Israel dijo. El serpenteo lo propuso Claude; Israel lo aprobó el 12-dic y lo reacomodó a la forma de la cinta el 13-dic.

## Aprobado (Israel, 12-dic)

1. **El lore es el mismo que el de Periplo.** El portal, el camión, las ciudades por semana, las postales, los guías: todo igual. Ver en Periplo `agenda/periplo-ruta.md` y `agenda/personajes.md`.
2. **Lo que cambia: el viaje va al revés.** Periplo sale de México y sube a Estados Unidos y Canadá; Holy Guac **entra a México por Baja California** y va **hacia el este**, **serpenteando de costa a costa** (Pacífico ↔ Golfo) mientras **desciende** por la República.
3. **Te recibe el Brayan.** El mismo Brayan de Tijuana, que aquí también habla spanglish, pero al revés: **más inglés que español**. Él hace el Combustible.
4. **Personajes por región de la República:** guías de cada lugar, como el relevo de guías planeado en Periplo. Las voces las crea Israel en ElevenLabs (Voice Design); Claude le pasa la ficha de cada uno con la descripción para la voz.

## Reglas que se heredan volteadas (propuesta)

- **El idioma sigue a la geografía, al revés:** en Baja, Brayan habla casi puro inglés con español de a poquito; conforme el camión baja al sur, los guías meten más español, y para el sureste ya hablan casi todo en español. (La interfaz sigue en inglés; esto es cómo hablan los personajes.)
- **La ciudad va pegada a la parada de la cinta**, no a la alumna. Como Holy Guac es 100 % progresivo y en grupo, el camión avanza con el grupo (no es circular).
- **La ciudad entra sin romper el vocabulario cerrado:** escenario, nombres y lo visual; el vocabulario propio solo en la ficha y la lectura, opcionales.

## Serpenteo: cómo concuerda con la cinta (aprobado por Israel, 13-dic)

> Reemplaza las 5 pasadas del 12-dic: ahora el viaje sigue la forma de la cinta (`agenda/cinta.md` § Los niveles). Las cuentas cuadran: 24 semanas + la vuelta 2 (~4 por nivel con 3 clases) ≈ 32 casillas, y México tiene 32 estados.

- **1 semana = 1 estado** (la postal de la semana; es la tercera brújula de cada semana).
- **1 bloque = 1 región = 1 guía**: 6 guías + Brayan. Los del A1 meten más inglés; los del A2, casi todo español (el idioma sigue a la geografía).
- **La vuelta 2 = los estados que siguen**: 4 semanas por nivel (solo hay plan de 3 clases, Israel, 13-dic). El camión nunca regresa, otro escenario es otro estado. **Si faltan estados**, es **otra ciudad del mismo estado, con el mismo guía**: pasa en el A2, que tiene 4 semanas y solo 2 estados. Escenario de cada semana: `agenda/cinta.md` § La vuelta 2.

| | Bloque | Región | Estados (una semana cada uno) | Guía |
|---|---|---|---|---|
| ⛽ | Combustible | Baja California | Tijuana | **Brayan** |
| A1 | Cómo suena (S1-4) | Frontera norte → este | Sonora → Chihuahua → Coahuila → Nuevo León | por definir |
| | Raíz + terminación (S5-8) | Golfo norte y altiplano ← oeste | Tamaulipas → San Luis Potosí → Zacatecas → Durango | por definir |
| | Mi día (S9-12) | Pacífico y occidente → este | Sinaloa → Nayarit → Jalisco → Aguascalientes | por definir |
| | *vuelta 2 del A1* | Bajío y Golfo | Guanajuato → Querétaro → Hidalgo → Veracruz | (el guía de Mi día, por definir) |
| A2 | Los que cambian (S13-16) | Centro ← oeste | Puebla → Tlaxcala → Ciudad de México → Estado de México | por definir |
| | Lo que pasó (S17-20) | Centro-sur y Pacífico | Morelos → Michoacán → Colima → Guerrero | por definir |
| | Cómo era (S21-24) | Sur y sureste → este | Oaxaca → Chiapas → Tabasco → Campeche | por definir |
| | *vuelta 2 del A2* | Península | Yucatán (2 ciudades) → Quintana Roo (2 ciudades; el viaje termina en Cancún) | (el guía de Cómo era, por definir) |

**Baja California Sur** queda fuera de la línea: la postal de premio (Los Cabos).
En datos: `viaje` de cada semana y `region` / `guia` / `vuelta2` de cada bloque en `hg-cinta.js` (se ven en el hub).

## Por definir (con Israel)

> **Orden acordado (12-dic):** primero el currículo (la cinta y cuánto mide); el lore se le pega encima después. Ya tiene paradas: el serpenteo de arriba se pegó el 13-dic.

- ~~Cuánto mide la cinta~~ y ~~¿guía por región o por estado?~~: resuelto arriba (13-dic), un guía por bloque.
- ~~Qué escenario de la vuelta 2 le toca a cada estado~~: resuelto (13-dic), `agenda/cinta.md` § La vuelta 2.
- Las ciudades de la vuelta 2 del A2 (la segunda de Yucatán y la primera de Quintana Roo; la última es Cancún).
- Quiénes son los guías: nombre, de dónde, qué hacen, cómo hablan, su voz.
- Las víctimas de Brayan en Holy Guac (¿las mismas vecinas: Doña Cuca, Doña Lencha, Don Goyo, Doña Toña?).
