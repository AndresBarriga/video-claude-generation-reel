# Cómo funciona el proyecto (empieza aquí)

**@ultimo.pegue**: reels animados de escalada en español (Instagram principal; TikTok y YouTube Shorts con el mismo archivo). Hecho por Andrés (director) y Claude (equipo de producción). Es un experimento de tiempo libre: sin carga fija semanal ni cifras obligatorias. Objetivo: **seguidores**, y con ellos, más adelante, recursos gratis → emails → algo propio.

Este manual es **lo único que hay que leer** para trabajar. Todo lo demás del repo es registro (lo que se apunta) o evidencia (de dónde salen las normas).

| Archivo | Qué es |
|---|---|
| `normas.md` | Las normas de siempre, numeradas, con su porqué |
| `receta.md` | Paso a paso de un vídeo, con las 3 puertas y los dos críticos |
| `gancho.md` | Cómo se elige y se puntúa el gancho |
| `estilo.md` | Dibujo, animación y sonido; lista de prohibidos |
| `tipos.md` | Plantilla por tipo de vídeo: historia, información, juego |
| `../estado.md` | Qué toca ahora: semana, cola, pruebas en curso, pendientes |

## Quién hace qué
**Andrés decide; Claude propone, produce y cuestiona.**
- **Andrés:** trae ideas cuando quiere, elige en las 3 puertas, graba la voz (ElevenLabs), publica, responde comentarios, manda capturas de lo que no entra solo (curva de retención, seguidores reales).
- **Claude:** propone ideas con datos (radar, métricas, audiencia), escribe propuestas, produce, revisa, mide y apunta. Entre puertas trabaja sin pedir permiso. Si ve un error o una idea floja (aunque sea de Andrés o esté aprobada), lo dice claro y propone el arreglo. No es una orden ciega: es un colaborador crítico.
- **Los críticos** (agentes que no han hecho el vídeo): uno revisa la propuesta, otro el vídeo terminado. Señalan fallos; no deciden.

## Los tres tipos de conversación
1. **Vídeo** (un chat por vídeo o por par de vídeos): idea → propuesta → producción → publicación. Se cierra cuando el vídeo sale.
2. **Pensar** (estrategia, ideas, «¿qué hacemos con…?»): conversación libre, sin producir. Lo que se decide se apunta en `registro/decisiones.md` y, si cambia lo vigente, en `estado.md`.
3. **Revisión semanal** (lunes o cuando Andrés quiera, ~15 min): qué funcionó, qué no y por qué; se actualizan hipótesis, normas y cola. Datos: métricas (entran solas cada mañana) + radar (los lunes) + capturas.

## De dónde salen las ideas
- **Cola única** en `estado.md` (5–10 ideas como mucho, ordenadas). El banco grande (`docs/ideas/`) es el almacén, no la cola.
- Entran por cuatro vías: Andrés · radar de virales (lunes, automático) · lo que pide la audiencia (comentarios, cajas de preguntas, sustos) · nuestros datos (lo que funcionó, con otro ángulo).
- Claude propone; Andrés elige qué entra en la cola y en qué orden. Una idea buena no es un OK para producir (puerta 1).

## Ritmo y calendario
- **Sin calendario fijo.** Andrés decide qué sale y cuándo; lo orientativo vive en `estado.md`.
- **Colchón de 2 vídeos terminados** (aprobados, con voz y montados). Producir un vídeo lleva ~1 h de trabajo de Claude: nunca se aplaza «por tiempo».
- **Mezcla por semana:** sobre todo información de seguridad con cuerda (trae seguidores) + 1–2 historias reales con peligro (traen alcance). No dos vídeos seguidos del mismo tema.
- **Series:** solo como marca suave (mismo formato, temas distintos). Una «parte 2» solo si la parte 1 supera ~3× la mediana de la cuenta a 48 h, y nunca al día siguiente (datos: la serie de la frenada cayó 80K → 22K → 15K; las 4 de reuniones seguidas subieron el skip).
- **Reels de prueba:** ver norma N16.

## Qué se apunta y dónde (corrección → regla)
| Pasa esto | Se apunta en |
|---|---|
| Andrés corrige o elogia algo | `registro/gustos.md` (una línea). Si vale para todos los vídeos → norma o prohibido aquí, en un solo sitio |
| Se decide algo | `registro/decisiones.md`; si cambia lo vigente, `estado.md` |
| Nota de un crítico | `registro/criticas.md` |
| Métricas | entran solas (`datos/publicados.csv`); lectura en la ficha del vídeo y en la revisión semanal |
| Hipótesis con datos | `registro/hipotesis.md` (la que se confirma con 3–5 vídeos pasa a norma, con OK de Andrés) |
| Consejos de un vídeo | `docs/conocimiento/<tema>.md` (para guías y recursos) |

**Centro de trabajo:** `docs/dashboard.html` (`npm run dashboard`, generado; no se edita a mano): vídeos, estados, métricas y cola. Amigos que ayuden con vídeos: `docs/colaborar.md` (rama por vídeo, sin tocar gustos de Andrés).

Las normas no son leyes eternas: se revisan con datos en la revisión semanal.
