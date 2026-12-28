# E144 · tras alinear-fw.py: ninguna palabra empieza ni acaba dentro de un silencio. python3 videos/escalada/E144/afina.py
import json,re,subprocess
R="public/datos/E144.json"; d=json.load(open(R)); P=d["palabras"]
s=subprocess.run(["ffmpeg","-hide_banner","-i","public/"+d["voz"],"-af","silencedetect=n=-37dB:d=0.12","-f","null","-"],capture_output=True,text=True).stderr
A=[float(x) for x in re.findall(r"silence_start: ([\d.]+)",s)]; B=[float(x) for x in re.findall(r"silence_end: ([\d.]+)",s)]
for i,p in enumerate(P):
    for a,b in zip(A,B):
        tras=i>0 and P[i-1]["w"][-1] in ".,:!?"  # tras una pausa, Whisper pega el principio a la frase anterior
        if (a-.09<=p["start"] or (tras and p["start"]<a)) and p["start"]<b-.01 and p["end"]>b:
            if p["start"]<a: P[i-1]["end"]=round(a,3)
            if b-p["start"]>.03: print(p["w"],round(p["start"]*30),"→",round(b*30))
            p["start"]=round(b,3)
        if p["start"]<a and a<p["end"]<=b+.09: p["end"]=round(a,3)
i=0
for e in d["escenas"]: e["inicio"]=P[i]["start"] if i else 0; i+=len(e["texto"].split())
json.dump(d,open(R,"w"),ensure_ascii=False,indent=2)
