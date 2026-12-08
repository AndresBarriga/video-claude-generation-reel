# Receta de un vídeo (pasos, puertas y críticos)

◆ = puerta: Claude para y espera a Andrés. Entre puertas, Claude trabaja sin pedir permiso. Carpeta del vídeo: `videos/escalada/<id>/`.

## 0 · Elegir idea (Andrés, de la cola de `estado.md`)
Claude puede proponer 2–3 de la cola con una línea cada una: por qué ahora y qué riesgo tiene.

## 1 · Propuesta (Claude, sin render, barata)
Un solo mensaje y `propuesta.md`, siempre con este orden (`/propuesta`):
1. **Opinión** en 2–3 líneas: si la idea es buena, el riesgo principal y qué cambiaría. Si no funciona, «no» directo y por qué.
2. **Mensaje** (N1, cinco líneas) y **contraste** («la gente cree A; el vídeo enseña B»).
3. **Gancho:** tipo, 5 aperturas, la elegida y su rúbrica (`gancho.md`).
4. **Guion** escena a escena: qué se dice · qué se ve (la imagen más impactante posible, no ilustrar).
5. **Las 4 preguntas:** gancho · segundo gancho · qué retiene hasta el final · qué sabe o busca ya la gente.
6. **Fuentes** de cada hecho que sostiene el vídeo.
7. **Poda** del texto (`/podar`) y **crítico de propuesta** (abajo): se aplican sus notas con razón y se añade su línea.

**◆1 · Andrés aprueba o cambia.** Sin OK explícito no se construye nada.

## 2 · Borrador (Claude)
`guion.json` → `npm run texto -- <id>` → `npm run voz -- <id> --simulado` → escenas en `src/historias/<Nombre>/` (una por archivo, < 150 líneas; kit de `src/piezas/kit` antes de dibujar de cero) → `npm run sonido` → `npm run qa` → `npm run hoja -- <id>` (una hoja de contacto; fotogramas sueltos solo de lo que falla) → como mucho 2 rondas de arreglos → render del borrador.

**◆2 · Andrés ve el borrador sin voz** y da el texto por bueno (o lo cambia). Recibe `texto-voz.txt` para grabar.

## 3 · Final (Claude)
Voz por API (sin que Andrés pegue nada): `npm run texto -- <id>` → crea `videos/<nicho>/<id>/pedir-voz.json` (`{}` vídeo normal con la voz de Danny · `{"prueba": true}` reel de prueba con la voz de prueba) → commit + push → la Action «Voz por API» deja `voz-api.mp3` en el repo (pull). Luego, o con el audio manual: `npm run voz -- <id> --audio <ruta>` → `python3 tools/alinear-fw.py <id>` → `npm run render` → `npm run qa-final` → **revisor del vídeo** (abajo) → arreglos «obligatorio» → ficha.

**Hecho =** `qa` y `qa-final` sin fallos · revisor sin «obligatorio» abierto · ficha completa (abajo) · reglas del vídeo en `docs/conocimiento/` · vídeo en `datos/videos.json` (descripción + `gancho`, `rubrica`, `titular`, `prueba` para poder comparar) · vista previa en `previews/` · `npm run dashboard` · commit (push solo con OK).

**◆3 · Andrés aprueba el vídeo final** y publica (o lo programa). Recibe descripción y comentario fijado.

## 4 · Después de publicar
- Andrés pasa el enlace del reel → Claude lo añade a `datos/ig-map.json` (si no, sus métricas no entran).
- Métricas automáticas cada mañana; a las 48 h y 7 d, lectura en la ficha (con la curva de retención si hay captura: caída en los primeros 6 s, mesetas, a qué escena corresponden).
- Lo que se aprenda va a la revisión semanal.

## Los dos críticos (agentes nuevos que no han hecho el vídeo)
**Crítico de propuesta** (antes de ◆1, modelo ligero, una pasada):
- Mira solo: hechos y seguridad (¿está comprobado? ¿la mecánica es correcta?), claridad (¿lo entiende alguien que no escala?) y el gancho contra la rúbrica.
- Devuelve como mucho 3 notas, cada una marcada **obligatorio / conviene / detalle**, con la línea exacta y el arreglo escrito.
- Sin nota de 0 a 10. Termina con: «¿se lo mandarías a alguien? ¿a quién y con qué mensaje?».

**Revisor del vídeo** (antes de ◆3):
- Primero los números (`qa`, `qa-final`); un chequeo que no puede ejecutarse cuenta como fallo.
- Después mira la hoja de contacto y el arranque a tamaño móvil con N10 (sentido de tres formas) y la lista de prohibidos de `estilo.md`.
- Devuelve 1–2 notas por ronda, **obligatorio / conviene**, con el segundo exacto, qué falla y el arreglo. No puntúa.

Por qué así: los equipos que mejor lo hacen revisan con alguien que no construyó la pieza, números antes que ojos y pocas notas concretas por ronda. Nuestra experiencia: la nota de 0 a 10 no predijo qué vídeos funcionaban y metía ruido.

## Ficha del vídeo (`ficha.md`, siempre los mismos campos)
Estado · tipo (historia / información / juego) · mensaje · tipo de gancho y nota de la rúbrica · titular en el fotograma 0 (sí/no) · notas de los críticos · fuentes · descripción y comentario fijado · prueba (si es reel de prueba) · resultado a 48 h y 7 d (vistas, skip, visto medio, envíos, guardados, seguidores) · lectura de la curva · qué aprendimos.

## Herramientas (detalle técnico)
Remotion 4.0.539, 1080×1920, 30 fps. Chromium: `export BROWSER_EXE=$(ls -d /opt/pw-browsers/chromium-*/chrome-linux*/chrome | head -1)`. Si la voz se desincroniza: `"frases"` en `guion.json` o `python3 tools/ajustar-tiempos.py <id>`. Catálogo del kit: `npm run catalogo`. Arranque a tamaño de feed: `npm run arranque -- <id>`. Sonido: `docs/sonido.md`. Kit: `docs/kit.md`. Métricas por API: `docs/metricas-api.md`. Salida de npm y render silenciada (`| tail -3`).
