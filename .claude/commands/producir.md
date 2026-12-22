---
description: Produce un vídeo con la propuesta aprobada (puertas 2 y 3 de docs/manual.md)
argument-hint: "<id> [ruta del audio]"
---
Produce `$ARGUMENTS` siguiendo `docs/manual.md`, sección 2 (borrador y final). Solo con la propuesta aprobada por Andrés (puerta 1). **Antes de nada:** `git pull --rebase`, lee entera `videos/escalada/<id>/propuesta.md` (sobre todo «Decisiones de Andrés» y «Contexto para quien produzca»), los documentos que cite y `docs/registro/gustos.md`; `node tools/puerta.mjs <id>`. Si Andrés dijo algo nuevo en tu chat, apúntalo en «Decisiones de Andrés» en el mismo momento.
- **Borrador (puerta 2):** `guion.json` → texto → voz simulada → `npm run bucles` (sin FALLO; sin esto no se pide la voz) → escenas (kit primero, una por archivo) → sonido → `npm run qa` → una hoja de contacto con el estilo y los prohibidos (sección 8) → máx. 2 rondas → render del borrador.
- **Final (puerta 3):** voz por API → `alinear-fw.py` → render → `qa-final` → `npm run zonas` (bucle F0/último y mirar la hoja con la interfaz de Instagram) → agente `revisor` → arreglar «obligatorio» → ficha, descripción y comentario fijado (sección 9) → consejos en `docs/conocimiento/` → fila del vídeo en `datos/maestra.csv` (tema, molde_gancho = la `forma` de `guion.json`, f0, titular_f0, cta, primeras_palabras, duracion_s, prediccion_skip, prediccion_seg) → preview → commit. Push solo con OK de Andrés.

- **A las 48 h de publicar:** `/autopsia <id>` con la captura de la curva (Andrés la manda). Alimenta `docs/caidas.md`.
