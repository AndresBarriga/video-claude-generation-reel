# E144 · pausas de la voz de Danny: cortas en general y con aire donde hay que entender algo. Uso: python3 pausas.py voz-danny.mp3 salida.wav
import subprocess, sys, numpy as np
SR=44100
x=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",sys.argv[1],"-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True).stdout,np.float32).copy()
# (inicio, fin del silencio en el original, lo que queda)
H=[(1.453,1.969,.22),(2.737,3.248,.24),(4.043,4.623,.30),(6.032,6.627,.28),(7.158,7.497,.26),(9.030,9.599,.56),   # «presa.» | «Es el momento cero»
   (10.695,11.189,.42),(11.886,12.206,.22),(12.817,13.486,.34),(15.948,16.344,.36),(17.966,18.496,.30),(20.235,20.643,.30),
   (22.382,22.848,.36),(25.111,25.500,.34),(27.065,27.617,.45),(28.184,28.525,.68),(30.165,30.506,.28),(32.248,32.607,.30)]
o=[];p=0;n=int(.006*SR);sil=lambda s:np.zeros(int(s*SR),np.float32)
def pon(a):
    a=a.copy(); a[:n]*=np.linspace(0,1,n); a[-n:]*=np.linspace(1,0,n); o.append(a)
for a,b,q in H:
    d=b-a; m=min(q,d); i=a+m*.55; j=b-m*.45; pon(x[p:int(i*SR)]); p=int(j*SR)
    if q>d: o.append(sil(q-d))
pon(x[p:int(34.62*SR)])
y=np.concatenate(o); subprocess.run(["ffmpeg","-y","-v","error","-f","f32le","-ar",str(SR),"-ac","1","-i","-","-af","volume=4.5dB,alimiter=limit=0.92:level=false","-ar",str(SR),sys.argv[2]],input=y.tobytes()); print(len(x)/SR,"→",round(len(y)/SR,2),"s")
