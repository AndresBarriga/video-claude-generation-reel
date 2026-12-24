# @ultimo.pegue — repo de producción

Reels animados de escalada en español (Instagram principal; TikTok y YouTube Shorts con el mismo archivo). Andrés dirige; Claude propone, produce, mide y cuestiona. Este repo es la memoria compartida: lo que no está aquí no existe.

## Al empezar cualquier chat
1. `git pull --rebase` (las Actions de métricas y radar suben commits solas).
2. Lee **`docs/manual.md`** (reglas duras, cómo se hace un vídeo, gancho, retención, estilo) y **`docs/estado.md`** (qué toca ahora).
3. Si hay que decidir con datos: **`docs/teorias.md`** y **`datos/maestra.csv`**. Nada más.
4. Técnico: `npm install` si falta `node_modules`; `export BROWSER_EXE=$(ls -d /opt/pw-browsers/chromium-*/chrome-linux*/chrome | head -1)`.

## Las 8 reglas duras (detalle en el manual)
Tres puertas (sin OK de Andrés no se construye) · verdad con fuente y seguridad estricta · sentido de tres formas · nada duplicado · no re-renderizar ni hacer push sin OK; nunca claves · seguidores solo reales (`maestra.csv`; la columna `seguidores` de `publicados.csv` es una estimación mala) · **el sistema (manual, teorías, estrategia) se cambia en la revisión de los lunes, o antes si Andrés lo pide**; en un chat de vídeo, lo nuevo se apunta como propuesta · nombres, no códigos, al hablar con Andrés.

**Si Andrés pasa un enlace o una cuenta de Instagram:** añade la cuenta a `datos/radar-cuentas.json` si no está (`docs/radar-metodo.md`).

## Dónde está todo
| Ruta | Qué |
|---|---|
| `docs/manual.md` | Lo único que se lee para producir |
| `docs/estado.md` | Estrategia, semana, cola, pendientes |
| `docs/teorias.md` | Lo que dicen los datos, con estado y evidencia |
| `datos/maestra.csv` | Una fila por reel: la única tabla para analizar (`python3 tools/maestra.py`) |
| `docs/registro/` | decisiones · gustos (correcciones de Andrés) · críticas · `briefs/` (revisión semanal) |
| `docs/evidencia/` | Anexos de método y lectura opcional (auditoría, aperturas, Muse, radar, banco de ganchos). No son reglas |
| `radar/<cuenta-id>/` | Vídeos de otras cuentas que multiplican su media: fotogramas, transcripción, `gemini.json` |
| `docs/ideas/`, `docs/conocimiento/` | Almacén de ideas · consejos de los vídeos por tema |
| `docs/kit.md`, `sonido.md`, `metricas-api.md`, `radar-metodo.md`, `colaborar.md` | Guías técnicas |
| `videos/escalada/<id>/` | propuesta, guion.json, sonido.json, ficha (final.mp4 no va a git) |
| `archivo/` | Lo superado (no leer para decidir) |

Comandos: `/propuesta`, `/producir`, `/podar`, `/revisar`, `/ideas`, `/autopsia` (curva a las 48 h → `docs/caidas.md`). Agentes: `critico` (propuesta) y `revisor` (vídeo). Herramientas: `node tools/puerta.mjs <id>` (puertas escritas; también en `qa` y `render` desde E119) · `npm run texto|voz|qa|bucles|render|qa-final|zonas|hoja|fotograma|sonido|medir -- <id>` · `python3 tools/alinear-fw.py <id>`. El dashboard está desfasado: no usar para decidir.

## Ahorro
Un chat por vídeo. Grep y lecturas parciales. Una hoja de contacto, no fotograma a fotograma; máx. 2 rondas antes de enseñar. Salida de npm y render con `| tail -3`. Docs: añadir sin duplicar. Remotion 4.0.539, 1080×1920, 30 fps, fuentes locales.

## Si no eres Andrés
`docs/colaborar.md`: rama por vídeo, pull request, sin tocar los gustos de Andrés.
