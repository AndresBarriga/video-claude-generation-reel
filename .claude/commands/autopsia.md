---
description: Autopsia de un reel publicado a partir de la captura de su curva de retención (a las 48 h). Devuelve la fuga más grande y un solo cambio, y alimenta docs/caidas.md
argument-hint: "<id> (+ captura de la curva y del resumen de Insights)"
---
Autopsia de `$ARGUMENTS`. Método: yt-retention (Jakeschincariol) adaptado a Reels + ig-audit (comparar con la mediana de la propia cuenta) + ravsau (cada arreglo con su segundo y un cambio en pantalla). Ver `docs/evidencia/contraste-skills-2026-12-15.md`.

1. **Datos.** De la captura: lee la curva punto a punto (eje x = duración del vídeo; anota % cada ~2 s) y del resumen: vistas, skip, visto medio, guardados, envíos, seguidores. De `datos/maestra.csv`: la mediana de la cuenta de skip, % visto, guardados/1K, envíos/1K y seguidores/1K de los últimos 30 reels normales. De `public/datos/<id>.json`: escenas y palabras con su segundo.
2. **Tres tipos de pérdida.**
   - **Gancho (0–3 s):** = skip. Compáralo con la mediana. Si es alto, mira el F0 y la 1.ª frase contra `docs/caidas.md`.
   - **Caídas bruscas:** tramos donde cae claramente más rápido que a su alrededor (≥ 4 puntos en ≤ 3 s). Para cada una: segundo, escena y **la frase exacta que sonaba**.
   - **Goteo:** pendiente media del tramo central. Si es la mayor pérdida, el problema es ritmo (cortar), no guion.
   - **Repuntes / tramos planos:** lo que mejor funciona → candidato a portada o a gancho del siguiente vídeo.
3. **Una sola fuga, un solo cambio.** La pérdida más grande y **un** arreglo concreto con su segundo y lo que cambia en pantalla o en la voz. No una lista de cinco.
4. **Seguidores.** Si hay vistas y no seguidores: ¿es el formato (público de otro nicho, ver E108) o el tema? No concluir «es el perfil» sin descartar eso.
5. **Escribir** (sin pedir permiso, es registro):
   - sección «Autopsia» en `videos/escalada/<id>/ficha.md` (curva por tramos, fuga, cambio);
   - una línea nueva o un vídeo más en la fila que toque de `docs/caidas.md` (y en «Lo que sí retiene» si hay tramo plano). Si un motivo llega a 3 vídeos, súbelo a nivel B y apúntalo como propuesta para el lunes en `docs/registro/decisiones.md`;
   - si el vídeo probaba un gancho o un bucle pendiente de `docs/ganchos-que-funcionan.md`, apunta el resultado allí.
6. **Responder a Andrés** en ≤ 10 líneas: tabla de tramos (segundo · % · qué pasaba), la fuga, el cambio, y qué entra en `docs/caidas.md`.
