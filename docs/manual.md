# Manual de @ultimo.pegue (lo único que hay que leer para hacer un vídeo)

Reels animados de escalada en español. Instagram principal; TikTok y YouTube Shorts con el mismo archivo. Objetivo: **seguidores**. Experimento de tiempo libre, sin carga fija.
**Andrés decide; Claude propone, produce, mide y cuestiona.** Si algo es flojo o erróneo (aunque sea de Andrés o esté aprobado), se dice y se propone el arreglo.

Tres capas, que no se mezclan:
1. **Reglas duras** (abajo): no se discuten.
2. **Oficio** (este manual): cómo se hace un vídeo bueno. Herramientas, no fórmulas; sin cifras.
3. **Teorías** (`docs/teorias.md`): lo que dicen los datos, con su evidencia. Solo cambian en la revisión de los lunes.

## 1. Reglas duras
1. **Tres puertas:** propuesta ◆ borrador sin voz ◆ vídeo final. Sin OK explícito de Andrés en la puerta 1 no se construye nada; decir que una idea es buena no es un OK. Entre puertas, se trabaja sin pedir permiso.
2. **Verdad:** ningún hecho sin fuente (en la propuesta y la ficha); mecánica de seguridad estricta; si no está claro, fuera. Nada inventado sobre personas reales.
3. **Sentido de tres formas** en cada escena: física (nada flota, escala real, manos y pies en contacto), historia (se entiende sin sonido), visual (un cambio cada vez: en cada momento aparece, se mueve o cambia **una sola cosa** que el espectador tiene que mirar —un rótulo, una flecha, un personaje que actúa—, nunca dos compitiendo a la vez; la siguiente entra cuando la anterior ya se ha leído, ~0,5–1 s después, y cerca de donde ya está mirando el ojo. El fondo, el subtítulo y el movimiento ambiental no cuentan).
4. **Nada duplicado:** no se republica un vídeo ni uno casi igual (Instagram lo frena).
5. **No rehacer ni subir sin preguntar:** no se re-renderiza un vídeo hecho ni se hace push sin OK de Andrés. Nunca claves en el repo. No se aplaza un vídeo «por tiempo» (uno lleva ~1 h).
6. **Una fuente de seguidores:** los reales (Muse) en `datos/maestra.csv`. La columna de seguidores de `publicados.csv` es una estimación mala: no se cita.
7. **El sistema se cambia los lunes**, salvo que Andrés pida cambiarlo antes: teorías, manual y estrategia, en la revisión semanal o cuando él lo diga. En un chat de vídeo no se cambian reglas; se apuntan como propuesta para el lunes.
8. **Nombres, no códigos** al hablar con Andrés («el Mosquetón», no E94).

## 2. Cómo se hace un vídeo (puertas y pasos)
Carpeta: `videos/escalada/<id>/`. Un chat por vídeo.

**De dónde sale la idea:** de Andrés, de la cola de `estado.md` o de Claude, que puede proponer por su cuenta a partir de lo que está funcionando (`maestra.csv`, `teorias.md`), del radar o de una lluvia de ideas sencilla. Para cada tanda, Claude lleva unas 10 ideas (de la cola, del radar o nuevas) con sus datos en una línea y se quedan unas 4, **elegidas entre los dos** (Andrés, 23-dic).

**Propuesta (`/propuesta`, puerta 1).** Un mensaje y `propuesta.md`, en este orden:
1. **Opinión** en 2–3 líneas: ¿es buena?, riesgo principal, qué cambiarías. Si no funciona, «no» y por qué.
2. **Mensaje** (antes que nada): qué problema tiene el espectador, qué se lleva, cómo le ayuda y en qué situación se reconoce en 1 s. Si no sale, no hay vídeo.
3. **Gancho:** 3 aperturas con **formas** distintas (sección 3) y la elegida, con imagen del fotograma 0 y sonido, y sus **tres líneas**: qué se pregunta el espectador en el s 2 · en qué segundo se responde · a quién se lo manda. **Los 3 arranques se enseñan dibujados** (Andrés, 23-dic): por cada uno, los fotogramas 0, 1, 2, 3 y 5 s en imagen fija, sin sonido y a tamaño de móvil, en una sola hoja. **Andrés elige viéndolos, no leyéndolos**, y solo se anima el elegido. Son bocetos con el kit para decidir: es lo único que se dibuja antes del OK de la puerta 1.
4. **Guion** escena a escena: qué se dice · qué se ve (la imagen más impactante posible, no ilustrar la frase). Duración estimada.
5. **Las 4 preguntas:** qué frena el dedo en 3 s · segundo gancho (cuándo y cuál) · qué retiene hasta el final · qué sabe o busca ya la gente.
6. **Revisión sí/no** (sección 5) y nota del **crítico** (sección 6).
7. **Fuentes** de cada hecho.
8. **Predicción** antes de publicar: skip y seguidores a 7 días (se apuntan en `maestra.csv`).
Pasa `/podar` al texto antes de enseñarlo.

**Borrador (puerta 2).** `guion.json` → `npm run texto -- <id>` → voz simulada → escenas en `src/historias/<Nombre>/` (una por archivo, < 150 líneas; kit de `src/piezas/kit` antes de dibujar de cero) → `npm run sonido` → `npm run qa` → `npm run hoja -- <id>` → máx. 2 rondas → render del borrador. Andrés lo ve sin voz y da el texto por bueno.

**Final (puerta 3).** Voz por API: `pedir-voz.json` (`{}` voz de Danny; `{"prueba": true}` voz de prueba) → commit + push → la Action deja `voz-api.mp3` → `npm run voz -- <id> --audio <ruta>` → `python3 tools/alinear-fw.py <id>` → `npm run render` → `npm run qa-final` → agente `revisor` → arreglos → ficha. Andrés aprueba y publica.

**Hecho =** `qa` y `qa-final` sin fallos · revisor sin «obligatorio» abierto · ficha · consejos en `docs/conocimiento/` · fila en `datos/maestra.csv` con tema, molde, primeras palabras, duración y predicción · preview · commit (push con OK).

**Después de publicar (el mismo día, no «luego»):** el enlace del reel a `datos/ig-map.json` con el `video` relleno y commit; sin eso no hay métricas (19–20 dic: 9 reels quedaron sin medir). Al empezar un chat, si `ig-map.json` tiene `"video": ""`, se rellena antes de nada. Métricas solas cada mañana. Lectura a 48 h y a 7 días en la ficha (con la curva de retención si hay captura: dónde cae y qué había en ese segundo). Seguidores reales: Muse, cada lunes.

## 3. Gancho (los primeros 3 segundos)
Tres canales a la vez: **imagen** (fotograma 0), **voz** (1.ª frase), **texto** en pantalla. Tiene que entenderse sin sonido.
- **Primero, por qué se pararía** (antes de buscar mecanismo; escrito en una frase): **¿le importa?** y **¿no lo sabe ya?** Las dos siempre. Le puede importar porque lo ha vivido (chapar la segunda, el pump a mitad de vía), porque le da curiosidad algo que no conocía (cómo baja una grúa, qué pasa dentro del grigri), porque se juega algo (el suelo, una lesión, dinero, quedar mal) o porque le sirve en su próxima sesión; no hacen falta todas. Lo que ya sabe («mira los pies») no para a nadie por bien hecho que esté. Ese motivo tiene que verse en el fotograma 0 y la 1.ª frase.
- **De dónde salen:** nuestros vídeos que funcionaron · las fichas del radar (`radar/<cuenta-id>/gemini.json` y `analisis.md`: qué hacen los vídeos que multiplican su media) · el banco de inspiración (`docs/evidencia/banco-ganchos.md`, `banco-100-ganchos-2026-12-10.md`). Se copia el mecanismo, no la frase.
- **Forma del gancho: una de esta lista cerrada** (Andrés, 23-dic; hipótesis, se revisa tras 8 vídeos medidos). Lo que retiene es una **pregunta abierta**; el peligro es solo una forma de abrirla, y repetido cansa. Va en `forma` de `guion.json`:
  | `forma` | El espectador piensa | Ejemplo nuestro |
  |---|---|---|
  | `choque` | «¿cómo que…?» (parece una cosa y es otra) | 150 € en unos zapatos que te van a doler |
  | `misterio` | «¿qué tenían?» | Pies de gato de Villena |
  | `fases` | «¿cuál viene ahora?» | La pierna de Elvis |
  | `decision` | «¿qué haría yo?» | ¿Cortas? |
  | `cuenta-atras` | «¿le va a llegar?» | ¿Llega tu cuerda? |
  | `comparacion` | «¿quién gana y por qué?» | Caes dos metros o diez |
  | `reto` | «¿yo podría?» | Cuélgate 20 segundos |
  | `peligro` | «¿se va a caer?» | La segunda chapa |
- **Tres líneas obligatorias** (en la propuesta y en `guion.json`): `pregunta` (la que se hace el espectador en el s 2, escrita como la pensaría él) · `se_responde_s` (segundo en que se contesta; nunca antes del 8, y si es antes de la mitad hace falta otra pregunta abierta que tire hasta el final) · `envio` (a quién se lo manda, una persona concreta).
- **Ganchos que funcionaron:** `docs/ganchos-que-funcionan.md`. Si un reel entra en el cuartil alto, su primera frase se guarda allí como plantilla y se prueba en otros temas (Andrés, 14-dic).
- **Variedad:** 3 aperturas con formas distintas por vídeo; nunca dos vídeos seguidos con la misma (`tools/puerta.mjs` avisa; se apunta en `molde_gancho` de `maestra.csv` antes de publicar: el «¿pregunta? No es X» repetido ~8 veces a finales de noviembre dio los peores skips, T7); **uno de cada cuatro, con una frase y una imagen que no salgan de ninguna plantilla** (como «180 € para sufrir»), con la predicción de skip apuntada.
- **Los 4 fallos** de la apertura elegida (voz + texto + fotograma 0 juntos): **retraso** (¿en qué palabra sabe un desconocido de qué va?) · **confusión** (¿lo repite alguien cansado que no escala?; sin jerga en la 1.ª frase) · **irrelevancia** (¿le pasa a él?) · **desinterés** (¿hay algo que no sepa ya?).
- **Fotograma 0:** que pase algo (acción, consecuencia, algo raro); lo importante grande. El texto acompaña, no engancha.
- **Fotograma 0, lo que mejor ha funcionado en lo nuestro** (T14, probable, prueba en curso): **un solo sujeto grande** con algo en juego (la mano, el pie, la cuerda, el escalador colgado) + **una cifra o 2–4 palabras** grandes; contraste y nada de decorado alrededor; movimiento desde el fotograma 0. Lo que peor: escena clara llena, personaje pequeño entero, pregunta o cita escrita como gancho.
- **Prueba del fotograma 0 (obligatoria, Andrés 21-dic; sale de las curvas de E113 43 %, E118 46 %, E115 40 %: las tres pierden ~40 puntos en los 4 primeros segundos y luego la curva es casi plana, o sea, el cuerpo retiene y la entrada falla).** Se pasa en la propuesta (`critico`) y en el vídeo (`revisor`), y **si falla, no se enseña ni se publica**; se corrige antes. Las 4 preguntas, con sí/no escrito:
  1. ¿El fotograma 0 enseña **una persona u objeto real con algo en juego**? Vale el cuerpo (suelo, caída, cuerda, mano que falla) y vale igual **el dinero, el orgullo (quedar mal), el proyecto que se escapa o «¿yo podría?»** (Andrés, 23-dic: solo con caídas, todo tira hacia el peligro). Un gráfico, pictograma, cifra suelta o texto sobre fondo neutro **no** vale.
  2. ¿La 1.ª frase tiene **≤ 5 palabras clave** y lleva un **número, algo en juego (de los de la 1), una contradicción o una orden al espectador**? (Con «Cuélgate de un canto» la curva cae tarde, ~10 s; con «Calientas, estiras…» cae 40 puntos en 4 s.)
  3. ¿Un desconocido que no escala sabe **en el segundo 1** qué se juega? Si el dato necesita explicación, va en el s5, no en el s0.
  4. ¿Una nota de `critico` o de la hoja de storyboard ya marcó el F0 como flojo y **sigue igual**? Entonces es un fallo duro: no pasa a producir.
- **Prohibido:** abrir con pictogramas o gráficos como protagonista; abrir con un nombre propio y un muñeco sin riesgo; abrir con «calientas / estiras / sabes que…» sin consecuencia visible; producir un vídeo cuyo F0 ya se criticó sin cambiarlo; **rehacer un vídeo solo para arreglar el F0** (los rehechos han flopeado: se aplica a los nuevos).
- **Reglas del radar (solo las de confianza alta; detalle y evidencia en `docs/evidencia/radar-analisis.md`; se copia el mecanismo, no la frase).** Son herramientas para construir la forma elegida; ya no se declaran en un campo aparte:
  1. **Peligro en marcha en 0–3 s con el desenlace oculto.** Se puede *decir* la consecuencia, no *enseñarla consumada* ni escribir la respuesta (6 de nuestros 9 peores skips la dan en el s 0; ninguno de los 10 mejores).
  2. **Gemelos:** dos muñecos con una sola diferencia; el resultado se anuncia antes del s 10 y la causa se esconde.
  3. **Medidor fijo en pantalla** (barra, reloj, contador con valores reales).
  4. **Prohibir el gesto instintivo** («no te agaches») cuando es verdad y hay fuente.
  5. **Cifra imposible hecha objeto conocido** (el número se ve como cosa, no como texto).
  6. **Estudio hecho gráfico:** uno por vídeo, del deporte que se dice, con la fuente en pantalla.
  7. **Quitar la capa que tapa la causa** tras anunciar al culpable (roca, cuerda, piel): se resuelve mirando.
  8. **Técnica con culpa del espectador,** no con el nombre de la técnica («tu cadera», no «drop knee»).
  9. **Cierre que vuelve a la imagen o frase del principio;** tampoco se da la respuesta antes del s 8.
  - No copiar: vídeo largo, persona a cámara, morbo o actualidad, montaje cinematográfico, cuentas de animación general.
- **Las puertas se comprueban con script** (`node tools/puerta.mjs <id>`, también dentro de `qa` y `render`, desde E119): `guion.json` debe llevar `forma`, `pregunta`, `se_responde_s`, `envio` y `f0_prueba: true` (desde E128; de E119 a E127 valen los campos antiguos `molde_gancho` y `motor_radar`), y `propuesta.md` la línea «OK de Andrés (puerta 1): <fecha>» y la sección «Prueba del fotograma 0». El script solo comprueba que están; que el F0 sea bueno lo juzgan `critico`, `revisor` y Andrés. Solo Andrés fuerza con `PUERTA_FORZAR=1`.
- **Cola larga:** tras un bloque de ejercicio o lista de > 8 s la curva se hunde (E115: 36→17 % entre s28 y s42). El ejercicio, en una sola frase; el resto va al pie.

## 4. Retención (herramientas, cuando encajen)
- **Obligatorio (Andrés, 14-dic): enganchar durante todo el vídeo, no solo al principio.** No es una historia lineal: un gancho detrás de otro. Cada 6–10 s algo nuevo que abre o cierra un bucle (pregunta, contador, «pero…», consecuencia, giro). **Empezar al 70 %** = en el momento de más tensión, **justo antes del desenlace: el desenlace (la caída, el golpe, la respuesta) no se ve antes del s 3** (radar 14-dic: 6 de los 9 peores arranques lo enseñaban; ninguno de los 10 mejores); luego ◀◀ o «así llegó aquí» y dejar lo mejor anunciado para el final. En la propuesta, el guion marca dónde está cada gancho (s). Objetivo: % visto ≥ 55 % (los de más alcance: Zapatillas 55, Segunda chapa 61, E15 66; Hitos 37 %: skip 25 % y aun así se paró).
- **Promesa explícita a los 3–6 s** (qué te vas a llevar: «hay tres sitios donde ponerte») y **mapa de bucles** en el guion (`npm run bucles`): siempre una pregunta abierta, cerrar una solo cuando la siguiente ya está abierta, todas se cierran. Cambios a intervalos irregulares, no de metrónomo. Lo que echa a la gente: `docs/caidas.md`.
- **Estructuras:** error → consecuencia → solución · antes/después · recompensa progresiva (cada tramo da algo nuevo) · demostración → explicación · rebobinado (abrir con la consecuencia y volver atrás) · lista con la más sorprendente al final y anunciada («la tercera casi nadie la sabe») · preguntas abiertas que el vídeo va contestando · respuesta que abre otra pregunta («vale, pero entonces ¿por qué…?»).
- **Segundo gancho a mitad:** un estudio con autor y año, un pro (Honnold, Ondra), un «pero…» que cambia lo que creías, «lo que más sorprende…».
- **Bucle abierto:** un segundo motivo para quedarse antes de cerrar el primero. Se cierra siempre y tiene que valer lo que cuesta.
- **Capas de información:** medidor sobre el cuerpo, cifra en gráfico que se mueve, diana, lado a lado ✓/✗, contador o progreso visible (1 · 2 · ?), analogía cotidiana o simple que cualquiera entiende, o que tiene gracia, dibujada (tendón = caña de pescar).
- Primera palabra hablada pronto; nada quieto más de 1 s en el gancho ni 1,5 s después.

## 5. Revisión sí/no (antes de enseñar la propuesta y el vídeo)
¿Se entiende sin sonido? · ¿Algo en juego en el segundo 1 (cuerpo, dinero, orgullo, proyecto o «¿yo podría?»)? · ¿Queda abierta la pregunta del s 2 hasta donde dice la propuesta? · ¿Hay un gancho nuevo cada 6–10 s y nada de exposición lineal? · ¿Un solo mensaje? · ¿Se cumple lo que promete el gancho? · ¿Hay un motivo para mandarlo a alguien concreto o guardarlo? · ¿Física y seguridad bien? · ¿Se parece demasiado a los últimos vídeos? Un «no» se arregla o se explica.

## 6. Críticos (agentes que no han hecho el vídeo)
- **`critico`** (propuesta): hechos y seguridad, claridad, revisión sí/no. Máx. 3 notas **obligatorio / conviene / detalle** con el arreglo escrito. Como un editor: no pone nota ni frena; decide Andrés.
- **`revisor`** (vídeo): primero números (`qa`, `qa-final`), luego la hoja de contacto con sentido de tres formas y prohibidos. 1–2 notas con el segundo exacto.

## 7. Contenido
- **Antes de apuntar una idea, comprobación mínima** (Andrés, 14-dic): 1–2 búsquedas para saber si es verdad y si hay fuente seria; se apunta con lo encontrado («comprobación mínima OK: …» o «falta fuente»). Sin eso no entra en el almacén.
- **Que deje algo, según la intención del vídeo** (no es obligatorio en todos): en información, que el espectador haga algo distinto en su próxima sesión (y se diga qué es lo bueno, no solo «esto no»); en historia, una pregunta sobre sí mismo o una lección corta, si encaja; en un vídeo de alcance o de identidad puede bastar con que se reconozca, se ría o lo mande.
- **Antes de escribir: ¿a quién se lo manda y qué se guarda?** Lo que convierte se guarda (una regla para la próxima sesión) y se envía (implica al compañero) (T11). Si no hay respuesta, es un vídeo de alcance y se hace sabiéndolo (máx. 1 de cada 4).
- **Qué convierte** (T2, T4): técnica/cuerpo (lo más fiable) y seguridad con el compañero (lo que más seguidores ha traído). Historias y casos ajenos: solo como alcance, no como base.
- **Un tema y un formato por vídeo;** no dos seguidos del mismo tema. Un tema que ya salió en las últimas 4 semanas solo vuelve **por otra puerta** (otra situación, otro gancho, otro mecanismo).
- **Tono:** relajado y directo, sin humor forzado. Español de España, entendible en Latinoamérica (el 55 % del público no es de España, T15: aclarar regionalismos —rocódromo, chapar, cinta, pie de gato— la primera vez o usar la palabra común). Público mayoritariamente hombre, pero no solo: las mujeres que nos ven también dan buenos datos y no hay que cerrarse a un nicho aún más pequeño. Ejemplos, personajes y cierres que valgan para cualquiera; si el envío tiene destinatario, que no excluya. Ejemplos que sirvan en rocódromo y con grigri.
- **Tipos** (guía, no plantilla; un vídeo elige uno según su intención y se pueden inventar otros):
  - *Información de seguridad:* problema visible → por qué pasa, visto (por dentro, lado a lado o analogía) → 1–3 cifras en gráfico → giro a mitad → qué hacer (1-2-3, la menos conocida al final) → cierre.
  - *Técnica y progresión:* el fallo que te frena (lo que te pasa en la pared) → qué cambia en el cuerpo, comparado lado a lado → el ajuste concreto → cómo practicarlo en la próxima sesión.
  - *Cuerpo:* lo que sientes (pump, dedos, miedo) → qué pasa por dentro, con analogía → qué hacer.
  - *Mito:* la creencia que todos repiten → la imagen que la pone en duda → qué dicen los datos o un pro → qué hacer en su lugar.
  - *Historia real:* fotograma 0 = el peor momento → rebobinar → contexto en una frase → causa visible, escena a escena → desenlace sin heroizar ni culpar → lección corta si encaja → cierre. Rigor: fuentes serias, una atribución en voz.
  - *Exploratorio / público general:* para alcance fuera del nicho (cifras, curiosidades, «¿qué pasaría si…?», identidad o humor que se entiende sin escalar). Se mide sobre todo en vistas; convierte menos.
  - *Juego* (opcional, sin datos): reto en el fotograma 0 → rondas crecientes → revelación con consecuencia → resumen accionable.
- **Series:** solo marca suave; una «parte 2» solo si la primera fue muy por encima de la mediana, y nunca al día siguiente.

## 8. Estilo (dibujo, animación, sonido)
Referencias que le gustan a Andrés: E11 (pierna de Elvis), E56 ferrata (luz que avanza), E72 (medidor de miedo), E64 (candados 1-2-3), el laboratorio del Mosquetón y @betaclimblab (ilustración plana cuidada, diana, lado a lado).
- **Personajes con cara y expresión**, reparto distinto en cada vídeo (género, edad, piel, pelo, ropa); las mujeres se leen como mujeres; en casos reales, el aspecto de la persona real.
- **Cuerda naranja `#FF6A1F`** (único naranja intenso). Fríos de montaña + naranja; verde bien, rojo mal, amarillo atención.
- **Tipos:** Bricolage Grotesque 800 y Figtree 700, locales. **Subtítulos arriba**, karaoke, palabra clave en recuadro, 2–5 palabras.
- **Escenario** constante dentro del vídeo y distinto entre vídeos (un filtro no cuenta). Cerca → abierto: primer plano al principio, plano general como revelación.
- **Cifras como objetos:** barras + la carga colgando (coche, vaca); contraste de tamaño en las paradojas.
- **Animación:** sincronía con la palabra (± 2 fotogramas), ease-out con rebote leve, una acción principal a la vez, cámara que se mueve porque algo pasa, sacudida solo en impactos. Zona segura: nada clave en los 250 px de arriba ni los 350 de abajo; lo esencial dentro del recorte 3:4.
- **Kit de cuerda** (`docs/kit.md`) para todo vídeo con cuerda; gestos técnicos en la perspectiva del manual del fabricante; nudo de ocho con `OchoReal`.
- **Sonido:** ambiente desde el fotograma 0, música baja continua, sonido-firma en el momento clave, silencio corto antes del clímax; −14 LUFS, pico ≤ −1 dB (`docs/sonido.md`). Texto escrito como se habla; sin silencios largos.

**Prohibidos** (de las correcciones de Andrés; detalle en `docs/registro/gustos.md`):
- *Personas:* flotando, sentadas con los pies hacia atrás o andando hacia atrás · escalador alto sin arnés ni cuerda · manos como salchichas o de perfil cerrando regleta · brazos o dedos que se estiran · palitos sin cara · asegurador sin la mano de freno en la cuerda.
- *Material:* escala falsa · nudos que parecen el número 8 o un churro · cinta que se desclipa sin girar · mosquetón de la cuerda con la nariz hacia arriba · cuerda que «se sale sola» sin causa · chapa flotando sin roca · madeja como un donut.
- *Escenas:* pared de canto recto y liso · mismo plano o escenario varias escenas seguidas · repetir escenario, personajes y piezas de los últimos vídeos · objetos que no se entienden · metáforas literales · gestos a medias.
- *Gancho:* plano tranquilo o general con figuras pequeñas · imagen fija > 1 s · caída que no impresiona · consecuencia blanda · arranque en rayos X o sala oscura abstracta.
- *Texto y cierre:* texto + emojis como visual · rótulos que la voz no dice · cierre «¿sí o no?» obvio · CTA sin destinatario · voz y subtítulos distintos · frase cortada en un corte de audio.
- *Sonido:* demasiado sonido de mosquetones (tintineo de fondo o repetido en cada acción).
- *Guion:* humor forzado · lección abstracta en vídeos de identidad · casos concretos en vídeos de consejo · temas de seguridad poco comunes · temas machacados · «las N fases de…» por defecto.

## 9. Cierre y publicación
- **Cierre con mecanismo** (≤ 3 s): mandar a alguien concreto («mándaselo a quien te asegura»); en información, también guardar. Pregunta genuina en el comentario fijado.
- **Pie:** primera línea = gancho + palabra buscable; luego lo que el vídeo no dice; en información, una lista corta «Guárdalo» con la regla; una sola llamada a la acción; 3–5 hashtags (#escalada + 2–3 del tema + #ultimopegue). Recursos con «Comenta PALABRA» (LinkDM) dicho en el vídeo, si hay uno ligado.
- **Portada** con titular legible en el recorte 3:4. Siempre original, sin marca de agua.
- **Reels de prueba** (T10): nunca para estrenar. Sí para (a) **republicar un ganador una sola vez**, cambiado de verdad (apertura, orden, cierre y voz) para que no cuente como duplicado; (b) comparar dos aperturas del mismo vídeo. **Un cambio por prueba** cuando se quiera saber qué funciona.
- **Medir a 7 días** (T11): **guardados/1K** y envíos/1K son lo que va con los seguidores; el skip se baja todo lo posible dentro del tema, sin número objetivo; nunca se cambia a un tema universal para bajarlo.

## 10. Dónde se apunta cada cosa
| Pasa esto | Se apunta en |
|---|---|
| Andrés corrige o elogia | `docs/registro/gustos.md` (una línea); si vale para todos, aquí (prohibidos o estilo) el lunes |
| Se decide algo | `docs/registro/decisiones.md`; si cambia lo vigente, `docs/estado.md` |
| Datos de un vídeo | `datos/maestra.csv` (lo manual antes de publicar) y la ficha |
| Algo que parece funcionar | propuesta de teoría para el lunes (`docs/teorias.md`) |
| Consejos de un vídeo | `docs/conocimiento/<tema>.md` |
| Lo que hacen otras cuentas | lo hace solo el radar (lunes): `docs/radar.md`, `radar/`, `docs/evidencia/radar-analisis.md` |

**Revisión de los lunes** (brief automático en `docs/registro/briefs/`): Muse → seguidores reales en `maestra.csv` · lectura de la semana contra las predicciones · radar · cambios en `teorias.md`, este manual y `estado.md` (solo aquí).

Guías técnicas: `docs/kit.md`, `docs/sonido.md`, `docs/metricas-api.md`, `docs/radar-metodo.md`, `docs/colaborar.md`. Herramientas: `npm run texto|voz|qa|render|qa-final|hoja|fotograma|sonido|dashboard|medir -- <id>` · `python3 tools/alinear-fw.py <id>` · `python3 tools/maestra.py`. Remotion 4.0.539, 1080×1920, 30 fps. Chromium: `export BROWSER_EXE=$(ls -d /opt/pw-browsers/chromium-*/chrome-linux*/chrome | head -1)`.
