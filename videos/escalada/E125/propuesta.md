# E125 · Cinco presas, cinco manos — propuesta v2.1 (22-dic, rehecha con métricas del 21-dic)

**Estado: OK de puerta 1 (abajo). En borrador sin voz.**

## PENDIENTE 23-dic · cambiar SOLO el arranque (pedido por Andrés, 22-dic 23:59)
**Antes de empezar: comprobar que no está publicado. Si ya lo está, no se rehace** (las versiones rehechas se quedan en ~2K).

- **Voz nueva (solo esta frase, empalmada):** «La misma mano: aquí te sujeta… aquí te tira.» Sustituye a «Aprietas con todas tus fuerzas… y la mano se te va igual.»
- **0–2 s:** mano 3D grande cerrada en el cazo, con peso colgando, firme.
- **2–4 s:** corte a la misma mano, con el mismo gesto, en el romo verde: resbala. Se corta antes de que se suelte del todo. Sin decir ni escribir «romo» ni cómo se coge.
- **El romo tiene que ser la última imagen del arranque:** «A esta volvemos al final» y «¿Ves la presa del principio?» se refieren a él.
- **No se toca nada más** desde «Cada presa pide una mano distinta…». Revisar solo lo que depende del arranque: empalme de audio y duración, bucle (el cierre rimaba con el F0 antiguo) y 1.ª línea del pie.
- **Pasos:** borrador sin voz del arranque → OK de Andrés → frase de voz → empalme, sin render completo. El OK de puerta 1 de abajo es del arranque anterior.
- **Por qué:** comparación con pregunta abierta («¿por qué aquí no?»). Desde el 20-nov, los arranques de «parece una cosa y es otra» hacen 42K de mediana (n = 12) y los de diagnóstico, 17K (n = 8).
- **Duda honesta:** esa clasificación se hizo sabiendo los resultados, y el arranque actual no es un diagnóstico puro: se parece al de Tres errores al chapar (91K), contado como «parece una cosa y es otra». La mejora es una apuesta, no un hecho. Enseñar a Andrés los dos arranques juntos y que elija.

## Decisiones de Andrés (léelas antes de tocar nada)
- 22-dic 08:28 · Manda como idea un carrusel de @climbpals.app («5 climbing holds and how to use them»). Quiere «un vídeo muy dinámico, uno detrás de otro y enganchando a la gente».
- 22-dic 08:28 · Duda: «no sé si molaría también poner ejemplos de estos mismos en roca». Resuelto a las 08:40.
- 22-dic 08:40 · «Molaría hacer las dos, roco y roca»: cada presa sale en los dos sitios. La mano no se mueve; cambia la pared (~1 s, sin voz).
- 22-dic 08:41 · «Dame el guion, analiza nuestro formato, utiliza las últimas métricas para sacar vídeos ganadores (hook, retención, utilidad)… y ahora producimos».
- De antes, para todos: contenido clave lejos del borde derecho y de abajo; dinamismo constante; ilustración trabajada, no formas básicas; sin logo final.
- Con Andrés: «el vídeo de las cinco presas».
- 22-dic 09:15 · En el romo, «mantener el peso bajo». Su riesgo: «que las manos salgan falsas, las presas no se entiendan bien y la comparación con roca no quede buena» → prueba de dibujo de las cinco manos (roco y roca) antes de animar; todavía sin OK de puerta 1.
- 22-dic 10:07 · Hoja de manos: «El romo sale regulero porque la mano se mezcla con el agarre. Lo demás muy bien.» → romo de roca en granito gris frío, no arenisca.
- 22-dic 10:08 · Nada de personaje en 3D («no va con lo normal de nuestra cuenta. Las manos sí, porque dan detalle»). 3D solo en primeros planos de mano; cuerpo entero con el kit de siempre; corte limpio, nunca mezclados en un plano; mismos colores, tinta y roca.
- 22-dic 13:23 · Borrador: el consejo del pulgar era raro («no hay que abusar, pero a veces hace falta»); la mano del romo salía mal (meñique hundido). Pasa una review externa: «dime si cambiarías algo».
- 22-dic · Nació como E123; pasa a **E125** porque E123 y E124 ya eran otros vídeos en GitHub.
- 22-dic 13:24 · «Ok a todo»: textos nuevos de cazo, regleta, agujero y romo (peso bajo **y cerca de la pared**), aviso ámbar en vez de ✗ en el pulgar. Voz suya a las 13:25: un solo render, directo al final.
- 22-dic 15:14 · Gancho solo con la mano 3D resbalando del romo verde y «?» encima; fuera la escaladora de lado. Rima con el último plano (misma cámara): fallando → bien. Envío del final grande, en la pared, por encima de la mano. Sin re-render completo: dos tramos (0–106 y 1184–1303) empalmados, audio intacto.

## Contexto para quien produzca
1. Referencia: carrusel de 9 láminas, presa sola sobre negro, texto y huella de magnesio. 118 me gusta en un día (visto en su captura). Se coge la idea (cinco presas), **no** su diseño: ni fondo negro, ni presas sueltas, ni huellas de magnesio.
2. Ya estaba en la cola como «Cómo coger cada agarre» (`docs/estado.md`; decisión del 9-dic).
3. `docs/caidas.md`: «lista con explicación» gotea (Físico). Por eso no es una lista: una sola escaladora sube una sola vía, cada presa es el siguiente movimiento, y hay una pregunta abierta (¿cómo se coge la que la tira?) hasta el final.
4. **Manos: lo difícil.** Hay que dibujar cinco manos nuevas, vistas por el dorso, con el peso colgando de verdad. Prohibido de perfil cerrando regleta y dedos como salchichas (gustos.md, E3, E68). `Agarre` del kit es de perfil: no sirve. **Prueba hecha (22-dic):** mano 3D articulada (malla `generic-hand` de @webxr-input-profiles/assets, licencia MIT) que apoya los dedos sola en la presa, con tinta y color plano; código en `src/piezas/mano3d`, hoja en `manos/hoja.png`.
5. Escenario: rocódromo con volúmenes y luz cálida → roca gris de caliza (pinza y agujero) → granito gris redondeado (romo). No el naranja de Kalymnos (acaba de salir en la cinta). **Seguridad:** todo es bloque bajo, sin cuerda; colchoneta debajo a metro y medio en el rocódromo y colchonetas portátiles en roca, visibles en todo plano abierto.
6. Nombres: en Latinoamérica conviven con jug, crimp, pinch, pocket y sloper. En pantalla solo el nombre que dice la voz; las equivalencias, en el pie.

## Base (verificada 22-dic)
- **Cazo:** cabe la mano entera; sirve para descansar (REI). Brazo estirado: ya en `cuerpo-rendimiento.md`.
- **Regleta:** el agarre abierto carga menos los tendones (REI lo da por defecto; UKClimbing prefiere el semiarqueo); el cerrado, con el pulgar encima, es el que más carga (REI, Mammut; UKClimbing: muchos se lesionaron con él).
- **Pinza:** dedos contra pulgar. En roca, las chorreras de caliza (Moon Climbing las cita en España y Grecia).
- **Agujero:** corazón con índice o con anular; los de un dedo, evitarlos salvo nivel muy alto (UKClimbing).
- **Romo:** sin borde; mano abierta con el máximo contacto y peso bajo, colgando debajo; tirar más fuerte no basta (Climbing, Gripped).
- **Lo que las fuentes no dicen:** que el romo sea «la que más tira a la gente». La voz no lo afirma.

## Lo que dicen los datos (`publicados.csv`; seguidores/1K, de `maestra.csv`; 58 reels > 4K vistas, medidos a edades distintas; mediana: skip 30,4 · guardados 5,0/1K · envíos 7,2/1K)
| Qué se copia | De dónde | Números |
|---|---|---|
| Apertura «haces lo que crees que te sujeta… y falla igual» | Tres errores al chapar | skip 29 · 15,3 guard./1K · 11,8 env./1K · 6,2 seg./1K |
| Estructura «cada situación pide algo distinto», una orden por caso | Frenada según la pared | skip 30 · 12,4 · 21,8 · 5,4 seg./1K |
| Algo que pruebas tú en la próxima sesión | Test del canto (73 h) | skip 36 · 20,8 · 20,5 · 63K vistas |
| Tres imágenes distintas en 5 s | Pies de gato de Villena | skip 21,5 (convierte poco: material) |

**Avisos en contra:**
- La misma apertura **falló** en el Codo («Calientas, estiras… y el codo te duele igual», skip 42): no había nadie en peligro en pantalla. Aquí la mano se va desde el fotograma 0.
- Las listas explicadas gotean (Físico, La cuerda se acaba). Aquí: 3–4 s por presa, una orden cada una y la pregunta abierta hasta el romo.
- @betaclimblab: un gesto (115K) gana a cuatro ejercicios (29K). Por eso el romo es el vídeo, con ~10 s, y las otras cuatro son la subida.
- @boldr.climbing ya hizo los romos (44K, 3,8×; su más flojo de los 5, abre quieto). Se copia el mecanismo (roce visible en una barra), no la imagen ni la frase.
- Vídeos de dedos con anatomía (Tus antebrazos ponen la fuerza): skip 45. Nada de tendones dibujados.
- Todo esto son indicios: pocos vídeos por caso, no pruebas.

## Mensaje
Problema: aprietas y la mano se te va. Se lleva: cada presa pide una mano, y el romo se sujeta con el peso, no con fuerza. Se reconoce en 1 s: dedos escurriéndose de una presa redonda.

## Por qué se pararía
¿Le importa? Sí: a todos se nos ha ido la mano de un romo. ¿No lo sabe ya? El nombre sí; bajar la cadera, menos. Riesgo: que al de 6b le suene a básico.

## Gancho
| | Apertura | Mecanismo | Claridad · curiosidad · en juego · verdad |
|---|---|---|---|
| **A (elegida)** | F0: una escaladora en un bloque bajo, colgada de una mano de una presa verde redonda, nudillos apretados; los dedos se escurren y un pie ya está en el aire; colchoneta a metro y medio. **Encuadre:** mano y presa grandes, un tercio del cuadro; detrás, la cara, el pie suelto y la colchoneta. Voz: «Aprietas con todas tus fuerzas… y la mano se te va igual.» | Lo que crees que te sujeta falla | 5 · 5 · 4 · 4 |
| B | «Cinco presas. Si coges esta así, te caes.» | Reto numerado | 5 · 4 · 4 · 4 (anuncia lista: nos echa gente) |
| C | Pared de roca sin color. «Aquí hay cinco presas. ¿Las ves?» | Juego visual | 4 · 4 · 1 · 5 (sin riesgo) |

Se paga en el s ~26 (romo). No se enseña la caída: corte justo antes. Sonido: roce de piel desde el fotograma 0.

## Prueba del fotograma 0 (manual §3)
Quién, qué y qué se juega: una escaladora, apretando una presa redonda de la que se le escurren los dedos, a punto de caer.
1. ¿Persona real con algo en juego? **Sí.**
2. ¿1.ª frase ≤ 5 palabras clave, con número, riesgo u orden? **Sí**: «aprietas · fuerzas · mano · se va».
3. ¿Un desconocido sabe en el s 1 qué se juega? **Sí**: se le va la mano.
4. ¿Aviso previo sin cambiar? **No** (la v1 delataba la respuesta; ahora la presa se ve, pero no cómo se coge).

## Guion (~36 s con voz real)
La mano no se mueve; cambia la pared: roco de color → roca (~1 s, con golpe de sonido). Contador 1–5 fijo arriba.
| s | Voz | Se ve |
|---|---|---|
| 0–4 | «Aprietas con todas tus fuerzas… y la mano se te va igual.» | Tres imágenes: dedos escurriéndose (roco) → el pie se suelta → la misma mano en una panza de roca, igual de mal. Corte antes de caer. |
| 4–7 | «Cada presa pide una mano distinta. A esta volvemos al final.» | Rebobina en movimiento hasta la primera presa. |
| 7–10 | «Cazo: con el brazo doblado te cansas antes. Estíralo y descarga.» | Brazo doblado y temblando → se estira, sacude el otro. Roco azul → agujero grande de caliza. |
| 10–15 | «Regleta: apoya las yemas y empuja con los pies. Montar el pulgar ayuda, pero carga más los dedos: guárdalo para cuando haga falta.» | Yemas → corte a los pies → el pulgar iba a cerrarse y se queda fuera. Listón amarillo → canto fino. |
| 15–18 | «Pinza: manda el pulgar. Apriétalo contra los dedos.» | Sin pulgar resbala; con pulgar se queda. Volumen rosa → chorrera. |
| 18–22 | «Agujero: mete los dedos que entren. Si solo cabe uno, no lo fuerces.» | Dos dedos entran; el de uno, pasa de largo. Roco → agujero de caliza. |
| 22–26 | «Ahora, sin colores. ¿Ves la presa del principio?» | **Segundo gancho:** pared toda gris. Un segundo para buscarla. |
| 26–35 | «Ahí: el romo. No tiene borde. Abre la mano, apoya toda la palma… y mantén el peso bajo y cerca de la pared. Así te sujeta más el roce que la fuerza.» | Se ilumina la panza. Se escurre, barra ROCE en rojo → palma entera, media barra → baja la cadera, barra en verde y la mano se queda. Roca → vuelve al romo verde del principio, ya sujeta. |
| 35–38 | «Mándaselo a ese que todo lo arregla apretando.» | Aprieta otra vez: F0 (bucle), sin logo. |

## Las 4 preguntas
- Qué frena el dedo en 3 s: aprieta todo lo que puede y la mano se va igual.
- Segundo gancho: s 22, la pared sin color y «¿ves la presa del principio?».
- Qué retiene: saber cómo se coge esa, un cambio de pared cada 3–5 s y el contador.
- Qué sabe ya la gente: los nombres. No qué orden sencilla pide cada una.

## Utilidad
Cinco órdenes para la próxima sesión: estira el brazo · empuja con los pies · aprieta el pulgar · los dedos que quepan · baja la cadera. Van en el pie como lista «Guárdalo». Comentario fijado: «¿Cuál se te da peor?».

## Revisión sí/no
Sin sonido: sí. En juego en el s 1: sí. Gancho nuevo cada 6–10 s: sí. Un solo mensaje: sí (cada presa, su mano). Cumple el gancho: sí, s 26. Motivo para mandarlo: sí. Física y seguridad: sí (sin monodedos, sin arqueo por defecto, bloque bajo). Se parece a los últimos: no.

## Fuentes (pie)
UKClimbing, «Handholds and Grip Technique» 1 y 2 · REI Expert Advice, «How to Use Rock Climbing Holds» · Climbing, «How to Climb Slopers» · Gripped, «The Four Essential Gym Holds» · Moon Climbing, «Training for Pinches».

## Predicción
Skip 30–37 % (la apertura que copia dio 29, pero 5 de las 6 últimas predicciones se quedaron cortas). Guardados 12–20/1K. Envíos 12–20/1K. Seguidores 3–5/1K.

## Crítico
v1 (22-dic): escaladora alta sin cuerda → bloque bajo con colchoneta (obligatorio, aplicado) · el F0 ya contestaba «¿en cuál?» y luego había un plano quieto → la pregunta pasa a ser cómo se coge, y se rebobina en movimiento (conviene, aplicado). El crítico comprobó UKClimbing y Gripped; REI, Climbing y Moon, no. 
v2 (22-dic): sin obligatorias · segundo gancho y frase del pulgar mejor dichos, encuadre del F0 aclarado (aplicado).

OK de Andrés (puerta 1): 2026-12-22 10:07 (v2.1 y hoja de manos: «Lo demás muy bien. En romo peso bajo sí. ¿Hacemos esto?»)
