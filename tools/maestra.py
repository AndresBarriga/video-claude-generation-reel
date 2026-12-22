# Construye datos/maestra.csv (una fila por reel): Muse (seguidores reales) + publicados.csv (métricas a ~7 días) + guion (primeras palabras).
# molde_gancho = la `forma` de guion.json (lista cerrada, manual §3) desde el 23-dic-2026.
# Las columnas tema, molde_gancho, f0, titular_f0, cta y las predicciones se rellenan a mano ANTES de ver resultados. Uso: python3 tools/maestra.py
# OJO: regenerar pisa las columnas manuales; si ya hay datos a mano, editar el CSV en lugar de regenerar.
import csv, json, os, re, sys, unicodedata
os.chdir(sys.argv[1] if len(sys.argv) > 1 else ".")
def norm(s): s=unicodedata.normalize('NFKD',s or '').encode('ascii','ignore').decode().lower(); return re.sub(r'[^a-z0-9 ]','',s)[:38].strip()
pub=[r for r in csv.DictReader(open('datos/publicados.csv')) if r['plataforma']=='instagram']
by={}
for r in pub: by.setdefault(r['video'],[]).append(r)
tit={v:norm(rs[0]['titulo']) for v,rs in by.items()}
muse=list(csv.DictReader(open('datos/muse-follows-2026-12-09.csv')))
def f(x):
    try: return float(str(x).replace('%','').replace(',','.'))
    except: return None
def near(rs,h):
    rs=[r for r in rs if f(r['horas'])]
    return min(rs,key=lambda r:abs(f(r['horas'])-h)) if rs else None
def primeras(v):
    p=f'videos/escalada/{v}/guion.json'
    if not os.path.exists(p): return ''
    g=json.load(open(p))
    for e in g.get('escenas',[]):
        t=e.get('texto') or e.get('voz') or ''
        if t: return ' '.join(t.split()[:10])
    fr=g.get('frases')
    if isinstance(fr,list) and fr: x=fr[0] if isinstance(fr[0],str) else fr[0].get('texto','');return ' '.join(x.split()[:10])
    return ''
cols=['video','titulo','publicado','tipo_publicacion','url','duracion_s','primeras_palabras','tema','molde_gancho','f0','titular_f0','cta',
      'vistas_7d','skip_7d','visto_medio_7d','envios_7d','guardados_7d','horas_medicion_7d','guardados_24h',
      'seguidores_real','vistas_muse','seguidores_fecha','edad_h_muse','prediccion_skip','prediccion_seg','notas']
out=[]; usados=set(); sinmatch=[]
from datetime import datetime
for m in muse:
    import math
    n=norm(m['titulo']); v=next((k for k,t in tit.items() if k not in usados and t and (n.startswith(t[:30]) or t.startswith(n[:30]))),None)
    OV={'escalas con alguien que pesa':'E49','decisiones limite 2':'E35B','las 5 fases de todo escalador':'C-5fases (collab)'}
    for k2,id2 in OV.items():
        if n.startswith(k2): v=id2
    if m['tipo']=='trial' and n.startswith('chapas la segunda'): v='E59R'
    if m['tipo']=='trial' and n.startswith('lo que dice un escalador vs') and '9' in m['fecha'][-2:]: v='E3B'
    if not v:
        cands=[]
        for k,rs in by.items():
            if k in usados: continue
            d=rs[0]['subido'][:10]
            if abs((datetime.fromisoformat(d)-datetime.fromisoformat(m['fecha'])).days)<=1:
                last=max(rs,key=lambda r:f(r['horas']) or 0); lv=f(last['vistas']) or 1
                cands.append((abs(math.log(lv/max(f(m['Views']) or 1,1))),k))
        cands.sort()
        if cands and cands[0][0]<0.35: v=cands[0][1]
    r7=near(by.get(v,[]),168) if v in by else None; r24=near(by.get(v,[]),24) if v in by else None
    edad=''
    try: edad=round((datetime(2026,12,9,13)-datetime.fromisoformat(m['fecha'])).total_seconds()/3600)
    except: pass
    row=dict(video=v or '?',titulo=m['titulo'][:70].replace('\n',' '),publicado=(r7 or {}).get('subido',m['fecha']),tipo_publicacion=m['tipo'],url=m['url'],
        duracion_s=(r7 or {}).get('duracion_s',''),primeras_palabras=primeras(v) if v else '',
        vistas_7d=(r7 or {}).get('vistas',''),skip_7d=(r7 or {}).get('skip_pct',''),visto_medio_7d=(r7 or {}).get('visto_medio_s',''),
        envios_7d=(r7 or {}).get('envios',''),guardados_7d=(r7 or {}).get('guardados',''),horas_medicion_7d=(r7 or {}).get('horas',''),
        guardados_24h=(r24 or {}).get('guardados','') if r24 and f(r24['horas']) and f(r24['horas'])<48 else '',
        seguidores_real=m['Follows'] if m['Follows'].isdigit() else '',vistas_muse=m['Views'],seguidores_fecha='2026-12-09',edad_h_muse=edad,
        notas='' if v else 'sin emparejar con publicados.csv')
    if v: usados.add(v)
    else: sinmatch.append(m['titulo'][:50])
    out.append(row)
for v,rs in by.items():
    if v in usados: continue
    r7=near(rs,168); r24=near(rs,24)
    out.append(dict(video=v,titulo=rs[0]['titulo'][:70],publicado=rs[0]['subido'],tipo_publicacion='normal?',duracion_s=r7.get('duracion_s','') if r7 else '',
        primeras_palabras=primeras(v),vistas_7d=r7['vistas'] if r7 else '',skip_7d=r7['skip_pct'] if r7 else '',visto_medio_7d=r7['visto_medio_s'] if r7 else '',
        envios_7d=r7['envios'] if r7 else '',guardados_7d=r7['guardados'] if r7 else '',horas_medicion_7d=r7['horas'] if r7 else '',
        guardados_24h=r24['guardados'] if r24 and f(r24['horas']) and f(r24['horas'])<48 else '',notas='sin dato de Muse (octubre o falta en Muse)'))
out.sort(key=lambda r:r.get('publicado') or '')
w=csv.DictWriter(open('datos/maestra.csv','w',newline=''),fieldnames=cols); w.writeheader()
for r in out: w.writerow({c:r.get(c,'') for c in cols})
print(len(out),'filas;',len(usados),'emparejadas con Muse; sin emparejar:',sinmatch)
