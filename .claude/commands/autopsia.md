---
description: Autopsia de un reel publicado a partir de la captura de su curva de retención (a las 48 h). Explica por qué cayó, qué aprendemos y un solo cambio, y alimenta docs/caidas.md
argument-hint: "<id> (+ captura de la curva y del resumen de Insights)"
---
**Objetivo: aprender, no solo medir** (Andrés, 21-dic). Él ya ve en la curva que baja; lo que necesita es qué hicimos en ese segundo, por qué pudo fallar y qué haremos distinto. Una autopsia sin causa y sin aprendizaje no está terminada.

Autopsia de `$ARGUMENTS`. Método: yt-retention (Jakeschincariol) adaptado a Reels + ig-audit (comparar con la mediana de la propia cuenta) + ravsau (cada arreglo con su segundo y un cambio en pantalla). Ver `docs/evidencia/contraste-skills-2026-12-15.md`.

1. **Datos.** De la captura: lee la curva punto a punto (eje x = duración del vídeo; anota % cada ~2 s) y del resumen: vistas, skip, visto medio, guardados, envíos, seguidores. Si no hay captura, busca antes en la ficha del vídeo y en `docs/caidas.md`; pídela solo si no está. Guarda siempre la curva leída en la ficha, con la edad real del dato (hora de publicación → hora de la captura). De `datos/maestra.csv`: la mediana de la cuenta de skip, % visto, guardados/1K, envíos/1K y seguidores/1K de los últimos 30 reels normales. De `public/datos/<id>.json`: escenas y palabras con su segundo.
2. **Tres tipos de pérdida.**
   - **Gancho (0–3 s):** = skip. Compáralo con la mediana. Si es alto, mira el F0 y la 1.ª frase contra `docs/caidas.md`.
   - **Caídas bruscas:** tramos donde cae claramente más rápido que a su alrededor (≥ 4 puntos en ≤ 3 s). Para cada una: segundo, escena y **la frase exacta que sonaba**.
   - **Goteo:** pendiente media del tramo central. Si es la mayor pérdida, el problema es ritmo (cortar), no guion.
   - **Repuntes / tramos planos:** lo que mejor funciona → candidato a portada o a gancho del siguiente vídeo.
3. **Por qué cayó (obligatorio).** Mira los fotogramas de verdad, no solo el guion: `SOLO=1 MOMENTOS=0.1,1,2,3,4,5,6,8,10,12 npm run hoja -- <id>` y los segundos de cada caída (antes: `npm run voz -- <id> --audio <voz>` y `npm run sonido -- <id>`; sin eso la hoja falla). Para cada caída: **qué se veía · qué sonaba · qué pudo fallar** (¿imagen que no cambia?, ¿ya se dio la respuesta?, ¿pantalla de datos sin escena?, ¿no se entiende?, ¿no le importa?). Compáralo con un vídeo nuestro que aguantara en ese mismo tramo: ¿qué hacía distinto? Di qué es dato y qué es hipótesis. Haz lo mismo con lo que funcionó.
4. **Qué aprendemos.** 1–3 frases que sirvan para otro vídeo («tras la promesa, acción, no biografía»), con los vídeos que lo apoyan o lo contradicen.
5. **Una sola fuga, un solo cambio.** La pérdida más grande y **un** arreglo concreto con su segundo y lo que cambia en pantalla o en la voz. No una lista de cinco.
6. **Seguidores: en total y por mil.** Las dos cifras siempre, junto a las vistas: un vídeo con mucho alcance y conversión baja puede sumar más que uno pequeño que convierte. Nunca llames malo a un vídeo solo por los seguidores por mil. Si hay vistas y no seguidores: ¿es el formato (público de otro nicho, ver E108) o el tema? No concluir «es el perfil» sin descartar eso.
7. **Escribir** (sin pedir permiso, es registro):
   - sección «Autopsia» en `videos/escalada/<id>/ficha.md` (curva por tramos, causa de cada caída, aprendizaje, fuga, cambio);
   - una línea nueva o un vídeo más en la fila que toque de `docs/caidas.md` (y en «Lo que sí retiene» si hay tramo plano). Si un motivo llega a 3 vídeos, súbelo a nivel B y apúntalo como propuesta para el lunes en `docs/registro/decisiones.md`;
   - si el vídeo probaba un gancho o un bucle pendiente de `docs/ganchos-que-funcionan.md`, apunta el resultado allí.
8. **Responder a Andrés** en ≤ 12 líneas: primero **por qué falló y qué aprendemos**; después la tabla de tramos (segundo · % · qué se veía · por qué), el cambio, y qué entra en `docs/caidas.md`.
