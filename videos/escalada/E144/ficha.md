# E144 · La tocas y se te va (el momento cero)

## Pie
La tocas… y se te va 👀 Por qué fallas los lances en escalada, aunque llegues.
Guárdalo para tu próxima sesión:
1 · Imagina otra presa 10 cm más arriba y salta a por esa.
2 · Empuja con las piernas; los brazos guían.
3 · Agarra la de verdad al pasar, mientras aún subes.
Vale para saltos a dos manos. Si te queda un pie o una mano en la pared, lo habitual es agarrar justo en el momento cero, cuando ni subes ni bajas.
Prueba primero en un paso fácil y con la caída limpia: colchoneta debajo y nadie en medio.
Fuente: Fuss y Niegl (2010), 9 escaladores y 57 saltos a dos manos: salieron 18, todos agarrando antes del momento cero. Los 5 cm: caída libre en una décima.
Mándaselo a quien siempre la roza 👇
#escalada #bloque #rocodromo #tecnicadeescalada #ultimopegue

## Comentario fijado
¿Qué te pasa más: no llegas, o llegas y se te va? 👇

## Producción
- Final 2 del 28-dic, 39,6 s. Sustituye al final 1 (33,6 s), que decía «agárrala antes del momento cero» con 20 cm de sobra y 7 km/h.
- Voz de Danny en dos audios de Andrés (`voz-danny.mp3` y `voz-danny-2.mp3`), unidos por `pausas.py`. Whisper: 113/117 palabras. Oye «vivieron» por «midieron»: comprobado que es sesgo del idioma (el sonido apoya «midieron») y el subtítulo lo escribe.
- Repetir: `python3 videos/escalada/E144/pausas.py /tmp/v.wav` → `npm run voz -- E144 --audio /tmp/v.wav --sin-apretar` → `alinear-fw.py` → `afina.py` → `npm run sonido` → `npm run render`.
- Escenas nuevas: `EscMedido.tsx` (57 saltos, 18 salieron) y `EscRegla.tsx` (la presa imaginaria).
- Revisor del final 1, aplicado: presas pegadas a la pared de perfil; magnesio fuera de las manos; manga amarilla en la mano de ella.
- Revisor del final 2, aplicado: el contador se queda en los 5 km/h del contacto (bajaba a 0 junto al ✓ y decía lo contrario); presa imaginaria más visible, con la raya verde del cero; las figuras que caen se apagan antes de la colchoneta.
- Sonido: tras el render, limitador a −1,9 dB sobre el `final.mp4` (el pico real pasaba de −1 dBTP); al repetir el render, repetirlo.
- Bucle: último fotograma enlaza con el primero (SSIM 0,87).
- Portada: s 1,6 (él, dedos resbalando y titular).

## Predicción y qué se prueba
Skip 29–36 % · guardados 10–20/1K · seguidores 1,5–3/1K a 7 días. Hipótesis: calcar la estructura de un vídeo animado ajeno que funcionó (@boldr.climbing, 9,3× su mediana) funciona también en español y con público de cuerda. A vigilar: 39,6 s frente a los 27 de la referencia; mirar si la curva cae en el estudio (s 25–29).
