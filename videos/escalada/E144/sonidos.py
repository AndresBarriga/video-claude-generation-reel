# E144 · sonidos propios del salto (síntesis; sin muestras de nadie). python3 videos/escalada/E144/sonidos.py
import numpy as np, wave, os
SR=44100; D=os.path.join(os.path.dirname(os.path.abspath(__file__)),"sonido"); rng=np.random.default_rng(7)
def w(n,x,p=.9):
    x=x/np.max(np.abs(x))*p; f=wave.open(f"{D}/{n}.wav","wb"); f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((x*32767).astype("<i2").tobytes()); f.close()
t=lambda s: np.arange(int(SR*s))/SR
def banda(x,fc,q=1.2):  # filtro de estado variable con frecuencia que cambia
    fc=np.broadcast_to(fc,x.shape); lo=bp=0.; o=np.empty_like(x)
    for i in range(len(x)):
        g=2*np.sin(np.pi*min(fc[i],SR/7)/SR); lo+=g*bp; hi=x[i]-lo-bp/q; bp+=g*hi; o[i]=bp
    return o
# freno: aire y tono que bajan como baja la velocidad (lineal hasta 0)
T=t(1.87); v=1-T/1.87; ph=2*np.pi*np.cumsum(70+330*v)/SR
w("freno",banda(rng.normal(size=len(T)),180+2600*v,1.4)*v**.8*.9+.22*np.sin(ph)*v**.7+.08*np.sin(2*ph)*v,.8)
# cero: golpe grave y un zumbido finísimo que se queda flotando
T=t(3.2); g=np.sin(2*np.pi*np.cumsum(38+60*np.exp(-T*14))/SR)*np.exp(-T*2.6)
b=sum(a*np.sin(2*np.pi*f*T+p)*(1-np.exp(-T*3)) for f,a,p in[(1244.5,.05,0),(1248,.05,1),(1864.7,.025,2),(2489,.012,.5)])*np.exp(-T*.55)
c=banda(rng.normal(size=len(T)),900,.8)*np.exp(-T*22)*.5; f=np.minimum(1,(3.2-T)/.25); w("cero",(g+b+c)*f,.95)
# aire: vuelve el tiempo, caída
T=t(.75); k=T/.75; w("caeaire",banda(rng.normal(size=len(T)),300+2400*k**1.5,1.1)*np.sin(np.pi*np.minimum(1,k*1.04))**1.3,.8)
# palma: la mano contra la presa
T=t(.28); w("palma",banda(rng.normal(size=len(T)),1500,.9)*np.exp(-T*48)+.8*np.sin(2*np.pi*165*T)*np.exp(-T*36)+.35*banda(rng.normal(size=len(T)),4200,.7)*np.exp(-T*20),.95)
# yemas: dedos que se arrastran
T=t(1.7); k=T/1.7; w("yemas",banda(rng.normal(size=len(T)),2100-900*k,2.6)*(.25+.75*k)*(1+.5*np.sin(2*np.pi*(17+10*k)*T))*np.minimum(1,(1.7-T)/.08),.6)
# rebobina
T=t(.62); ph=2*np.pi*np.cumsum(500+900*(T/.62)+260*np.sin(2*np.pi*23*T))/SR; w("rebobina",(np.sign(np.sin(ph))*.16+banda(rng.normal(size=len(T)),2600,1.5)*.4*(.6+.4*np.sin(2*np.pi*23*T)))*np.minimum(1,(.62-T)/.05),.55)
# impulso: ella sube, tono que sube sin llegar a pararse
T=t(1.3); k=T/1.3; ph=2*np.pi*np.cumsum(150+300*k)/SR; w("impulso",(banda(rng.normal(size=len(T)),500+1500*k,1.3)*.7+.25*np.sin(ph))*np.minimum(1,T/.08)*np.minimum(1,(1.3-T)/.3),.75)
# bien: dos notas cortas
T=t(.55); w("bien",sum(np.sin(2*np.pi*f*T)*np.exp(-np.maximum(0,T-d)*9)*(T>=d) for f,d in[(784,0),(1174.7,.09),(2349.3,.09)]),.6)
# tic: cronómetro
T=t(.05); w("tic",np.sin(2*np.pi*2600*T)*np.exp(-T*130)+.5*rng.normal(size=len(T))*np.exp(-T*260),.6)
