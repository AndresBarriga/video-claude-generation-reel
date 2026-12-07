# Banco de ganchos (7-dic)

Ganchos reales de nuestro nicho que funcionaron muy por encima de su cuenta. Fuente: `datos/radar.json` (30-nov, 14 cuentas, 60 días). «×» = vistas / mediana de la cuenta. **Ojo:** es la 1.ª línea del pie, que casi siempre repite la 1.ª frase del vídeo, pero no es la transcripción. Se usan como molde: estructura sí, texto nunca (ver `docs/decisiones.md`, 23-nov). Complementa `docs/ganchos.md` (cómo elegir y comprobar) y `docs/radar-analisis.md`.

## 1 · Reatribución: «No es X. Es Y» (el motor que más se repite)
| × | Cuenta | Gancho |
|---|---|---|
| 22 | climb_at_life | Stop hanging from roofs (+ estudio de Grenoble: pies 57 % de la carga) |
| 17 | levitationtraining | Puedes hacer 20 dominadas seguidas y seguir cayéndote en el mismo bloqueo. |
| 12 | climb_at_life | You don't need a bigger jump. You need a bigger backswing. |
| 9,6 | climb_at_life | You're not pumped at the lip. Your feet stayed under. |
| 6,6 | levitationtraining | Nadie se lesiona por no tirar suficiente. Se lesiona por tirar siempre y no compensar nunca. |
| 6,5 | levitationtraining | Con frío, saltarte el calentamiento no es ahorrar tiempo. Es jugártela a una polea. |
| 4,5 / 4,3 | boldr.climbing | Climbing isn't hard. Carl is pulling. · Carl isn't too weak. Carl is a door. |
Molde: **«No es [lo que el espectador culpa]. Es [la causa que no ve]»** o **«Puedes [hacer bien lo obvio] y aun así [fallar]»**.
Nuestro: «No es el peso. Es cómo cuelga» (E94) · «Puedes atarte perfecto y caer al suelo: mira a tu asegurador» (E97).

## 2 · Dato físico que choca
| × | Cuenta | Gancho |
|---|---|---|
| 11,2 | diariodeescalada_ | En arqueo, una anilla en la base del dedo aguanta unas tres veces la fuerza que haces con la yema. |
| 5,1 | reinodecumbres | Una caída de 4 metros te puede pegar más fuerte que una de 10. |
| 3,8 | diariodeescalada_ | Cuando aprietas una presa, tu antebrazo se corta la sangre a sí mismo. |
Molde: **cifra concreta + lo contrario de lo que se espera**. Nuestro: E59 «la segunda chapa» (63,6K, el mejor en seguidores/1k).
Idea pendiente: factor de caída (reinodecumbres lo hizo a 5,1×; hacerlo con nuestro ángulo y verificado).

## 3 · Situación reconocible en «tú»
| × | Cuenta | Gancho |
|---|---|---|
| 6,6 | boldr.climbing | You touch the hold. You just can't hold it. |
| 5,5 | betanopedida | En mi rocódromo subo los amarillos sin despeinarme. En uno nuevo no paso del segundo movimiento. |
| 2,5 | betaclimblab | ¿En los desplomes se te escapan los pies? |
Molde: **el momento exacto que el espectador ha vivido, en una frase**. Mejor con imagen de ese momento en el fotograma 0.

## 4 · Pregunta con estudio
| 7,0 | diariodeescalada_ | ¿Y si el psicólogo te mandara al rocódromo? (+ ensayo con 156 personas) |
Molde: **«¿Y si…?» + estudio con número de personas** (sin nombres en pantalla).

## 5 · Historia-paradoja (objeto o persona)
| × | Cuenta | Gancho |
|---|---|---|
| 4,7 | reinodecumbres | Tenía la campera más cara del cerro… y igual se congeló en la cumbre. |
| 2,1 | reinodecumbres | Rapelás tranquilo… y de golpe la cuerda se termina. |
Molde: **«Tenía/hacía lo correcto… y aun así»**. Nuestros: Kalymnos (persona en peligro en el fotograma 0, skip ~23 %), Lynn Hill, Gobright («de los mejores… un rápel "tan corto"»).

## 6 · Imperativo «Deja de…»
| 4,6 / 3,1 | verticalnetwork_coach | STOP THE OPEN DOOR! · Stop pulling so hard. |
Molde: **«Deja de [gesto habitual]»**. Funciona en técnica; en seguridad suena a sermón, usar poco.

## Reglas que salen del banco
- El gancho que más rinde en el nicho culpa a una causa invisible, no al espectador ni a su fuerza (molde 1).
- Cifras: concretas y raras («57 %», «156 personas», «4 m vs 10 m»), nunca redondas de relleno.
- Las cuentas de seguridad con cuerda (reinodecumbres) usan los moldes 2 y 5: son los nuestros.
- Fuera de nuestro nicho (datos de marca, Emplifi 2026): voz humana y persona en los primeros 3 s retienen más. Encaja con nuestro skip (persona en movimiento en el fotograma 0).
- Cada guion: ver «Cómo aplicarlo» al final.

## Cómo se amplía
Tras cada `npm run radar` (o captura de Andrés), añadir los reels con ≥ 3× a su molde (máx. 4 filas por molde; quitar las más flojas). Si un molde no encaja, crear uno nuevo con al menos 2 ejemplos.

## Fuentes externas evaluadas (7-dic)
| Repo | Licencia | Qué tiene | ¿Vale? |
|---|---|---|---|
| Liamrjohnston/hook-master-skill | MIT | Marco de Kallaway: 4 fallos del gancho (retraso, confusión, irrelevancia, desinterés), 6 formatos, «contraste» en una línea, comparar con la media del propio creador | **Sí, como método** (sin datos propios, pero coherente con los nuestros). Adoptado abajo |
| kumard3/viral-hooks-skill | MIT | 694 ganchos «medidos» en 16 nichos | **Poco.** Mezcla anuncios (días en circulación) con orgánico en cifras absolutas, sin base de comparación; nicho deportes/escalada no existe; es escaparate de FluidCut. Solo un dato útil: la 1.ª palabra suena a ~0,2 s (nosotros ya: 0–0,2 s) |
| rediumvex/viral-hooks-skill | MIT | 100 fórmulas en 10 «disparadores» | **No.** Plantillas sin ninguna medida |
| shixinzhang/tiktok-viral-hooks | CC BY-NC-SA | Desgloses de TikToks virales | **No** (no comercial; nichos ajenos) |
| artemnovitckii/content-skills, fliqrlabs/instagram-creator-skills | MIT | Reescritura de ganchos; embudo de una empresa | Duplican lo anterior / publicidad |
| Blogs «la ciencia de los 3 primeros segundos» | — | Cifras propias sin método | **No.** Única cifra con método: Emplifi (voz y persona en 3 s) |

## Cómo saber si un gancho vale (de más a menos fiable)
1. **Prueba A/B nuestra:** mismo vídeo, 2 aperturas, reels de prueba de Instagram (solo no seguidores). Gana menor skip y mayor % visto a 48 h.
2. **Nuestros datos:** skip (3 s) y curva de los primeros 6 s de cada vídeo, por molde (anotar el molde en la ficha).
3. **Outlier del nicho contra la media de SU cuenta** (≥ 3×), mejor si se compara con un vídeo flojo de la misma cuenta. Nunca cifras absolutas de cuentas grandes.
4. **Datos de otros nichos con método** (Emplifi): solo como pista.
5. **Marcos de prácticos** (Kallaway): para revisar, no prueban nada.
6. Listas genéricas y «fórmulas»: no se usan.

## Cómo aplicarlo en cada guion
1. **Contraste en una línea:** «La gente cree A. Este vídeo enseña B.» Si no sale, la idea es floja (dilo).
2. **Elige molde** de este banco y escribe 5 aperturas con 2–3 moldes distintos; uno de ellos, la versión «mago» (fotograma más fuerte primero: rotura, caída, revelación).
3. **Pasa los 4 fallos** a la elegida, mirando a la vez voz, rótulo y fotograma 0:
   - Retraso: ¿en qué palabra sabe un desconocido de qué va? (≤ 1,5 s)
   - Confusión: ¿lo repite un cansado que no escala? (sin jerga en la 1.ª frase)
   - Irrelevancia: ¿va de él o de nosotros?
   - Desinterés: ¿hay hueco entre lo que cree y lo que verá?
4. **Preguntas como gancho** solo si no se pueden contestar «no» y pasar.
5. **Prueba A/B** cuando haya dos aperturas buenas (render de la 1.ª escena: barato).
6. **Tras publicar:** anotar molde + skip en la ficha; a las 4–5 publicaciones por molde, sacar conclusión en `docs/aprendizajes.md`.
