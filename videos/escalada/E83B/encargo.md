# Encargo E83B · versión nueva de «Fermín no es débil. Fermín es una puerta» (reel de prueba)

Pega esto en la otra sesión (repo `AndresBarriga/video-claude-generation-reel` clonado). Es la alternativa a E41B: **Andrés hace solo una de las dos.**

---
Vas a hacer **E83B**, versión nueva de verdad de E83 «La puerta» (copia de @boldr.climbing «Carl is a door») para publicarla como **reel de prueba**. No es un re-render (Instagram limita lo detectado como ya compartido: decisión 2026-11-21).

**Lee primero:** `CLAUDE.md`, `docs/manual.md`, `docs/ganchos-que-funcionan.md` (plantilla «no-es-es-metafora»), `videos/escalada/E83/brief.md` y la plantilla `src/historias/Puerta/` (el guion de E83 está en el código de la plantilla y en `public/datos/E83.json` si existe; si no, sácalo de la transcripción de `radar/boldr.climbing-*`).

**Datos de E83:** 22.600 vistas · skip 29,8 % · **172 seguidores reales = 7,6 por 1.000 vistas, el mejor de la cuenta.** Convierte muy bien; tuvo poco alcance. Objetivo de E83B: más alcance con la misma conversión.

**Qué cambia (contenido):**
1. **Apertura distinta para bajar el skip (Andrés, 14-dic; E83 tuvo 29,8 %).** El fotograma 0 es **el instante antes de caer**: Fermín, grande, colgado de dos presas, el cuerpo empezando a girar hacia fuera como una puerta (bisagra visible, pie despegándose). **No se ve la caída antes del s 3** (radar 14-dic); se cae después de «siempre se cae aquí». La frase «Fermín no es débil. Fermín es una puerta» se mantiene, pero **pasa a la 2.ª frase** como respuesta. Primera frase (elegir una, decir en < 1,5 s):
   - **(elegida)** «Fermín tiene fuerza de sobra. Y siempre se cae aquí.» → «No es débil. Fermín es una puerta.»
   - «Mira lo que le pasa a Fermín cada vez que cruza.» → «No es débil…»
   - «Fermín hace 10 dominadas. Y se cae en un 5.» (números al revés, el gancho de menor skip de la cuenta) → «No es débil…»
   Predicción: skip 25 %. Si sale peor que 29,8 %, la apertura de acción no ayuda en técnica y se apunta en `docs/teorias.md` (T14).
2. Una sola técnica (la bandera) con su porqué, como el original. Recorta silencios; no más largo que E83.
3. Cierre con envío: «Mándaselo a tu Fermín» (el amigo que se abre como una puerta) + «Guárdalo» en el pie.

**Qué cambia (para que no sea duplicado):** voz nueva (toma nueva de Danny con el texto retocado, no reutilizar el audio), fotograma 0 y planos distintos, otra pared/presas y otra hora del día en el fondo, colores de ropa de Fermín y del rocódromo cambiados, música distinta, zoom 1,1 y movimientos de cámara nuevos. Brillo/contraste solos no bastan.

**No cambia:** Fermín como personaje, la técnica y su seguridad (bandera sin forzar la rodilla), el estilo de la cuenta, subtítulos arriba.

**Proceso:** `videos/escalada/E83B/` con propuesta.md → guion.json → `npm run texto -- E83B` → `pedir-voz.json` con `{}` + push (Action → `voz-api.mp3`) → `npm run voz -- E83B --audio videos/escalada/E83B/voz-api.mp3` → `python3 tools/alinear-fw.py E83B` → sonido.json → `npm run qa` → `npm run hoja` (máx. 2 rondas) → enseñar la hoja a Andrés → `npm run render` → `npm run qa-final` → ficha.md con pie, comentario fijado y `tipo_publicacion: trial`. Commit (final.mp4 no va a git).

**Medir:** a 72 h frente a E83 (skip, guardados/1K, envíos/1K, seguidores) y apuntarlo en la fila «no-es-es-metafora» de `docs/ganchos-que-funcionan.md`.
---
