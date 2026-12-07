# Guía visual (estándar de calidad)

Objetivo: que cada fotograma aguante comparación con las cuentas de referencia (numerosdepareja, dasdingo, resultaaquee). Si un fotograma no la aguanta, no se enseña.

## Identidad de la cuenta (norma fija, no se cambia por vídeo)
Esto es lo que hace reconocible la cuenta en el feed. Todo vídeo nuevo lo cumple; si alguna vez hay que romperlo, se decide en el chat de Estrategia y se anota en `docs/registro/decisiones.md`.
- **Personajes con cara y expresión.** Las caras son la firma de la cuenta. Lo fijo es el **estilo**, no los personajes: cada vídeo tiene su reparto. Estilo de `src/piezas/Escalador.tsx`: cabeza redonda de piel cálida, casco de color, dos ojos + boca, cuerpo de bloques redondeados con extremidades gruesas, guantes y botas oscuros, sombra en el suelo. Las emociones se cuentan con la cara (miedo, dolor, esfuerzo, alivio, ojos cerrados) y la postura, nunca con iconos ni símbolos. Siempre hay al menos una cara reaccionando en cada escena con personajes.
- **Reparto variado, mismo estilo.** Cambia en cada vídeo: género, edad, pelo, tono de piel, ropa, casco o gorro, complexión, gafas, barba… Mismo dibujo (proporciones, trazo, caras), personas distintas. Joe (rojo, casco amarillo) y Simon (azul petróleo, casco blanco) son de E15, no protagonistas de la cuenta. En historias reales se presenta a cada personaje con su nombre en una etiqueta de su color la primera vez que sale. En vídeos de identidad, que el espectador pueda verse en alguno (variedad de perfiles).
- **La cuerda naranja (`#FF6A1F`) es el hilo conductor.** Es el único naranja intenso de la paleta: une a los personajes, marca la tensión y, cuando se rompe, se ve deshilachada. Subtítulos (desde 19-nov): palabra que suena en blanco y lo dicho en gris; el naranja queda para el recuadro de la palabra clave (`docs/evidencia/formato.md`). En mascotas el equivalente es la correa verde.
- **Paleta.** Fríos de montaña (azules noche, gris nieve, hielo) + naranja de acento; los cálidos (arena, atardecer, fuego) solo para alivio o final. Nada de violetas brillantes, neón ni degradados de interfaz.
- **Tipografía.** Bricolage Grotesque 800 para rótulos, contadores y subtítulos; Figtree 700 para textos secundarios. Subtítulos con contorno oscuro grueso.
- **Apertura en tensión.** El primer fotograma ya es la acción en primer plano y en movimiento (una mano, una cuerda, una cara). La primera frase hablada es el gancho y en pantalla es el propio subtítulo, desde el fotograma 0: **sin rótulo aparte** (19-nov, todos los vídeos). Nada de presentaciones, logos ni contexto antes del gancho.
- **Cierre.** En información, CTA fijo de `docs/evidencia/formato.md` (guardar + «mándaselo a ese que dice…», hablado, ≤4 s, imagen en movimiento). En historias, cierre en bucle: la última escena repite el plano y el rótulo de la primera para que el vídeo empalme consigo mismo, y cierra con una pregunta al espectador que invite a mandárselo a alguien.
- **Sonido.** Cada vídeo lleva capa de efectos (`sonido.json`, ver `docs/sonido.md`): ambiente constante, un sonido-firma en el momento clave y un silencio justo después.

## Arranque (1-dic, Andrés: los 4 últimos con skip > 30 %)
Los que retienen (E63 16 %, E6, E15, E46) abren con el objeto o la persona enorme y un titular que se lee en miniatura; los de skip alto (E81 39 %, E72, E68) abren en plano abierto con todo pequeño.
1. **Plano cerrado en el fotograma 0:** lo importante (mano, grigri, cuerda, cara) ocupa ≥ ⅓ de la pantalla. El plano abierto llega después, como revelación (cerca → abierto).
2. **Titular grande con la paradoja, no el contexto,** desde el fotograma 0 y legible sin sonido (el karaoke del s 1 solo enseña dos palabras).
3. **El gancho no se responde antes de ~10 s.**
4. **Nada oscuro ni collage entre los 3 y los 9 s** (E64 perdió un cuarto del público en un corte así).
5. **Control antes de enseñar:** `npm run arranque -- <id>` (0 · 1 · 3 s a tamaño de feed). Si a ese tamaño no se lee la promesa, no pasa.

## Movimiento (reglas de motion designer)
- **Sincronía con la palabra:** cuando la voz nombra algo, aparece o actúa en ese instante (± 2 frames). Usa `framePalabra()` de `src/piezas/sincro.ts`; nunca tiempos fijos «a ojo» si hay palabra que lo ancle.
- **Nada lineal.** Entradas con *ease-out*, salidas con *ease-in*, objetos con peso con un pequeño rebote al asentarse (*overshoot* 5–10 %).
- **Anticipación y continuidad:** antes de una acción fuerte, un gesto contrario breve (agacharse antes de saltar); después, el movimiento sigue un poco (pelo, mochila, cuerda) y se detiene.
- **Escalonar:** elementos de un grupo entran con 2–4 frames de diferencia, nunca todos a la vez.
- **Una acción principal a la vez.** Si dos cosas importantes pasan juntas, una espera.
- **Tiempo de lectura:** un rótulo se mantiene al menos 0,3 s por palabra y **nunca menos de 0,8 s** antes de cambiar (`npm run qa` lo comprueba).
- **Cámara motivada:** se mueve porque algo pasa (cae → la cámara cae; tensión → empuje lento), no por decorar. Sacudida solo en impactos y < 10 frames.
- **Transiciones con sentido:** corte en la palabra clave, *match cut* (misma forma/posición entre escenas) o barrido en la dirección del movimiento. Nada de fundidos genéricos.

## Principios
1. **Cada vídeo tiene una idea visual propia** que lo recorre (en E15: la cuerda naranja). Se decide en el storyboard, no al programar.
2. **Un foco por escena.** El ojo sabe dónde mirar en <0,5 s. Lo demás, en segundo plano y más apagado.
3. **Causa visible.** Si la voz dice "porque…", la imagen muestra el porqué (ej.: Simon resbalando hacia el borde antes de cortar). Si no se entiende sin audio, la escena falla.
4. **Movimiento con intención:** cada escena tiene cámara (empuje, paneo o caída), una acción principal y una reacción. Nada estático >1,5 s.
5. **Ritmo:** cambio visual cada 2–4 s; los cortes caen en las palabras clave de la voz.
6. **Capa infográfica (19-nov, Andrés; H15):** cada ~1 s (referencias) entra algo que **informa**: contador, dato con cifra, flecha, ✓/✗, barra de riesgo, checklist que se marca. Nunca decoración. Máximo **dos** elementos a la vez además del subtítulo, y cada rótulo ≥0,8 s en pantalla.

## Personajes
- Nada de palitos ni puntos de color para heridas. Personajes con **silueta reconocible**: cabeza con casco o pelo, torso con chaqueta de color, extremidades con grosor, manos/pies con forma.
- Escalada: personajes nuevos por vídeo con el mismo estilo; `src/piezas/Escalador.tsx` debe aceptar variantes (pelo, piel, ropa, casco, edad, género) en vez de dos personajes cerrados. Mascotas: misma idea con perros y gatos de razas y colores distintos.
- Mínimo 8 poses por personaje en `src/piezas/` (de pie, sentado asegurando, colgado, cayendo, arrastrándose, escalando, señalando, celebrando). Las emociones se cuentan con postura y cara (2 ojos + boca bastan), no con iconos.
- Tamaño: el protagonista ocupa ≥25 % de la altura en planos medios.

## Composición y profundidad
- Tres planos: fondo (cielo/montaña, poco contraste), medio (escena), primer plano (nieve, roca, cuerda) que enmarca.
- Luz: un degradado de cielo + sombra proyectada simple bajo personajes y objetos.
- Textura sutil (grano o ruido al 3–5 %) para evitar el "vector plano de plantilla".
- Zona segura 1080×1920 (actualizada 25-nov, ver `docs/evidencia/formato.md` §9): nada importante en los **250 px superiores** ni en los **350 px inferiores** (botones y pie de foto). Texto, caras y acción en el centro; lo clave, dentro del recorte 3:4 central (y≈240–1680), que es lo que se ve en la cuadrícula del perfil.

## Color
- Paleta por vídeo de 5–6 colores + el color-hilo (cuerda, correa…). Prohibido: degradados violeta/azul con brillo, neón sobre negro, glassmorphism, etiquetas "// 01", interfaces de dashboard.
- Escalada: fríos de montaña + acento naranja. Mascotas: cálidos de casa + acento verde.

## Texto en pantalla
- **Desde el 19-nov (formato fijo):** subtítulo **arriba**, 2–5 palabras, karaoke (dicho = gris, sonando = blanco), **palabra clave en recuadro**. Los datos van dentro de su gráfico, con etiqueta en versalitas; nada de rótulos grandes compitiendo con el subtítulo. Composición en la franja media (libre de botones de IG y descripción). Detalle en `docs/evidencia/formato.md`.
- Subtítulos palabra a palabra, contorno oscuro, palabra activa en color-hilo. Máx. 4 palabras por bloque.
- Rótulo superior solo para **datos** (cifra, lugar, tiempo). Nunca repite lo que dice la voz.
- Cifras animadas (contadores) cuando una cifra es el clímax.

## Lista de revisión (cada fotograma clave, antes de enseñarlo)
- [ ] ¿Se entiende qué pasa sin audio?
- [ ] ¿Hay un solo foco claro?
- [ ] ¿Personajes con silueta y cara, sin puntos/iconos sustitutos?
- [ ] ¿Tres planos y algo de luz/sombra?
- [ ] ¿Nada tapado por subtítulos ni fuera de zona segura?
- [ ] ¿Parece hecho a propósito para esta historia, no una plantilla?
- [ ] ¿Aguanta al lado de un fotograma de la cuenta de referencia?
