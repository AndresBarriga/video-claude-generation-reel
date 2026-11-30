# E85 «Te están bajando… y se acaba la cuerda» — propuesta v2 (30-nov)
Seguridad con cuerda, deportiva en roca. Hermano de E46 (rapel, 73K/229 seg.) pero en el gesto de todos los días: **el descuelgue**. Recurso de las referencias: contador/medidor sobre la cuerda + rebobinado (como E60, nuestro mejor seg./1k).

## Mensaje primero
- **Mensaje:** al bajarte, la cuerda se puede acabar antes que la vía; un nudo en el extremo lo para.
- **Problema:** das por hecho que «la cuerda llega» sin saber cuánto mide la vía ni la cuerda.
- **Valor:** 3 cosas concretas que se hacen en 10 s, cada vía.
- **Cómo ayuda:** nunca te vas al suelo con la vía ya hecha.
- **Se identifica:** en la cadena, «¡bájame!», bajando relajado mirando el paisaje.

## Hechos (verificados)
- AAC (*Accidents in North American Climbing*, vía REI 2018): incidentes al descolgar registrados 6 (2016) → 7 (2017) → 12 (2018); casos con «el extremo de la cuerda pasó por el aparato y el escalador cayó al suelo». Solución que dan: cerrar el sistema con un nudo en el extremo, siempre.
- Yosemite (AAC, 1999): cuerda de 50 m demasiado corta, sin nudo; el extremo pasó por el aparato, cayó ~4,5 m a una repisa y ~9 m más por placa; esguince de tobillo. «Uno de muchos incidentes de este tipo ese año».
- Petzl: la cuerda corta es «causa de numerosos accidentes»; «haga SIEMPRE un nudo en la punta de la cuerda».
- Mecánica (no cifra): si la marca central pasa por el grigri antes de que el escalador llegue a la reunión, la cuerda no llega para bajarle. Si la cuerda se ha recortado, la marca ya no es la mitad.

## 5 aperturas
1. **«Te están bajando. Quedan cuatro metros… y se acaba la cuerda.»** ← elegida (clímax + tú + bucle)
2. «La vía ya estaba hecha. Lo peligroso empezaba ahora.»
3. «Tu cuerda mide setenta metros. Y aun así no llega.»
4. «El accidente más tonto de la escalada pasa cuando ya has terminado.»
5. «¿Cuánto mide la vía que acabas de hacer? Si no lo sabes, mira esto.»

## Guion v2 (tras el crítico) · ≈42 s
| # | s | Se ve | Se dice |
|---|---|---|---|
| 1 | 0–3 | Escaladora bajando relajada. Dos barras a la derecha: **SUELO 4 m** y **CUERDA 3 m… 2… 1** (la de cuerda más corta). Plano al suelo: el cabo serpentea hacia el grigri. Titular fijo: **TE ESTÁN BAJANDO / Y SE ACABA LA CUERDA** | Te están bajando. El suelo, a cuatro metros. La cuerda… a tres. |
| 2 | 3–6 | El cabo sale del grigri; corte en el impacto (sin gore: «¡PLAF!» + polvo). «◀◀ REBOBINA». | La vía estaba hecha. Y la cuerda medía setenta metros. |
| 3 | 6–9 | Vuelve a la cadena. Pregunta en pantalla. | ¿Cómo se acaba una cuerda de setenta? |
| 4 | 9–16 | Tres tarjetas con la causa visible: vía de 38 m «2 × 38 = 76 > 70» ✗ · cuerda recortada «70 → 64» tijera · cuerda prestada «¿?». | Vías más largas que media cuerda. Cuerdas que se han ido recortando. Cuerdas prestadas que nadie sabe cuánto miden. |
| 5 | 16–22 | Rehook con caso: Yosemite, cuerda «50 m», sin nudo; el extremo pasa por el aparato y cae a una repisa. Rótulo pequeño: «6 → 12 accidentes al descolgar registrados en EE. UU. (2016–2018)». | En Yosemite, a un escalador le bajaban con una cuerda de cincuenta metros, sin nudo. El extremo pasó por el aparato y cayó a una repisa. Y los accidentes al descolgar registrados allí se duplicaron en dos años. |
| 6 | 22–28 | **1/3** Mientras ella sube, la marca central pasa por el grigri y ella aún no está en la reunión: alarma «NO LLEGA». Él le grita: «¡No cuelgues!». | Uno: mira la marca del centro. Si pasa por el grigri antes de la reunión, no hay cuerda para bajar. Avísale antes de que se cuelgue. |
| 7 | 28–33 | **2/3** Cuerda recortada: la marca vieja ya no es la mitad; reseña «38 m» y etiqueta de la cuerda «64 m». | Dos: sabe cuánto mide tu cuerda y cuánto la vía. Si la cuerda se ha recortado, la marca ya no es la mitad. |
| 8 | 33–37 | **3/3** Nudo en el extremo. ✓ | Tres: nudo en el extremo. Siempre. Aunque la vía parezca corta. |
| 9 | 37–42 | Mismo plano del inicio: el cabo llega al grigri, **el nudo lo para**; ella queda colgada a 4 m, incómoda pero entera. Rótulo: **EL NUDO TE PARA**. | Marca del centro y nudo en el extremo. Mándaselo a quien te baja… y mira el cabo antes de decir «bájame». |

Pie: pregunta genuina: «¿Alguna vez has bajado con la cuerda justa? ¿Qué pasó?» (caja de sustos → historias con permiso).

## Reparto y visual
Kit de cuerda (`src/piezas/kit`): `REPARTO.ella` escala, `Asegurador` con grigri (mano de freno siempre en la cuerda). Decorado roca de día. Idea que recorre el vídeo: **el contador de metros de cuerda** (el medidor de las referencias) vive en la cuerda todo el vídeo y es el reloj del bucle.

## 4 preguntas
1. **Gancho:** cuerda que se acaba a 4 m del suelo, con contador bajando; «tú» en la 1.ª frase; se entiende sin audio.
2. **Rehook (≈16 s):** caso de Yosemite (cuerda de 50 m, sin nudo, repisa) + «se duplicaron en dos años».
3. **Hasta el final:** progreso 1/3–3/3 y el plano final que repite el inicio con el nudo salvando.
4. **Qué sabe la gente:** «nudo al final» lo han oído todos (E46 lo dejó en rapel); lo nuevo es la marca central y la cuerda recortada.

Viralidad 13/14 (el caso es de EE. UU., no cercano).

**Crítico (v1):** 7/10, envío 6,5. Aplicado: plano final corregido (el nudo te deja colgado, no en el suelo), dos barras suelo/cuerda, caso real como rehook, «6 → 12» sin exagerar, qué hacer con la marca, «2 × 38 = 76 > 70», nudo como paso 3.
