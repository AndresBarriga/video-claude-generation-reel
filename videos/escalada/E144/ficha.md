# E144 · La tocas y se te va (el momento cero)

## Pie
La tocas… y se te va 👀 Por qué fallas los lances en escalada, aunque llegues.
Al saltar subes, te paras un instante y caes. Si ese momento cero cae justo en la presa, ya no te queda margen: todo lo frenan los dedos.
Guárdalo para tu próxima sesión:
1 · Agáchate y empuja con las piernas; los brazos guían.
2 · Apunta un palmo por encima de la presa, no a la presa.
3 · Agárrala mientras aún subes.
Prueba primero en un paso fácil y con la caída limpia: colchoneta debajo y nadie en medio.
Fuente: Fuss y Niegl (2006), saltos a dos manos. Los 5 cm: caída libre en una décima.
Mándaselo a quien siempre la roza 👇
#escalada #bloque #rocodromo #tecnicadeescalada #ultimopegue

## Comentario fijado
¿Qué te pasa más: no llegas, o llegas y se te va? 👇

## Producción
- Final del 28-dic, 33,6 s. Voz de Danny generada por Andrés; Whisper 98/98 palabras sobre la voz y 97/98 sobre la mezcla final.
- Pausas a medida (`pausas.py`): 0,56 s tras «en la presa.» para que se lea el cero; las demás, entre 0,2 y 0,45. Tras `alinear-fw.py`, pasar `afina.py`.
- Repetir: `python3 videos/escalada/E144/pausas.py videos/escalada/E144/voz-danny.mp3 /tmp/v.wav` → `npm run voz -- E144 --audio /tmp/v.wav --sin-apretar` → `alinear-fw.py` → `afina.py` → `npm run sonido` → `npm run render`.
- Cambio tras el borrador: en «la presa» la cámara se va a los dedos de él (antes, el mismo plano hasta el s 2).
- Revisor (28-dic), aplicado: presas pegadas a la pared de perfil (obligatorio); magnesio fuera de las manos; manga amarilla visible en la mano de ella.
- Bucle: el último fotograma enlaza con el primero (SSIM 0,87, medido a mano: `npm run zonas` no leyó el valor).
- Portada: s 1,6 (él, dedos resbalando y titular).

## Predicción y qué se prueba
Skip 29–36 % · guardados 10–20/1K · seguidores 1,5–3/1K a 7 días. Hipótesis: calcar la estructura de un vídeo animado ajeno que funcionó (@boldr.climbing, 9,3× su mediana) funciona también en español y con público de cuerda.
