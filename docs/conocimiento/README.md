# Base de conocimiento (2-dic-2026)
**Qué es:** los consejos, reglas y datos que salen repartidos en los vídeos, ordenados por tema para reutilizarlos en guías, checklists, carruseles y la web. Un vídeo es una forma de contar; esto es lo que cuenta.
**Estado de las entradas:** salvo que diga «propuesta», el vídeo está producido (publicado o no: ver dashboard). «Propuesta» = sale de `propuesta.md`, el contenido puede cambiar al producir. 2-dic: segunda pasada con las propuestas de los vídeos sin locución.
**Fuente de esta primera versión:** las locuciones (`texto-voz.txt`/`guion.json`) de los 70 vídeos de `videos/escalada/`. Copiado de lo que dicen los vídeos, **no re-verificado**: antes de usar una regla en una guía, mira la `ficha.md` del vídeo (fuente) y marca abajo si hace falta revisar. Seguridad: estricto.

## Cómo se usa
- Cada entrada: **Regla** (lo que haces) · **Por qué** · **Vídeo** (nombre y id) · **Guía** (dónde encaja) · **Ojo** (solo si hay duda).
- **Vídeo nuevo → añade aquí sus reglas** (2 minutos, antes del commit). Si no cabe en una entrada, el vídeo no tenía consejo claro.
- Un tema pasa de ~8 KB → se divide. Añade, no dupliques: si la regla ya está, añade el vídeo a su línea.

## Temas
| Archivo | Contiene |
|---|---|
| `chapar.md` | Cómo chapar, segunda chapa, palo, cuerda detrás de la pierna, mano que agarra |
| `asegurar.md` | Grigri y dar cuerda, frenada según la pared, factor de caída, pesos distintos |
| `caer-y-miedo.md` | Caer bien, miedo a caer, pierna que tiembla |
| `reuniones-descenso.md` | Cuerda que no llega, nudo en el extremo, desatarte en la reunión, fallos tras completar la vía |
| `cuerpo-rendimiento.md` | Pump, descansar, dedos y poleas, puerta, agarre, pies de gato |
| `roca-y-grados.md` | Del rocódromo a la roca, grados |
| `material.md` | Mosquetones, chapas, cuánto aguanta, afiliación |

Historias y dilemas (Tocando el vacío, Revol, Everest…) no son consejos: están en `docs/ideas/historias.md`.

## Guías que salen de aquí (borrador de qué entraría)
- **Checklist primera salida a roca:** `roca-y-grados` (3 razones, 3 consejos) · `chapar` (segunda chapa, palo, back-clip) · `reuniones-descenso` (cuerda que llega, nudo) · `caer-y-miedo` (caída blanda) · afiliación: cuerda, casco, cintas, palo.
- **Guía miedo a caer:** `caer-y-miedo` completo + `chapar` (mano que agarra, cuerda detrás de la pierna) + `asegurar` (frenada).
- **Chuleta de seguridad con cuerda:** `chapar` + `asegurar` + `reuniones-descenso`.
- **Guía de cuerpo/lesiones (más adelante):** `cuerpo-rendimiento`.

## Conflictos a resolver
- ¿Saltar al asegurar? E58 sí, E80/E87 no: ver `asegurar.md`. En guías, «acompaña el tirón».

## Sin consejos que extraer (historias, humor o descartados)
E3, E6, E30, E31/E31B/E32, E50 (humor); E14, E15, E34, E35, E36, E40, E53, E54, E55, E56, E65 (historias/dilemas; ver `docs/ideas/historias.md`); E48 (caso Kalymnos).

## Huecos (temas pedidos o a medias, sin vídeo)
Bajarte a mitad de vía y recuperar el material · chapaje en Z · comunicación con quien asegura (comprobar cómo se enseña en España) · mosquetones, cuernos y anillas gastadas · calentamiento · cómo caer en bloque. Ver `docs/estrategia.md` (Próximos días).
