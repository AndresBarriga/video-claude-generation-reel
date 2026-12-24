# E141 · Esto te tiene que parar. Y gira. — borrador con voz, 23-dic
Voz de Danny grabada por Andrés (49,9 s; 44,2 s tras apretar silencios; 136/140 palabras alineadas con Whisper). Plantilla `Tornillo`: roca, tornillo, chapa, cinta y mano en 3D a escala real (`src/historias/Tornillo/escena3d.ts`); personajes de la cuenta. OK de puerta 1: 23-dic 17:21. **Falta el OK de la puerta 3 para publicar.**

## Pie
Esta chapa te tiene que parar… y gira. ¿Te colgarías? 🔩
Suele ser la tuerca, que se ha aflojado: el tornillo sigue dentro, pero si la tuerca se suelta, la chapa se va detrás.
Guárdalo. Antes de colgarte de una chapa, mira:
1. Que no gire.
2. Que no tenga óxido, sobre todo en el tornillo.
3. Que la roca no suene a hueco ni esté agrietada.
¿Dudas? No te cuelgues, y avisa a quien equipa la zona.
Ojo: el del vídeo mide 7 cm, pero los hay más largos, y otros van pegados con resina y no llevan tuerca: si se mueven, no te fíes. Y que brille no garantiza que esté bien por dentro.
Esto explica cómo funciona, no cómo se coloca.
📄 EN 959 · Petzl · DAV/UIAA (2020 y 2025) · Alpine Club of Canada
Mándaselo a quien siempre dice «eso aguanta» 👇
#escalada #escaladadeportiva #seguridadenescalada #chapas #ultimopegue

## Comentario fijado
¿Te has encontrado alguna vez una chapa que giraba? ¿Qué hiciste? 👇

## Límites de las cifras
- 400 kg: unos 4 kN en la chapa en una caída de 2 m con 80 kg (Petzl; la cifra se leyó citada por otra web y cuadra con sumar los dos ramales). Una caída dura llega a unos 6.
- «Unas seis a la vez»: 25 kN / 4 kN = 6,25. En pantalla, seis personas que caen y tiran a la vez (2.400 kg, solo en el instante del tirón; colgadas quietas pesarían unos 480).
- 25 kN es hacia abajo; hacia fuera la norma pide 15. No se dice en el vídeo.
- DAV 2020: 148 seguros elegidos por dudosos. De los diez peores, cinco por la roca, tres se salieron, dos se partieron. Así están dibujados.
- El cono y la pieza se abren exagerados para que se vea.

## Medir (48 h y 7 días)
Predicción: skip 30–38 % · seguidores 1–2,5/1K. No publicarlo a menos de tres semanas de «¿Te colgarías de esto?» ni pegado a «El anillo» (misma forma).

## Revisor (23-dic)
Aplicadas las cuatro: el cono estaba dibujado al revés (ahora es ancho en la punta, entra en la pieza y la abre, en todos los cortes) · la cuerda sale del arnés con su nudo y pasa por delante de las piernas · la tuerca ya no reaparece en «y falta la roca» · los apoyos de los pies son resaltes de roca. Además: el dedo va pegado al canto de la chapa y vuelve a tocarla en el cierre.

## Revisor (24-dic)
Pasado tras los cambios de Andrés. Aplicados los tres obligatorios: la tuerca y la arandela tienen agujero (antes parecía que se partía la cabeza del tornillo) · los seis ya no se quedan flotando, caen sin parar hasta el tirón · las grietas no pisan ninguna chapa. Y tres opcionales: el «400 kg» sale en el tirón, el rótulo de la norma no salta de sitio y los diez seguros ya están puestos al abrir el plano.

## Técnica
Render por escenas en dos procesos y unido sin recodificar (~0,7 fotogramas/s por proceso); el sonido, aparte con `soloAudio` en los datos. Efectos propios en `sonido/` (chapa que tabletea, piedra, golpe grave, trinquete, nudillos en roca maciza y hueca) y música propia sintetizada.
