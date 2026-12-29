# Referencias: qué hace que se compartan (para el crítico y para los guiones)

| Cuenta / vídeo | Formato | Por qué se comparte |
|---|---|---|
| numerosdepareja | Datos sobre relaciones | El vídeo es un mensaje para tu pareja: «mira, esto somos». ≈5 envíos por 1.000 vistas. |
| getkeyframes (pantalla y guante) | Explicación de algo cotidiano | Misterio que todos han vivido + el objeto aparece justo cuando se nombra. 15–16 M de vistas. |
| beaniesurvives / porquetuperro | Identidad de dueño | «Esto es mi perro»: detalle hiperconcreto que el dueño reconoce. |
| climb_at_life «You're not too weak» | Identidad de escalador | Te quita la culpa: identidad + alivio. 908 K frente a 3–6 K de los tutoriales. |
| Tocando el vacío (E15) | Historia con dilema | Dilema moral + giro imposible + pregunta sobre TU compañero. |

## Lo que tienen en común
1. **Especificidad:** detalles que solo reconoce alguien de ese mundo (yemas peladas, «pegue 14», el que asegura bostezando). Lo genérico no se comparte.
2. **Test del mensaje:** puedes escribir exactamente qué pondrías al mandarlo («jajaja eres tú», «esto nos pasa», «¿tú me cortarías?»). Si no sale la frase, no se va a enviar.
3. **Sentir antes que entender:** risa, alivio, tensión o indignación primero; el dato o la explicación, al servicio de eso.
4. **Un formato, un público por vídeo.** No mezclar vía y bloque, perro y gato, historia y consejo.

## Patrones de gancho más repetidos en fuentes externas (2-nov, búsqueda web)
Calidad: casi todo son blogs de herramientas de vídeo; lo único «primera mano» es la ayuda de TikTok Ads (gancho en 6 s; suspense/sorpresa/emoción) y su estudio de anuncios (texto superpuesto 1,4× más probable de enganchar; decir «tú» en 5 s sube intención de compra) → son anuncios, no retención orgánica. No hay estudio revisado por pares sobre ganchos en vídeo corto.
Patrones que repiten ≥4 fuentes: (1) hueco de curiosidad (Loewenstein, 1994) con payoff pronto; (2) interrupción de patrón visual; (3) reconocimiento/punto de dolor/llamada al público; (4) afirmación específica (cifra) o contraria; (5) texto en pantalla <0,5 s, que se entienda sin sonido. Menos comunes: reiniciar la atención cada 3–5 s (Toptal), «flash» de 0,5–1 s del mejor momento (ClipSpeed), probar solo los 3 primeros s con reels de prueba (Inrō, Bytecap; ya lo hacemos).
Fisiología pump (para E43): oclusión completa ~50–60 % de la fuerza máxima (PMC 2015); >20 % ya perjudica el flujo (Lacrux); reoxigenación tras soltar: T½ 8 s (élite) a 95 s (sin entrenar) (Fryer 2015); la fuerza tarda más: descanso de 2 min insuficiente en boulderers avanzados (Bevins y Ashby, póster); fuerza de agarre −22 % tras vueltas hasta caer y antebrazo +4,5 % de perímetro (MacDonald 2022); sacudir el brazo al lado del cuerpo +22 % de tiempo y +32 % de reoxigenación frente a quedarse agarrado (Baláš 2016).

## Repos externos revisados (6-nov-2026) — qué se aprovecha
Lemo-opuscar, rea-video, reels-af, OpenMontage, hypit, anything2explainer, tiktok-viral-hooks. Ideas, no código (salvo rea-video y reels-af, Apache-2.0).
- **rea-video** (Apache-2.0, `JuneYaooo/rea-video`): analiza un mp4 de referencia offline (~2 min): cortes por plano, subtítulos por OCR a ~0,1 s (SRT), estilo del texto, efectos de sonido. Probado con previews/E35.mp4: 11 planos = nuestras 11 escenas y subtítulos correctos. **Ignorar** su veredicto de estilo (llamó «3D 91 %» a una animación 2D) y su BPM. Uso: pasarle 8–10 reels de escalada/divulgación (los mp4 los aporta Andrés) y medir duración media de plano, tiempo hasta el primer cambio, cadencia de subtítulos y rótulos para calibrar nuestras reglas con datos.
- **reels-af** (Apache-2.0): generación de ideas con ángulos forzados (cifra concreta con nombre / lo obvio al revés / fecha que reencuadra / puente con otro campo), lista anti-tópicos, crítico que puntúa novedad-especificidad-gancho-narrabilidad y elige un top-3 **diverso**, y juez entre borradores. Aplicable a `/ideas`. Ojo: su regla «el gancho no revela la respuesta» contradice nuestro clímax en el segundo 1; seguimos con la nuestra.
- **OpenMontage** (AGPL: solo ideas): dirección de voz por escena (ritmo, palabras con énfasis, pausas, ajustes de ElevenLabs) y «prueba con la frase más difícil antes de generar todo el audio»; cadena de voz IA (paso alto 80 Hz, recorte ~500 Hz, compresión 3:1). Zona segura de Reels que citan: 210 px arriba / 310 abajo (la nuestra: 200/290), de fuente secundaria sin verificar.
- Descartados: anything2explainer (PolyForm no comercial, 16:9 de 2–8 min), tiktok-viral-hooks (CC BY-NC-SA, nichos ajenos, desglose escrito por IA), hypit (DSL pesado; ya anclamos a palabras).
- **ElevenLabs (docs oficiales, verificado 6-nov):** `<break>` solo vale en Multilingual v2 y Flash/Turbo v2, no en v3 ni v4 (v3/v4 usan etiquetas de audio y puntuación). El endpoint `/v1/text-to-speech/{voice_id}/with-timestamps` devuelve el audio con tiempos por carácter: con API key local permitiría sincronía exacta sin Whisper ni `pausaFrase`. Pendiente de decidir (ahora la voz se genera en la web).
- **yapcut** (CC BY-NC, solo ideas): «outlier» = vídeo con ≥5× la mediana de las últimas publicaciones de la misma cuenta (compara contra la propia base, no contra seguidores); controles mecánicos de guion (gancho ≤9 palabras, palabras prohibidas, antítesis «no es X, es Y», dos ganchos del lote que abren igual); apilar bucles abiertos cada ~20 s; la ambivalencia empuja los envíos; serializar lo que funciona.

## @pin_v1ew «Hasta 4 tallas menos» (pies de gato, ~60 s; 6,6K «me gusta», 3,1K envíos, 242 reposts; grabación de Andrés, 19-nov)
- **Gancho:** dice un hecho raro que todo escalador ya conoce: «Los escaladores se compran las zapatillas hasta dos tallas más chicas… a propósito». Visual: zapatilla y dos radiografías del pie, 43 → 41, «−2». No hay persona ni pregunta: el gancho es la paradoja.
- **Bucle:** «Entonces, ¿por qué?» → «No es masoquismo: es física» (cambia el marco) → **«LAS 3 REGLAS» con candados**: promete 3 cosas y enseña el progreso, que no se cierra hasta el final.
- **Analogía para el que no escala:** escribir con un guante gigante = pie en una zapatilla floja.
- **Capa infográfica constante:** algo nuevo **cada ~1 s** (cifras grandes, «0 mm», «+1 TALLA», barra de FUERZA que se vacía, manómetro de PRESIÓN, cuadrícula de puntos 53 % frente a <5 %, ✓/✗, contador 1-2-3 con ✓). Subtítulo arriba, palabra a palabra, con la palabra clave en un recuadro.
- **Giro:** «Pero apretada no es dolorosa» + dato fuerte (juanetes, 53 % frente a <5 %).
- **Cierre con mecanismo:** «Guárdalo para tu próxima compra y mándaselo a ese amigo que dice que las zapatillas deben doler». Anima el icono de guardar y **la hoja de enviar de Instagram**. El envío va a una persona definida por **una frase que dice**.
- **Estética:** fondo oscuro, radiografías que brillan, un objeto por plano, sin personajes.
- **Para nosotros:** (1) la lista con candados y progreso como bucle de retención; (2) el envío a «ese amigo que dice X»; (3) cadencia de ~1 s (más rápida que nuestra regla de 1,5–2 s); (4) una analogía universal; (5) la paradoja conocida vale como gancho sin persona. Ojo: **es el mismo tema y contenido que nuestro E63**, y mejor hecho; E63 tal cual llegaría tarde y peor.

## @diariodeescalada_ (5 publicaciones, 2.430 seguidores, vídeos de 57K–182K; grabación de Andrés, 19-nov)
Tres vídeos: **poleas** (7,8K «me gusta», 799 comentarios, 3,8K envíos), **antebrazos/pump** (2,6K, 436, 843) y **escalar contra la depresión** (4,6K, 29, 4,9K envíos). Poleas y pump son **los mismos temas que nuestros E39 (1,9K vistas) y E43 (27K)**: no es el tema, es la ejecución.
- **Gancho:** pregunta en segunda persona sobre algo que **siente o hace**, con el cuerpo haciéndolo en el fotograma 0. «¿Qué le pasa a tu dedo cuando te cuelgas de una regleta?» · «¿Por qué se te cargan los antebrazos a mitad de vía?» · «¿Sabías que escalar funciona contra la depresión… mejor que ir a terapia?». Curiosidad sobre su propio cuerpo, no miedo.
- **Reencuadre a los 3–6 s:** «No es que te falte fuerza: es que tu músculo se está ahogando».
- **Por dentro + analogía:** vista de rayos X o anatomía brillante y una analogía de la vida diaria en cada vídeo: caña de pescar (poleas), cuerda de arco, manguera pisada (pump).
- **Cifras animadas, 2–4 por vídeo:** ×3, ÷36, barra de fuerza 2/3, «1 de 5», cronómetros 2:17 frente a 6:57, «156 personas», «140.000 personas», manómetro.
- **Qué hacer + CTA fijo:** «Comenta DEDOS / ANTEBRAZOS» (palabra clave → guía por DM; el perfil vende una guía) → cientos de comentarios. Envío: «Envíaselo a ese que siempre dice que va a escalar».
- **Siempre igual (formato reconocible):** subtítulo arriba, 2–4 palabras, palabra clave en un recuadro; fondo oscuro; luz sobre la pieza importante; algo nuevo cada ~1 s; 50–70 s. Sin personajes: una mano o un músculo.

## @diariodeescalada_ poleas — grabación completa (Andrés, 22-nov): 12,7K likes, 964 com., 248 reposts, **5.283 envíos**, ~50 s
Guion (transcrito): pregunta «¿qué le pasa a tus dedos cuando te cuelgas de una regleta?» → **bucle abierto a los 4 s: «hay una pieza que aguanta casi todo el tirón, y a veces se rompe con un chasquido»** → anatomía (tendón + anillas = poleas, A2/A4 rotuladas) → **analogía con cambio total de escena** (caña de pescar al atardecer) → arqueo: tendón como cuerda de arco, A2 ×3 de la yema (Schweizer 2001) → **abierto: la A2 carga 36 veces menos** (barras arqueo/abierto; Vigouroux 2006) → «1 de 5 lesionados» → frase final memorable («en la regleta no te sujeta el músculo, te sujeta una anilla») → «Comenta DEDOS».
Qué funciona: (1) **ningún consejo**: pura curiosidad sobre tu cuerpo + un dato que cambia cómo agarras; (2) el chasquido prometido a los 4 s retiene; (3) cámara casi continua dentro del dedo, siempre en movimiento (zoom, brillo, flechas), fondo oscuro pero el objeto ocupa media pantalla y brilla: lo que mata no es lo oscuro, es lo pequeño y quieto; (4) un cambio de escena total (analogía) a mitad; (5) cifras como gráfico (×3, barras, «1 de 5»).

## Reels vistos 6-dic (Andrés)
- **@curiouslyshort · «How strong is a carabiner?»** (61 s, 4,4K likes, 462 envíos): 3D; coches colgando de mosquetones (20 kN / 7 kN / 7 kN, «LOAD TEST»), «not for climbing», carga lateral, gatillo abierto. Valida nuestra E94 «¿Cuánto aguanta? el mosquetón» con objetos.
- **@reinodecumbres · «Llegó al piso con grigri»** (60 s, 703 likes, 226 envíos): dibujo plano; titular fijo arriba por tramo + subtítulo karaoke abajo; lupa circular con ✕; esquema del dibujito grabado del aparato. Mismo tema que nuestro «Dar cuerda con el grigri».
- **@daptis.app · polea A2** (50 s, 104 likes): rayos X oscuro, «3× THE FORCE ON ONE THIN BAND», lupa con flechas 3×/1×; publicidad de app. Poco alcance.
- **@destinoclimbing · «¿Entiendes los grados?» Ep. 1** (30 s, 331 likes, 130 envíos): motion graphics negro/amarillo, barra de progreso por segmentos arriba (tipo historias), gráfico de barras, sello «MITO», serie «Básicos en 30 s», CTA animando la hoja de compartir con «Envíaselo a ese amigo que siempre te dice "tranqui, que es fácil"».
- **@betaclimblab · «¿Los altos lo tienen más fácil?»** (63 s, 2,7K likes, **1.530 envíos**: envíos/likes 0,56, lo mejor visto): debate de identidad que todos tienen opinión; ilustración plana de calidad, un solo personaje; **diana en la presa siguiente** (dónde mirar); comparación lado a lado «mismo paso»; rótulos condensados amarillo/blanco; cierre con logo + «Siguiendo ✓» + «Compártelo con quien escala contigo» + «mándaselo al más…» (persona concreta del grupo).
Lectura: solo betaclimblab y curiouslyshort tienen números claramente buenos; los otros tres no superan a nuestros mejores. Lo adoptable: debate de identidad con envío a una persona concreta, diana en la presa, comparación lado a lado, barra de progreso, cierre que anima compartir/seguir.

## Reels vistos 21-dic (Andrés; grabación de pantalla, leído por imagen y subtítulos, sin transcribir la voz)
- **@betaclimblab · «¿En los desplomes se te escapan los pies?»** (15-oct, ~42 s; 5.575 likes, 1.577 envíos = 0,28 por like). Una sola escena: la escaladora con los pies en el aire en el desplome. Medidor fijo «PESO EN LAS MANOS» 100 % → 55 → 100 → 42 (engancha el talón) → 39 (suelta una mano) → tres claves con rótulo y color propio (talón, muslo, cadera) → error visible al final (cadera de 23 a 30 cm: el talón se escapa) → «¿Talonas o puntas?» → logo. **Motor:** el arreglo baja un número delante de ti. Cielo que pasa del atardecer al día y vuelve: cambio constante sin cambiar de escena. Los porcentajes no llevan fuente a la vista: no usarlos.
- **@betaclimblab · «¿Más lastre = progresar?»** (20-dic, a las ~12 h: 171 likes, 34 envíos, 76 guardados; solo 18 s vistos). Cuelga de la regleta y le van cayendo discos (+10, +15, +20 kg); antebrazos en verde ✓ y poleas en rojo ⚠; corte a rayos X del dedo; barra músculo «rápido»; «casi +25 % de aguante en cuatro meses» (sin verificar). **Motor:** lo que crees que mejora va sumando y lo que se rompe sale al lado.
- **@climbr_app · «Your fingers aren't weak. Your tendons are new.»** (20-nov; 728 likes, 133 envíos = 0,18). App de @climb_at_life. Reatribución → tabla nueva, seis semanas, «atascado» → caso Dave MacLeod (ya escalaba 8b+ antes de la tabla; sin verificar) → analogía de aprender guitarra en 3 partes con contador 01/03 (cuerdas, acordes, metrónomo) → línea de años. Una analogía sostiene todo el arreglo.
- **Lectura:** dos cuentas con el mismo tema (el músculo va más rápido que el dedo), que ya teníamos («Tus músculos ya pueden. Tus dedos todavía no»). El del talón es el que más se envía y el talón ya tenía el sí de Andrés (17-dic).


## Takka (takkaclimbing.com, app italiana) · 24-dic, enlace de Andrés
- **Qué es:** plan de entrenamiento 5a–8a. Embudo: enlace en la bio de Instagram → test «¿Cuál es tu punto débil?» (7 preguntas, ~3 min, sin cuenta ni email) → prueba de 14 días sin tarjeta → 14,90 €/mes, 119 €/año o 39 € por 8 semanas.
- **Tracción que declara:** 74 personas, 574 sesiones. Sin autor identificado; «120 estudios» sin listar.
- **Diferencia con nuestro test de chapaje:** el suyo dice algo sobre ti (diagnóstico); el nuestro examina si sabes. Hipótesis, sin datos de conversión de ninguno de los dos comparables.
- **Aprovechable:** la pregunta «¿qué te frena?» como reel (encaja con «Llevas 2 años en 6b», en cola). La app no: Andrés descartó la capa de entrenamientos (19-dic).
- **Sin ver:** el perfil @scuola.di.arrampicata (pide login); añadido al radar.

## @my.pixel.thoughts (29-dic) · «cómo funciona» en pixel art, sin voz
335 seguidores, 19 reels, mediana 3,6K. Vista entera por Chrome.
- **«How a GriGri catches a fall»** (DhYD2v5gV8H, 27 s): **41,6K, 11,6×**, ~7,5 envíos/1K. Escaladora → la cámara baja por la cuerda hasta el aparato (s 2,5) → se vuelve transparente (s 4) → la leva deja pasar la cuerda → caída con reloj («+0,09 s… +0,20 s») → la leva muerde y se ven los hilos (s 12) → palanca → «Always hold the brake rope».
- **«How a belay tube pinches a rope»** (DhWAJLaSRg3, 30 s, el enlace de Andrés): 3,4K, 0,95×, ~17 envíos/1K. Mismo formato, sin caída y con explicación de dobleces.
- Otros aparatos: Revo 9,2K, ocho 6,6K. Top rope contra primero 40,7K.
- **Lectura (n = 2, hipótesis):** el formato solo no basta; el que tiró tiene aparato conocido y una caída que se resuelve.
- **Idea, sin OK:** «Por dentro del grigri»: la misma caída dos veces; en la segunda, la mano agarra el aparato entero y la leva no gira.
