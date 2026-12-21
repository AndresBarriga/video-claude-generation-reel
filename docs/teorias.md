# Teorías (lo que dicen los datos) · se reescribe solo en la revisión de los lunes

Fuente única: `datos/maestra.csv` (seguidores reales de Muse; métricas a ~7 días). Nada de seguidores estimados.
Base actual: 25 reels normales con seguidores reales (1-nov → 8-dic); **13-dic: 34 reels con Muse + envíos de la barra del post** (`datos/envios-2026-12-13.csv`; revisión en `docs/registro/briefs/2026-12-13.md`). Medianas: **102 seguidores · 36,6K vistas · 3,0 seg./1k · skip ~29 %**. Los seguidores de Muse son acumulados a 9-dic (reels de edades distintas), no a 7 días.

Estados: **sólida** (≥ 10 vídeos a favor, efecto claro, sin contraejemplos fuertes) · **hipótesis** (indicio; se usa para decidir pero se vigila) · **sin datos** (idea a probar) · **descartada**.
Regla: con menos de ~5 vídeos es una anécdota; para comparar dos grupos de forma creíble hacen falta ~20 vídeos por grupo. Un empate también es un resultado.

| id | Teoría | Estado | Evidencia (n, fuente) | Qué la refutaría |
|---|---|---|---|---|
| T1 | Retención y vistas van juntas: lo que gusta se ve entero y se distribuye más | obvia (no es palanca) | ρ ≈ 0,6 tiempo medio–vistas (25–39 vídeos). Es consecuencia de que el vídeo guste, no una causa que se pueda tocar aparte; no se usa para decidir | —
| T2 | Lo que más seguidores trae es un **problema que el espectador siente escalando** (error propio + consecuencia + qué hacer: chapar, caer, pump, frenada) | **sólida** (13-dic) | 5 de 6 de ese tipo > 4 seg./1k (La segunda chapa 2.179; Tres errores 538; Frenada 484). Ojo: la categoría se definió mirando los resultados | Los próximos 10 de ese tipo, codificados antes de publicar, con mediana ≤ 3 seg./1k |
| T3 | El **procedimiento** (cómo se hace una maniobra) distribuye poco y convierte poco | hipótesis | Grigri 1,9; Cómo bajar 1,8; Partner check 1,2; mediana ~15K vistas (n = 3–4) | Un procedimiento > 40K vistas y > 3 seg./1k |
| T4 | Las **historias de accidentes ajenos** dan alcance pero convierten poco por vista; en absoluto pueden sumar (Kalymnos 184) | **sólida** en lo relativo | 5 historias, mediana 2,3 seg./1k (Muse) · 13-dic: 9 casos/historias, mediana 16K vistas y 2,4/1K: **pierden por los dos lados** (menos vistas y menos conversión); 39 seg. por reel | Una historia > 4 seg./1k |
| T5 | **Material y dato de material** = alcance sin seguidores | hipótesis débil (Andrés no lo ve tan claro) | Pies de gato 409K / 0,8; Mosquetón 37K / 0,9 (n = 2) | Un vídeo de material > 3 seg./1k |
| T6 | **Reconocimiento > lección** en el gancho: abrir con una escena vivida se salta menos que anunciar una lección | hipótesis | Nuestro skip (39 vídeos, una persona clasificó, mezcla de épocas; `evidencia/aperturas-vs-skip`) + estudios externos sin verificar (Trender, Virlo) | Con 20 aperturas de cada clase codificadas antes, sin diferencia de skip ajustada por fecha |
| T7 | Pregunta de **examen** («¿Miedo a caer?») sube el skip; la pregunta que describe lo que haces («¿Chapas la segunda…?») no | hipótesis | n = 3 preguntas-examen (38–41 %) frente a La segunda chapa · 13-dic: el molde «¿pregunta? No es X» se repitió ~8 veces del 20 al 29-nov y son los de más skip (39–45 %): la pregunta-examen **y** la repetición del molde | Otras 3 preguntas-examen con skip ≤ mediana |
| T8 | Nombrar el tema en las primeras ~4 palabras baja el skip | hipótesis débil | Diferencia de 2–4 puntos en 3 épocas (39 vídeos) | Sin diferencia en los próximos 20 |
| T9 | Fotograma 0 con algo pasando (y el texto como apoyo) engancha más que el texto | hipótesis | Externo (Virlo: abrir con texto 24 % frente a 35–40 % con imagen); propio: sin efecto claro ajustado por época | Medir `f0` en maestra 20 vídeos |
| T10 | **Reels de prueba**: con contenido nuevo no empujan; **republicar un ganador funciona una vez** y sirve para comparar aperturas | **sólida** (reescrita 13-dic) | Nuevos: ~0,1–5,6K vistas. Ganadores republicados: Tres errores 28K / **106 seg. en 47 h**, La segunda chapa 43K / 81; la 2.ª republicación se hunde (2K). Skip ±1–4 puntos frente al original (`docs/evidencia/muse-2026-12-12.md`) | Una prueba nueva > 6K vistas; un ganador republicado < 3K |
| T11 | Lo que se **guarda y se envía** va con los seguidores por vista; el skip y la retención casi no | **sólida** (13-dic) | Guardados/1K vs seg./1K ρ = +0,63 (n = 34; otra sesión +0,67 con 41); envíos/1K +0,56 (n = 34); skip +0,26; % visto −0,09 (n = 15). **La métrica semanal es guardados/1K** (Muse la da de todos) | ρ guardados < 0,3 con 40 |
| T12 | Mantiene la atención el **cambio visual constante** que atrapa: nuestras animaciones combinadas con elementos que aparecen (el estudio representado en barras, cifras que se mueven, medidores, flechas), uno cada vez. Lo que cuenta es el cambio, no tener gráficos | sin datos propios | Lo hacen las cuentas animadas que multiplican su media (4 fichas de Gemini + 33 análisis del radar, `evidencia/radar-analisis.md`) | Probarlo en 5–10 vídeos y comparar tiempo medio y skip con los anteriores · 13-dic: el ritmo de imagen **no separa** virales de normales en 30 reels de otras cuentas ni nuestros mejores de los peores (mismos s/frase y escenas): es el mínimo para competir, no la palanca |
| T13 | Duración, hora de publicación, tipo de CTA, POV, sonido como gancho | sin datos | Duración vacía o sin efecto en lo medido; el resto, sin medir | — |
| T14 | El **formato fijo** del 19-nov (fondo claro, titular con recuadro) subió el skip | sin datos (confundido) | El skip sube ~5 puntos desde esa fecha, pero cambian a la vez tema, público y tamaño de la cuenta | Un vídeo sin ese formato, en igualdad de lo demás · 13-dic: nuestros 9 de más skip abren con escena clara llena (banderines, presas, personaje pequeño, pregunta escrita); los 10 de menos, con **un sujeto grande + cifra**. Sigue confundido con el tema. **Prueba en curso: Antebrazos «No es fuerza» (E106) vs E82** |

| T15 | **Audiencia**: el 55 % no es de España (Chile 13,5 %, México 10,6 %, Argentina 10,5 %); 70 % entre 25 y 44 años; 27 % mujeres. Los reels que ven más mujeres convierten más | hipótesis | Muse 13-nov→12-dic, 7.527 seg.; % mujeres por reel vs seg./1K ρ = +0,36 (Frenada 29 %, Catorce dominadas 28 %, Miedo 27 % vs Joe Simpson 4 %, Mosquetón 7 %) | ρ < 0,1 con 40 reels |
| T16 | **Fondo oscuro** como causa del skip bajo | descartada (13-dic) | 19/26 virales de fuera son oscuros, pero 12/29 virales de escalada son claros (boldr, climb_at_life). Lo que cuenta es contraste y un sujeto que destaca | — |
| T18 | En los primeros 3 s se puede **decir** la consecuencia, pero no **enseñarla ya ocurrida**: decirla abre el «¿por qué?», verla consumada lo cierra (Andrés, 21-dic: le convence) | hipótesis | A favor: «Si este buzo sube, muere» (45segundosdeciencia, 55× su mediana, n = 1) · propios: el desenlace ya en pantalla está en 6 de los 9 de peor skip y en 0 de los 10 mejores; Gobright 37,6 frente a rápel 21,6 (`evidencia/radar-analisis.md`). Confundido con fecha y plantilla | 5 vídeos nuestros que la digan sin enseñarla con skip ≥ mediana (~30 %) |

**Descartadas o superadas** (no usar): «la información convierte 3–6 por 1.000» (la información de procedimiento da 1–2) · «cuerda = seguidores» (la reunión y el rapel convierten poco) · «el peligro en el fotograma 0 es lo único con datos claros» · rúbrica de gancho n/14 (nunca predijo nada) · todo lo calculado con seguidores estimados (`archivo/docs-2026-12-10/`).

## Próximo reanálisis (con maestra.csv completa)
1. ¿Qué explica los seguidores? log(seguidores) frente a log(vistas) + tema + fecha (separa «convierte» de «alcanza»).
2. ¿Qué baja el skip? Palabras hasta el tema, molde, f0 y titular, con la fecha como covariable; skip a 48–168 h.
3. ¿Qué sube el tiempo medio? Duración, estructura y tema.
Antes: codificar `tema`, `molde_gancho`, `f0`, `titular_f0` y `cta` **sin mirar las métricas**.


## T17 · El alcance depende de que se vea entero; los seguidores, de guardados y envíos (hipótesis, 14-dic)
- Datos (`maestra.csv`, reels normales, n = 29, Spearman): vistas ~ % visto +0,27 · vistas ~ skip −0,38 · vistas ~ duración +0,48 (los largos que retienen llegan más). Con seguidores/1K el % visto daba −0,09 (T11): son dos palancas distintas.
- Caso: Hitos (E107) skip 25 % pero % visto 37 % (21 s de 56) y el alcance se aplanó la primera noche; los de más alcance están en 55–66 %.
- Regla que sale (manual §4): gancho cada 6–10 s, empezar al 70 %, nada lineal. Se comprueba con los 4 próximos vídeos: % visto ≥ 55 % y alcance a 48 h frente a la mediana.

## Lectura 15-dic (API, 12–40 h)
- **E108 Físico** (17 h): 21.480 vistas · skip 39 % · **888 guardados = 41/1K (récord de la cuenta; E64 era 13/1K)** · 234 envíos (11/1K). El arranque echa (skip alto) pero quien se queda lo guarda como plan de entreno. Seguidores: pedir a Muse.
- **Pruebas rehechas (trial)**: E41B 1.893 vistas (skip 28 %), E83B 1.446 (skip 35 %, 0 guardados), E59S 2.148, E90B 2.300, E3B 223. **Desde el 11-dic todas las versiones nuevas se quedan en ~2.000** aunque el original nunca se hubiera rehecho (E41, E83) y aunque el skip sea bueno (E41B 28 %). Las primeras (E59R 49k, E64R 33k, E79R 18k, 9–10 dic) sí funcionaron. Hipótesis: Instagram reconoce la versión nueva como el mismo contenido, o los reels de prueba de esta cuenta reciben menos reparto. **Parar las versiones rehechas** hasta tener una prueba que lo aclare. (Actualiza T10.)
- **E106 Antebrazos** (prueba de apertura): 4.954 vistas, skip 40,5 % frente al 33,9 % de E82 → la apertura «sujeto grande + cifra» no bajó el skip. T14 baja.
- **E107 Hitos** (36 h): 27.399 vistas · skip 25 % · guardados 2,2/1K · envíos 3,6/1K: alcance sí, conversión no (T17).
- **E110 Botas (colab)** (12 h): 5.228 vistas · skip 38 % · guardados 4,4/1K.
- **E108 seguidores (Muse, 15-dic): 55 en ~21.500 vistas = 2,6/1K** pese a 41 guardados/1K. Hipótesis (Andrés, no regla): se guarda porque la gente quiere repetir el entreno, no porque le interese la cuenta; guardar por utilidad para uno mismo no implica seguir. A vigilar en T11 con más casos de rutinas.
- **E110 Botas (colab @sistemacima): mal** (Andrés). Tema de refilón y arranque sin riesgo (skip 38 %).
