# Prueba Muse (Meta) · 9-dic · usar Muse para cruzar datos, no para publicar

**Decisión (Andrés, 9-dic):** Muse no publica por nosotros. Solo cruza información (seguidores, guardados, patrones) a la que la API (`docs/metricas-api.md`) no llega.

## Qué no tenemos hoy (y le preguntaríamos)
- Seguidores reales por reel: la API no los da; ahora los estimamos repartiendo las altas diarias.
- Quiénes son los seguidores: si escalan, en roca o en rocódromo, qué nivel tienen, de dónde son. Ahora sale de historias con n≈70–130 (`audiencia.md`).
- Qué más guardan o siguen nuestros seguidores: cuentas y temas que comparten con nosotros.
- Patrones en los comentarios y DMs de todos los vídeos.

## Riesgos (comprobar primero)
1. **Desde qué cuenta habla Muse.** Si está en la cuenta personal de Andrés, ve sus guardados y su feed, no los de @ultimo.pegue. Así no sirve.
2. **Privacidad.** Es muy probable que no enseñe guardados ni actividad de otras personas. Lo realista es que saque perfiles públicos de seguidores y nuestros comentarios/DMs.
3. **Que se invente cifras.** Ninguna cifra de Muse se usa si no ha pasado el control 0.

## Pasos (~1 h; parar en el primero que falle)
0. **Control:** preguntarle una cifra que ya sabemos (guardados y vistas de «Cómo chapar» y de «Pies de gato» en `datos/publicados.csv`). Si se aleja más de ~10 %, o la inventa, sus números no sirven y solo nos quedamos con lo cualitativo.
1. «¿Qué reels de @ultimo.pegue hicieron que más gente empezara a seguir la cuenta?» → comparar con nuestras estimaciones (H14: con cuerda > material).
2. «Mira mis últimos ~200 seguidores: ¿cuántos parecen escaladores?, ¿roca o rocódromo?, ¿qué otras cuentas de escalada siguen?» → comparar con `audiencia.md` (43 % rocódromo, 88 % grigri).
3. «Agrupa los comentarios y DMs de todos los reels por tema y por miedo o duda que expresan» → frases para el banco de `audiencia.md`.
4. «Entre nuestros seguidores, ¿qué tipo de reels de escalada de otras cuentas guardan o envían más?» → seguramente no lo dé. Si lo da, es lo más valioso de la prueba.

**Ampliación (9-dic, Andrés: el 4 es el más interesante).** Hecho: Muse habla desde @ultimo.pegue y no enseña guardados de otras personas.
5. Dónde abandona la gente: la curva de retención segundo a segundo de 3 reels (comparar con la gráfica de la app).
6. Huecos: temas que pide la audiencia y nadie cubre en español.
7. Reels de prueba: no seguidores frente a seguidores; qué haría que se compartieran con todos.
8. El algoritmo: solo como prueba barata. Probablemente dé la versión oficial; vale si da algo concreto de nuestra cuenta.
9. Lo que más mueve a seguir: qué hicieron los seguidores nuevos justo antes de seguir.

## Cómo se apunta
Pregunta, respuesta resumida y comprobación (✓ coincide / ✗ no coincide / ? no se puede comprobar) en este archivo. Lo que se confirme pasa a `audiencia.md` o a `registro/hipotesis.md`. Muse sirve si pasa el control 0 y da al menos una cosa nueva comprobable en los pasos 1–4.

## Resultados
- 9-dic · Control 0 superado (Andrés: las comprobaciones cuadran). Se descartan las preguntas que ya contestan nuestros datos (retención, cifras por reel). Va una sola petición con: comentarios cruzados, huecos, límites de los reels de prueba, qué empuja a seguir y el algoritmo.
