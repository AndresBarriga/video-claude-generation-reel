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

pages=[]
def page(n,title,body,text,tag=None,warn=False,h=900):
    t='' if not tag else f'<span class="tag {"N" if tag=="NORMA" else "P"}">{"NORMA" if tag=="NORMA" else "PRÁCTICA HABITUAL"}</span>'
    pages.append(f'<section class="{"w" if warn else ""}"><div class="num">{n}</div><h2>{title}{t}</h2>{svg(body,h)}<div class="txt">{text}</div></section>')

# 1 TIPO
b=txt(500,70,"ABIERTA · cuernos o mosquetón fijo con cierre",38)
b+=f'<rect x="60" y="100" width="880" height="330" rx="20" fill="#fff" opacity=".6"/>'
b+=cuerno(470,130,1.1)
b+=rope("M120 150 L120 330 Q120 420 250 420 L560 420",26)  # placeholder path below
pages_b=b
# rebuild cleanly
b=txt(500,70,"ABIERTA · cuernos o mosquetón fijo",36)
b+=cuerno(560,110,1.0)
b+=rope("M100 400 L330 400 Q420 400 430 330 L430 230",22)+rope("M430 230 Q470 190 520 200",22)
b+=skull(800,250,1.2)+cross(800,250,95)
b+=txt(800,380,"NUNCA POR ENCIMA",28,RD)
b+=f'<line x1="40" y1="460" x2="960" y2="460" stroke="#b9b09f" stroke-width="4" stroke-dasharray="14 12"/>'
b+=txt(500,520,"CERRADA · anillas + cadena",36)
b+=ring(300,640,64)+ring(700,640,64)+chain(364,640,636,640,5)
b+=carab(440,720,90,140)+txt(485,905,"TÚ",34,GR)
b+=f'<path d="M485 720 Q400 700 330 700" fill="none" stroke="{GR}" stroke-width="12" stroke-dasharray="2 16" stroke-linecap="round"/>'
b+=txt(150,780,"1· te anclas",28,GR,"start")
page(1,"Tipo de reunión",b,"<b>Abierta:</b> pasas la cuerda y te bajan; <b>nunca subas por encima.</b> <b>Cerrada:</b> primero te anclas con línea de vida y mosquetón de seguridad; luego pasas la cuerda por dentro y sale por el otro lado.",None,h=930)

# 2 ESTADO
b=ring(500,330,150,46,RU)
b+=f'<path d="M388 232 Q500 190 612 232" fill="none" stroke="#3A1A0A" stroke-width="30" stroke-linecap="round" stroke-dasharray="40 10 20 10"/>'
b+=''.join(f'<path d="M{400+i*14} 228 l5 -30 M{400+i*14} 228 l-5 -30" stroke="#3A1A0A" stroke-width="3"/>' for i in range(0,15,2))
b+=rope("M180 600 Q500 480 820 600",30)
b+=txt(500,740,"SURCO = FILO",58,RD)+txt(500,800,"óxido o ranura donde apoya la cuerda",30,DK,wt=500)
page(2,"Estado",b,"Un surco o óxido en la anilla es un filo: puede dañar o cortar tu cuerda. Si dudas: <b>baja por tu material y avisa al equipador.</b>",None,h=860)

# 3 DOS PUNTOS
b=txt(250,60,"BIEN",42,GR)+txt(750,60,"MAL",42,RD)
b+=ring(160,260,50,18)+ring(340,260,50,18)+chain(210,260,290,260,2)
b+=rope("M120 700 L120 300 Q120 260 160 260",18)+rope("M340 310 L340 700",18)
b+=check(250,820,48)
b+=f'<rect x="680" y="200" width="140" height="40" rx="10" fill="{ST}"/><circle cx="750" cy="220" r="12" fill="#fff"/>'
b+=f'<path d="M750 240 L750 330 Q750 360 720 360" fill="none" stroke="{RO}" stroke-width="0"/>'
b+=rope("M640 640 L640 300 Q640 240 700 232 L760 232 Q820 240 820 300 L820 640",18)
b+=cross(750,820,48)
b+=txt(750,720,"chapa suelta: filos",28,RD,wt=700)
page(3,"Dos puntos independientes",b,"Baja siempre de <b>dos puntos independientes</b>. Enhebra los dos si no están unidos o el enlace es dudoso. Nunca la cuerda por una chapa suelta (los bordes cortan). Si hay anilla, la anilla.","NORMA",h=900)

# 4 MOSQUETON
b=carab(160,150,160,320)+f'<path d="M240 20 V150 M240 470 V600" stroke="{GR}" stroke-width="16"/><path d="M215 560 L240 610 L265 560Z M215 60 L240 10 L265 60Z" fill="{GR}"/>'
b+=txt(240,690,"EJE MAYOR",36,GR)+txt(240,740,"100 %",52,GR)+check(240,830,40)
b+=f'<g transform="rotate(90 740 310)">{carab(660,150,160,320)}</g>'
b+=f'<path d="M520 310 H640 M960 310 H850" stroke="{RD}" stroke-width="16"/><path d="M580 285 L630 310 L580 335Z M910 285 L860 310 L910 335Z" fill="{RD}"/>'
b+=txt(740,690,"EJE MENOR",36,RD)+txt(740,740,"≈ 35 %",52,RD)+cross(740,830,40)
page(4,"Mosquetón",b,"Cárgalo en el <b>eje mayor, cerrado y bloqueado</b>. De lado solo aguanta alrededor de un 35 %. Con rosca: gírala tras instalarlo para que no se abra por vibración.","NORMA",h=900)

# 5 EXPRES
b=txt(250,60,"NUNCA",42,RD)+txt(750,60,"MEJOR",42,GR)
b+=ring(250,150,40,14)
b+=f'<path d="M230 190 Q200 360 270 520" fill="none" stroke="#fff" stroke-width="40" stroke-linecap="round"/><path d="M230 190 Q200 360 270 520" fill="none" stroke="#c9c9c9" stroke-width="40" stroke-dasharray="4 8" stroke-linecap="round"/>'
b+=txt(250,610,"cinta exprés",34,DK)+cross(250,700,50)
b+=txt(250,790,"18,5 kN nueva",32,RD)+txt(250,835,">27 kN la 2.ª caída",32,RD)
b+=ring(750,150,40,14)+carab(715,200,70,110)
b+=rope("M750 310 Q720 400 760 480",20)+txt(750,610,"cuerda dinámica corta",34,DK)+txt(750,655,"+ mosquetón de rosca",34,DK)+check(750,740,50)
page(5,"Cinta exprés ≠ línea de vida",b,"En ensayos de la UIAA (80 kg, caída factor 2) una cinta nueva soportó 18,5 kN y la segunda caída superó 27 kN; un mosquetón de exprés se rompió abierto. <b>No te ates con una exprés:</b> usa un tramo corto de cuerda dinámica con mosquetón de rosca.","NORMA",warn=True,h=900)

# 6 DISTINTA ALTURA
b=ring(500,150,50,18,ST)+ring(580,430,50,18,ST)+chain(520,190,560,390,2)
b+=rope("M300 600 L300 460 Q300 100 500 120",18)
b+=txt(700,150,"← carga: arriba",30,GR,"start")+txt(700,440,"← respaldo",30,DK,"start",500)
b+=carab(740,540,60,100,ST,False)+cross(770,590,70)
b+=txt(500,740,"Si abajo hay mosquetón ABIERTO:",32,RD)
b+=txt(500,790,"comprueba que clipáis las dos",32,RD)
page(6,"Anillas a distinta altura",b,"Lo habitual es que cargue la de arriba y la de abajo sea respaldo. Si la de abajo es un mosquetón abierto, comprueba que tú y quien asegura clipáis <b>las dos</b>: es fácil que solo quede una en el sistema. La chapa debe apuntar hacia la carga.","PRÁCTICA",h=860)

# 7 ABANDONAR
b=ring(500,290,100,30,"#9aa3aa")
b+=f'<rect x="480" y="168" width="40" height="46" rx="8" fill="#5E666C"/>'
b+=rope("M200 660 L200 330 Q200 190 330 170 L500 170",22)
b+=txt(500,520,"MAILLON DE ACERO",44,GR)+txt(500,575,"no aluminio · en un punto revisado",30,DK,wt=500)+txt(500,630,"mejor en dos",34,GR)
b+=check(500,730,44)
page(7,"Abandonar a mitad de vía",b,"Deja un <b>maillon de acero</b> (el de aluminio no vale para reuniones) o un mosquetón de rosca, en un punto que hayas revisado, y mejor en dos. Y no te quedes en uno si dudas de la chapa.","PRÁCTICA",h=800)

# 8 TOP ROPE
b=ring(380,130,56,20)+ring(620,130,56,20)+chain(436,130,564,130,3)
b+=f'<path d="M380 214 L500 420 M620 214 L500 420" stroke="#9a7a3a" stroke-width="22" stroke-linecap="round"/><path d="M380 214 L500 420 M620 214 L500 420" stroke="#e7c77a" stroke-width="14" stroke-dasharray="3 8" stroke-linecap="round"/>'
b+=carab(465,400,70,110,ST)
b+=rope("M500 480 Q480 600 520 740",22)
b+=txt(120,290,"TUS CINTAS",28,DK,"start")+txt(120,325,"en V",28,DK,"start",500)
b+=txt(500,830,"La reunión fija no toca la cuerda",32,GR)
page(8,"Top-rope: no en la reunión",b,"No montes el top-rope pasando la cuerda por la reunión fija: la desgasta. Hazlo en <b>tus cintas, por debajo</b>, y solo el último en bajar lo hace por la fija (recuperando las tuyas).",None,h=880)

# 9 chuleta
chu=open("../tarjeta.html").read().split("<body>")[1].split("</body>")[0]
pages.append(f'<section class="chu">{chu}</section>')

# portada
cover=f'<section class="cover"><div class="k">GUÍA GRATIS · @ultimo.pegue</div><h1>¿QUÉ REUNIÓN<br>TENGO ARRIBA?</h1>{svg(ring(300,300,110,36,ST)+ring(700,300,110,36,ST)+chain(410,300,590,300,4)+rope("M150 780 L150 330 Q150 200 300 190",30),780)}<p>8 cosas que mirar antes de fiarte, una a una, y una chuleta final para llevar a roca.</p><p class="s">NORMA = fuente certificada (BMC, Petzl, UIAA, AAC) · PRÁCTICA HABITUAL = uso común, sin norma publicada. No sustituye criterio ni formación. v1 · dic 2026</p></section>'
html=f'''<!doctype html><html lang="es"><head><meta charset="utf-8"><style>
@font-face{{font-family:B;src:url(bricolage-grotesque-latin-800-normal.woff2);font-weight:800}}
@font-face{{font-family:F;src:url(figtree-latin-500-normal.woff2);font-weight:500}}
@font-face{{font-family:F;src:url(figtree-latin-700-normal.woff2);font-weight:700}}
@page{{size:1080px 1290px;margin:0}}@page chu{{size:1080px 1991px;margin:0}}section.chu{{page:chu}}
*{{box-sizing:border-box;margin:0}}
body{{font-family:F;color:{DK};background:#F4EFE6}}
section{{width:1080px;height:1290px;padding:56px 56px 40px;page-break-after:always;overflow:hidden;position:relative;background:#F4EFE6}}
section.w{{background:#FFF1F1}}
.num{{font:800 120px/1 B;color:#d6cfc0;position:absolute;right:56px;top:40px}}
h2{{font:800 62px/1.05 B;margin:30px 0 30px;max-width:800px}}
.tag{{display:inline-block;font:700 22px/1 F;padding:7px 12px;border-radius:9px;margin-left:14px;vertical-align:middle}}
.N{{background:#DDF3E5;color:#1D6B3C}}.P{{background:#FFE9C7;color:#8A5200}}
.txt{{font-size:38px;line-height:1.3;margin-top:34px}}
.cover h1{{font:800 96px/1 B;margin:40px 0}}
.cover .k{{font:700 28px F;color:#777;letter-spacing:1px;margin-top:40px}}
.cover p{{font-size:38px;line-height:1.3;margin-top:36px}}.cover p.s{{font-size:26px;color:#666}}
{open("../tarjeta.html").read().split("<style>")[1].split("</style>")[0].replace("body{","section.chu{").replace("*{box-sizing:border-box;margin:0}","")}
section.chu{{padding:56px 56px 40px;height:1991px}}
</style></head><body>{cover}{''.join(pages)}</body></html>'''
open("guia.html","w").write(html)
