import os
ST="#8D959C";RU="#A5522A";RO="#E8731A";RO2="#B4500E";GR="#2E9E5B";RD="#D7263D";WL="#E6DFD2";DK="#1B1B1F"
def rope(d,w=24):
    return f'<path d="{d}" fill="none" stroke="{RO2}" stroke-width="{w+4}" stroke-linecap="round"/><path d="{d}" fill="none" stroke="{RO}" stroke-width="{w}" stroke-linecap="round"/><path d="{d}" fill="none" stroke="{RO2}" stroke-width="{w}" stroke-dasharray="4 16" stroke-linecap="round" opacity=".7"/>'
def ring(x,y,r=70,w=24,col=ST):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke="#5E666C" stroke-width="{w+4}"/><circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke="{col}" stroke-width="{w}"/><circle cx="{x}" cy="{y-r-34}" r="10" fill="#5E666C"/>'
def chain(x1,y1,x2,y2,n=5):
    s=''
    for i in range(1,n+1):
        t=i/(n+1);x=x1+(x2-x1)*t;y=y1+(y2-y1)*t
        s+=f'<ellipse cx="{x}" cy="{y}" rx="26" ry="14" fill="none" stroke="{ST}" stroke-width="10" transform="rotate({35 if i%2 else -35} {x} {y})"/>'
    return s
def carab(x,y,w=120,h=200,col=ST,lock=True):
    s=f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{w/2}" fill="none" stroke="#5E666C" stroke-width="24"/><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{w/2}" fill="none" stroke="{col}" stroke-width="16"/>'
    if lock: s+=f'<rect x="{x+w-14}" y="{y+h*0.35}" width="28" height="36" rx="8" fill="{GR}"/>'
    return s
def txt(x,y,t,size=40,col=DK,anchor="middle",wt=800):
    return f'<text x="{x}" y="{y}" font-family="B" font-weight="{wt}" font-size="{size}" fill="{col}" text-anchor="{anchor}">{t}</text>'
def cross(x,y,s=60,col=RD): return f'<g stroke="{col}" stroke-width="18" stroke-linecap="round"><path d="M{x-s} {y-s}L{x+s} {y+s}M{x+s} {y-s}L{x-s} {y+s}"/></g>'
def check(x,y,s=50,col=GR): return f'<path d="M{x-s} {y}L{x-s*0.3} {y+s*0.7}L{x+s} {y-s*0.7}" fill="none" stroke="{col}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>'
def skull(x,y,s=1):
    return f'<g transform="translate({x},{y}) scale({s})"><path d="M-50 10 Q-60-60 0-60 Q60-60 50 10 L30 30 L30 55 L-30 55 L-30 30Z" fill="#fff" stroke="{DK}" stroke-width="8"/><circle cx="-20" cy="5" r="13" fill="{DK}"/><circle cx="20" cy="5" r="13" fill="{DK}"/><path d="M-8 30L0 20L8 30Z" fill="{DK}"/></g>'
CUERNO="M40 40 L40 200 Q40 295 -50 295 Q-135 295 -135 215 L-135 165 Q-135 125 -92 125"
def cuerno(x,y,s=1.6):
    return f'<g transform="translate({x},{y}) scale({s})"><path d="{CUERNO}" fill="none" stroke="#5E666C" stroke-width="40" stroke-linecap="round"/><path d="{CUERNO}" fill="none" stroke="{ST}" stroke-width="28" stroke-linecap="round"/></g>'
def svg(body,h=900): return f'<svg viewBox="0 0 1000 {h}" width="968" height="{int(968*h/1000)}"><rect width="1000" height="{h}" rx="30" fill="{WL}"/>{body}</svg>'

pages=[];WEB=[]
REFS={"abierta":"Las reuniones que te vas a encontrar · ¿Qué reunión tengo arriba?","nunca":"¿Qué reunión tengo arriba?","cerrada":"Reunión de anillas: desatarte sin caerte · Las reuniones que te vas a encontrar","estado":"¿Qué reunión tengo arriba?","mar":"","dos":"","mosq":"Cuánto aguanta tu material","expres":"","altura":"","maillon":"","top":"¿Qué reunión tengo arriba?","antes":"Te están bajando y se acaba la cuerda · ¿Llega tu cuerda?"}
def pg(n,title,img,text,tag=None,warn=False):
    if REFS.get(img): text=text+f'<div class="ref">🎬 En el canal: «{REFS[img].replace(" · ","» · «")}»</div>'
    WEB.append((n,title,img,text,tag,warn))
    t='' if not tag else f'<span class="tag {"N" if tag=="NORMA" else "P"}">{"NORMA" if tag=="NORMA" else "PRÁCTICA HABITUAL"}</span>'
    pages.append(f'<section class="{"w" if warn else ""}"><div class="num">{n}</div><h2>{title}{t}</h2><img src="img/{img}.png"><div class="txt">{text}</div></section>')
pg(1,"Reunión abierta","abierta","<b>Cuernos</b> o <b>mosquetones fijos con cierre</b> (de rosca): pasas la cuerda por dentro y te bajan, sin desatarte. Ojo: los mosquetones fijos <b>no son cintas exprés</b>; llevan mecanismo de cierre.")
pg(2,"Nunca te subas por encima","nunca","En un cuerno, la cuerda debe quedar <b>siempre por debajo</b>, en el fondo del gancho. Si escalas por encima, la cuerda y tú podéis <b>salir por la abertura</b> del cuerno. Si hay duda, usa tus propias cintas o vuelve.",None,True)
pg(3,"Reunión cerrada","cerrada","Anillas unidas por una cadena. <b>1.</b> Te anclas primero con una línea de vida y un mosquetón de seguridad. <b>2.</b> Pasas la cuerda por dentro de la anilla y sale por el otro lado. Siempre unido a algo: al cambiar de la cuerda a la reunión, no te quedes un momento sin unión (BMC).")
pg(4,"Estado: ¿gastada?","estado","El óxido y, sobre todo, un <b>surco</b> en la anilla actúan como un filo: pueden dañar o cortar tu cuerda al bajar. Si lo ves, <b>baja por tu material</b> y avisa al equipador o a la federación.",None,True)
pg(5,"Cerca del mar","mar","Cerca de la costa, el acero inoxidable también puede <b>agrietarse por corrosión</b> y fallar con muy poca carga: la UIAA midió anclajes de zonas marinas cálidas con 1–5 kN, frente a los 22 kN que exige la norma. Pregunta a los locales por el estado de las vías, desconfía si ves óxido y ten más cuidado en zonas sin reequipar.","NORMA",True)
pg(6,"Dos puntos independientes","dos","Baja siempre de <b>dos puntos independientes</b>. Si no están unidos, o el enlace es dudoso, <b>enhebra los dos</b>. Nunca la cuerda por una chapa suelta: sus bordes cortan. Si hay anilla, usa la anilla.","NORMA")
pg(7,"Mosquetón: eje mayor","mosq","Cárgalo en el <b>eje mayor, cerrado y bloqueado</b>. De lado solo aguanta alrededor de un 35 %. Si tiene rosca, gírala después de instalarlo para que no se abra con la vibración.","NORMA")
pg(8,"Cinta exprés ≠ línea de vida","expres","Nunca te ates a la reunión con una cinta exprés. En ensayos de la UIAA (80 kg, caída factor 2) una cinta nueva dio 18,5 kN y en la segunda caída pasó de 27 kN; un mosquetón de exprés llegó a romperse abierto. Usa un <b>tramo corto de cuerda dinámica</b> con mosquetón de rosca.","NORMA",True)
pg(9,"Anillas a distinta altura","altura","Lo habitual: carga la de arriba y la de abajo es respaldo. Si la de abajo es un mosquetón abierto, comprueba que tú y quien asegura <b>clipáis las dos</b>: es fácil que solo quede una en el sistema. La chapa debe apuntar hacia la carga.","PRÁCTICA")
pg(10,"Abandonar a mitad de vía","maillon","Deja un <b>maillon de acero</b> (el de aluminio no vale para reuniones) o un mosquetón de rosca en un punto que hayas revisado, y mejor en dos. Si dudas de la chapa, no te quedes en ella.","PRÁCTICA")
pg(11,"Top-rope: no en la reunión","top","No montes el top-rope pasando la cuerda por la reunión fija: la <b>desgasta</b>. Hazlo en <b>tus cintas, por debajo</b>, y solo el último en bajar lo hace por la fija, recuperando las suyas.")
pg(12,"Antes de bajar","antes","Más de la mitad de los accidentes al bajar a alguien ocurren porque <b>la cuerda se acaba</b> y el extremo se escapa del asegurador. Haz un <b>nudo en el extremo</b> (o átate a él), que el asegurador vigile el final de la cuerda mientras bajas, y confirmad por voz que estás en el anclaje y listo para bajar.","NORMA")
# chuleta
chu=open("../tarjeta.html").read().split("<body>")[1].split("</body>")[0]
pages.append(f'<section class="chu">{chu}</section>')

# portada
cover='<section class="cover"><div class="k">GUÍA GRATIS · @ultimo.pegue</div><h1>¿QUÉ REUNIÓN<br>TENGO ARRIBA?</h1><img src="img/portada.png" style="width:760px;margin:0 auto"><p>12 páginas: lo que mirar antes de fiarte de una reunión, una a una, y una chuleta final para llevar a roca.</p><p class="s">NORMA = fuente certificada (BMC, Petzl, UIAA, AAC) · PRÁCTICA HABITUAL = uso común, sin norma publicada. No sustituye criterio ni formación. v1 · dic 2026</p></section>'
html=f'''<!doctype html><html lang="es"><head><meta charset="utf-8"><style>
@font-face{{font-family:B;src:url(bricolage-grotesque-latin-800-normal.woff2);font-weight:800}}
@font-face{{font-family:F;src:url(figtree-latin-500-normal.woff2);font-weight:500}}
@font-face{{font-family:F;src:url(figtree-latin-700-normal.woff2);font-weight:700}}
@page{{size:1080px 1760px;margin:0}}@page chu{{size:1080px 2400px;margin:0}}section.chu{{page:chu}}
*{{box-sizing:border-box;margin:0}}
body{{font-family:F;color:{DK};background:#F4EFE6}}
section{{width:1080px;height:1760px;padding:56px 56px 40px;page-break-after:always;overflow:hidden;position:relative;background:#F4EFE6}}
section.w{{background:#FFF1F1}}
.num{{font:800 120px/1 B;color:#d6cfc0;position:absolute;right:56px;top:40px}}
h2{{font:800 62px/1.05 B;margin:30px 0 30px;max-width:800px}}
.tag{{display:inline-block;font:700 22px/1 F;padding:7px 12px;border-radius:9px;margin-left:14px;vertical-align:middle}}
.N{{background:#DDF3E5;color:#1D6B3C}}.P{{background:#FFE9C7;color:#8A5200}}
.ref{{font-size:28px;color:#666;margin-top:22px}}.txt{{font-size:40px;line-height:1.3;margin-top:34px}}img{{width:968px;display:block;border-radius:30px}}
.cover h1{{font:800 96px/1 B;margin:40px 0}}
.cover .k{{font:700 28px F;color:#777;letter-spacing:1px;margin-top:40px}}
.cover p{{font-size:38px;line-height:1.3;margin-top:36px}}.cover p.s{{font-size:26px;color:#666}}
{open("../tarjeta.html").read().split("<style>")[1].split("</style>")[0].replace("body{","section.chu{").replace("*{box-sizing:border-box;margin:0}","")}
section.chu{{padding:56px 56px 40px;height:2400px}}
</style></head><body>{cover}{''.join(pages)}</body></html>'''
open("guia.html","w").write(html)

import shutil,os,re
BREVO=re.search(r'SUSCRIPCION = \{ url: "([^"]+)"',open("../../chapaje/plantilla.html").read()).group(1)
W="../../chapaje/reuniones";os.makedirs(W+"/img",exist_ok=True)
for n,t,im,tx,tag,w in WEB: shutil.copy(f"img/{im}.png",f"{W}/img/{im}.png")
shutil.copy("../tarjeta.png",W+"/img/chuleta.png");shutil.copy("guia.pdf",W+"/guia-reuniones.pdf")
cards="".join(f'<article class="{"w" if w else ""}"><div class="n">{n}</div><h2>{t}{"" if not tag else (" <span class=tg>NORMA</span>" if tag=="NORMA" else " <span class=tg p>PRÁCTICA HABITUAL</span>")}</h2><img loading="lazy" src="img/{im}.png" alt="{t}"><p>{tx}</p></article>' for n,t,im,tx,tag,w in WEB)
FU=[("UIAA · «Beware of Quickdraws for Self-Belay» (cinta exprés como línea de vida)","https://www.theuiaa.org/documents/safety/Beware_of_Quickdraws_for_Self-Belay.pdf"),
("UIAA · Anclajes: corrosión y fallos (Safecom, zonas marinas)","https://www.theuiaa.org/documents/safety/Safecom-Report_-Anchors-in-Marine-Areeas.pdf"),
("UIAA · Anchor failures 2024","https://www.theuiaa.org/documents/safety-standards/UIAA_Anchor_Failures_2024.pdf"),
("BMC · Cómo bajar de una vía deportiva","https://www.thebmc.co.uk/how-to-lower-off-from-a-sport-climb"),
("Petzl · Reunión en multi-largo bolteado (redundancia)","https://www.petzl.com/US/en/Sport/Building-a-belay-anchor-and-belaying-on-a-bolted-multi-pitch-route"),
("Petzl · Maillon Speedy (no apto para reuniones de escalada)","https://www.petzl.com/int/fr/sport/produits/maillons-rapides/speedy/SPEEDY_SPO_a2m1r0000030kZFAAY.html"),
("Petzl · How to clean the anchor","https://www.petzl.com/INT/en/Sport/How-to-clean-the-anchor"),
("AAC · Know the Ropes: Lowering","https://publications.americanalpineclub.org/articles/13201212427/Know-the-Ropes-Lowering"),
("AAC · «Mussy Hooks: Be a Pro, Keep it Low» (Delap, 2024)","https://americanalpineclub.org/")]
fu="".join(f'<li><a href="{u}" rel="noopener">{t}</a></li>' for t,u in FU)
html=f"""<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>¿Qué reunión tengo arriba? · guía gratis</title><meta name="description" content="Guía gratis para mirar una reunión antes de fiarte de ella. @ultimo.pegue">
<style>@font-face{{font-family:B;font-weight:800;src:url(bricolage-grotesque-latin-800-normal.woff2)}}@font-face{{font-family:F;font-weight:500;src:url(figtree-latin-500-normal.woff2)}}@font-face{{font-family:F;font-weight:700;src:url(figtree-latin-700-normal.woff2)}}
*{{box-sizing:border-box;margin:0}}body{{font-family:F,system-ui,sans-serif;background:#F4EFE6;color:#1B1B1F;line-height:1.45}}main{{max-width:640px;margin:0 auto;padding:24px 16px 60px}}
h1{{font:800 44px/1 B,Impact,sans-serif;margin:8px 0 12px}}.lead{{font-size:19px;margin-bottom:16px}}
.mail{{background:#1B1B1F;color:#fff;border-radius:20px;padding:22px 18px;margin:18px 0}}.mail h2{{font:800 28px/1.1 B,sans-serif;margin-bottom:10px}}.mail p{{font-size:16px;margin-bottom:12px}}.mail input[type=email]{{width:100%;font:500 18px F;padding:14px;border-radius:12px;border:0;margin-bottom:12px}}.mail .ck{{display:flex;gap:10px;font-size:14px;margin-bottom:14px;align-items:flex-start}}.mail button{{width:100%;background:#E2561A;color:#fff;font:800 20px B,sans-serif;border:0;border-radius:14px;padding:16px;cursor:pointer}}.mail .nt{{font-size:12px;opacity:.8;margin:12px 0 0}}.mail a{{color:#fff}}.b2{{background:#fff;color:#1B1B1F;border:2px solid #1B1B1F;margin-top:-6px}}.btn{{display:block;text-align:center;background:#1B1B1F;color:#fff;font-weight:700;padding:16px;border-radius:14px;text-decoration:none;margin:14px 0 28px;font-size:18px}}
article{{background:#fff;border-radius:20px;padding:16px;margin-bottom:18px;position:relative}}article.w{{background:#FFF1F1}}
article h2{{font:800 26px/1.1 B,sans-serif;margin:4px 40px 12px 0}}.n{{position:absolute;right:16px;top:10px;font:800 34px B;color:#d6cfc0}}
article img{{width:100%;height:auto;border-radius:14px;display:block}}article p{{margin-top:12px;font-size:17px}}.ref{{font-size:14px;color:#666;margin-top:10px}}
.tg{{font:700 11px F;background:#DDF3E5;color:#1D6B3C;padding:3px 7px;border-radius:6px;vertical-align:middle}}.tg[p]{{background:#FFE9C7;color:#8A5200}}
h3{{font:800 24px B;margin:26px 0 10px}}ul{{padding-left:20px;font-size:15px}}li{{margin:6px 0}}a{{color:#1D5FA8}}
.btn.b2{{background:#fff;color:#1B1B1F;border:2px solid #1B1B1F;margin-top:-6px}}footer{{font-size:13px;color:#666;margin-top:28px}}</style></head><body><main>
<div style="font:700 14px F;color:#777;letter-spacing:1px">GUÍA GRATIS · @ultimo.pegue</div><h1>¿QUÉ REUNIÓN TENGO ARRIBA?</h1>
<p class="lead">Lo que miro antes de fiarme de una reunión, una a una. Al final, una chuleta para guardar en el móvil.</p>
<a class="btn" href="guia-reuniones.pdf" download>Descargar PDF (14 págs.)</a><a class="btn b2" href="#suscribir" style="background:#E2561A;color:#fff;border-color:#E2561A">Quiero más guías gratis (email)</a><a class="btn b2" href="img/chuleta.png" download="chuleta-reuniones.png">Descargar chuleta (imagen)</a><button class="btn b2" id="sh" style="width:100%;border:0;font-family:inherit">Compartir</button><script>document.getElementById("sh").onclick=function(){{var d={{title:document.title,url:location.href}};if(navigator.share){{navigator.share(d)}}else{{navigator.clipboard.writeText(location.href);this.textContent="Enlace copiado"}}}}</script>
<p class="lead" style="font-size:16px"><b>NORMA</b> = fuente certificada (BMC, Petzl, UIAA, AAC). <b>PRÁCTICA HABITUAL</b> = uso común, sin norma publicada. No sustituye criterio ni formación.</p>
{cards}
<article><h2>Chuleta para llevar</h2><img src="img/chuleta.png" alt="Chuleta de reuniones"><p>Guarda esta imagen en tu móvil.</p></article>
<form class="mail" id="suscribir" method="post" target="_blank" action="{BREVO}"><h2>¿Quieres más guías como esta?</h2><p>Estoy preparando más recursos gratis para escalar con cabeza (roca, miedo a caer, seguridad con cuerda). Déjame tu email y te aviso cuando salga el siguiente. Sin spam.</p><input type="email" name="EMAIL" required autocomplete="email" placeholder="tu@email.com"><input type="text" name="email_address_check" value="" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true"><input type="hidden" name="locale" value="es"><label class="ck"><input type="checkbox" required> Sí, quiero recibir novedades y recursos gratuitos sobre escalada por email. Puedo darme de baja cuando quiera.</label><button type="submit">Quiero el siguiente recurso</button><p class="nt">Si no te llega el email de confirmación, mira en spam o promociones. <a href="../privacidad.html">Política de privacidad</a></p></form><a class="btn b2" href="../">Haz el test de chapaje</a><h3>Más en el canal</h3><ul><li>«Ninguno se cayó escalando» · 4 accidentes reales en la reunión</li><li>«Reunión de anillas: desatarte sin caerte»</li><li>«Las reuniones que te vas a encontrar»</li><li>«Te están bajando y se acaba la cuerda»</li></ul><h3>Fuentes</h3><ul>{fu}</ul>
<footer>v1 · dic 2026 · Si dudas, no te fíes: baja con tu material o vuelve. Avisa al equipador o a la federación si ves algo mal. · <a href="../impressum.html">Impressum</a> · <a href="../privacidad.html">Privacidad</a></footer></main></body></html>"""
open(W+"/index.html","w").write(html)
for f in ("bricolage-grotesque-latin-800-normal.woff2","figtree-latin-500-normal.woff2","figtree-latin-700-normal.woff2"): shutil.copy(f,W+"/"+f)
