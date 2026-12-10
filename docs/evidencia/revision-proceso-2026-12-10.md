# Revisión del proceso: antes y ahora (10-dic)

Pregunta de Andrés: la cuenta sigue funcionando, pero los vídeos son más flojos o repetidos; hemos profesionalizado y parece peor. ¿Qué ha cambiado? Base: `datos/publicados.csv` (44 reels propios con métricas), `datos/ig-diario.json`, historial de git de `CLAUDE.md` y `docs/`, fichas, `evidencia/audiencia.md`.

## 1 · Resultados: qué ha pasado (dato)
| | 28-oct → 18-nov (22 vídeos) | 19-nov → 9-dic (22 vídeos) |
|---|---|---|
| Vídeos propios > 95K vistas | 4: Vacío 300K, Chapa 306K, Rapel 104K, Pierna 98K | 0 (Pies de gato 375K y Cintas 82K los hizo el amigo; Frenada 90K, Kalymnos 84K) |
| Vistas a ~36 h de los mejores | 65–189K | 30–60K |
| Skip mediano por semana | 24–28 % | 31–35 % |
| Altas de seguidores / día | — | 250–380 (final de nov., arrastre de Chapa y Pies de gato) → 50–220 (dic.) |

- El skip casi no cambia entre las 12 h y el final: la cifra temprana vale.
- Probabilidad de 0 éxitos propios en ~20 vídeos con la tasa de antes (4/22): ~2 %. Raro por azar, pero los virales son de cola larga y 3 semanas son poco. **Confianza media en que hay un cambio real.**
- La cuenta sigue llegando lejos cuando el tema es universal (Kalymnos 84K, Frenada 90K).

## 2 · Qué ha cambiado en el proceso (git)
| Fecha | Cambio |
|---|---|
| 27-oct → 15-nov | Cada vídeo con escenas a medida (Vacío, Nanga, Grossglockner); muchas versiones por vídeo (¿Te quedas? v12, Pump v14, Rapel v6; 15–23 commits). Andrés mandaba capturas y **se leía la curva de retención** en la ficha. 9-nov: «primero el mensaje y la historia; la fórmula después, no al revés». Mezcla: historias, dilemas, humor, identidad, información. |
| 16-nov | Kit reutilizable (vías a escala, figuras del kit). Producción más rápida y vídeos más parecidos entre sí. |
| 19-nov | Se adopta «todo el formato de las referencias» (bloques, subtítulos arriba, capa infográfica, CTA fijo). Matizado el mismo día, pero se queda de facto. |
| 21-nov | Encuesta a seguidores (80 % cuerda) + Cintas con 2,8× seguidores que Pies de gato → **prioridad a cuerda y seguridad útil** (H14). Se dejan las historias y dilemas «porque traen pocos seguidores». |
| 25-nov | Copia de virales de otras cuentas en otro idioma (Aprietas demasiado v3). |
| 7-dic | Reorganización: tres puertas, rúbrica del gancho, dos críticos, cola puntuada, «un vídeo ≈ 1 h», métricas por API. |
| Desde dic. | Las métricas entran solas (skip, visto medio) y **ya no se lee la curva de retención**: 0 de las 6 últimas fichas la tiene. |

## 3 · Diagnóstico (de más a menos probable)
1. **Optimizamos para el público equivocado (confianza alta).** El 99 % de quien ve los reels no nos sigue. Lo que sabemos de «la audiencia» sale de ~70 seguidores que contestaron historias el 25-nov (79 % cuerda, 75 % hasta 6b+, grigri 88 %). Con eso elegimos temas de seguridad técnica, que convierten seguidores pero no paran el scroll de quien no escala. Los éxitos de antes eran situaciones que entiende cualquiera (cortar la cuerda, la cuerda que no llega, «no veo nada» en la cumbre, 150 € en zapatos). **Fue una decisión (H14), no un accidente: cambiamos alcance por conversión, y ahora cae también la conversión porque cae el alcance.**
2. **Todo se parece (alta).** Misma pared del kit, mismos muñecos, mismo gancho (peligro de seguridad + contraste), mismo cierre. Antes cada vídeo tenía su mundo. Para quien hace scroll es «otro de estos» antes de leer nada.
3. **Repetimos temas (alta).** Frenada ×3, reuniones ×4, grigri ×3, y ahora tres seguidos de «error de seguridad con cuerda» (Partner, GoBright, GriGri). La serie de Frenada ya enseñó la caída: 80K → 22K → 15K.
4. **El proceso mide lo correcto, no lo interesante (media-alta).** La rúbrica dio 13–14/14 a Partner (30,6 %) y GoBright (37,9 %). Las puertas y críticos sacan vídeos sin errores, pero nadie pregunta «¿se lo mandaría a un amigo alguien que no escala?». El 9-nov se decidió justo lo contrario (historia primero, fórmula después) y lo hemos ido perdiendo.
5. **Menos tiempo por idea (media).** Antes 15–23 iteraciones por vídeo; ahora una pasada en ~1 h. Ganamos volumen y perdimos la vuelta extra que convertía una idea correcta en una buena.
6. **Copiar formatos y temas de otras cuentas (media-baja).** Llegamos tarde a lo que ya circula (Partner check lo acababa de hacer @sistemacima; Aprietas demasiado era copia).
7. **Sin medir:** algoritmo y hora. No se pueden descartar, pero Kalymnos y Frenada dicen que la cuenta no está castigada.

## 4 · Entender a la audiencia (lo que falta)
- **Dos públicos, no uno:** (a) seguidores: escaladores de rocódromo hasta 6b+, miedo a caer, seguridad práctica; (b) los que nos descubren (99 %): gente que ni escala o escala poco, que para por una situación límite o universal. El vídeo tiene que engancharle a (b) en el segundo 1 y dar valor a (a) en el cuerpo.
- **No leemos lo que dice la gente:** el banco de frases tiene 2 entradas; los comentarios no se analizan; la caja de preguntas fue una vez.
- **No leemos la curva de retención:** desde que las métricas entran solas, nadie mira dónde se van.

## 5 · Propuesta (experimento de 2 semanas, no norma)
1. **Mezcla fija:** de cada 3 vídeos, 1 historia o situación límite universal, 1 técnica para seguidores, 1 universal de escalada (esfuerzo, dinero, miedo). Nunca más de 2 seguidos del mismo tipo ni del mismo tema.
2. **Una pregunta de corte en la puerta 1:** «¿Lo entiende y se lo manda a un amigo alguien que no escala?». Si no, se reformula o no se hace. La rúbrica queda como guía.
3. **Gancho a medida:** el fotograma 0 y los 3 primeros segundos se dibujan para ese vídeo (no con el kit), enseñando el fallo que convierte lo normal en grave, entendible sin contexto.
4. **Audiencia cada semana:** Andrés manda captura de la curva de retención de los 2 últimos y los comentarios con más likes; se apuntan frases en `audiencia.md`. Una caja de preguntas cada 2 semanas.
5. **Medir igual en todos:** skip y vistas a 36 h por tipo (historia / técnica / universal) y comparar al cabo de 2 semanas.
6. **Recuperar la vuelta extra:** antes de la puerta 1, dos versiones del gancho muy distintas (no 5 variaciones del mismo tipo).
