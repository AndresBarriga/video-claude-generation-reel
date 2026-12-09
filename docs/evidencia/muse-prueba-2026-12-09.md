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

### 9-dic · Respuesta 1 (32 reels, 1-nov → 9-dic; texto completo pegado por Andrés en el chat)
**Lo que Muse ve y nuestra API no**
- **Seguidores reales por reel ("Follows")**, comparados con nuestra estimación: La segunda chapa **2.179** (estimábamos 863) · Cómo chapar **538** (419) · Frenada **484** (295) · Pies de gato/150 € **322** (428). Por 1.000 vistas: los tres de cuerda ≈ **6**; pies de gato **0,8**. El reparto por vistas del día infravalora los virales de cuerda y sobrevalora los de material. ⚠ Comprobar uno en la app (seguimientos de La segunda chapa ≈ 2.179) antes de cambiar `publicados.csv`.
- Fuente de vistas por reel: Reels 60–72 %, Explorar 8–20 %, Feed 10–23 %. Los de prueba: 85–90 % pestaña Reels y casi nada por Feed o Perfil.
- Comentarios: 281 de otras cuentas; 39 son solo «Test» o «Reunión» (respuestas a la llamada a comentar). Los reels con más etiquetas (máx. 6) son identidad, dilema y compra; los más guardados casi no tienen etiquetas. Nadie escribe «se lo mando»: los envíos se hacen por DM, no se ven en comentarios.

**Lo que Muse no da:** envíos (los nuestros salen de la API), DMs (sin conectar), de dónde vienen los seguidores, peso de cada señal en el algoritmo. Dice que no tiene el dato, no lo inventa ✓.

**Reels de prueba (lo más útil):** 6 de prueba, 144–5.626 vistas, 0–10 seguidores, ninguno compartido después. **3 eran duplicados** de reels ya publicados (La segunda chapa, Se te abre la mano y Lo que dice un escalador ×2): incumplen la decisión del 21-nov y es probable que Instagram los frenara por eso. Los de prueba no sirven para medir un tema que ya se ha publicado.

**Algoritmo:** ni el skip, ni el % de me gusta, ni el % de guardados predicen las vistas por sí solos (Cómo chapar gana en guardados y seguidores y tiene 4,7× menos vistas). Coincide con nuestro Spearman (lo único estable es visto medio/duración).

**Dudas sin vídeo propio (comentarios literales)** → ideas en `docs/ideas/escalada.md` (bloque 9-dic).
- Huecos frente a otras cuentas: pies, dedos/poleas, calentamiento, autorrescate (Grigri + Prusik, bloqueo manos libres) y leer la vía. Muse no puede ver guardados ajenos; los «me gusta» de los ejemplos sirven como señal, no como tamaño de mercado.

### 9-dic · Respuesta 2: seguidores reales de los 32 reels (`datos/muse-follows-2026-12-09.csv`)
Confirmado en la app: La segunda chapa = 2.179 (el dato es real, no estimado). Suma de los reels normales: 6.066 de ~6.977 seguidores totales.
- **Corrección a la conclusión de la respuesta 1:** no basta con que sea «de cuerda». Lo que trae seguidores (5–7,6 por 1.000 vistas) es **un error o sensación de una sesión normal que el espectador vive** al chapar, al asegurar o en el cuerpo: Fermín/la puerta 7,6 · La segunda chapa 6,2 · Cómo chapar 6,2 · Se te abre la mano 6,0 · Antebrazos 5,5 · Frenada 5,4 · Caída dura/suave 5,0. Reunión, rapel, accidentes ajenos y datos de material se quedan en 0,9–3,3 aunque sean de cuerda (Kalymnos 2,3, Lynn Hill 2,6, Ninguno se cayó 3,1, la cuerda se acaba 1,5, Mosquetón 0,9). Dilemas, 0,5–1,6.
- **Alerta:** desde el 1-dic ningún reel normal pasa de 3,1/1k. La cola se ha ido hacia reunión e historias.
- Guardados/1k es lo que mejor predice seguidores/1k (Spearman +0,52; vistas +0,26; skip +0,30). Los guardados ya los tenemos por API: sirven de aviso a 24 h.
- Muse no puede ver a quién siguen nuestros seguidores. Cuentas con audiencia en común: @diariodeescalada_ y @betaclimblab (España).
