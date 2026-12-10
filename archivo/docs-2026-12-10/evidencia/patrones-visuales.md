# Patrones visuales y de estructura de los vídeos que mejor funcionan (2-dic)

Base: 26 reels de IG con >5k vistas (`datos/publicados.csv`, última medición) + fotogramas de E63, E79, E64, E77, E72 (0,5/2/5/12/25 s). **Cautelas:** seguidores por reel son estimados; n pequeño; tema y formato van mezclados. Son hipótesis, no leyes.

## Lo que dicen los números (seg./1k vistas · envíos/1k)
| Grupo | Vídeos | Seg/1k (mediana) | Env/1k (mediana) |
|---|---|---|---|
| Info con lista numerada (3 errores/reglas/razones/fases) | E64, E77, E72, E43, E81, E63, E11 | ~5 | ~13 |
| Info sin lista (un solo mensaje) | E59, E79, E46, E41, E49, E52, E80, E82 | ~3 | ~11 |
| Historias/dilemas | E15, E35, E54, E55, E14, E36, E30 | ~1 | ~6 |
| Humor | E6 | 0,1 | 5,6 |

- **Historia/humor = alcance; info = seguidores y envíos.** La diferencia grande es info vs. historia (×3–5 en seguidores), no lista vs. no lista (los envíos son parecidos: E59 y E79 sin lista rinden igual o más).
- Lo de «1-2-3» **solo suma en seguidores** y con sospecha de confusión. Los dos mejores en seg/1k con volumen son **E77 (6,1)** y **E72 (6,1)**, ambos con «tres cosas/razones»; E64 5,2. E77 es el único que dice «la última casi nadie la sabe» → ya medido, ahora aplicado en E91 (n=1, no concluyente).
- Alcance máximo (E59, E63, E6, E15, ~300k): gancho en «tú» con situación concreta o paradoja (E59 «Estás chapando la segunda», E63 «Te gastas 150 €…»).

## Recursos visuales que se repiten en los buenos
1. **Frame 0 ya es el clímax:** objeto/acción enorme en primer plano (zapato con etiqueta 150 €, escalador cayendo con rótulo «EL PEOR SITIO PARA CAERTE», «6b» gigante, cinta con «CAES↓»). Nada de fondo vacío ni tarjeta de texto.
2. **Escenario único y constante** (misma pared/rocódromo/cuerda a escala) y lo que cambia es el elemento: el espectador no «reinicia» la atención en cada escena (E79, E64, E77, E72).
3. **Contador/medidor persistente en pantalla** que avanza con el vídeo: pips «1/4 · DESPLOME», «1 2 ?» (E77), medidor de MIEDO que baja (E72), barra FUERZA (E63), regla de caída 2,7→6,3 m (E64). Es el «reloj visible» de `viralidad.md`.
4. **Veredicto con color + icono** en cada beat: ✓ verde / ✗ rojo («SECA ✗», «CORTA ≠ BRUSCA ✓», «BIEN», «SIN HUECO ✓»).
5. **Comparación lado a lado o split** (CON HUECO / SIN HUECO; ROCÓDROMO | ROCA; antes/después).
6. **Sello-rótulo grande en pastilla de color** que cierra cada idea («NO HAS EMPEORADO», «CALIZA», «SE QUITA CAYENDO»); subtítulos arriba con la palabra clave en caja.
7. **Cifra grande como gráfico** (150 €, 55/56) en vez de dicha.

## Qué NO tienen los flojos (E35, E55, E14, E36, E68)
Arranque con escena narrativa/oscura o personaje sin acción (E68: «falla el arranque, no el cuerpo»), sin contador, sin veredicto visual, final sin envío.

## Aplicación
- Lista «tres cosas»: añadir **pips 1 · 2 · ?** fijos (el «?» es el gancho de la última, como E77). E91 lo tiene solo como chip por escena.
- Escenas de solo texto sobre roca (E91 lecciones) son lo más débil visualmente: mejor un escenario constante (la reunión) con el veredicto ✓/✗ encima.
- Próximo paso útil: medir de verdad con la curva de retención por escena de E77/E64/E72 si Andrés sube capturas.

## Skip al alza (4-dic)
Skip <25 %: Cortas, Grossglockner, Nanga, Free BASE, Rapel (Balin), Pies de gato, Último pegue, Factor. Todos abren con **alguien en peligro de muerte o una situación que entiende cualquiera** (amigo colgando de tu cuerda, cuerda que no llega, «no veo nada» en la cumbre, 150 € en zapatos).
Desde el 19-nov (formato de las referencias + estilo claro de rocódromo + 4 vídeos seguidos de reunión): 30–45 %. Ganchos técnicos que solo entiende quien escala (grigri, desplome, reunión, palo, frenada) y sin consecuencia grave en la 1.ª frase. Ese formato convierte más seguidores/1k (Grados, Miedo a caer, 3 errores) pero se ve menos.
Hipótesis: el skip lo sube el gancho de nicho sin muerte/peligro claro, no el formato del cuerpo. No se puede separar del cambio de estilo visual (mismas fechas). Prueba: mismo cuerpo de información con gancho de peligro grave entendible por no escaladores.

## Investigación a fondo (4-dic): qué cambió el 19-nov
Skip mediano: **26 % antes del 19-nov (25 vídeos) → 34 % después (13)**. Hojas de los fotogramas 0,1 y 1,5 s de 28 vídeos ordenados por skip (regenerables con `npm run fotograma`).
Lo que tienen los de skip <26 % y no los de >30 %:
1. **Primer plano del objeto en peligro llenando la pantalla** (navaja sobre la cuerda, cabo de cuerda colgando, yemas rotas, cara con ojos ciegos, pie con 150 €). Los de >30 % abren en **plano general con figuras pequeñas** del kit de vías a escala (Frenada, Grados, Frenada blanda, Grigri, Miedo a caer, Palo).
2. **Rótulo grande con lo que está en juego en el fotograma 0** («¿CORTAS?», «QUEDAN 12 m», «A 50 METROS», «SIN CUERDA», «150 €»). El 19-nov se decidió «sin rótulo aparte en el fotograma 0, el gancho es el subtítulo» y los subtítulos pasaron **arriba y pequeños**: en los de >30 % el gancho casi no se lee.
3. **Paleta oscura y de cine** (noche, azul, nieve) en casi todos los de skip bajo. La regla del 23-nov «nunca fondo oscuro en el fotograma 0» salió de Poleas y Mano que se abre (rayos X abstracto), no de la oscuridad: la prueba con fondo claro de Mano que se abre dio el mismo skip (39,8 vs 40,7). Desde entonces, rocódromo claro con banderines y presas de colores: mucho ruido y ningún foco.
4. **Idea:** peligro de muerte o situación universal en la 1.ª frase vs. pregunta técnica de nicho; y 4 vídeos seguidos del mismo tema (reunión).
Sin diferencia: volumen del primer segundo (−15 a −18 dB en los dos grupos; Frenada blanda y Grigri −25/−27, más flojo), duración, «tú» en el gancho.
Contraejemplo útil: Pies de gato (20-nov, después del cambio) = 16 %: primer plano + «150 €» enorme + fondo oscuro. Confirma que no es la fecha ni el algoritmo.

**Propuesta de reglas (pendiente de OK de Andrés):** fotograma 0 = primer plano del objeto en peligro + rótulo grande con la cifra/consecuencia; se vuelve a permitir fondo oscuro (salvo rayos X abstracto); plano general solo a partir de ~2 s; subtítulos más grandes; no más de 2 vídeos seguidos del mismo tema. El cuerpo de información (lista 1-2-3, ✓/✗, contador) se mantiene: es lo que convierte.

## Revisión con niveles de confianza (4-dic, 2.ª pasada) — sustituye a lo anterior donde choque
- **Comprobado (dato, n completo):** historias/casos reales con muerte o peligro extremo = skip 17–24 % (¿Cortas?, Grossglockner, Nanga, Free BASE, Balin: 5 de 5). Historias sin peligro (Honnold, Hippies) 28–37 %. **Desde el 19-nov no hemos publicado ninguna historia**: solo información. Parte de la subida del skip es el cambio de mezcla.
- **Comprobado:** información antes del 19-nov skip 28 % (12 vídeos) → después 34 % (13). Pero **después tiene más vistas (mediana 22,5K vs 5,6K), más envíos (11,6 vs 7,4/1k) y más seguidores (4,5 vs 2,7/1k)**. No hemos perdido la viralidad en conjunto; el skip sí empeora.
- **Dato reciente (n=1 serie):** Frenada 1/3 80K → 2/3 22K → 3/3 15K. Las segundas partes de serie rinden mucho menos; ahora llevamos 4 de reuniones (sin datos aún: no estaban asociadas).
- **Indicio (confianza media-baja):** primer plano del objeto en el fotograma 0: 6 de 10 con skip bajo vs 2 de 11 con skip alto. Confundido con la fecha (kit desde el 16-nov).
- **Descartado:** «rótulo grande en el fotograma 0» — 6 de los 11 de skip alto lo tienen. «Fondo oscuro»: 7/10 vs 4/11, débil. Volumen del primer segundo, duración, hora: sin diferencia.
- Seguidores de la cuenta: siguen subiendo (5.674 → 6.173 del 30-nov al 3-dic), más despacio que la semana anterior.
