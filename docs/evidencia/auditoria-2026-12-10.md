# Auditoría del sistema @ultimo.pegue · 10-dic-2026

Auditor externo. Solo lectura. Base: CLAUDE.md, docs/manual/*, estado.md, registro/*, evidencia/*, .claude/*, datos/*, tools/ig-metricas.mjs, dashboard y git log.

**Diagnóstico en una frase:** el sistema tiene unas 12 fuentes de reglas sobre el gancho, 4 taxonomías de vídeo distintas y dos fuentes de seguidores incompatibles. Casi todas las «evidencias» anteriores al 9-dic se apoyan en seguidores **estimados**, que se ha demostrado que están mal. Andrés tiene razón: hay que volver a lo básico.

---

## 1. Inventario de teorías y reglas

Leyenda de la base de datos: **EST** = seguidores estimados por reparto (`publicados.csv`), **MUSE** = seguidores reales (`muse-follows-2026-12-09.csv`, acumulados a 9-dic y no a 7 días), **OCT** = incluye vídeos de octubre (sin dato real de Muse).

| # | Teoría | Dónde | Base | Veredicto |
|---|---|---|---|---|
| T1 | El tipo que más seguidores trae por cada 1.000 vistas es un «problema que sientes escalando» (chapar, caer, pump, frenada: 5–7,6 seg./1k) | estado.md, muse-prueba, decisiones 9-dic, hipotesis H14 | MUSE, n=25 normales, etiquetado a posteriori por una sola persona | **Hipótesis fuerte.** Es lo mejor que hay, pero la categoría se definió mirando los resultados (se ajusta a lo que salió) |
| T2 | La información convierte 3–6/1k y la historia ~1/1k | normas N4, tipos.md | EST + capturas, OCT | **Contradicha** por Muse: grigri 1,9, partner check 1,2, Mosquetón 0,9 y reunión 1,6 son información y convierten como historias; Kalymnos (historia) da 2,3 |
| T3 | Cuerpo/fisiología: fuera de la cuadrícula | claves.json (dashboard, 26-nov), analisis-numeros («menos fisiología»), hipotesis H7 «refutada» el 8-dic | EST (Poleas 2 = 150 seguidores con 5K vistas) | **Contradicha.** El 9-dic, H7 pasa a «reforzada» (antebrazos 5,5; mano 6,0). El dashboard sigue mostrando la versión antigua |
| T4 | «Cuerda = seguidores; material = alcance» | H14, claves.json, README («sobre todo seguridad con cuerda») | EST, OCT | **Matizada o contradicha** por Muse: reunión, rapel y accidentes de cuerda dan 0,9–3,3 |
| T5 | Las historias dan alcance y convierten poco | H3, tipos.md, estado | MUSE + EST | **Sólida en lo relativo** (0,5–2,6/1k). Su frecuencia cambió tres veces el 9-dic (1/semana → 1 cada 2 semanas → ~1/semana) |
| T6 | El skip lo predice la primera frase: «escena vivida» da skip bajo y «lección» lo da alto | manual/gancho.md v2, aperturas-vs-skip | 39 vídeos. Mezcla OCT, una trial (E3) y mediciones de 11 h a 723 h. Clasificación de un solo analista | **Hipótesis razonable.** Lo único con efecto en la regresión: abrir con pregunta (n=3) y palabras antes del tema |
| T7 | No abrir con pregunta | gancho.md, aperturas | n=3 preguntas | **Hipótesis.** Contradicha por evidencia/ganchos.md, que la incluye como tipo 3 válido, y por la apertura de La segunda chapa («¿Chapas la segunda…?»), que es el mejor vídeo de la cuenta |
| T8 | Peligro o persona en peligro en el fotograma 0: «lo único con datos claros» | normas N6, evidencia/ganchos.md, guia-visual, tipos | 5 historias, sin ajustar por época | **Contradicha** por aperturas-vs-skip: el fotograma 0 no tiene efecto claro una vez ajustado por época. N6 sigue diciendo «lo único con datos claros» |
| T9 | Titular grande en el fotograma 0 | N7 (recomendado), guia-visual y formato.md (obligatorio), estado (siempre en la prueba), gancho.md («no ayuda», probar sin titular), evidencia/ganchos.md («No ayuda: rótulo grande») | Ajustado: +1 punto de skip, sin efecto | **Contradicha entre documentos.** Además, guia-visual cita E63 y E6 como ejemplos de titular legible, pero la tabla de aperturas los marca **sin** titular |
| T10 | Corregir una creencia («No es X, es Y») sube el skip | gancho.md | n=4 | **Hipótesis.** Contradice banco-ganchos («Reatribución: el motor que más se repite») y tipos.md (reencuadre «No es X: es Y» antes de 6 s). La categoría «Mito» de la prueba de estado.md es justo eso |
| T11 | Rúbrica del gancho de 7 filas (n/14, umbral ≥ 11) | normas N8, receta, /propuesta, /podar, agente critico, estado («sigue») | Sin datos: solo 1 vídeo tiene `rubrica` en videos.json | **Muerta.** gancho.md v2 dice «sin rúbrica numérica», pero el comando y el crítico la siguen exigiendo. Nadie la puede cumplir |
| T12 | 5 aperturas con 2–3 tipos / 3 aperturas con moldes distintos | N8, receta, /propuesta (5) vs gancho.md (3) | Sin datos | **Contradicha** (es una regla de proceso) |
| T13 | El tiempo medio visto es el mejor predictor de las vistas | gancho.md (ρ 0,64), analisis (0,59), hipotesis (0,75, n=11), Muse | API, varias n | **Sólida en dirección.** Cifras distintas según el documento. Es parte del resultado y no algo que se pueda manipular: no sirve como regla de producción |
| T14 | El skip no predice los seguidores / guardados por 1k predicen los seguidores por 1k | gancho.md, H17, Muse (ρ +0,52) | H17 con EST; Muse con MUSE | **Hipótesis.** Rehacerla solo con Muse |
| T15 | Duración: información 40–60 s, historia 40–55, juego 30–45; prueba: 30–45 s para todos | tipos.md vs estado.md | Duración vacía en 13+ vídeos; ρ ≈ 0 | **Sin datos y contradicha** |
| T16 | Formato fijo (fondo claro, titular con recuadro, 9 bloques) | evidencia/formato.md («adoptar todo», 19-nov), qa.mjs, H16 «a favor» | 4 vídeos ajenos + E64 | **Dudosa.** aperturas-vs-skip señala que el skip sube unos 5 puntos justo desde que entra (confundido con época y tema) |
| T17 | Reels de prueba | N16 («solo antes», 1–2/semana), decisiones 1-dic («nada de reels de prueba»), 7-dic («solo antes»), estado («se deciden con los resultados»), decisiones y gancho 10-dic («en pausa», «no sirven para validar ganchos») | ~12 trials, 0–10 seguidores; 3 de 6 duplicados | **Contradicha.** Cinco posturas en 10 días. Los datos dicen que no sirven para seguidores y casi nada para el skip |
| T18 | Segunda parte solo si la primera supera 3× la mediana | README | Una serie (Frenada) | **Hipótesis n=1**, aceptable como precaución |
| T19 | Fatiga de tema: nunca dos seguidos del mismo tema | N3, README, estado | Las 4 de reuniones subieron el skip (confundido con la época C) | **Hipótesis**, barata de cumplir |
| T20 | Estructura error → consecuencia → solución «la que más convierte» | gancho.md | Ninguna medición | **Sin datos** |
| T21 | Sonido como gancho, POV, bucle abierto, «la tercera casi nadie la sabe», algo nuevo cada 1–2 s | gancho.md, normas N9, N11, estilo | Referencias ajenas | **Sin datos propios** |
| T22 | CTA de recurso (Comenta TEST/REUNION) | decisiones 29-nov («no ha funcionado»), 2-dic («funcionó; el fallo fue el skip»), estado (TEST sin email dentro de un vídeo de chapar) | 1 email; comentarios «Test» | **Sin datos** de seguidores atribuibles |
| T23 | Publicar de 20 a 21 h, máx. 1 al día | estado | Sin análisis | **Sin datos** (es una norma de calendario y vale como tal) |
| T24 | Las cifras de Trender (231K reels, 1,18×) y Virlo | gancho.md («lo más sólido: tres fuentes coinciden») | Banco-100, fuente externa sin verificar | **No es evidencia propia.** No debería estar en la sección «lo más sólido» |

### Contradicciones explícitas entre documentos (las que más confunden)
1. **Rúbrica:** gancho.md v2 la quita; /propuesta, critico.md, /podar, receta.md, normas N8 y estado.md la mantienen.
2. **Titular en el fotograma 0:** cinco posturas distintas (T9).
3. **El fotograma 0 como «lo único con datos»:** lo dicen N6 y evidencia/ganchos.md; aperturas-vs-skip dice que no tiene efecto.
4. **Cuerpo/fisiología:** fuera según el dashboard; refutada el 8-dic; reforzada el 9-dic.
5. **La información convierte 3–6/1k** (N4, tipos) frente a la conclusión de estado.md de que el procedimiento convierte poco.
6. **Reels de prueba:** N16 frente a estado frente a decisiones (5 posturas).
7. **Duración:** tipos.md frente a estado.md.
8. **Criterio de éxito de la prueba:** ≥ 4 seg./1k (decisiones, 9-dic por la mañana) frente a ≥ 102 seguidores absolutos (estado, 9-dic por la tarde). Las categorías de la prueba cambiaron tres veces el mismo día.
9. **«Mito» como categoría de prueba** frente a la regla «no abrir corrigiendo una creencia»: la prueba arranca con una variable que el propio manual dice que hunde el gancho.
10. **hipotesis.md** dice que las hipótesis reforzadas pasan a `viralidad.md`, que está congelado desde el 30-oct. El manual dice que pasan a normas.

---

## 2. Fuentes de datos

| Fuente | Qué da | Fiabilidad | Problemas |
|---|---|---|---|
| `publicados.csv` (Action ig-metricas, diaria) | vistas, espectadores, visto medio, skip, envíos, guardados, likes, comentarios por medición | **Alta** en métricas de la API | **Columna `seguidores` contaminada:** 125 de 199 filas son un reparto estimado de las altas diarias. Errores frente a Muse: La segunda chapa 863 (real 2.179), Cuando caes 391 (real 68), Se acaba la cuerda 248 (real 37), Escalador→Español 121 (real 10), E69B 77 con 143 vistas. Mezcla capturas manuales, datos verbales y API en la misma columna. `duracion_s` vacía en ~15 vídeos. `ubicacion` dice «cuadricula» también en las trials. `formato` con 10 etiquetas incoherentes o vacías |
| `muse-follows-2026-12-09.csv` | Seguidores reales por reel, skip, vistas | **Alta** (control 0 superado; La segunda chapa comprobada en la app) | Es **una foto acumulada** a 9-dic: reels de 5 semanas junto a reels de 1 día. No tiene id E##, solo URL. Empieza el 1-nov, así que **no hay ningún dato real de octubre**. Le faltan ~10 reels normales del CSV (La puerta, Poleas, Descansos, Ferrata, Miedo 2, Grigri 1.º, Pump 3 causas, Antebrazos 22-nov, Agarre, E96), probablemente borrados. Trae uno que el CSV no tiene: «Las 5 fases de todo escalador» (21-nov, 11,8K vistas) |
| `ig-map.json` | media_id → E## | Media | Mapeo automático por pie de foto (de ahí salió el cruce ¿Cortas?/Último pegue). 4 entradas sin vídeo. Solo 16 de 45 tienen enlace, y el enlace es la clave para unir con Muse |
| `ig-diario.json` | altas diarias, vistas y seguidores de la cuenta | Alta | Es la entrada del estimador. Útil solo para la curva de la cuenta |
| `cuenta.json` | demografía, historias (n≈70–130) | Media | Muestras pequeñas y autoseleccionadas |
| `videos.json` | descripción | — | Los campos de análisis que pide la receta (`gancho`, `rubrica`, `titular`, `prueba`) están en **1 de 63** vídeos |
| Fichas (`ficha.md`) | lecturas a 48 h y 7 d | Baja | 60 fichas; solo 3 tienen lectura a 7 días y 1 apunta el molde |
| `claves.json`, `criterios.json`, `plan.json`, `pruebas.json` | Alimentan el dashboard | **Obsoletos** (26-nov, 30-oct) | El dashboard enseña reglas y números estimados ya refutados |
| `otras-redes.csv` | TikTok/YouTube | Bien separada | — |
| Tablas en evidencia/*.md | Copias congeladas de cifras | **Contaminadas** | analisis-numeros y patrones-visuales usan EST («La mano al caer 11,4/1k», «Poleas 2 29,8/1k») |

**Huecos:** duración real (se puede sacar de `final.mp4` o `guion.json`), texto literal de las primeras palabras, tipo de gancho codificado, fotograma 0, audio y voz (Danny o prueba, música), hora exacta de publicación, trial o normal, y si la publicación sigue activa o se borró.

### Tabla maestra propuesta: `datos/maestra.csv`, una fila por reel publicado

| Columna | Origen |
|---|---|
| `id` (E##), `url`, `media_id` | ig-map (completar el enlace en todos) |
| `publicado` (fecha y hora local) | API (timestamp) |
| `tipo_publicacion` (normal/trial/borrado) | Muse `tipo` + revisión manual |
| `tema` (1 de ~6, lista cerrada) | Andrés y Claude, **codificado a ciegas antes de ver los resultados** |
| `tipo_video` (información/historia/juego) | tipos.md |
| `duracion_s` | ffprobe de final.mp4 |
| `primeras_palabras` (literal, ~10) | guion.json |
| `palabras_hasta_tema` | calculado |
| `molde_gancho` (lista cerrada de 5 + «otro») | propuesta.md, codificado antes de publicar |
| `f0` (C/P/O/G/T) y `titular_f0` (s/n) | preview/hoja |
| `voz`, `musica` (s/n) | sonido.json/config |
| `cta` (mandar/guardar/recurso/ninguno) | guion |
| `vistas_7d`, `skip_7d`, `visto_medio_7d`, `vm_dur_7d`, `envios_7d`, `guardados_7d` | publicados.csv, interpolado a 168 h |
| `guardados_24h` | publicados.csv |
| `seguidores_real` + `seguidores_fecha` + `edad_h` | Muse (snapshot semanal) |
| `seguidores_7d` | Muse, snapshot más cercano a 168 h |
| `prediccion_skip`, `prediccion_seg` | propuesta (antes de publicar) |

En `publicados.csv` hay que **renombrar `seguidores` a `seguidores_est`** y dejar de leerla en cualquier análisis.

---

## 3. Complejidad del sistema

- **52 archivos .md en docs/ (~76.000 palabras)**, más 6 comandos, 2 agentes y 5 JSON de dashboard.
- **Para hacer un vídeo** hay que leer, según CLAUDE.md, /propuesta y /producir: CLAUDE, manual/README, estado, normas, gancho, tipos, estilo, receta, kit, sonido, criticas.md (lo pide /propuesta), la línea de la idea en ideas/escalada.md (11.700 palabras), conocimiento/<tema> y banco-ganchos o banco-100 (los cita gancho.md). Son **~14 documentos y ~12–20K palabras**. Ninguna IA lo lee entero, y por eso aplica la versión que le cae.
- **Las reglas del gancho viven en ~12 sitios:** manual/gancho, normas N6–N9, tipos, estilo (prohibidos), evidencia/ganchos, banco-ganchos, banco-100 (con sus propias «reglas operativas»), viralidad, formato, guia-visual (5 reglas de arranque), patrones-visuales, aperturas-vs-skip (7 reglas), criterios.json y claves.json.
- **Hay 4 taxonomías de vídeo:** tipos.md (información/historia/juego), estado (seguridad/progresión/mito), analisis (dilema, cuerpo, seg. escal., asegurar…) y claves.json (líneas). Además, `formato` del CSV tiene otras 10 etiquetas. Así no se puede comparar nada entre documentos.
- **Ritmo de cambio:** el repo empieza (o se reinició) el 8-dic. En 3 días hay 81 commits; estado.md tiene 13 commits y gancho.md 3 versiones. decisiones.md cambia la estrategia, la prueba o los reels de prueba **6 veces solo el 9-dic**. Ninguna regla sobrevive lo bastante para medirla (una prueba de 3 vídeos necesita como mínimo 10 días).
- **Reglas que nadie puede cumplir o medir:** rúbrica n/14 (ya no existe); «1 de cada 4 vídeos prueba algo nuevo» (no se registra); «predicción de skip apuntada» (no hay campo); «apuntar molde, 4 primeras palabras y duración» (1 de 63); «ficha a 48 h y 7 d» (3 de 60); «rúbrica frente a skip, sigue» (estado); «algo nuevo cada 1–2 s» (sin medición); «reglas del vídeo a conocimiento/ antes del commit».
- **Obsoletos que se siguen leyendo:** viralidad.md (congelado desde el 30-oct, pero se titula «obligatorio antes de enseñar cualquier guion»), evidencia/ganchos.md (plantilla del 6-dic sustituida por gancho v2), plantilla-info.md (1-nov), formato.md (lo usa qa.mjs), patrones-visuales y analisis-numeros (con EST), resultados.md (sin tocar desde el 27-nov), claves.json y criterios.json (dashboard), H1–H11 «abiertas» desde octubre, y el comando /podar, que cita `proceso.md`.
- **Qué confunde a una IA que entra en frío:** (1) CLAUDE dice que «manual es lo único que se lee», pero las normas citan evidencia y los comandos piden archivos de registro. (2) Cifras distintas para lo mismo (ρ 0,59/0,64/0,75; La segunda chapa 863/875/2.179). (3) Evidencia escrita como ley («obligatorio», «lo único con datos claros») y que luego no lo es. (4) Las fechas dentro de cada documento no dicen qué versión manda. (5) El dashboard, que parece la fuente oficial, enseña lo más viejo.

---

## 4. Propuesta de limpieza

### Estructura objetivo (≤ 8 archivos que se leen)
```
CLAUDE.md            ≤ 60 líneas: reglas duras + mapa
docs/manual.md       UN archivo: proceso (3 puertas, críticos), estilo/prohibidos, gancho (operativo), tipos
docs/teorias.md      UN archivo: todas las teorías, con estado y evidencia (sustituye hipotesis + evidencia/*)
docs/estado.md       cola + prueba en curso + pendientes (≤ 1 página)
docs/registro/decisiones.md · gustos.md     (solo se añade)
datos/maestra.csv    UNA tabla por vídeo (la única fuente para analizar)
```

### Archivo → acción
| Archivo | Acción |
|---|---|
| CLAUDE.md | Mantener; recortar y quitar la duplicación con README |
| manual/README, normas, receta, gancho, tipos, estilo | **Fusionar en `docs/manual.md`**; quitar todas las cifras (se quedan en teorias.md) |
| estado.md | Mantener; sacar la sección «Qué funciona» (va a teorías) y las prioridades duplicadas de la cola |
| registro/hipotesis.md | **Fusionar en `teorias.md`** y archivar el histórico |
| registro/resultados.md | **Archivar** (sustituido por maestra.csv) |
| registro/criticas.md | Mantener solo si se va a usar; quitar la columna de rúbrica |
| registro/decisiones.md, gustos.md | Mantener |
| registro/briefs/ | Mantener (salida de la revisión semanal) |
| evidencia/aperturas-vs-skip, muse-prueba | Mantener como **anexos de método**, enlazados desde teorias.md |
| evidencia/analisis-numeros, patrones-visuales | **Archivar** (contaminados por EST) |
| evidencia/viralidad, ganchos, plantilla-info, formato, guia-visual | **Archivar**; las 3–4 reglas de estilo que valgan pasan a manual.md |
| evidencia/banco-ganchos, banco-100 | Fusionar en **un** banco de inspiración (sin reglas dentro) |
| evidencia/referencias, referencias-skills, radar-analisis, benchmark, audiencia | Mantener como lectura opcional, sin reglas |
| evidencia/ideas-puntuadas, ideas/revision-2026-12-08 | Archivar |
| evidencia/ilustrador | Mover a docs técnicos |
| .claude/commands/propuesta, podar; agents/critico | **Actualizar ya:** sin rúbrica, 3 aperturas, sin proceso.md |
| datos/claves, criterios, plan, pruebas.json | **Archivar** y que el dashboard lea teorias.md y estado.md, o quitar esos bloques |
| datos/publicados.csv | Mantener; renombrar `seguidores` → `seguidores_est` |
| datos/muse-follows-*.csv | Mantener como snapshots fechados (uno por semana) |
| datos/videos.json | Mantener solo para descripciones; los campos de análisis pasan a maestra.csv |

### Reglas duras mínimas (las únicas que no se discuten)
1. Tres puertas (sin OK no se construye).
2. Verdad: hecho con fuente y mecánica de seguridad estricta.
3. Sentido de tres formas (física, historia sin sonido, un cambio cada vez).
4. No re-renderizar ni hacer push sin OK; nunca claves.
5. Una sola fuente de seguidores: Muse. El estimador no se cita nunca.
6. **Las teorías solo cambian en la revisión semanal**, nunca a mitad de semana ni en un chat de vídeo.
7. Cada vídeo rellena su fila de maestra.csv (molde, primeras palabras, duración y predicción) **antes** de publicar.

Todo lo demás son guías del manual, sin cifras.

### `teorias.md`: una tabla y nada más
`| id | teoría (1 línea) | estado (sólida/hipótesis/contradicha/sin datos) | n | fuente (maestra.csv, filtro) | efecto y su incertidumbre | qué la refutaría | próxima revisión |`. Máximo ~15 filas. Se reescribe cada lunes; no se acumula.

---

## 5. Plan de reanálisis

**Paso 0, datos (antes de mirar nada):** construir maestra.csv para los ~40 reels normales; excluir trials y borrados; codificar tema, molde y f0 **a ciegas** (sin ver métricas, idealmente con dos codificadores y medir su acuerdo); pedir a Muse un snapshot cada lunes para tener seguidores a edad conocida.

**Preguntas, en este orden:**

1. **¿Qué explica los seguidores reales?** Variable: seguidores (absolutos). Modelo: regresión de log(seguidores) sobre log(vistas) + tema + fecha (tendencia). Así se separa «el tema convierte» de «el tema alcanza». Con n≈25–30, solo detecta diferencias de ~2× entre 2–3 grupos grandes. Para comparar dos categorías por seg./1k (desviación típica del log ≈ 0,8) hacen falta **~20 vídeos por grupo** para ver una diferencia de 2× con potencia del 80 %.
2. **¿Qué baja el skip?** Variables: palabras hasta el tema, pregunta sí/no, molde, f0, titular, con la **época como covariable** (el skip sube con la fecha, ρ 0,45). Usar el skip a 48–168 h y nunca por debajo de 24 h. La desviación típica del skip es ~6 puntos: detectar 5 puntos de diferencia exige **~20 por grupo**; 7 puntos, ~12. Hoy, PT (n=3) y NE (n=4) son anécdotas.
3. **¿Qué sube el tiempo medio visto (VM/duración)?** Es el que mejor predice las vistas. Variables: duración (hay que rellenarla), estructura y tema. Correlación de Spearman con IC por bootstrap. Con n=40, solo |ρ| > 0,31 es distinto de 0.
4. **Seguidores a 7 días como métrica de las pruebas:** solo existe para los vídeos que se publiquen a partir de ahora con snapshots semanales. Para el pasado, comprobar con dos snapshots si los seguidores a 5 semanas ≈ los de 7 días (si es así, el acumulado vale).

**Sobre la prueba de categorías de estado.md:** con 1 vídeo por categoría y el umbral «≥ Q3 = gana», la probabilidad de que **al menos una categoría "gane" por puro azar es ~58 %** (1 − 0,75³), y la de que cada una «pase» la mediana es del 50 %. Además, la mediana de 102 está calculada sobre seguidores acumulados de reels de edades distintas, no a 7 días. Así planteada, la prueba no puede concluir nada. Alternativas: (a) declararla exploratoria y no cambiar la estrategia por ella, o (b) 4–5 vídeos por categoría alternados y luego comparar medianas. Aun así es indicio, no prueba.

**Método general:** predicción escrita antes de publicar (skip y seguidores), comparada cada lunes; una sola variable cambiada por prueba; ninguna teoría pasa a «sólida» con menos de ~10 vídeos a favor, ajustados por época; un empate es un resultado válido.
