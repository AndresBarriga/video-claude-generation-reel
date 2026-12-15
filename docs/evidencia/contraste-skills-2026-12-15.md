# Contraste de skills externas con nuestro proceso (15-dic)

Investigación de otra sesión (12 repositorios leídos, SKILL.md completos). Estrellas sacadas de copias guardadas: no son prueba de calidad. Ninguna trae datos verificables; se toman **métodos**, no cifras. Lo adoptado entra como hipótesis (nivel D) hasta que nuestras curvas lo confirmen.

| Fuente | Qué tomamos | Dónde | Qué no |
|---|---|---|---|
| [yt-retention](https://github.com/Jakeschincariol/youtube-agent-skill/blob/main/skills/yt-retention/SKILL.md) | 3 tipos de pérdida (gancho, caída brusca, goteo) + cruce caída → palabra; «una fuga, un cambio» | `/autopsia` | Umbrales de YouTube largo (gancho 30 s) |
| [ig-audit](https://github.com/Jakeschincariol/instagram-agent-skill/blob/main/skills/ig-audit/SKILL.md) | Comparar con la mediana de la propia cuenta; la curva del mejor y del peor vale más que todo; no sacar patrones con pocos datos | `/autopsia`, revisión semanal | «Los DM son la señal más fuerte» y «vistas sin seguidores = perfil» (E108: puede ser el formato) |
| [youtube-retention (ravsau)](https://github.com/ravsau/youtuber-skills/blob/main/skills/youtube-retention/SKILL.md) | Cada arreglo lleva su segundo y un cambio en pantalla; repunte = lo que mejor funciona | `/autopsia` | Medias de referencia sin fuente |
| [creator-skills (novincode)](https://github.com/novincode/creator-skills/blob/main/skills/script-writing/SKILL.md) | Mapa de bucles («cerrar una pregunta solo cuando la siguiente está abierta»); ganchos puntuados con filtro de verdad; dónde se paga el gancho; niveles de evidencia A–D | `npm run bucles`, `/propuesta`, `docs/caidas.md` | «Algo nuevo cada 20 s» (vídeo largo) |
| [short-form-video (iart-ai)](https://github.com/iart-ai/tiktok-video-skills/blob/main/skills/short-form-video/SKILL.md) | Último fotograma ≈ primero (bucle); zonas que tapa la interfaz; cambios a intervalos irregulares | `npm run zonas`, manual §4 | Bucles de 7–15 s; porcentajes sin fuente |
| [storytelling (iuliacodau)](https://github.com/iuliacodau/video-editing-skills/blob/main/skills/storytelling/SKILL.md) | «¿Es una historia o un informe?» (deseo, obstáculo, qué está en juego, cambio) | agente `critico` | Sin licencia: no copiar texto |
| [viral-instagram-reels (Vyral)](https://github.com/vyralcontent/content-skills/blob/main/skills/viral-instagram-reels/SKILL.md) | Lectura por tramos en Reels: caída antes de 3 s = gancho; 5–10 s = el cuerpo no cumple a tiempo la promesa; goteo = falta escalada | `/autopsia` (como chuleta) | No instalar: publicidad incrustada; «200.000 vídeos» no verificado |
| [storyboard (Chefy3x)](https://github.com/Chefy3x/storyboard-skill/blob/main/storyboard/SKILL.md) | Medir con ffmpeg la duración media de plano de nuestros vídeos | pendiente (cruzar con % visto) | Pensado para cara a cámara |
| [ig-viral](https://github.com/Jakeschincariol/instagram-agent-skill/blob/main/skills/ig-viral/SKILL.md) | Ver «Radar» abajo | `docs/radar-metodo.md` | Clasificación de ganchos en inglés |
| scrollmark, AskAboutAI, alirezarezvani, charlie947, utillayer | — | — | Genéricos, de cara a cámara o duplicados; scrollmark y AskAboutAI dan los guardados como señal universal (contradice E108) |

## Radar: nuestro método frente a ig-viral
| Punto | Nuestro radar | ig-viral | Decisión |
|---|---|---|---|
| Qué es «viral» | ≥ 3× la mediana de su cuenta (60 días) | ≥ 3× la mediana de su cuenta | Igual: confirma el nuestro |
| Tamaño de las cuentas | Cualquiera; las enormes «pesan menos» | Hasta 10× nuestro tamaño | **Adoptar**: preferir cuentas ≤ 10× nuestros seguidores; las mayores solo como inspiración, no como prueba |
| Nichos vecinos | A mano (Andrés manda cuentas) | Búsqueda sistemática en nichos vecinos | **Adoptar**: cada revisión, 2 cuentas nuevas de nichos vecinos (montaña, divulgación de ciencia, seguridad) |
| Desmontaje | Gemini + `metodo_viral`, 7 capas | 26 fórmulas de gancho (inglés) | Mantener el nuestro; su lista de fórmulas como referencia para nombrar `molde_gancho` |
| Lectura | API Business Discovery + yt-dlp | Navegación a ritmo humano | Mantener el nuestro (más barato y automático) |
