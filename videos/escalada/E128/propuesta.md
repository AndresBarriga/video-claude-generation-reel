# E128 · La culpa es de un árbol (encuentra tu vía con el croquis)

**Estado: puerta 1 abierta. Andrés ha elegido el arranque A (23-dic 09:57); falta su OK al guion.**

## Opinión
Buena: le ha pasado a casi todo el que escala en roca y nadie lo cuenta. Riesgo: no hay ningún vídeo de croquis con datos; es una apuesta. Lo que la salva es que sea un juego (qué falta en esta pared), no una clase de símbolos.

## Mensaje
Llegas a la pared con el croquis y te metes en una vía que no es. El croquis no te da los pasos: te dice cuál es la tuya, si te cuadra también la forma de la roca y no solo el árbol.

## Arranque elegido: A (`choque`)
- F0: ella apurada a media pared, cuerda debajo. «¿ESTO ES UN 6a?»
- Pregunta del s 2: «¿cómo se ha equivocado?» · se responde en el s 24 aprox. · se lo manda a: el que siempre dice «es esta, seguro».
- Cambio frente a los dibujos: el croquis ya no aparece entero en el s 5 (enseñaba la respuesta). En su lugar, «y la culpa es de un árbol».

## Guion (≈ 38 s)
| s | Voz | Pantalla |
|---|---|---|
| 0–5 gancho | ¿Esto es un seis a? No. Te has metido en la vía equivocada. Y la culpa es de un árbol. | Ella apurada (cerca) → plano general con quien asegura (mano de freno en la cuerda) y rótulos «VÍA EQUIVOCADA» y «7a · más difícil» (superpuestos, no pintados en la roca) → el árbol |
| 5–10 croquis | En el croquis estaba clarísimo: un árbol, y la segunda vía a su derecha. | Papel plano, dibujo del árbol; se cuentan «1, 2»; el 6a en rojo. La sonrisa está dibujada, sin mencionarla |
| 10–16 pared | Pero en la roca no hay líneas, solo filas de chapas. Desde el árbol: una, dos. Y para arriba. | El papel se levanta, las líneas desaparecen; las dos filas de chapas se iluminan al contarlas |
| 16–21 juego | Este dibujo tiene algo que la pared no tiene. ¿Lo ves? | Croquis arriba (la sonrisa, tan grande como el árbol), pared abajo; barra de 3 s |
| 21–26 pista | Esta sonrisa. Así se dibuja un desplome: una barriga en la roca. | La sonrisa del papel se hincha y se vuelve barriga |
| 26–31 giro | Y aquí no hay barriga. Está allí. Al lado de otro árbol. | La cámara viaja a la derecha: segundo árbol y la barriga |
| 31–35 pago | Árbol, barriga, la segunda. Ese sí es tu seis a. | Se encienden una a una; el croquis encaja encima de la pared |
| 35–39 cierre | No te fíes solo del árbol: que te cuadre también la roca. Mándaselo a quien siempre dice: es esta, seguro. | Ella a pie de la buena; la cámara vuelve a la equivocada = F0 |

## Las 4 preguntas
Frena: ella apurada y «¿esto es un 6a?» · segundo gancho: «la culpa es de un árbol» (s 4) y el juego (s 16) · retiene: dónde está su vía de verdad · ya sabe: que un croquis tiene líneas; no sabe que con una sola referencia te equivocas ni qué es la sonrisa.

## Prueba del fotograma 0
Persona con algo en juego: sí (orgullo y caída) · frase corta con riesgo: sí · un no escalador lo entiende en 1 s: a medias (no sabe qué es un 6a, pero ve que está apurada; el s 2 lo aclara con «7a» en rojo) · F0 ya criticado sin cambiar: no.

## Símbolos comprobados (23-dic)
| Marca | Significa | Ortovox | Guías Cumbre |
|---|---|---|---|
| × | chapa (parabolt; Guías Cumbre: «parabolt o spit») | sí | sí |
| media luna con dientes | desplome | sí | sí |
| círculo | reunión | círculo con raya o punto | círculo |
- Un punto NO es una chapa (buril en Guías Cumbre, reunión en Ortovox). El techo se dibuja distinto en cada una: decir «desplome», no «techo».
- Al pie: cada guía tiene su leyenda; en muchas de deportiva solo hay foto con líneas; en algunas escuelas el nombre está pintado abajo; cuenta también las chapas.

## Fuentes
- Ortovox Safety Academy, TopoErklaerungDownload_EN.pdf · Guías Cumbre, «Simbología en los topos de escalada» (también: trasladar el croquis a la pared pide observación) · soygreen.info, «Entender las guías de escalada».
- Mountain Hardwear, «Route finding»: busca en la pared lo que marca el croquis (techos, repisas, árboles); la forma de la roca es más fiable que el magnesio o el material fijo; si es más duro de lo esperado, vuelve a mirar el croquis.
- «Que te cuadre también la roca» es síntesis nuestra, no cita.

## Crítico (23-dic)
1. Obligatorio: la 1.ª frase usa grados y un no escalador no los entiende; pedía abrir con «Se ha metido en la vía equivocada». **Aplicado a medias:** «vía equivocada» entra en el s 2 y se añade quien asegura; se mantiene la 1.ª frase que eligió Andrés. Decide él.
2. Conviene: «dos pistas» no cuadraba (ella ya usó dos). Aplicado.
3. Conviene: «una, dos» no decía qué cuenta y el juego no se podía resolver. Aplicado.
Los símbolos se han visto dibujados en las dos fuentes (el crítico no pudo verlos).

## Predicción (7 días)
Skip 32–42 % · seguidores 2–5/1K. (Fallamos 10 de 10 en skip, siempre por optimistas.)

## Decisiones de Andrés
- 23-dic 09:26: elige «ver cómo el croquis cobra vida» frente a buscar la pared en un mapa.
- 09:46: cambia el enfoque: un croquis no te da los pasos; sirve para orientarte y saber cuál es tu vía (el árbol, la barriguita).
- 09:57: «El primer arranque me parece bastante bueno. Si somos capaces de hacer bien este vídeo, está guay.»

## Contexto para quien produzca
- Pared 3D en `src/historias/Croquis/` (`malla.ts`: forma, papel, roca y tinta; `Pared.tsx`: cámara y ola `o.r` en metros). Falta: segundo árbol a la derecha con la barriga, y quitar la barriga del primer tramo. Escaladora: `Giro/Espalda.tsx`.
- Pulir: que el subtítulo no tape los grados; interrogantes tapados; manos tocando roca; cuerda.
- Referencia del mecanismo (no copiar): montes.travel, 106K, 50× su mediana; el mapa se levanta en el s 3.
