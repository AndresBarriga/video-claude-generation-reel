# Teorías (lo que dicen los datos) · se reescribe solo en la revisión de los lunes

Fuente única: `datos/maestra.csv` (seguidores reales de Muse; métricas a ~7 días). Nada de seguidores estimados.
Base actual: 25 reels normales con seguidores reales (1-nov → 8-dic). Medianas: **102 seguidores · 36,6K vistas · 3,0 seg./1k · skip ~29 %**. Los seguidores de Muse son acumulados a 9-dic (reels de edades distintas), no a 7 días.

Estados: **sólida** (≥ 10 vídeos a favor, efecto claro, sin contraejemplos fuertes) · **hipótesis** (indicio; se usa para decidir pero se vigila) · **sin datos** (idea a probar) · **descartada**.
Regla: con menos de ~5 vídeos es una anécdota; para comparar dos grupos de forma creíble hacen falta ~20 vídeos por grupo. Un empate también es un resultado.

| id | Teoría | Estado | Evidencia (n, fuente) | Qué la refutaría |
|---|---|---|---|---|
| T1 | Retención y vistas van juntas: lo que gusta se ve entero y se distribuye más | obvia (no es palanca) | ρ ≈ 0,6 tiempo medio–vistas (25–39 vídeos). Es consecuencia de que el vídeo guste, no una causa que se pueda tocar aparte; no se usa para decidir | —
| T2 | Lo que más seguidores trae es un **problema que el espectador siente escalando** (error propio + consecuencia + qué hacer: chapar, caer, pump, frenada) | **hipótesis fuerte** | 5 de 6 de ese tipo > 4 seg./1k (La segunda chapa 2.179; Tres errores 538; Frenada 484). Ojo: la categoría se definió mirando los resultados | Los próximos 10 de ese tipo, codificados antes de publicar, con mediana ≤ 3 seg./1k |
| T3 | El **procedimiento** (cómo se hace una maniobra) distribuye poco y convierte poco | hipótesis | Grigri 1,9; Cómo bajar 1,8; Partner check 1,2; mediana ~15K vistas (n = 3–4) | Un procedimiento > 40K vistas y > 3 seg./1k |
| T4 | Las **historias de accidentes ajenos** dan alcance pero convierten poco por vista; en absoluto pueden sumar (Kalymnos 184) | **sólida** en lo relativo | 5 historias, mediana 2,3 seg./1k (Muse) | Una historia > 4 seg./1k |
| T5 | **Material y dato de material** = alcance sin seguidores | hipótesis débil (Andrés no lo ve tan claro) | Pies de gato 409K / 0,8; Mosquetón 37K / 0,9 (n = 2) | Un vídeo de material > 3 seg./1k |
| T6 | **Reconocimiento > lección** en el gancho: abrir con una escena vivida se salta menos que anunciar una lección | hipótesis | Nuestro skip (39 vídeos, una persona clasificó, mezcla de épocas; `evidencia/aperturas-vs-skip`) + estudios externos sin verificar (Trender, Virlo) | Con 20 aperturas de cada clase codificadas antes, sin diferencia de skip ajustada por fecha |
| T7 | Pregunta de **examen** («¿Miedo a caer?») sube el skip; la pregunta que describe lo que haces («¿Chapas la segunda…?») no | hipótesis débil | n = 3 preguntas-examen (38–41 %) frente a La segunda chapa | Otras 3 preguntas-examen con skip ≤ mediana |
| T8 | Nombrar el tema en las primeras ~4 palabras baja el skip | hipótesis débil | Diferencia de 2–4 puntos en 3 épocas (39 vídeos) | Sin diferencia en los próximos 20 |
| T9 | Fotograma 0 con algo pasando (y el texto como apoyo) engancha más que el texto | hipótesis | Externo (Virlo: abrir con texto 24 % frente a 35–40 % con imagen); propio: sin efecto claro ajustado por época | Medir `f0` en maestra 20 vídeos |
| T10 | Los **reels de prueba** no sirven para medir temas ni ganchos | **sólida** | 7 pruebas: mediana ~2K vistas y 0–10 seguidores (≈ 30× menos que los normales); duplicados ~150 vistas | Una prueba nueva > 6K vistas |
| T11 | Lo que se **guarda y se envía** va con los seguidores por vista | hipótesis | ρ ≈ 0,5 guardados/1k y envíos/1k (Muse, n = 25) | ρ < 0,2 con 40 |
| T12 | Mantiene la atención el **cambio visual constante** que atrapa: nuestras animaciones combinadas con elementos que aparecen (el estudio representado en barras, cifras que se mueven, medidores, flechas), uno cada vez. Lo que cuenta es el cambio, no tener gráficos | sin datos propios | Lo hacen las cuentas animadas que multiplican su media (4 fichas de Gemini + 33 análisis del radar, `evidencia/radar-analisis.md`) | Probarlo en 5–10 vídeos y comparar tiempo medio y skip con los anteriores |
| T13 | Duración, hora de publicación, fondo claro u oscuro, tipo de CTA, POV, sonido como gancho | sin datos | Duración vacía o sin efecto en lo medido; el resto, sin medir | — |
| T14 | El **formato fijo** del 19-nov (fondo claro, titular con recuadro) subió el skip | sin datos (confundido) | El skip sube ~5 puntos desde esa fecha, pero cambian a la vez tema, público y tamaño de la cuenta | Un vídeo sin ese formato, en igualdad de lo demás |

**Descartadas o superadas** (no usar): «la información convierte 3–6 por 1.000» (la información de procedimiento da 1–2) · «cuerda = seguidores» (la reunión y el rapel convierten poco) · «el peligro en el fotograma 0 es lo único con datos claros» · rúbrica de gancho n/14 (nunca predijo nada) · todo lo calculado con seguidores estimados (`archivo/docs-2026-12-10/`).

## Próximo reanálisis (con maestra.csv completa)
1. ¿Qué explica los seguidores? log(seguidores) frente a log(vistas) + tema + fecha (separa «convierte» de «alcanza»).
2. ¿Qué baja el skip? Palabras hasta el tema, molde, f0 y titular, con la fecha como covariable; skip a 48–168 h.
3. ¿Qué sube el tiempo medio? Duración, estructura y tema.
Antes: codificar `tema`, `molde_gancho`, `f0`, `titular_f0` y `cta` **sin mirar las métricas**.
