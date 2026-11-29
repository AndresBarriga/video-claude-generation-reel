# E81 · voz v5 (29-nov): gancho nuevo + CTA «TEST» (aprobado por Andrés)
Mismo ElevenLabs («Danny», ajustes v4). Cuatro tomas sueltas; el resto de voz.mp3 no cambia (se empalma como `voz-frase3.mp3`). El texto completo de la nueva voz está en `texto-voz.txt` (`npm run texto -- E81`).

| Toma | Dónde | Texto a grabar | Sustituye / notas |
|---|---|---|---|
| A | Escena 1 (0 s) | Tu compañero va a chapar y tu grigri se bloquea. | Sustituye «¿Tu grigri se bloquea cuando van a chapar?». Tono de escena en curso, no de pregunta. La escena 2 sigue igual. |
| B | Nueva, tras la escena 4 (≈15 s) | Si chapas tú, comenta TEST y te mando el test de chapaje. Ahora, las tres reglas. | Escena `gTest`: «COMENTA TEST» + captura real del test (paso 4/9). «TEST» claro y algo más lento. |
| D | Escena 8 (tarjeta) | Es la técnica de Petzl. Con otro aparato, mira su manual. | Versión más corta (la tarjeta duraba >4 s). |
| C | Escena final | Comenta TEST y te mando el test de chapaje: nueve preguntas, dos minutos. | Sustituye «Mándaselo a quien te asegura.» (pasa al pie). Una sola petición. |

Hecho en el repo (29-nov): `G3Test.tsx` (escena nueva), `GCta` con «COMENTA TEST» grande (y=950, zona segura), guion y sonido actualizados. Pendiente: audio nuevo → `npm run voz -- E81 --audio ruta` + `python3 tools/alinear-fw.py E81`, render, `qa-final`, hoja.
Antes de publicar: LinkDM activo en el post de E81 con la palabra TEST (variantes TEST/test/Test) y probar el DM desde otra cuenta.
Medir: comentarios por 1.000 vistas frente a E79 (5 con 64K) y E80. Gancho y CTA cambian a la vez: el efecto no se separa.


## Actualización 29-nov (tarde)
Sin CTA a mitad. Tomas necesarias: A (gancho nuevo), D, C (cierre «Comenta TEST…»). La toma B ya no hace falta. Gancho: la cuerda corre, tirón, grigri bloquea → «NO SALE CUERDA» (bloqueo a 0,8 s). Escena final = móvil «COMENTA TEST» con bucle al gancho.

Audio v5 recibido (29-nov 11:09, Danny v4): 36,6 s tras apretar silencios; sincronizado con faster-whisper (105/110 palabras); final.mp4 renderizado (−15,1 LUFS, pico −1,4). Aviso: negro de ~0,13 s a 31,5 s (transición al final), pendiente de revisar.

29-nov 11:40 · Cambios por revisión de Andrés: (1) lupa del grigri más alejada (se ve el bucle completo de la cuerda; antes cortaba el arco y parecía cuerda doble, s 4); (2) tras «FRENO ANULADO» (s 14) lupa pequeña con la escaladora cayendo al suelo + rótulo «SI CAE, AL SUELO».

29-nov 12:00 · Arreglado el negro de 0,13 s (fondo oscuro de la escena final sin contenido): el rótulo COMENTA TEST y el móvil entran desde el primer fotograma. qa-final sin avisos.
