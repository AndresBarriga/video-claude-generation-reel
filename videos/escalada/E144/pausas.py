# E144 · une los dos audios de Danny (28-dic) y ajusta las pausas: cortas en general y con aire donde hay que entender algo.
# Uso: python3 pausas.py salida.wav   (lee voz-danny.mp3 y voz-danny-2.mp3 de esta carpeta)
import os, subprocess, sys, numpy as np
SR=44100; D=os.path.dirname(os.path.abspath(__file__))
lee=lambda f,g: np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",os.path.join(D,f),"-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True).stdout,np.float32).copy()*10**(g/20)
A,B=lee("voz-danny.mp3",0),lee("voz-danny-2.mp3",-1.1)  # el segundo suena 1,1 dB más fuerte
# (audio, inicio y fin de lo que se dice, pausa después)
S=[(A,0,1.453,.22),(A,1.969,2.737,.24),(A,3.248,4.043,.30),(A,4.623,6.032,.28),(A,6.627,7.158,.26),(A,7.497,9.030,.56),   # «presa.» | «Es el momento cero»
   (A,9.599,10.695,.42),(A,11.189,11.886,.22),(A,12.206,12.817,.34),(A,13.486,15.948,.36),(A,16.344,17.966,.30),(A,18.496,20.235,.30),
   (A,20.643,22.382,.36),(A,22.848,25.111,.34),(A,25.500,27.065,.34),
   (B,0,2.099,.24),(B,2.539,3.272,.20),(B,3.566,4.087,.46),          # Lo midieron en cincuenta y siete saltos. Los que salieron, todos así.
   (A,27.617,28.184,.34),                                            # Ahora él.
   (B,4.716,5.719,.20),(B,6.007,7.412,.36),(B,7.854,8.646,.46),(B,9.167,10.702,.50),  # Imagina otra presa… al pasar.
   (A,32.607,34.62,0)]                                               # Y mándaselo a quien siempre la roza.
n=int(.006*SR); o=[]
for i,(x,a,b,q) in enumerate(S):
    # se deja hasta 60 ms del silencio original a cada lado, para no comerse ataques ni finales
    a2=a if i==0 else a-min(.05,S[i-1][3]*.4); b2=b+min(.07,q*.5) if q else b
    s=x[max(0,int(a2*SR)):int(b2*SR)].copy(); s[:n]*=np.linspace(0,1,n); s[-n:]*=np.linspace(1,0,n); o.append(s)
    if q: o.append(np.zeros(max(0,int((q-(b2-b)-min(.05,q*.4))*SR)),np.float32))
y=np.concatenate(o); subprocess.run(["ffmpeg","-y","-v","error","-f","f32le","-ar",str(SR),"-ac","1","-i","-","-af","volume=4.5dB,alimiter=limit=0.92:level=false","-ar",str(SR),sys.argv[1]],input=y.tobytes()); print(round(len(y)/SR,2),"s")
