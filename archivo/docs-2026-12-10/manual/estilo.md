# Estilo (dibujo, animación, texto y sonido)

Referencia de calidad que le gusta a Andrés: E11 (escaladora de la pierna de Elvis), E56 ferrata (viaje con la luz del día avanzando), E72 (rocódromo claro con medidor de miedo), E64 (primer plano en movimiento, candados 1-2-3), mosquetón (laboratorio con pórtico amarillo, barras + carga colgando) y el estilo de @betaclimblab (ilustración plana cuidada, diana, lado a lado).

## Identidad (fija)
- **Personajes con cara y expresión** (cabeza redonda, casco o pelo, dos ojos + boca), mismo estilo y **reparto distinto en cada vídeo** (género, edad, piel, pelo, ropa). Las mujeres se leen como mujeres (melena visible). En casos reales, el aspecto de la persona real (Kalymnos: hombre de ~60, canoso).
- **Cuerda naranja `#FF6A1F`**: el hilo de la cuenta; único naranja intenso.
- **Paleta:** fríos de montaña + naranja; verde = bien, rojo = mal, amarillo = atención. Nada de neón, violetas brillantes ni degradados de interfaz.
- **Tipos:** Bricolage Grotesque 800 (rótulos, subtítulos, cifras) y Figtree 700. Fuentes locales.
- **Subtítulos arriba**, karaoke (dicho gris, sonando blanco), palabra clave en recuadro, 2–5 palabras.

## Recursos que funcionan
- **Diana** sobre el punto que importa; **lado a lado** bien ✓ / mal ✗; veredicto con color e icono en cada idea.
- **Progreso visible:** pips numerados 1 · 2 · ? , contador, medidor que sube o baja.
- **Capa de información** cada ~1–2 s: cifra en gráfico, flecha, etiqueta con línea guía, barra. Máximo dos a la vez además del subtítulo.
- **Rebobinar:** abrir con la consecuencia y volver atrás.
- **Escenario constante dentro del vídeo** (lo que cambia es el elemento) y **distinto entre vídeos** (otra luz, otro sitio; un filtro de color no cuenta).
- **Cerca → abierto:** primer plano en el fotograma 0; el plano general llega como revelación. Si algo se rompe, la cámara se acerca al romperse.
- **Cifras como objetos que se entienden:** barras + la carga colgando (coche, vaca, moto). La paradoja necesita contraste de tamaño (un coche ENORME de una cinta pequeña).

## Animación
- Sincronía con la palabra (± 2 fotogramas); nada lineal (entrar con ease-out, rebote 5–10 % al asentarse); escalonar 2–4 fotogramas; una acción principal a la vez; cámara que se mueve porque algo pasa; sacudida solo en impactos (< 10 fotogramas).
- Nada quieto más de 1,5 s (más de 1 s en el gancho): cámara lenta mejor que congelar.
- Zona segura: nada clave en los 250 px de arriba ni los 350 de abajo; lo esencial dentro del recorte 3:4 central.
- Kit de cuerda (`src/piezas/kit`, guía en `docs/kit.md`) para todo vídeo con cuerda: vías a escala, poses, caídas con física, asegurador, cuerda, primeros planos (mano, grigri, ocho real `OchoReal`, mosquetón).
- Gestos técnicos: misma perspectiva que el manual del fabricante; mejor dibujado sobre fotos reales del material.

## Sonido
Ambiente desde el fotograma 0 · música de fondo continua y baja · sonido-firma en el momento clave (chasquido, golpe) · silencio corto antes del clímax · −14 LUFS, pico ≤ −1 dB. Detalle: `docs/sonido.md`.

## Prohibidos (destilados de las correcciones de Andrés; detalle con fecha en `registro/gustos.md`)
**Personas:** gente flotando, sentada con los pies hacia atrás o andando hacia atrás · escalador alto sin arnés ni cuerda · manos como salchichas o de perfil cerrando regleta · brazos o dedos que se estiran como goma · palitos o pictogramas sin cara · asegurador sin la mano de freno (derecha) en la cuerda · personaje sin cara visible.
**Material:** a escala falsa (mosquetón gigante al lado de una persona) · nudos que parecen el número 8 o un churro · cinta que se desclipa sin girar · mosquetón de la cuerda con la nariz hacia arriba · cuerda que «se sale sola» sin causa visible · chapa flotando sin roca · madeja de cuerda como un donut (mejor en mariposa) · cuerda doble (el mismo tramo dibujado dos veces) · objetos que vuelan o flotan sin mano ni apoyo.
**Escenas:** pared de canto recto y liso (parece una torre) · mismo plano o mismo escenario varias escenas seguidas · repetir escenario, personaje y piezas de los últimos vídeos · objetos que no se entienden · metáforas literales (dibujar la toalla de «tirar la toalla») · gestos a medias.
**Gancho:** plano tranquilo, general o con figuras pequeñas · imagen fija > 1 s · dos primeros planos partidos sin persona ni situación · caída que no impresiona (1 m no da miedo; se ve entera hasta el suelo) · consecuencia blanda (tiene que verse grave) · arranque en rayos X o sala oscura abstracta.
**Texto y cierre:** texto + emojis como visual · rótulos que no dice la voz ni se explican · píldoras sin función · cierre «¿sí o no?» con respuesta obvia · CTA sin destinatario concreto · voz y subtítulos que no dicen lo mismo · frase cortada en un corte de audio.
**Sonido:** tintineo de mosquetones como ambiente.
**Guion:** humor forzado · pedir al espectador una prueba física · lección o gráfico abstracto en vídeos de identidad · casos concretos («en Estados Unidos…») en vídeos de consejo (los casos, en historias) · temas de seguridad poco comunes («¡Piedra!») · temas machacados («cómo caer») · «las N fases de…» por defecto.
