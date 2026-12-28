# E144 · La tocas y se te va (saltar a una presa y quedarse)

**Estado: final 2 hecho el 28-dic, con la presa imaginaria (ver `ficha.md`). Falta el OK de Andrés para publicar.**
OK de Andrés (puerta 2): 2026-12-28 (11:39, manda la voz: «hazte ese bien hecho, ten cuidado que se entienda todo bien»)
OK de Andrés (puerta 1): 2026-12-26 (09:08, «sí, dale con ganas»: arranque A, guion v2 y plan visual del momento cero)

## Opinión
Buena, y con la mejor referencia que tenemos: @boldr.climbing, animado, 4.014 seguidores, 206.724 vistas (9,3× su mediana; radar 24-dic), 27 s. Se calca su esqueleto y se añaden dos cosas nuestras: un estudio y él repitiéndolo bien.
Riesgos: (1) es un salto de bloque y nuestro público es sobre todo de cuerda; (2) un acierto ajeno no garantiza nada (Físico y Test copiaban aciertos y su skip fue 36–39 %); (3) sin peligro.

## Por qué se pararía
¿Le importa? Sí: rozar la presa y caerse da rabia y le pasa a cualquiera. ¿No lo sabe ya? Cree que le falta fuerza o altura; pocos saben que llegar justo carga más los dedos.

## Mensaje
Imagina otra presa 10 cm más arriba, salta a por esa y agarra la de verdad al pasar (aún subiendo). *(28-dic; antes: «agárrala antes del momento cero».)*

## Arranques (hoja: `arranques.png`; el resto del vídeo, `clave.png`)
| | forma | pregunta (s 2) | se responde | envío | clar. / curios. / juego / verdad |
|---|---|---|---|---|---|
| **A · Los dos la tocan** (recomendado, el calco) | comparacion | ¿Qué hace ella que él no? | s 19 | al que siempre la roza | 5 / 4 / 4 / 5 |
| B · Sí llegas | choque | ¿Y por qué me caigo si llego? | s 19 | igual | 5 / 4 / 4 / 5 |
| C · Parada en el aire | misterio | ¿Cómo que parada? ¿Y él por qué se cae? | s 19 | al friki de la física | 3 / 5 / 3 / 4 |
Sonido: magnesio y zapatilla al saltar, palmada en la presa, golpe en la colchoneta.
Cuatro fallos (A): retraso, en «tocan» · confusión, no: se ve · irrelevancia, titular en «tú» · desinterés, los dos saltan igual y solo uno se queda.
C es la más rara, pero la menos clara para quien no escala.

## Guion v2 (~32 s, arranque A; desde el s 25 lo sustituye el final 2: texto exacto en `guion.json`)
| s | Voz | Se ve |
|---|---|---|
| 0–4 | Los dos tocan la presa. A él se le va. Ella se queda. | F0: él con los dedos en la presa, resbalando; luego salta ella. Abre L1 |
| 4–6 | Otra vez, más despacio. | Solo él, cámara lenta |
| 6–11 | Él sube, y se para justo en la presa. Es el momento cero: a partir de ahí, solo cae. | La curva se dibuja a la vez que salta; el 0 aparece encima de la raya de la presa. Pausa |
| 11–15 | En una décima ya ha bajado cinco centímetros. Y eso lo frenan los dedos. | Primer plano de las manos, cota de 5 cm. Segundo gancho; Fuss y Niegl en pantalla |
| 15–18 | Ella empuja más con las piernas. Su momento cero queda por encima. | Flechas verdes; su curva pasa la raya |
| 18–23 | Así que llega a la presa todavía subiendo. Y le da tiempo a cerrar la mano. | Pausa en el cruce; tramo verde hasta el 0; cierra las manos. Cierra L1, abre L2 |
| 23–25 | Ahora él. | Repite y se queda. Cierra L2 |
| 25–32 | Salta más alto que la presa. Agárrala antes del momento cero. Y mándaselo a quien siempre la roza. | Los dos arriba; él se suelta y vuelve al F0 |

El momento cero se explica sobre su salto, en una frase y con la acción en marcha, no como definición aparte (`docs/caidas.md`).

No se copia: Carl y Zac, sus frases, el 3D, el decorado ni su «≈30 cm» (no da fuente).

## Cómo se ve el momento cero (hoja: `momento-cero.png`)
Sustituye a la curva de `clave.png`: parecía clase de física y él salta recto, no en arco.
1. **Sube y frena (6–8 s).** De espaldas. Contador grande de velocidad, 10 → 5 → 2, y marcas de magnesio a cada lado: una cada misma fracción de segundo, cada vez más juntas.
2. **CERO (8–10 s).** Corte de sonido. Todo se congela, la sala se oscurece, el magnesio queda flotando y la cámara lo rodea hasta el perfil: brazos a tope, solo las yemas en la presa.
3. **Cae (10–11 s).** Vuelve el sonido de golpe; el contador pasa a rojo y sube: 1, 2, 3…
4. **Cinco centímetros (11–15 s).** Primer plano de la mano en 3D (`Mano3D`) resbalando, con la cota.
5. **Ella (15–23 s).** Mismo recorrido y mismo giro de cámara, para comparar sin explicar. Al llegar a la presa el contador marca 7 y sigue verde: aún sube. Cierra la mano. Raya roja (el cero de él) y verde (el de ella), un palmo por encima.
- **3D:** cámara, pared y magnesio, y el primer plano de la mano. Los personajes, el dibujo de la cuenta sobre el esqueleto de Claro, eres alto (`src/historias/Toca/Cero.tsx`). No pasar de perfil: de frente la cara sale mal.
- **Una cosa cada vez:** contador y marcas mientras sube; solo el 0 en la congelación; rayas solo al comparar.
- **Cifras (caída libre; 400 px = 1 m):** v = √(2·9,8·d): a 37 cm del punto más alto, 10 km/h; a 2 cm, 2; con 20 cm de sobra, 7 km/h y 0,2 s hasta el cero. Son del dibujo, no de un estudio.
- Él sale sin gorro, como en el arranque A (`sinGorro` en `Altos/Cuerpo3`).

### Lo que cambió al animar (borrador 1)
- **Gancho:** los dos llegan casi a la vez (en la hoja, ella esperaba agachada), porque la voz dice «los dos tocan la presa». Cámara lentísima y zoom hasta que a él se le va.
- **Regla final:** «Agárrala antes del momento cero» se ve de perfil, con él haciéndolo bien y el contador de 7 a 0.
- **Envío:** el amigo del gorro la roza y se cae dos veces; él lo mira colgado al lado. Los últimos 13 fotogramas enlazan con el F0.
- **Sonido propio** (`sonidos.py`): tono que baja con la velocidad, corte de música en el cero y golpe grave.

## Las 4 preguntas
Freno: alguien a punto de tocar y el titular que lo cuenta · segundo gancho: s 11, los dedos · hasta el final: falta ver si a él le sale · ya saben: que se resbala; no, qué cambia si saltas más.

## Prueba del fotograma 0
F0 (A): él en el aire, con los dedos en la presa y resbalando; ella agachada, a punto de saltar. Se juega caerse delante de ella.
1. ¿Persona con algo en juego? Sí. 2. ¿≤ 5 palabras clave y contradicción? Sí («la tocas y se te va»). 3. ¿Lo entiende un desconocido en el s 1? Sí. 4. ¿F0 criticado y sin cambiar? No.

## Revisión sí/no
Sin sonido: sí · en juego: sí (orgullo) · pregunta abierta: sí · gancho cada 6–10 s: sí (4, 11, 18, 23) · un mensaje: sí · cumple: sí · guardar/enviar: sí · física: sí · parecido a los últimos: comparte dos personajes lado a lado con Claro, eres alto (28-dic); van separados por dos semanas.

## Fuentes
- Empezar con cadera y piernas, no con los brazos: Climbing Tech Tips, vídeo 17; Philadelphia Rock Gyms, «Deadpointing».
- Cuanto más alto se salta en un lance a dos manos, menos fuerza en los dedos: Fuss y Niegl, «Instrumented climbing holds and dynamics of sport climbing» (The Engineering of Sport 6). Leído solo el resumen. No dice cuántos escaladores ni cuánto baja: no poner cifra.
- Cuándo agarrar: Fuss y Niegl recomiendan saltar más de lo necesario y agarrar cuanto antes, no en el punto muerto. «Agarra al pararte» es el consejo habitual con los pies puestos (deadpoint); aquí saltan sin pies, y él, que llega justo, ya está parado al tocar. Por eso no se usa.

- Momento cero y 5 cm: física, caída libre desde parado (½ · 9,8 · 0,1² = 4,9 cm). Vale si aún no ha agarrado.

## Crítico (26-dic, sobre la v1; aplicado)
1. Obligatorio: «agárrala al pararte», copiado de la referencia, contradecía nuestra propia fuente → «antes de empezar a caer». 2. Conviene: en el F0 él aún no tocaba la presa → ya la toca y resbala. 3. Detalle: «la» sin referente → «tocan la presa».


## Predicción (7 días)
Skip 29–36 % · guardados 10–20/1K · seguidores 1,5–3/1K (bloque; la referencia no enseña los suyos).

## Decisiones de Andrés
- 26-dic 07:57 · OK a preparar la propuesta. «Intenta hacerla muy preciso si ya sabemos que funciona» → calco de la estructura.
- 26-dic 07:57 · «Mejor sin 3D» → todo en 2D, personajes de la cuenta.
- 26-dic 07:55 · Un vídeo ajeno grabado con persona real no sirve de prueba para los nuestros.
- 26-dic 08:22 · Elige el arranque A. Pide explicar «el momento 0 y cuando llega a la pared» → guion v2.
- 26-dic 09:01 · Guion v2: «Sí, está bien». Mucho esfuerzo en que el momento cero se entienda muy bien; ahí «igual considera 3D» (matiza el «sin 3D» de las 07:57). Quiere saber cómo se verá antes de empezar.
- 26-dic 09:08 · OK al plan visual: «dale con ganas». Primero ver el momento cero en movimiento, luego el resto.
- 28-dic 11:39 · Da por bueno el borrador y manda la voz de Danny. Prioridad: que se entienda todo.
- 28-dic 12:17 · Le gusta el vídeo, pero duda del consejo: «¿no debería ser justo cuando los km están a 0? Si te pasas puedes cogerla, pero más difícil». Comprobado con el estudio de 2010 (`docs/conocimiento/cuerpo-rendimiento.md`): el consejo vale para el salto a dos manos, pero el dibujo exagera (20 cm de sobra, 7 km/h). **Propuesto, sin OK:** 10 cm y 5 km/h; voz «Agárrala justo antes del momento cero» (solo esa frase); fuente en pantalla «Fuss y Niegl, 2010»; en el pie, aclarar que con un pie o una mano en la pared se agarra en el cero.
- 28-dic 15:02 · «Quiero que el mensaje quede concreto, chulo y real, que nadie tenga dudas». **Propuesto (boceto: `boceto-cierre.png`):** el cierre pasa a la presa imaginaria: «Imagina otra presa, diez centímetros más arriba. Salta a por esa. Y agarra la de verdad al pasar.» (nadie controla una décima; sí hacia dónde salta). Y una frase de prueba tras «cerrar la mano»: «Lo midieron en cincuenta y siete saltos. Los que salieron, todos así.» (en pantalla: 57 saltos · 18 salieron). Sustituye a «justo antes del momento cero» de las 12:17; 10 cm, 5 km/h y la fuente de 2010 se mantienen. Duración prevista ~39 s.
- 28-dic 15:07 · OK: manda la voz de las frases nuevas. Hecho el final 2 (39,6 s). «Ahora él» va antes de la regla: él es quien la aplica, en un solo salto.

## Contexto para quien produzca
- Escenas en `src/historias/Toca/`: `salto.ts` (física: 400 px = 1 m), `Cero.tsx` (pared que gira), `EscCero.tsx` (momento cero), `EscMano.tsx` (mano 3D). Los tiempos salen de las palabras: con la voz real se recolocan solos, menos la duración de `freno.wav` (1,87 s de «sube» a «presa»), que hay que ajustar.
- `ahoraEl` lleva `pausa` de 0,6 s: el salto se oye sin voz.
- Referencia: `radar/boldr.climbing-18136406185783219/` (fotogramas, voz, `gemini.json`).
- Dibujo: `src/historias/Toca/sala.tsx` (pared, presas y 7 poses); personajes `Espalda` del kit con los colores de E142. 3D solo donde dice «Cómo se ve el momento cero».
- **Vocabulario:** no usar «coger» (en gran parte de Latinoamérica es sexual, y el 55 % del público es de allí): agarrar, quedarse.
- Los dos saltan a dos manos, desde las mismas presas: la única diferencia es cuánto suben. No usar «agarra al pararte» ; decir «momento cero», nunca «punto muerto» (ver Fuentes).
- Titular = lo que dice la voz. Hueco previsto: 11–17 de enero.
