# Recurso gratis · «¿Qué reunión tengo arriba?» (v2, 2-dic)
- **Qué es:** página para llevar a roca (PNG móvil + página Cloudflare Pages `reuniones/`). CTA en E93 (sáb 5-dic): «Comenta REUNION» → LinkDM.
- **Decisión Andrés (2-dic):** incluir TODO, también lo sin fuente certificada. Condición que aplico: cada punto lleva marca **Norma** (fuente certificada) o **Práctica habitual** (foros/experiencia, sin norma publicada) y no se presenta como regla universal. Revisar con experto externo cuando se pueda.

## Contenido (orden en la tarjeta)
1. **Tipo:** ABIERTA (cuernos o mosquetones fijos con cierre: pasas la cuerda y te bajan; nunca subas por encima) · CERRADA (anillas + cadena: te anclas con línea de vida y mosquetón de seguridad, luego pasas la cuerda).
2. **Estado:** óxido, surco = filo que puede cortar tu cuerda. Si dudas: baja por tu material y avisa al equipador.
3. **Dos puntos independientes** (Norma: BMC, Petzl). Enhebra los dos si no están unidos o el enlace es dudoso. Nunca la cuerda por una chapa suelta (filos). Si hay anilla, anilla.
4. **Mosquetón:** cargado en el eje mayor, cerrado y bloqueado; en el eje menor aguanta ~35 % (Norma: Petzl). Rosca: gírala tras instalar.
5. **NUNCA una cinta exprés como línea de vida** (Norma: UIAA; 60 cm, 80 kg: 18,5 kN nueva, >27 kN la segunda caída; un mosquetón de exprés se rompió abierto). Mejor tramo corto de cuerda dinámica + mosquetón de rosca.
6. **Anillas a distinta altura** (Práctica habitual): suele cargarse la de arriba y la de abajo es respaldo; si la de abajo es mosquetón abierto, comprueba que tú y el asegurador clipáis las dos (riesgo de que solo quede una en el sistema). Chapa orientada en la dirección de la carga.
7. **Abandonar a mitad de vía** (Práctica habitual; Norma solo en: maillon de acero, no aluminio — Petzl; dos puntos — BMC): maillon de acero o mosquetón de rosca en un punto comprobado, mejor dos; revisa la chapa antes. Sin nudo suelto ni cordino al sol.
8. **Top-rope:** en tus cintas por debajo; solo el último baja por la fija.

## Pie
«Si dudas, no te fíes: baja con tu material o vuelve» · «no sustituye criterio ni formación» · «v1 · dic 2026» + cuenta · «avisa al equipador/federación».

## Fuentes (enlazar en la página, texto propio)
AAC Delap 2024 · Petzl (filos, carga de mosquetón, Speedy/GO, anclajes multi-largo) · UIAA «Beware of Quickdraws for Self-Belay» · BMC lower-off. Foros solo como contexto (no se citan).
Detalle en `docs/conocimiento/reuniones-descenso.md`.

## Entrega y medición
LinkDM REUNION (variantes) → Cloudflare Pages `reuniones/`. Probar con otra cuenta. Medir comentarios, guardados, envíos, skip vs E92. ROCA queda para el checklist de roca.

## Estado (2-dic tarde)
Guía PDF v2 hecha: dibujos con las piezas de E93 (`src/historias/Reuniones/Guia.tsx`, Still `GuiaDib`; render `npx remotion still src/index.ts GuiaDib out/guia/<id>.png --props='{"id":"abierta"}'`), 10 páginas + portada + chuleta; generador `pdf/gen.py`. Añadidos: «nunca te subas por encima: se puede salir» y top-rope sin pasar la cuerda por la reunión.

Sin diseñar. Pendiente: diseñar PNG con el estilo de E93 y la página; revisar los puntos 6 y 7 antes de publicar.

## Estado (2-dic, 14:00)
Guía v3 (14 págs.) + página web lista en `recurso/chapaje/reuniones/` (se sirve en /reuniones/ del mismo sitio pages.dev, que despliega solo desde main) (index.html móvil, img, PDF, impressum/privacidad copiados de chapaje). Se regenera con `python3 recurso/tarjeta-reuniones/pdf/gen.py`. Referencias a vídeos del canal por título (sin enlaces: faltan URLs de reels). Pendiente Andrés: subir carpeta a Cloudflare Pages (`reuniones/` en el sitio), configurar LinkDM REUNION y probar con otra cuenta; enlace AAC Delap genérico (sin URL exacta).
