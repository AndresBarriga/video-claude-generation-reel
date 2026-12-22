---
description: Propuesta de vídeo nuevo (puerta 1): opinión, mensaje, 3 aperturas, guion, 4 preguntas, revisión sí/no, crítico, fuentes y predicción
argument-hint: "<idea o id>"
---
Propuesta para `$ARGUMENTS`. Lee `docs/manual.md` (secciones 1–7) y la línea de la idea en `docs/estado.md`. Mira en `docs/conocimiento/` si la lección ya se contó y, para el gancho, el banco (`docs/evidencia/banco-ganchos.md`, `banco-100-ganchos-2026-12-10.md`) y las fichas del radar (`radar/*/gemini.json`) que encajen con el tema. Mira en `datos/maestra.csv` la forma de gancho (`molde_gancho`) de los últimos vídeos, y `forma` en los `guion.json` más recientes, para no repetirlo.

Lee también `docs/caidas.md` (motivos por los que se va la gente) y no escribas ninguna escena que encaje con uno. Comprueba los hechos antes de escribir. Sin render: es barata.

Escribe `videos/escalada/<id>/propuesta.md` (id nuevo = siguiente E libre) y entrega en un solo mensaje, en el orden de la sección 2 del manual: opinión · **por qué se pararía** (¿le importa? —lo ha vivido, le da curiosidad, se juega algo o le sirve— y ¿no lo sabe ya?; si falla, se dice y se cambia de tema o de ángulo antes de seguir) · mensaje · 3 aperturas con **formas** distintas (lista cerrada del manual §3) y la elegida, con sus tres líneas: pregunta del s 2, segundo en que se responde y a quién se lo manda (imagen del fotograma 0, voz, texto, sonido; los 4 fallos) · guion escena a escena con duración · las 4 preguntas · revisión sí/no · fuentes · predicción de skip y de seguidores a 7 días.

Pasa `/podar` al texto y después el agente `critico` (una vez); aplica sus notas con razón. Termina pidiendo el OK de Andrés (puerta 1). No construyas escenas ni renderices sin ese OK. No cambies reglas del manual ni teorías desde aquí: si algo te parece que debería cambiar, apúntalo como propuesta para el lunes en `docs/registro/decisiones.md`.


**Ganchos y bucles (15-dic):** las 3 aperturas, puntuadas de 1 a 5 en claridad, curiosidad, qué está en juego y **verdad**; se descarta cualquiera con verdad < 4 (promete algo que el vídeo no cumple). Di en qué segundo se paga el gancho elegido. El guion marca por escena `abre` / `cierra` (preguntas en `bucles`) y `cambio` si una escena pasa de 6 s; `npm run bucles -- <id>` tiene que salir sin FALLO antes de pedir la voz.

**Campos obligatorios (decisión 21-dic):** (1) sección «Prueba del fotograma 0» en `propuesta.md`, con las 4 preguntas del manual §3 contestadas sí/no y el F0 descrito como **quién, haciendo qué y qué se juega** (no vale «pantalla partida» a secas); (2) en `guion.json`: `forma` (una de las 8 del manual §3), `pregunta`, `se_responde_s` (número), `envio` (23-dic; sustituyen a `molde_gancho` y `motor_radar`) y `f0_prueba: true` solo si las 4 son sí; (3) la línea «OK de Andrés (puerta 1): <fecha>» solo la escribe Andrés o tú con su OK explícito. `node tools/puerta.mjs <id>` lo comprueba.

**Relevo entre chats (decisión 21-dic, Andrés):** `propuesta.md` lleva dos secciones más, porque otra sesión producirá sin haber visto la conversación: «Decisiones de Andrés» (cada cosa que dijo: gustos, cambios, matices, lo que descartó, con la fecha) y «Contexto para quien produzca» (qué leer, qué evitar, qué se verificó y qué falta). Si en la conversación se investigó algo, va a `docs/conocimiento/<tema>.md` con fuentes y con lo que la fuente NO dice. Lo dicho en el chat y no escrito aquí no existe. `node tools/puerta.mjs <id>` lo comprueba.
