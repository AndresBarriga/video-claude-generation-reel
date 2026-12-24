# E140 · ¿Esto es trampa?

**Estado: borrador completo con voz (24-dic). Puerta 1 con OK; falta que Andrés vea el vídeo.**
OK de Andrés. No hay escenas construidas, solo la hoja `arranques.jpg`.**
OK de Andrés (puerta 1): 24-dic-2026, 10:39 («Bien si»), con cambio en cómo se trata la «trampa»
Sustituye a «¿Siete caídas y a la basura?», aparcada el 24-dic (`docs/ideas/aparcadas/siete-caidas.md`).

## Opinión
Sí. No llegar a una chapa le ha pasado a todo el que escala de primero, y la cinta panic abre un debate que ya existe. **Riesgo principal:** que se lea como anuncio de un producto; por eso no se dice la marca ni el modelo y el centro es la situación. **Segundo riesgo:** es chapar otra vez. «La sexta chapa» (E136) está en otro chat: no publicarlos la misma semana.

## Por qué se pararía
- **¿Le importa?** Lo ha vivido: está cómodo en una buena, mira arriba y sabe que hasta la chapa no hay dónde pararse. Se juega una caída y el orgullo de que le digan que hace trampa.
- **¿No lo sabe ya?** Muchos la han visto; pocos saben cuándo tiene sentido y casi nadie que no conviene dejarla puesta.

## Mensaje
La cinta larga sirve para chapar **desde la presa buena**, antes de meterte en lo difícil. Quien la saca no está encadenando: quiere pasar ese paso y pasarlo bien. Y se cambia por una normal en cuanto se puede.
**Se lleva:** la regla (si arriba hay otra buena y lo ves seguro, sube y chapa a la cintura; si lo bueno se acaba aquí, chapa desde aquí). **Se reconoce en 1 s:** ella agarrada a una buena y la chapa lejos.
**Tono (Andrés, 24-dic):** el que la usa nunca queda como tramposo. El que grita es quien queda en ridículo.

## El arranque (`arranques.jpg`: 0, 1, 2, 3, 5 y 7 s; más el «clic» del 8 y el 32, para ver cómo funciona la cinta)
**C · No llegas** (`decision`). Es el que eligió Andrés como más cercano; A («Le faltan dos dedos») y B («¡Eso es trampa!») quedan descartados y siguen en el commit `9e9f3870`.
Voz (0–7 s): «No llegas a la chapa. Aquí estás bien, pero lo de arriba se hace bola. ¿Te metes sin chapar… o sacas esto? ¿Es trampa?»

| Pregunta | Se abre | Se responde |
|---|---|---|
| ¿Qué haría yo? | s 0 | s 26 |
| ¿Cuándo sí y cuándo no? | s 14 | s 18 y s 26 |
| ¿Es trampa? | s 7 | s 43 |

- **Notas:** claridad 5 · curiosidad 4 · en juego 5 · verdad 5.
- **Por qué funciona:** el problema se ve desde arriba en el fotograma 0 (cara, hueco y vacío); en el s 3, en primera persona, se ve lo lejos que queda la última chapa; el contraste verde/rojo (aquí bien, arriba bola) se entiende sin sonido.
- **En contra:** misma forma que «¿Te colgarías de esto?» (27-dic): no publicarlos seguidos. «Se hace bola» es jerga; la zona roja y «presas malas» la aclaran.
- **Envío:** a quien siempre se baja en esa chapa.
- **Sonido:** viento y respiración desde el fotograma 0; roce del pie en el s 3; silencio; un solo «clic» en el s 8.
- **Los 4 fallos:** retraso: no, la primera frase es el problema · confusión: baja, chapa y presas llevan rótulo · irrelevancia: no · desinterés: no, la cinta sorprende a quien no la conoce y pica a quien sí.

## Guion (≈ 52 s; el texto exacto manda en `guion.json`)
| s | Voz | Pantalla | Bucle |
|---|---|---|---|
| 0–8 | No llegas a la chapa. Aquí estás bien, pero lo de arriba se hace bola. ¿Te metes sin chapar… o sacas esto? ¿Es trampa? | Los planos 0–7 de la hoja. En el s 7 uno le grita «¡trampa!» desde abajo y ella sigue tarareando | abre ¿qué haría yo? y ¿es trampa? |
| 8–14 | Es una cinta larga y rígida. La punta va abierta: la enganchas, tiras… y se cierra sola. | De cerca y despacio: el gancho entra, la mano tira, el gatillo pasa de rojo a verde; «clic» | |
| 14–18 | Pero no siempre hace falta. Depende de lo que tengas encima. | La cámara sube por la pared y se para justo antes de enseñar qué hay | abre ¿cuándo sí y cuándo no? |
| 18–26 | ¿Hay otra buena un paso más arriba, y lo ves seguro? Sube y chapa a la cintura: menos cuerda fuera. | Dos versiones de ella a la vez: la que se estira saca mucha cuerda (se ve crecer el bucle); la que sube, casi nada | |
| 26–34 | ¿Lo bueno se acaba aquí? Pues desde aquí: enganchas, pasas la cuerda y te metes en la bola con la chapa puesta. | Engancha desde la buena, **se ve la cuerda entrar en el mosquetón de abajo** y solo entonces avanza | cierra ¿qué haría yo? y ¿cuándo? |
| 34–43 | Luego no la dejes ahí: tan rígida, puede quedar mal apoyada. En cuanto vuelvas a estar bien, pon una normal, pasa la cuerda y, solo entonces, quita la larga. | Se tuerce en la chapa. Luego 1 · 2 · 3: la cuerda está siempre dentro de al menos una cinta | |
| 43–49 | ¿Y es trampa? Si no estás encadenando, ¿trampa de qué? Quieres pasar ese paso… y pasarlo bien. | Rótulo «encadenar = subir sin caerte». El que gritaba, atascado en la misma chapa: «¿me la dejas?» | cierra ¿es trampa? |
| 49–52 | Mándaselo a quien siempre se baja en esa chapa. | Vuelve al fotograma 0 | |

## Las 4 preguntas
1. **Frena el dedo:** la cara de susto, el hueco hasta la chapa y el vacío, todo desde arriba. 2. **Segundo gancho:** s 14, «no siempre hace falta». 3. **Retiene hasta el final:** ¿es trampa o no? 4. **Ya saben:** que existe y que hay gente que la critica; no cuándo usarla ni que hay que cambiarla.

## Prueba del fotograma 0
Vista en 3D desde la chapa: ella estirada, con cara de susto, la cinta normal en la mano y un hueco claro hasta la chapa; debajo, la pared y el bosque.
1. ¿Persona con algo en juego? **Sí.** 2. ¿1.ª frase ≤ 5 palabras clave, con número o algo en juego? **Sí** («no llegas», «chapa»). 3. ¿Un desconocido sabe en el s 1 qué se juega? **Sí**, no llega y hay vacío. 4. ¿F0 ya criticado y sin cambiar? **No**: se ha rehecho.

## Revisión sí/no
Sin sonido: sí · algo en juego en el s 1: sí · pregunta abierta: sí, la del debate hasta el s 43 · gancho cada 6–10 s: sí · un solo mensaje: sí · cumple lo que promete: sí · motivo para mandarlo o guardarlo: sí · física y seguridad: sí, con los límites de abajo · parecido a los últimos: la familia (chapar), no el problema ni la entrada.

**No repite:** «La segunda chapa» cuenta el suelo y la cuerda en la boca; aquí solo se le toma una frase (chapar a la cintura). «Tres errores al chapar» va de cómo se coloca la cuerda.

## Fuentes (vistas el 24-dic-2026)
Tabla completa, con lo que cada una NO dice, en `docs/conocimiento/chapar.md`.
- Usos, longitudes, punta que se cierra sola y debate: Gripped, «A Tool, Not a Cheat» — https://gripped.com/profiles/a-tool-not-a-cheat-understanding-the-panic-draw/
- Chapar por encima de la cabeza saca más cuerda; un paso más suele dar mejor presa; cinta rígida para chapas lejanas y **cambiarla por una normal en cuanto se pueda**: guías AMGA en la web del American Alpine Club — https://americanalpineclub.org/publications/accidents/know-the-ropes-protection/
- Demasiado rígida = mala posición en la chapa: Petzl — https://www.petzl.com/se/en/Sport/Positioning-the-quickdraw-and-clipping-the-rope
- **Matiz:** lo de Petzl es sobre poner dos gomas en una cinta normal, no sobre la cinta rígida; que esta se cargue de lado lo dice un divulgador sin titulación indicada. Por eso la voz dice «puede quedar mal apoyada», no «se suelta».
- Cómo se cierra (gancho abierto, gatillo recogido que salta al tirar): foto y ficha de una tienda (vertical-addiction.com). Gripped confirma que la punta sigue abierta hasta tocar la chapa.
- Cuándo se saca (estás en una buena y lo siguiente es difícil): criterio de Andrés, escalador. Encaja con las guías AMGA (apaño para chapas lejanas).
- El remate («si no estás encadenando, ¿trampa de qué?») es opinión nuestra, por indicación de Andrés. Gripped dice «quizá sí, quizá no» y cuenta que hay quien la usa también a vista: por eso la voz va en condicional y no dice que nadie la use al encadenar.
- **Sin fuente, no se dice:** cuántos centímetros se ganan, cuánta caída se ahorra, ni que se suelte sola.

## Crítico de la 1.ª versión (24-dic)
1. Obligatorio: «sube» sin límite podía entenderse como subir sin chapar. **Aplicado:** «un paso más arriba, y lo ves seguro».
2. Conviene: faltaba el orden al cambiar la cinta. **Aplicado:** normal, cuerda y solo entonces quitar la larga.
3. Punto débil del gancho: apenas se veía el vacío y el «clac» cerraba la duda en el s 5. **Aplicado:** F0 con mano, chapa y vacío juntos; «clac» en el s 8.
4. Opcional: enseñar la versión casera para que no parezca publicidad. **Aplicado** (s 6–12).
El F0 de aquella versión pasaba la prueba. Comprobó en la fuente las guías AMGA y Gripped; no Petzl ni Kong.

## Crítico de la 2.ª versión (24-dic)
1. **Obligatorio (seguridad):** no se decía ni se veía que hay que pasar la cuerda por la cinta larga; engancharla no protege. **Aplicado** en voz e imagen (s 26–34).
2. **Conviene:** el s 7 ya enseñaba la solución y el «clic» se había adelantado. **Aplicado:** en el s 7 la cinta aún no está puesta, «clic» en el s 8, ella con la cinta puesta desde el s 26.
3. **Gancho, punto débil:** no se notaba la altura. **Aplicado en la 3.ª versión:** vuelve el plano 3D desde arriba y se añade otro en primera persona en el s 3.
Dibujo, corregido: nudo de ocho, gatillo rojo o verde, gancho por dentro del agujero.

## Predicción (7 días)
Skip 26–33 % · seguidores 3–5 por 1.000 · comentarios por encima de lo normal (debate).

## Decisiones de Andrés
- 24-dic: «¿Siete caídas?» no le convence («no sé si este es tan bueno»); la vuelta del roce con la cornisa tampoco («no es un tema tan común»). Propone la cinta panic.
- 24-dic 09:28: le parece bien «¿Esto es trampa?» como tema y pide la propuesta. **No es el OK de la puerta 1.**
- 24-dic 10:05: la panic no se saca por dos centímetros, sino cuando la vía se hace bola o no llegas bien y estás en una buena. El C es el que más se acerca. La cinta, mucho mejor dibujada: no se entendía. Los personajes en 3D, feos («caras fatal»): 2D mejorado. Del 3D solo aporta el plano desde arriba.
- 24-dic 10:29: no le vale la 2.ª versión: se iba de los personajes originales («son menos realistas, más simples y graciosos»). El plano desde arriba en 3D de antes estaba mejor; el resto, 2D mejorado con los muñecos originales.
- 24-dic 10:43: manda la voz de Danny (vale como sí al texto). Se le quita «y, si fallas, menos caída»: contradecía «La segunda chapa» (caes lo mismo, pero acabas más abajo; Will Gadd). La guía del AAC dice «más corta», pero es comparando desde el mismo sitio.
- 24-dic 10:39: OK al arranque y a los dibujos («Bien si») y pide el texto. «No quiero que lo de trampa quede mal»: quien la usa no está en su pegue de encadenar, quiere pasarlo bien o pasar un paso difícil. **Fuera** el tramo de las cintas ya puestas y el cierre «solo si luego dices que no la usaste».
- 23-dic: no subir nada de momento. Seguir nuestro estilo; 3D sí, pero que el vídeo tenga que ver con los otros. La voz de Danny la pasa él.

## Contexto para quien produzca
- **Estilo:** muñeco del kit (`Escalador` + `REPARTO`) sin cambiarle cabeza ni manos; la gracia sale del gesto, la pose y el bocadillo. 3D solo en dos planos: desde la chapa (cuerpo 3D con la cabeza del muñeco) y en primera persona mirando abajo.
- **Solo para la hoja:** `src/historias/Panic/`: `cinta.tsx` (cinta larga con el gatillo abierto o cerrado, normal, chapa, mano), `muneco.tsx` (la cabeza del kit suelta, gesto de gritar, bocadillo), `pov.tsx` (los dos planos 3D), `perfil.tsx` (pared de lado y ella con manos y pies en puntos fijos; la cuerda pasa entre las piernas), `planos.tsx`. Vídeo: `index.tsx`, `comun.tsx` (poses y cámara), `Arranque`, `Clic`, `Cuando`, `Final`; fondos 3D ya pintados en `public/fotos/panic-*.jpg`. Hoja: `npx remotion still src/index.ts HojaPanic out/e140.jpg --timeout=300000`. Un plano: `PanicPlano` con `{"solo": 0–7}`.
- El fondo de roca pintado tarda ~1 s por fotograma: con cámara en movimiento, pintarlo una vez y mover la imagen.
- Sin marca ni nombre comercial en voz ni en pantalla; en el pie se puede decir «cinta panic», que es como se busca.
- Vocabulario: «chapa» y «cinta» se aclaran con la imagen la primera vez.
- Quien asegura, siempre con la mano en la cuerda de freno. La cuerda pasa primero por la cinta larga y luego por la normal; nunca queda fuera de las dos.
- Falta: su OK al vídeo y publicarlo. Un fallo del visor: el render tarda ~25 s en arrancar, usar `--timeout=240000`.
