# Virales vs normales de la misma cuenta (13-dic) — y traspaso de la sesión 9–13 dic

Datos: Muse, `datos/muse-30-reels-2026-12-13.json` (+ `.csv`, método en `muse-30-reels-metodo-2026-12-13.md`): transcripción Whisper con tiempos, rótulos con tiempos, fotogramas 0–5 s. Contraste útil en 3 cuentas (3 top + 3 normales): yanoloverasigual, diariodeescalada_, datosmotion. Vistas de normales no verificables: se compara por likes. peloderana3d y curiouslyshort sin datos útiles en esta pasada.

**Ojo con los controles:** los normales de datosmotion son de 23–31 oct, antes de que la cuenta despegara (2–3 nov): no sirven. Los normales de yanoloverasigual ya llevan CTA de venta («comenta QUIERO»). El contraste limpio es diariodeescalada_ (mismo nicho, mismo mes).

## Lo que NO separa virales de normales
- **La fórmula del gancho.** Los 6 de yanoloverasigual abren igual: «Si te pasa X, no hagas Y».
- **El ritmo de imagen** (cambio cada ~1–2 s en ambos).
- **La palabra clave en el cierre.** Los normales de diario también la llevan (106 y 117 comentarios) y no despegaron: da comentarios, no alcance.

## Lo que sí cambia
1. **Primera imagen: objeto en primer plano vs personaje en escena.** Los 3 top de diario abren con la mano en la presa (o el muro); 2 de sus 3 normales abren con la mascota entera en escena. Coincide con nuestro dato (primer plano del objeto en peligro → skip bajo).
2. **Segunda frase que contradice la creencia (s 3–5).** Top: «Y no, no es pelear como en las películas», «no te hunde, te aleja», «No es que te falte fuerza, es que tu músculo se está ahogando», «Hay una pieza que… se rompe con un chasquido». Normales: la segunda frase ya es la instrucción.
3. **Una analogía física.** «como las anillas de una caña de pescar», «como pisar una manguera», «tan rápido como un nadador olímpico», «la multitud se mueve como una ola». Normales: casi nunca.
4. **Segundo gancho a mitad.** «Y así se ahoga la gente, no por la corriente, por el cansancio» (19 s), «Y aquí está el truco de los que escalan mucho» (33 s), «Y lo más importante, lo que casi nadie tiene» (26 s). Normales cortos (17–23 s): no tienen sitio.
5. **Cierre con frase que da la vuelta, antes del CTA.** «Así dejas de ser un rehén y pasas a ser una persona», «Ese [mar tranquilo] es el que te arrastra», «no te sujeta el músculo, te sujeta una anilla». Normales de yano: paso práctico + «comenta QUIERO».
6. **Duración.** Top 29–54 s; normales de yano 17–23 s.

## Plantilla propuesta (para la revisión del lunes; no es regla aún)
0 s primer plano del objeto en peligro · frase 1: situación + prohibición o pregunta sobre tu cuerpo · s 3–5: frase que contradice la creencia · mecanismo con una analogía física · mitad: segundo gancho («y por eso…», «lo que casi nadie sabe») · regla práctica · cierre: frase que da la vuelta + envío a una persona concreta. 30–50 s.

## Otras conclusiones de la sesión 9–13 dic (para juntar con el radar)
- **Skip no basta: los envíos mantienen la distribución.** Escalador→Español (prueba): skip 19 % pero envíos 3,7/1k y guardados 1,6/1k (ganadores >30K: 14 y 6,6) → se paró. El humor sin destinatario no se manda. Remake E3B (21 s, sin la explicación, cierre «al que dice "es un quinto"») publicado como prueba.
- **Preguntas en el gancho:** nuestro dato dice que las preguntas en «tú» suben el skip 7–10 pts, pero el top de diariodeescalada_ abre con «¿Qué le pasa a tus dedos…?». Hipótesis: lo malo es la pregunta tipo examen («¿sabías…?», «¿tú qué haces?»), no la pregunta sobre tu cuerpo/mecanismo. Separarlas en `maestra.csv`.
- **Ganchos: describir exactamente lo físico** (corrección de Andrés en El palo v2: «llegaron los dos al suelo» era falso).
- **Pruebas recicladas:** cambiar de verdad (orden, frases, cierre, voz de prueba, ropa del reparto), no micro-trucos invisibles. Voces todas por API (Danny normal; voz de prueba para pruebas); parches mínimos por API empalmados si solo cambia una frase.
- **Monetización:** vender la cuenta va contra las condiciones de Instagram. Camino: guía gratis a cambio de correo (`docs/conocimiento/` ya tiene el material) + afiliados solo de material que sale en los vídeos (modelo hownot_2). Casi todas las cuentas de IA grandes monetizan vendiendo su kit, no el tema.
- **`formatos-virales-ia-2026-12-13.md`:** útil como mapa, pero solo mira éxitos; el ejemplo «una caída = un coche pequeño» es falso (12 kN es el máximo de ensayo, no una caída normal).
- **Radar ampliado** (9–10 dic): 11 cuentas del benchmark + thatsmuchbeta, knot.cartoon, betasmilenares, controleacima, hownot_2, mieuxgrimper, betatwin.app. `benchmark-cuentas-2026-12-09.md`: eliasisssa es el único gemelo de formato.

## Falta
- Nuestras curvas de retención por segundo: la API no las da («Not available»); solo grabando la gráfica en la app (2 buenos + 2 malos).
- 3 normales de datosmotion posteriores al 5-nov para un control limpio.
- «¿Le pones piedra o no?» (E104): sin ficha, sin voz en el repo, sin entrada en `maestra.csv`/`ig-map.json`. E101 v2 sin voz en el repo. `musica.wav` duplicado (5 MB × 2).
