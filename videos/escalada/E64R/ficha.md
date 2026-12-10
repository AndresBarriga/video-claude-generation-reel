# E64R · Cómo chapar: 3 errores — versión para reel de prueba (voz nueva y ejecución visual nueva)

**Estado (10-dic):** escenas hechas y revisadas con los tiempos de la voz de E64; borrador sin voz en `out/E64R-borrador.mp4` (no va a git). Falta la voz de prueba por API (`pedir-voz.json` = `{"prueba": true}`, voz `voz_prueba` de `config.json`), que necesita push con OK de Andrés.

**Objetivo:** como «La segunda chapa» de prueba (E59R): ver si una versión regrabada de un ganador (Tres errores: 538 seguidores, 14,7 guardados/1k) trae alcance y seguidores entre no seguidores, sin penalización por repetido. Mismo gancho, misma información y mismo orden; cambian la voz y la ejecución visual.

**Cómo está hecho (el original no se toca):** plantilla `CintaV2R` = las mismas escenas de `CintaV2` con el tema `R` de `src/historias/Cinta/tema.ts`. Las piezas nuevas están en `src/historias/Cinta/Variante.tsx`. Comprobado: 22 fotogramas de E64 idénticos píxel a píxel antes y después del cambio.

## Cambios
- **Material:** chapa en corazón con tuerca hexagonal (mismo ojo); cinta azul más estrecha con costura en zigzag; mosquetones con la misma forma en D y otro acabado: el de la chapa plateado y el de la cuerda anodizado lila. Cuando la cinta está «CAMBIADA», también se cambian los colores, para no contradecir el error 3. La goma sigue oscura para que se vea sobre la cinta azul. La cuerda sigue naranja, ahora con trazador azul doble.
- **Pared de cerca:** caliza gris, luz desde arriba a la derecha, estratos, chorreras y agujeros redistribuidos, sombra suave de la cinta y de la cuerda sobre la roca. Viñeta cálida en todo el vídeo.
- **Planos generales:** decorado de tarde (cielo cálido, sol bajo, sierra violácea) y roca gris. Escalador con chaqueta mostaza y casco rojo; asegurador con chaqueta verde y gorro claro.
- **Por escena:** el gancho tiene el mismo plano, movimiento y tiempos (solo hereda el material) · en la promesa el encuadre está más abierto y el medidor a la izquierda · el reencuadre va sobre el primer plano oscurecido, sin corte a fondo oscuro (aprendizaje de la curva de E64) · back-clip con otra curva de zoom, desplazado y con más giro · el giro con un zoom más cerrado y un balanceo más largo · en la puerta, paneo contrario con acercamiento, el volteo más suave y el corte al fallo 4 fotogramas antes · la goma con la cámara un poco más cerrada y las transiciones 3 fotogramas antes · el repaso con fondo violeta y las líneas entrando por la derecha · el CTA con otro encuadre y otro zoom, la lupa recolocada y el bucle 2 fotogramas antes.

## Para terminar (tras el push con OK)
1. La Action deja `videos/escalada/E64R/voz-api.mp3`.
2. `npm run voz -- E64R --audio videos/escalada/E64R/voz-api.mp3` y después `python3 tools/alinear-fw.py E64R` (o `frases` + `tools/ajustar-tiempos.py`, como en E64).
3. Si la voz se sale de 50,4 ± 0,5 s, ajustar el tempo con `atempo` antes del paso 2.
4. `npm run render -- E64R` y `npm run qa-final -- E64R`; revisor; fila en `datos/maestra.csv` con la predicción.

**Pie y comentario fijado:** los de E64 (ver su ficha). Asociar el reel a E64R en `datos/ig-map.json`.

## Resultado
(pendiente)
