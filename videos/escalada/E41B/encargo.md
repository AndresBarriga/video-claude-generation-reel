# Encargo E41B · versión nueva de «Te caes dos metros y te para en seco» (reel de prueba)

Pega esto en la otra sesión (con el repo `AndresBarriga/video-claude-generation-reel` clonado).

---
Vas a hacer **E41B**, una versión nueva de verdad de E41 «Factor de caída» para publicarla como **reel de prueba** de Instagram. No es un re-render: Instagram limita lo que detecta como ya compartido (decisión 2026-11-21, E69B <150 vistas).

**Lee primero:** `CLAUDE.md`, `docs/manual.md`, `docs/ganchos-que-funcionan.md` (plantilla «numeros-al-reves»), `videos/escalada/E41/` (guion.json, ficha.md, sonido.json) y la plantilla `src/historias/Factor/`.

**Datos de E41 (30 días):** 48.400 vistas · skip 24,6 % (de los mejores) · 297 envíos (6,1/1K) · 272 guardados (5,6/1K) · 241 seguidores reales (5/1K: medio, no el mejor).
**Alternativa con más seguidores:** Fermín (E83, 7,6/1K, el mejor de la cuenta) → `videos/escalada/E83B/encargo.md`. Andrés elige uno: solo una prueba. **Retiene muy bien y convierte normal.** El objetivo de E41B es mantener el gancho y subir guardados y envíos.

**Qué cambia (contenido):**
1. **Gancho casi igual** (Andrés, 14-dic: su skip fue de los más bajos, no tocar lo que funciona): misma idea y casi la misma frase, con una palabra cambiada para que la voz no sea idéntica, p. ej. «Te caes dos metros y te frena en seco. Tu compañero cae diez y le frena suave. ¿Cómo puede ser?». Fotograma 0 con las dos caídas ya en movimiento y «2 M» / «10 M» grandes pegados a cada escalador, más «¿CUÁL DUELE MÁS?».
2. **Recortar a ~35 s** (E41 dura 43): la escena «donde» (vía larga, reunión) en una sola frase; mantener el muelle (la metáfora es lo mejor); la división 2 ÷ 1 en un plano, sin pausa.
3. **Más vida real del público** (55 % Latinoamérica, mucho rocódromo): el rocódromo no al final como apéndice sino como segunda vuelta: «¿Y en el rocódromo? Ahí lo que pega es el suelo.»
4. **Cierre con envío y guardado**, no con pregunta: «Mándaselo a quien te asegura.» Pie con «Guárdalo».
5. Si Andrés te pasa el vídeo de otra cuenta que hace este tema «chulo», copia su estructura y planos (como E108 con @elprofefibra), adaptado a nuestros muñecos.

**Qué cambia (para que no sea duplicado):** voz nueva (texto nuevo y toma nueva de Danny, no reutilizar `voz.mp3`), fotograma 0 y escenas distintas, colores de ropa de los escaladores cambiados, otra hora del día en los fondos (p. ej. tarde en lugar de mañana), música distinta, encuadre con zoom 1,1 y movimientos de cámara nuevos. Brillo/contraste solos no bastan.

**No cambia:** los hechos (Petzl, ya en `fuentes`), la seguridad del dibujo (mano de freno siempre en la cuerda), la plantilla visual de la cuenta, subtítulos arriba.

**Proceso:** `videos/escalada/E41B/` con propuesta.md (3 ganchos, elegido, guion, predicción de skip) → guion.json → `npm run texto -- E41B` → `pedir-voz.json` con `{}` + push (la Action devuelve `voz-api.mp3`) → `npm run voz -- E41B --audio videos/escalada/E41B/voz-api.mp3` → `python3 tools/alinear-fw.py E41B` → sonido.json → `npm run qa` → `npm run hoja` (una hoja, máx. 2 rondas) → `npm run render` → `npm run qa-final` → ficha.md con pie, comentario fijado y `tipo_publicacion: trial`. Commit de todo (final.mp4 no va a git). Enseña la hoja a Andrés antes del render final.

**Medir:** a 72 h frente a E41 (skip, guardados/1K, envíos/1K) y apuntar el resultado en la fila de «numeros-al-reves» de `docs/ganchos-que-funcionan.md`.
---
