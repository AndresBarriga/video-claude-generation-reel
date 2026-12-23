# E130 · ¿Te colgarías de esto? (el friend) — final 23-dic
Voz de Danny grabada por Andrés (46,4 s, 140/144 palabras alineadas con Whisper). Plantilla `Friend`: friend, fisura y mano en 3D (`src/historias/Friend/escena3d.ts`); ella, de espaldas con el dibujo de la cuenta. OK de puerta 1: 23-dic 11:42. Sin borrador sin voz, a petición de Andrés («tiras todo»).

## Pie
¿Te colgarías de una pieza que nadie ha clavado? 🧗
Se llama friend y no aguanta a pesar de tu peso, sino gracias a él: tu peso baja el eje, las levas giran y se abren contra la roca. Con 80 kilos quietos, unos 160 contra cada lado.
Guárdalo:
· Cuanto más tiras, más empuja.
· Para sacarlo: primero sin peso, luego el gatillo.
· Aguanta lo que aguante la roca. Mojada, sucia, con hielo o suelta: no te fíes.
Esto explica cómo funciona, no cómo se coloca: eso se aprende con alguien que sepa.
Fuentes: Black Diamond (instrucciones Camalot), Metolius (Cam Manual), V. Kodas.
Mándaselo a tu compañero de cuerda, a ver si él se colgaría 👇
#escalada #escaladaclasica #friends #materialdeescalada #ultimopegue

## Comentario fijado
Se llama «friend» porque era un secreto: para no destapar el invento delante de otros, a Ray Jardine le preguntaron si había traído a sus… «amigos». ¿Te has colgado alguna vez de uno? 👇

## Límites de la cifra
Grieta de lados paralelos y carga quieta de 80 kg colgada directa del friend (2,04 veces por lado con 13,75°). En una caída la carga es mayor. Que las levas se abran sin roca es una vista explicativa: con roca apenas se mueven.

## Medir (48 h y 7 días)
Predicción: skip 32–42 % · seguidores 0,5–1,5/1K · es de alcance.

## Revisor (23-dic)
47,0 s · qa-final OK (−15,1 LUFS, pico −1,3 dBTP) · 0 fotogramas partidos · subtítulos con desfase medio de 0,01 s.
Aplicadas: pico de audio (estaba en −0,2) · s 19: flotaba al subir a la escalera, ahora sube peldaño a peldaño · s 33: la cinta desaparecía de la anilla, ahora sigue floja · s 27: 160 kg sale directo.

## Técnica
Renderizado por escenas en dos procesos y unido sin recodificar (~1 fotograma/s por proceso); el sonido, aparte con `soloAudio` en los datos.

## Corrección (23-dic, 14:30)
En el primer final, al apretar el gatillo las levas se veían MÁS anchas (la cola salía por el otro lado: 0,79 dm con media grieta de 0,56), justo lo contrario de «las cierra». Corregido en `escena3d.ts` (giro 1,3 → 1,15 y pieza más corta): ahora se estrechan un 25 %. **No publicar el primer final.** Rehecho entero (15:03) y pico de audio limitado aparte; `previews/E130.mp4` ya es la versión corregida.

**OK de Andrés (puerta 3): 2026-12-23 15:15** («¿me valen los finales? Sí»). Listo para publicar.
