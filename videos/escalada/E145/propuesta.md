# E145 · Le faltan cinco metros (¿por dónde cortas la cuerda?)

**Estado: propuesta del 27-dic-2026, a la espera de que Andrés elija arranque y dé el OK de la puerta 1.** Hoja: `arranques.png`. Stories: `story-1.png`, `story-2.png`.

## Opinión
Sí. La solución (cortar tu única cuerda) es lo último que haría nadie, y la respuesta tentadora, por la mitad, falla por cinco metros. Se contesta con un número, así que es fácil comentar.
**Riesgo principal:** que se haga bola con las cuentas. Por eso solo hay tres cifras de partida (60, 30, 50) y dos colores de cuerda tras el corte.
**Segundo riesgo:** que se tome por una técnica. Se dice en voz que es un acertijo.

## Por qué se pararía
- **¿Le importa?** Se ve a alguien colgado sin cuerda a cinco metros del suelo; y pica: «¿yo habría cortado bien?».
- **¿No lo sabe ya?** El acertijo circula en inglés; en español no lo hemos comprobado.

## Mensaje
Si la cuerda no llega doblada, un trozo fijo arriba baja el punto desde el que la doblas. **Se lleva:** doblada, tu cuerda llega a la mitad; mide cada bajada antes de subir.

## Las cuentas
Pared 60 m, parada a 30, cuerda 50. Si dejas `x` arriba: llegas a la parada si x + (50 − x)/2 ≥ 30 → **x ≥ 10**; llegas al suelo si 50 − x ≥ 30 → **x ≤ 20**.

| Dejas arriba | Hasta dónde llegas | Te queda para los últimos 30 | |
|---|---|---|---|
| 0 | 25 | — | no llega a la parada |
| 5 | 27,5 | — | no llega a la parada |
| **15** | **32,5** | **35** | **llega** |
| 25 (mitad) | 37,5 | 25 | faltan 5 |
| 35 | 42,5 | 15 | faltan 15 |

Los nudos se comen parte de los 2,5 m de margen: se dice en el pie.

## Los 3 arranques
| | Forma | Pregunta del s 2 | Se responde | Claridad | Curiosidad | En juego | Verdad |
|---|---|---|---|---|---|---|---|
| **A · Le faltan cinco metros** (recomendada) | `reto` | ¿Por dónde había que cortar? | s 35 | 5 | 4 | 5 | 5 |
| B · Solo tienes una navaja | `decision` | ¿Qué haría yo? | s 35 | 5 | 4 | 3 | 5 |
| C · Corta tu única cuerda | `choque` | ¿Cómo que la corto? | s 19 | 4 | 5 | 4 | 5 |

- **Por qué A:** empieza con el fallo ya consumado y esconde la causa; se entiende sin escalar. Además no abre con la navaja, que ya fue el fotograma 0 de «¿Cortas?».
- **Por qué no B:** el fotograma 0 es una pared con un muñeco diminuto. **Por qué no C:** es la frase más fuerte, pero regala que hay que cortar y se parece a «¿Cortas?».
- **Envío:** a tu compañero de cuerda, a ver por dónde corta él.
- **Sonido (A):** viento y roce de cuerda desde el fotograma 0; golpe seco al llegar al nudo; un solo corte de navaja en el s 3.
- **Los 4 fallos (A):** retraso: no · confusión: no, sin jerga («parada», no «reunión») · irrelevancia: no · desinterés: no.

## Prueba del fotograma 0
F0: un escalador, colgado de la última punta de su cuerda, mira el suelo que tiene cinco metros más abajo; se juega el golpe.
1. ¿Persona con algo en juego? **Sí.** 2. ¿Frase corta con número? **Sí** («Le faltan cinco metros»). 3. ¿Lo entiende quien no escala en el s 1? **Sí.** 4. ¿F0 ya criticado y sin cambiar? **No, es nuevo** (sí a la prueba).

## Guion
El texto exacto manda en `guion.json`.
| s | Voz | Pantalla | Bucle |
|---|---|---|---|
| 0–3 | Le faltan cinco metros. Y no hay más cuerda. | Colgado; primer plano de la punta con el nudo | abre: ¿por dónde había que cortar? |
| 3–6 | Tuvo que cortarla. Y cortó mal. ¿Por dónde cortas tú? | Navaja en la cuerda → rebobina hasta arriba | |
| 6–11 | Sesenta metros de pared, una sola parada a la mitad… y cincuenta de cuerda. | La cuerda cae y no toca el suelo | abre: ¿por qué cortarla? |
| 11–16 | Para recuperarla tienes que bajar con ella doblada. Y doblada no llega ni a la parada. | Se dobla: 50 → 25 | |
| 16–23 | Así que la cortas. Un trozo se queda atado arriba, con un lazo al final. El resto pasa doblado por ese lazo. | Azul fijo, naranja doblado | cierra |
| 23–30 | Él cortó por la mitad. Llega a la parada, tira, la recupera… y ahora son veinticinco para bajar treinta. | Vuelve al fotograma 0 | |
| 30–35 | Última oportunidad: ¿cuántos metros dejas arriba? | Marcas de 5, 15, 25 y 35; pausa de 1,2 s | abre: ¿llega esta vez? |
| 35–43 | Quince. Llegas a la parada, tiras y recuperas treinta y cinco. La atas ahí, sin doblar: treinta y cinco para bajar treinta. | Para en el lazo y pasa a las dos hebras; en la parada tira, ata y baja en un solo cabo hasta el suelo | cierra todo |
| 43–48 | Es un acertijo, no un plan: en la pared de verdad, mide cada bajada antes de subir. | En el suelo, sin cuerda, mirando arriba | |
| 48–51 | Mándaselo a tu compañero, a ver por dónde corta. | La navaja vuelve a la cuerda → fotograma 0 | |

**Si la story da datos:** «Él cortó por la mitad» pasa a «Como el X % de vosotros, cortó por la mitad». Solo con el porcentaje real.

## Las 4 preguntas
Qué frena el dedo: colgado sin cuerda + cifra · segundo gancho: s 30, «última oportunidad» · qué retiene: saber el número y si esta vez llega · qué sabe ya la gente: que doblada la cuerda llega a la mitad.

## Revisión sí/no
Sin sonido: sí · algo en juego: sí · pregunta abierta hasta el s 35: sí · gancho cada 6–10 s: sí · un mensaje: sí · cumple lo prometido: sí · motivo de envío: sí · física y seguridad: sí, con los detalles de «Contexto» · **parecido a los últimos: ojo**, comparte tema con «Los últimos cinco metros» (10-ene) y con «¿Llega tu cuerda?» (nov.).

## Stories para preguntar (antes de producir)
1. `story-1.png`: el problema. 2. `story-2.png`: cómo funciona el corte y «¿cuántos metros dejas arriba?», con encuesta de cuatro opciones: **5 · 15 · 25 · 35** (solo vale 15). No decir la respuesta: «la solución, en un vídeo».

## Fuentes
- Las cuentas son nuestras (tabla de arriba).
- Mismo acertijo con 100 m, 80 de cuerda y parada a 50: Alpinesavvy, «Head scratcher: can you solve this rappel problem?» (parte de la solución es de pago). Dice que Albin Thunander, aspirante a guía sueco, lo resolvió en la vida real. **No dice** dónde, cuándo ni con qué medidas: no va en voz hasta confirmarlo con él.
- El acertijo es anterior: foro de Mountain Project («Climbing riddle», 80 m y 60 de cuerda). No presentarlo como invento nuestro.

## Crítico (27-dic, aplicado)
1. Obligatorio: «35 doblados llegan a la parada» era falso sin los 15 fijos → reescrito, y maniobra detallada. 2. Conviene: «su punta» no se entiende → «un lazo». 3. Conviene: fotograma 0 con figura pequeña → pendiente, ver Contexto. «Cortó por donde no era» → «Tuvo que cortarla. Y cortó mal».

## Predicción (7 días)
Skip 28–35 % · envíos altos para la cuenta · seguidores 60–180. Más comentarios y envíos que seguidores.

## Decisiones de Andrés
- 27-dic 09:26 · Trae la captura de @alpinesavvy: «este concepto en vídeo».
- 27-dic 09:30 · Lo ve; quiere que sea original, que la gente se involucre y cuidado con el gancho. Abierto a más de un acertijo.
- 27-dic 09:39 · «Por dónde cortas» no se entendía de entrada; luego aclara que estaba medio dormido y sin leer. Se mantiene el gancho sin cuentas.
- 27-dic 09:42 · «Sí, lo entiendo, puedes probar a hacerlo»: OK a preparar propuesta, story y arranques. No es el OK de la puerta 1.
- 27-dic 14:35 · «Déjalo apuntado»: aparcado, sin arranque elegido.

## Contexto para quien produzca
- Bocetos: `src/historias/Navaja/` (`HojaNavaja`, `StoryNavaja`). El personaje lleva la manga y la piel de la mano de primer plano de «¿Esto es trampa?».
- **Seguridad en el dibujo:** nudo en cada punta al rapelar y se deshace antes de recuperar; anclado (cabo azul) arriba, en la punta del trozo fijo y en la parada antes de soltarse; la mano de freno siempre en la cuerda; el nudo que une el trozo fijo es un ocho con gaza.
- Decir «parada», no «reunión». Nada de cifras con decimales en pantalla.
- No calcar los números ni el gráfico de Alpinesavvy.
- **La maniobra, paso a paso (no saltarse ninguno en pantalla):** baja por el trozo fijo en un cabo → en el lazo se para, se cuelga del cabo azul y pasa el aparato a las dos hebras → en la parada se ancla, quita los nudos de las puntas, tira y recupera → ata un extremo a la parada, nudo en el otro y baja en un cabo.
- **Fotograma 0:** con cinco metros a escala el muñeco sale pequeño. Al producir, probar el plano desde arriba (él grande, el suelo al fondo), que en 3D ya se ha usado para mirar al vacío.
- **Falta (por eso `verificado: false`):** que alguien que rapele en vías largas repase la maniobra.
- **Fecha:** 12–15 de enero, separado de «Los últimos cinco metros» (10-ene). Quizá otro título para no repetir «cinco metros».
- Si funciona, siguiente acertijo: una frontal para cuatro (cruzan de dos en dos). Sin verificar.
