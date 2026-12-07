---
description: Produce un vídeo con la propuesta aprobada (puertas 2 y 3 de docs/manual/receta.md)
argument-hint: "<id> [ruta del audio]"
---
Produce `$ARGUMENTS` siguiendo `docs/manual/receta.md` (pasos 2 y 3). Solo con la propuesta aprobada por Andrés (puerta 1).
- **Borrador (puerta 2):** `guion.json` → texto → voz simulada (o audio si lo hay) → escenas (kit primero, una por archivo) → sonido → `npm run qa` → una hoja de contacto con `docs/manual/estilo.md` y N10 → máx. 2 rondas → render del borrador. Enséñalo con el texto para grabar.
- **Final (puerta 3):** voz real → `alinear-fw.py` → render → `qa-final` → agente `revisor` → arreglar «obligatorio» → ficha con los campos de la receta, descripción y comentario fijado (N13, N14) → conocimiento, videos.json, preview, `npm run dashboard` → commit. Push solo con OK de Andrés.
