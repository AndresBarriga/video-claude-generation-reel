# Encargo E83B · versión nueva de «Fermín no es débil. Fermín es una puerta» (reel de prueba)

Pega esto en la otra sesión (repo `AndresBarriga/video-claude-generation-reel` clonado). Es la alternativa a E41B: **Andrés hace solo una de las dos.**

---
Vas a hacer **E83B**, versión nueva de verdad de E83 «La puerta» (copia de @boldr.climbing «Carl is a door») para publicarla como **reel de prueba**. No es un re-render (Instagram limita lo detectado como ya compartido: decisión 2026-11-21).

**Lee primero:** `CLAUDE.md`, `docs/manual.md`, `docs/ganchos-que-funcionan.md` (plantilla «no-es-es-metafora»), `videos/escalada/E83/brief.md` y la plantilla `src/historias/Puerta/` (el guion de E83 está en el código de la plantilla y en `public/datos/E83.json` si existe; si no, sácalo de la transcripción de `radar/boldr.climbing-*`).

**Datos de E83:** 22.600 vistas · skip 29,8 % · **172 seguidores reales = 7,6 por 1.000 vistas, el mejor de la cuenta.** Convierte muy bien; tuvo poco alcance. Objetivo de E83B: más alcance con la misma conversión.

**Qué cambia (contenido):**
1. **Gancho casi igual** (Andrés, 14-dic: no tocar lo que funciona): «Fermín no es débil. Fermín es una puerta.» Se mantiene la frase; cambia lo visual del fotograma 0: Fermín ya girando como una puerta (bisagra visible, en movimiento), grande, con el rótulo «NO ES DÉBIL».
2. Una sola técnica (la bandera) con su porqué, como el original. Recorta silencios; no más largo que E83.
3. Cierre con envío: «Mándaselo a tu Fermín» (el amigo que se abre como una puerta) + «Guárdalo» en el pie.

**Qué cambia (para que no sea duplicado):** voz nueva (toma nueva de Danny con el texto retocado, no reutilizar el audio), fotograma 0 y planos distintos, otra pared/presas y otra hora del día en el fondo, colores de ropa de Fermín y del rocódromo cambiados, música distinta, zoom 1,1 y movimientos de cámara nuevos. Brillo/contraste solos no bastan.

**No cambia:** Fermín como personaje, la técnica y su seguridad (bandera sin forzar la rodilla), el estilo de la cuenta, subtítulos arriba.

**Proceso:** `videos/escalada/E83B/` con propuesta.md → guion.json → `npm run texto -- E83B` → `pedir-voz.json` con `{}` + push (Action → `voz-api.mp3`) → `npm run voz -- E83B --audio videos/escalada/E83B/voz-api.mp3` → `python3 tools/alinear-fw.py E83B` → sonido.json → `npm run qa` → `npm run hoja` (máx. 2 rondas) → enseñar la hoja a Andrés → `npm run render` → `npm run qa-final` → ficha.md con pie, comentario fijado y `tipo_publicacion: trial`. Commit (final.mp4 no va a git).

**Medir:** a 72 h frente a E83 (skip, guardados/1K, envíos/1K, seguidores) y apuntarlo en la fila «no-es-es-metafora» de `docs/ganchos-que-funcionan.md`.
---
