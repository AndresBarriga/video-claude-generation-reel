# Huecos cerrados — análisis 30 reels (2026-12-13)

Trabajo de cierre sobre `analisis_30_reels.json` (actualizado in place).
Prioridad: @yanoloverasigual, @datosmotion, @diariodeescalada_ (18 reels).
@curiouslyshort y @peloderana3d no se tocaron en esta pasada (quedan con los
tiempos estimados de la primera versión, salvo lo ya verificado entonces).

Método: MP4 descargado (yt-dlp; en @diariodeescalada_ top 3 reutilizado el
material del radar), fotogramas a 0.3/1/2/3/4/5 s con ffmpeg, transcripción
faster-whisper "small" cpu int8 con tiempos de segmento y de palabra.
Ningún tiempo estimado por reparto proporcional: lo que no tiene tiempo real
queda marcado "sin tiempos verificados".

## (1) Transcripción con tiempos reales + texto en pantalla con tiempos

**Los 18 reels tienen `fuente_tiempos: "whisper"`.** Cero tiempos estimados
por reparto proporcional en los 3 cuentas prioritarias.

| Cuenta | Reel | Segm. Whisper | Rótulos con tiempo |
|---|---|---|---|
| yanoloverasigual | DfF60MwBb8i (secuestro) | 15 | 29 |
| yanoloverasigual | DfQjCyZhSym (resaca) | 11 | 32 |
| yanoloverasigual | DgGFUc-gHk2 (concierto) | 12 | 30 |
| yanoloverasigual | DgYwARtFNYh (desmayo) | 7 | 13 |
| yanoloverasigual | DgOc0iEiFsv (móvil al agua) | 7 | 17 |
| yanoloverasigual | Dgf1OmACeTQ (río) | 6 | 21 |
| datosmotion | DfSvSUYR1Iv (nuclear) | 13 | 34 |
| datosmotion | DfQMtY6RnCV | 11 | 18 |
| datosmotion | DghK_njp_UE | 18 | 15 |
| datosmotion | DfK-LixR2Rv | 10 | 20 |
| datosmotion | De2EYhpRIqr | 14 | 47 |
| datosmotion | De4hEZ7tD9w | 17 | 50 |
| diariodeescalada_ | Df2ZMeNxdG6 (poleas) | 11 | 48 |
| diariodeescalada_ | Df0GIEYRxO4 (psicólogo) | 15 | 9 |
| diariodeescalada_ | Df5LX9TR2Me (antebrazos) | 17 | 33 |
| diariodeescalada_ | Df-MjuoRr-J (codo golfista) | 16 | 50 |
| diariodeescalada_ | DgA3yh7R_lJ (3 cosas) | 12 | 42 |
| diariodeescalada_ | Dgr5bsmR92z (regletas) | 11 | 40 |

Matices:
- @diariodeescalada_: los rótulos se alinearon a tiempos de palabra Whisper
  (exactos en la mayoría: 36/48, 7/9, 31/33, 49/50, 41/42, 37/40). El resto
  lleva `aproximado: true` (tarjetas no habladas fijadas por fotograma).
- @datosmotion DfSvSUYR1Iv: la pasada completa perdió ~10 palabras entre
  49,7 y 55,6 s bajo la cuenta atrás; se re-transcribió el tramo 44–71 s sin
  VAD y se empalmó. Los otros 5 no tienen huecos intra-segmento > 2 s.
- @yanoloverasigual: los rótulos se acotan por la frase hablada que etiquetan
  (tiempos de palabra Whisper) y se verificaron en fotogramas muestreados
  cada 3 s, no medidos fotograma a fotograma de forma continua.
- La transcripción Whisper difiere en palabras sueltas del texto verificado
  de media-understanding (p. ej. "Piza"→"Tiza" en diario; "peluquero" en
  DghK, donde dos extracciones MU coinciden contra una escucha Whisper).
  El texto MU se conserva en el campo antiguo `transcripcion`; el Whisper
  va en `transcripcion_con_tiempos`, con las divergencias documentadas
  por reel en `nota_transcripcion_whisper`.

## (2) Primeros 5 s fotograma a fotograma

**Los 18 reels tienen 6 fotogramas reales** (0.3, 1, 2, 3, 4, 5 s) en
`analisis_30_reels/frames/<cuenta>_<shortcode>_sX.jpg`, con descripción
segundo a segundo (0-1, 1-2, 2-3, 3-4, 4-5 s) y objetos presentes, en el
campo `primeros_5s_fotogramas`. MP4s guardados en
`analisis_30_reels/videos/`. Verificado en disco: ningún archivo falta.

Correcciones que surgieron al leer los fotogramas reales:
- @yanoloverasigual DfF60MwBb8i: el gráfico de 150 lpm NO está en los
  primeros 5 s, aparece a ~11–17 s; temporizador 00:00 → 45:00; gauge
  "¿SEGURO? 31%" a ~35 s.
- @yanoloverasigual DgOc0iEiFsv: la voz dice "Con agua dentro, un
  cortocircuito lo quema" (el "mojado… lo puede quemar" de
  media-understanding es erróneo); la burbuja CTA está a 8.8–10.5 s, no
  a 11.0–14.2 s.
- @datosmotion DfSvSUYR1Iv: "1 2 3" no aparece hasta t=6; DghK el contador
  aparece ~5 s, no a los 2–3 s; DfK "1 metro" no está a los 4–5 s.
  Contadores verificados en fotograma: DfSv "09:59→00:00"; DfK
  "54.000.000.000" y "8.200 millones"; De2EY "423.000→1.000.000.000
  átomos" y "54.050.000.000" camino de 100.000.000.000.
- @datosmotion De2EYhpRIqr: el rótulo dice "2.000 °C" en fotograma, no
  "2.600 °C" de media-understanding.
- @datosmotion `cambio_imagen_aprox_s` corregido con nº real de rótulos y
  cortes medidos con ffmpeg: DfSv 1,9→2,1; DfQMt 3,3→3,5; DghK 1,2→7,3
  (el 1,2 era el ritmo de rasgos de la lista, no de rótulos); De4h 2,0→1,2.
  Cortes medidos: 14 / 10 / 34 / 12 / 6 / 20.

## (3) Vistas de los reels normales

**Solo 3 vistas verificadas: los 3 top de @diariodeescalada_**
(por `radar/…/meta.json`, 2026-12-08): Df2ZMeNxdG6 **314.119**,
Df0GIEYRxO4 **184.559**, Df5LX9TR2Me **112.528**. También en el CSV
(columna nueva `vistas_verificado`).

**Los 15 restantes: vistas no verificables en vivo.** Rutas agotadas:
instagram-cli no tiene business-discovery; `posts`/`post`,
`analytics-top-post` y `analytics-metric-cards` no devuelven vistas de
reels ajenos; social.search y browser.open tampoco. El IG_TOKEN del radar
no está en el entorno y no se buscó. Las cifras del radar quedan en
`vistas` etiquetadas como no verificadas (y en
`vistas_verificado.vistas_radar_no_verificado`).

Discrepancia @diariodeescalada_ top 3: el `no_verificado` antiguo citaba
cifras de radar más altas (375.625 / 234.116 / 129.759), probablemente de
un snapshot posterior del radar; se usa `meta.json` por instrucción de la
tarea. Conviene reconciliarlo antes de citar las cifras.

## @ultimo.pegue — retención por segundo (veredicto)

**No disponible en la API, verificado en fresco.** `insights-media`
corrido el 2026-12-13 11:35 CET para los 10 reels (5 mejor skip, 5 peor
skip): el campo `audience_retention` (Reels Retention Graph) existe en la
respuesta pero con status `"Not available."` y valor nulo en los 10.
Mismo resultado en `full_insights.json`. No hay otro comando del CLI que
la exponga; `insights-media` es la única vía de insights por reel.
No se reconstruyó nada desde skip ni tiempo medio visto; el `like_timing`
NO es retención y no se presenta como tal.

| Reel | Skip (fresco 13 dic) | Tiempo medio |
|---|---|---|
| Albarracín | 16,9% | 28 s |
| Zapatos 150 € | 17,3% | 28 s |
| Lo que dice un escalador… | 19,0% | 18 s |
| Perú 1985 | 19,8% | 37 s |
| Decisiones límite #2 (normal) | 21,2% | 34 s |
| Veían una punta… | 37,7% (antes 37,6%) | 24 s |
| Las 5 fases | 37,6% | 22 s |
| Grigri se bloquea | 38,0% | 16 s |
| ¿Miedo a caer? | 39,1% | 19 s |
| Se te abre la mano (trial) | 39,1% | 13 s |

Única ruta restante: la gráfica de Estadísticas en la app de Instagram,
grabada en pantalla por Andrés (como hizo con el vídeo del dashboard de
Shares). Registrado en el JSON en `retencion_por_segundo:
"no disponible en la API"` y en `ultimo_pegue_retention_nota`.

## Lo que sigue sin verificar (fuera de esta pasada o sin vía)

- Vistas de 15 de los 18 reels prioritarios (ver arriba) y de todos los
  reels de @curiouslyshort y @peloderana3d.
- Música de fondo: no verificable en @datosmotion ni @diariodeescalada_
  (`unified_media.audio` null); solo la voz está confirmada.
- `estructura` y `objetos_y_representacion`: sus timestamps siguen siendo
  los estimados por reparto proporcional (fuera del alcance de esta
  pasada); anotado en `no_verificado` de cada reel.
- @diariodeescalada_ normales: `duracion_s` del JSON (40,0 / 38,0 s) vs
  MP4 descargado (41,05 / 39,05 s); no se tocó `duracion_s` (no era campo
  asignado).
- @curiouslyshort y @peloderana3d: no se hizo esta pasada de cierre;
  conservan transcripción/texto con tiempos estimados y las vistas del
  radar sin verificar.
