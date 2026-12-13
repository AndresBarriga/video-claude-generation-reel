# Informe: qué hace que un reel se vea y qué hace que traiga seguidores (9-13 dic)
Junta las dos sesiones (9-13 dic y 13 dic). Detalle en `metodos-formato-2026-12-13.md`, `virales-vs-normales-2026-12-13.md` y `muse-2026-12-12.md`. **Es una propuesta; el manual no cambia hasta que Andrés lo apruebe** (espera a tener lo visual, ya incluido aquí).

## 1. Qué queríamos saber
1. ¿Por qué unos reels se ven mucho y otros no? (gancho, ritmo, imagen, estructura)
2. ¿Qué trae seguidores, que es el objetivo?
3. ¿Qué método siguen las cuentas virales (de escalada y de fuera) y qué se puede copiar sin copiar el tema?

## 2. Datos (todos reales salvo donde se indica)
| Fuente | Qué da | n |
|---|---|---|
| Muse (12-dic) | Vistas, skip, tiempo medio, **seguidores reales por reel**, pruebas incluidas | 45 reels |
| Grabación de la barra de cada post (13-dic) | Likes, comentarios, reposts, **envíos** | 35 reels |
| Grabación de estadísticas (13-dic) | **Curvas de retención** (lectura a ojo) | 8 reels |
| Guiones del repo (`guion.json`) | Primera frase, escenas, segundos por frase | 41 reels |
| Radar en modo propio (fotogramas 0-58 s + transcripción) | Imagen de nuestros 10 reels de menor skip y 9 de mayor | 19 reels |
| Radar de otras cuentas (yt-dlp + Whisper + Gemini) | Fotogramas, transcripción, ficha (gancho, planos, gráficos, bucles, método) | 26 virales de 9 cuentas de fuera + 29 de escalada (brillo) |
| Otra sesión: Muse sobre otras cuentas | **Virales vs normales de la misma cuenta** | 27 reels de 5 cuentas (contraste limpio: diariodeescalada_ 3 vs 3) |
Lo que no hay: retención de otras cuentas, seguidores por reel de otras cuentas, vídeos normales de las cuentas de fuera (salvo la otra sesión).

## 3. Cómo se cruzan
- **Nuestros mejores vs peores** (por skip, por tercios): mismo código de guion y de imagen para los dos grupos → lo que solo tienen los mejores.
- **Virales de fuera**: la misma ficha → lo que comparten con nuestros mejores es candidato a método; lo que solo tienen ellos, no.
- **Virales vs normales de la misma cuenta** (otra sesión): separa lo que hace el viral de lo que es el estilo de la cuenta.
- **Correlaciones de rangos (Spearman)** entre skip, envíos/1K, likes/1K, tiempo medio, vistas y **seguidores/1K** (34 reels con envíos + Muse).
- **Curvas**: dónde se va la gente (0-5 s vs pendiente después) y qué se veía en ese momento.

## 4. Resultados
### Sólidos (varias fuentes coinciden)
1. **El gancho se decide en 0-5 s.** Los reels malos pierden entre un tercio y la mitad de la gente ahí (Móvil 63 % en 0:04); los buenos, casi nada (Zapatillas 79 % en 0:11, Rapel 81 % en 0:07).
2. **La primera frase y la primera imagen, no el ritmo.** Duración, escenas y segundos por frase son iguales en nuestros buenos y malos (44 s, 9 escenas, 2,8 vs 3,1 s/frase); en las cuentas de fuera el ritmo tampoco separa virales de normales. El ritmo (~1 cambio cada 1-2 s) es el mínimo, no lo que diferencia.
3. **Qué abre bien** (nuestros 10 de menor skip, visto en fotogramas): **un solo sujeto grande con algo en juego** (mano con esparadrapo, pie en rayos X con «150 €», cuchillo sobre la cuerda, cara del ciego, escalador colgado con «QUEDAN 12 m», «20 kN ≈ 2.000 kg») y **una cifra o titular grande** en 7 de 10. **Qué abre mal** (9 de mayor skip): **escena clara llena** (banderines, presas de colores, personaje pequeño entero), **pregunta o cita escrita** («¿MIEDO A CAER?», «¡CUERDA!», «¿DESATARTE A 25 M?») y varios elementos compitiendo (bocadillo + lupa + rótulo).
4. **Preguntas**: las de examen suben el skip (39-41 %); las de curiosidad sobre tu cuerpo funcionan en otras cuentas («¿Qué le pasa a tus dedos si…?»).
5. **Los seguidores dependen sobre todo del tema y de los envíos, no del skip.** Seguidores/1K vs envíos/1K: ρ = +0,56; vs likes ρ = +0,35; vs skip ρ = +0,26 (positivo); vs vistas ρ = +0,21. Temas que el espectador siente escalando: 4-8 seg./1K; historias, material y temas universales: 0,5-1.

### Insight nuevo más importante: **el skip bajo trae público ancho que no envía ni sigue**
| Tercio de skip | Skip | Vistas | Envíos/1K | Seg./1K | **Seguidores (mediana)** |
|---|---|---|---|---|---|
| Bajo | 23 % | 48K | 4,5 | 1,4 | 97 |
| **Medio** | **29 %** | 39K | **10,2** | **3,4** | **184** |
| Alto | 34 % | 20K | 10,5 | 2,7 | 51 |
- Envíos/1K vs skip: **ρ = +0,64**; vistas vs skip: ρ = −0,51. Lo que engancha a todo el mundo (Zapatillas, Joe Simpson, Divorcio) llega lejos pero casi no se manda; lo de nicho se manda mucho pero llega menos.
- **Corrección (Andrés, 13-dic): el skip medio no es un objetivo.** Los de skip medio traen más seguidores porque son **temas de nicho que se envían**, no porque un skip del 29 % sea bueno; los de skip bajo eran temas universales. Es el tema lo que manda.
- Consecuencia: **el tema se elige por envíos; dentro de ese tema, el skip se baja todo lo posible** (apertura: imagen + frase). Si Antebrazos sale con 20 % de skip y los mismos envíos, es mejor. Lo que no se hace es cambiar a un tema universal para bajar el skip.

### Probables (una fuente o pocos casos)
- **Retener hasta el final es otra palanca**: el Rapel llega al final con ~45-50 % (contador «QUEDAN 12 m» que baja hasta el final = bucle visible); Zapatillas acaba en ~15-20 %; ¿Miedo a caer? en ~10 %. (8 curvas.)
- **Lo que hace el viral dentro de una cuenta que ya engancha** (otra sesión, n = 3 vs 3): frase que contradice la creencia en s 3-5, una analogía física, segundo gancho a mitad, cierre con frase que da la vuelta, 30-50 s.
- **Capas de información encima de una escena sencilla** en los virales de fuera: 4-5 gráficos por vídeo (medidor sobre el cuerpo que pulsa, contador/cuenta atrás, ✗/✓, flechas, cifras como etiqueta), ~7 cambios/10 s, a menudo **un indicador fijo** todo el vídeo. Nuestros mejores también llevan más cifras (8/10 citan cifra) y bucles (mediana 2 vs 0).
- **Promesa con número en la 1.ª frase**: 7/10 de nuestros mejores vs 3/9 de los peores; 8/26 virales de fuera.

### Descartado o no demostrado
- **Fondo oscuro como causa**: 19/26 virales de fuera son oscuros, pero en escalada 12/29 virales son claros (boldr, climb_at_life). Lo que importa es **contraste y un sujeto que destaca**; nuestro fondo claro con banderines y presas de colores es lo que falla, no la claridad en sí.
- **La palabra clave en el cierre** da comentarios, no alcance.
- **Copiar temas universales**: dan vistas (millones en las cuentas de fuera) pero pocos seguidores por vista.

## 5. Tendencias
- **Desde el cambio de formato del 19-nov** (fondo claro con banderines, titular con recuadro): skip mediano 25,4 % → 30,8 %, vistas 39K → 28K, pero envíos/1K 6,6 → 11,2 y seg./1K 2,3 → 2,6. Va mezclado con un cambio de temas (más procedimiento y técnica, más nicho). La lectura conjunta: **los temas mejoraron la conversión; la apertura visual empeoró el alcance.**
- **Diciembre**: seguidores/1K entre 0,4 y 3,1 en los normales; casi todo fueron casos de accidentes (alcance sin conversión).
- **Reels de prueba**: republicar un ganador funciona una vez (Tres errores 106 seg. en 47 h; La segunda chapa 81); la segunda vez se hunde. Con el mismo vídeo, el skip apenas cambia → sirven para comparar aperturas.

## 6. Método resultante (propuesta para el manual)
1. **Tema de nicho que se siente escalando** (convierte). Universal solo como puente.
2. **Fotograma 0**: un solo sujeto grande (objeto o parte del cuerpo en peligro) + una cifra o titular grande; fondo con contraste y sin ruido (nada de banderines ni presas de colores alrededor). Voz desde el s 0.
3. **Frase 1**: lo que está en juego para ti, contra tu instinto o con número. Nada de preguntas de examen ni citas como gancho.
4. **s 3-5**: frase que contradice la creencia.
5. **Cuerpo**: escena sencilla + capas que cambian (barra, contador, ✗/✓, cifra como etiqueta), una analogía física, ~1 cambio cada 1-2 s.
6. **Bucle visible hasta el final** (contador, pregunta en pantalla) y segundo gancho a mitad.
7. **Regla práctica** y **cierre** con frase que da la vuelta + envío a una persona concreta. 30-50 s. Pie con la lista.
**Medir cada reel con 4 números**: skip (apertura: lo más bajo posible, sin cambiar de tema), retención al final (bucle), **envíos/1K** (objetivo ≥ 10) y seguidores/1K.

## 7. Límites y siguientes pasos
- Grupos de 9-14 reels; correlaciones con 34. Son señales fuertes, no leyes. El cambio de formato del 19-nov y el cambio de temas van juntos.
- **Prueba limpia** para separar imagen de tema: un mismo reel de nicho con dos aperturas (escena llena actual vs sujeto grande + cifra), las dos como prueba; gana la de menos skip **sin bajar envíos**.
- Añadir **envíos** a `maestra.csv` en cada lectura semanal (Muse no los da; sacarlos de la barra del post).
- Faltan 3 normales recientes de datosmotion para un control limpio en cuentas de fuera.
