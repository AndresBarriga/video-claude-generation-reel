// @ts-nocheck
// Presas como campos de distancia (dm): la misma forma en el roco (atornillada) y en roca (fundida con la pared).
// SDF de presas (dm). Pared z=0, hacia la cámara +z.
export const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25};
const smax=(a,b,k)=>-smin(-a,-b,k);
const ell=(x,y,z,a,b,c)=>{const k0=Math.hypot(x/a,y/b,z/c),k1=Math.hypot(x/(a*a),y/(b*b),z/(c*c));return k1<1e-6?-Math.min(a,b,c):k0*(k0-1)/k1};
const rbox=(x,y,z,a,b,c,r)=>{const X=Math.abs(x)-a+r,Y=Math.abs(y)-b+r,Z=Math.abs(z)-c+r;return Math.hypot(Math.max(X,0),Math.max(Y,0),Math.max(Z,0))+Math.min(Math.max(X,Y,Z),0)-r};
const h3=(x,y,z)=>{let n=Math.imul(x,374761393)+Math.imul(y,668265263)+Math.imul(z,1274126177);n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967295};
export const noise=(x,y,z)=>{const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z);let u=x-i,v=y-j,w=z-k;u=u*u*(3-2*u);v=v*v*(3-2*v);w=w*w*(3-2*w);const L=(a,b,t)=>a+(b-a)*t;
 return L(L(L(h3(i,j,k),h3(i+1,j,k),u),L(h3(i,j+1,k),h3(i+1,j+1,k),u),v),L(L(h3(i,j,k+1),h3(i+1,j,k+1),u),L(h3(i,j+1,k+1),h3(i+1,j+1,k+1),u),v),w)*2-1};
export const fbm=(x,y,z)=>noise(x,y,z)*.55+noise(x*2.1+7,y*2.1,z*2.1)*.28+noise(x*4.3,y*4.3+3,z*4.3)*.15;
// facetas de roca (Voronoi barato)
const cel=(x,y,z)=>{const i=Math.floor(x),j=Math.floor(y);let m=9,m2=9;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const px=i+a+h3(i+a,j+b,1),py=j+b+h3(i+a,j+b,2);const d=Math.hypot(px-x,py-y);if(d<m){m2=m;m=d}else if(d<m2)m2=d}return m2-m};
const forma={
 cazo:(x,y,z,r)=>{let d=ell(x,y+.5,z,1.3,.85,1.05);return d},
 regleta:(x,y,z,r)=>{if(!r)return rbox(x,y+.2+.03*x*x,z-.05,1.0,.2,.42,.09);const q=Math.max(0,Math.abs(x)-.75);return rbox(x,y+.24+.05*q*noise(x*1.3,2,5)-.06*q*(x>0?1:-.6)+.03*noise(x*3,y*2,z*3),z-.02+.10*q+.07*q*noise(x*2,7,1),3.4,.24,.45,.06)*.85},
 pinza:(x,y,z,r)=>{const w=.27+.06*Math.cos(y*2.2)+(r?.05*Math.sin(y*3.1+1):.10*y*y*.6);return rbox(x-(r?.06*Math.sin(y*1.7):0),y,z-.1,w,r?4:1.15,.85,.2)},
 agujero:(x,y,z,r)=>ell(x,y,z,1.05,.95,.75),
 mono:(x,y,z,r)=>ell(x,y,z,.95,.85,.7),
 romo:(x,y,z,r)=>ell(x,y+.75,z,r?1.6:1.3,1.12,1.05),
 // canto arriba, algo metido hacia la pared; frente y lados en rampa
 canto:(x,y,z)=>{const k=.12,top=(y-.02-.2*z)*.98,frente=(z-.56-.42*(y-.1))*.92,lado=(Math.abs(x)-1.16+.62*z+.42*Math.max(0,-y-.1))*.8;return smax(smax(top,frente,k),smax(lado,(-y-1.2+.62*z)*.85,k),k)}};
const hueco={
 cazo:(x,y,z)=>ell(x,y-.2,z-.42,.92,.72,.42),
 mono:(x,y,z)=>ell(x,y-.05,z-.35,.165,.15,.7),
 agujero:(x,y,z)=>{const t=(z-.72)*.35;return Math.max(ell(x,y-.05-t,(z-.35),.25,.2,.75),-9)}};
// PARED con las cinco presas (plano general): posición de cada una
export const SITIO={cazo:[-1.7,3.6],regleta:[1.5,2.4],pinza:[-1.9,-.6],agujero:[1.6,-1.2],romo:[-.3,-4.2]};
const paredEntera=(roca)=>(x,y,z)=>{const g=Math.min(cel(x*.33+5.3+.35*noise(x*.7,y*.7,2),y*.26+2.1,0),.06)/.06,sup=.22*fbm(x*.4+3,y*.4,1)+.05*fbm(x*2,y*2,4)+.08*g-.08;let d=roca?z-sup-.05:9;
 for(const t in SITIO){const[a,b]=SITIO[t],X=x-a,Y=y-b;if(Math.abs(X)>2.4||Math.abs(Y)>2.6)continue;const f=t==='pinza'?forma[t](X,Y,z,false):forma[t](X,Y,z,roca&&t==='romo');d=roca?smin(d,f-(t==='romo'?0:.02*fbm(x*3,y*3,z*3)),t==='agujero'?.8:t==='romo'?.2:.3):Math.min(d,f)}
 for(const t of['cazo','agujero']){const[a,b]=SITIO[t];d=smax(d,-hueco[t](x-a,y-b,z),.09)}return d};
export const presa=(tipo,roca)=>tipo==='pared'?paredEntera(roca):(x,y,z)=>{
 let s=forma[tipo](x,y,z,roca),d;
 if(roca){
  const wx=.35*noise(x*1.1,y*1.1,2),wy=.35*noise(x*1.1,y*1.1,9);const g=Math.min(cel(x*.5+5.3+wx,y*.36+2.1+wy,0),.07)/.07;const sup=.16*fbm(x*.7+3,y*.7,1)+.06*fbm(x*2.6,y*2.6,4)+(tipo==='romo'?.02*noise(x*5,y*5,3):.065*g)-.04;
  if(tipo==='regleta'){const q=Math.min(1,Math.max(0,(y+.12)/.22));z+=.34*q*q*(3-2*q)}
  const pared=z-sup-((tipo==='agujero'||tipo==='mono')?.38:.05);
  const k={cazo:.5,regleta:.16,pinza:.14,agujero:1.0,mono:1.0,romo:.16}[tipo];
  d=smin(pared,s-.02*fbm(x*3,y*3,z*3),k);
 }else d=smin(s,z,.02);
 if(!roca) d=s;
 if(hueco[tipo]) d=smax(d,-hueco[tipo](x,y,z),.09);
 if(roca&&tipo==='agujero'){d=smax(d,-ell(x+1.35,y-1.0,z-.45,.2,.17,.4),.08);d=smax(d,-ell(x-1.3,y+.9,z-.45,.13,.12,.35),.06);d=smax(d,-ell(x-1.1,y-1.2,z-.4,.26,.2,.35),.08)}
 return d};
// surface nets
export function malla(f,b,h){const [x0,x1,y0,y1,z0,z1]=b,nx=Math.ceil((x1-x0)/h)+1,ny=Math.ceil((y1-y0)/h)+1,nz=Math.ceil((z1-z0)/h)+1;
 const v=new Float32Array(nx*ny*nz),I=(i,j,k)=>i+nx*(j+ny*k);
 for(let k=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)v[I(i,j,k)]=f(x0+i*h,y0+j*h,z0+k*h);
 const id=new Int32Array(nx*ny*nz).fill(-1),P=[],T=[];
 for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){let n=0,sx=0,sy=0,sz=0,m=0;
  for(let c=0;c<8;c++)if(v[I(i+(c&1),j+(c>>1&1),k+(c>>2))]<0)m|=1<<c;if(!m||m===255)continue;
  for(let a=0;a<8;a++)for(let q=0;q<3;q++){if(a>>q&1)continue;const c=a|1<<q;if((m>>a&1)===(m>>c&1))continue;const va=v[I(i+(a&1),j+(a>>1&1),k+(a>>2))],vc=v[I(i+(c&1),j+(c>>1&1),k+(c>>2))],t=va/(va-vc);sx+=(a&1)+(q===0?t:0);sy+=(a>>1&1)+(q===1?t:0);sz+=(a>>2)+(q===2?t:0);n++}
  id[I(i,j,k)]=P.length/3;P.push(x0+(i+sx/n)*h,y0+(j+sy/n)*h,z0+(k+sz/n)*h)}
 const Q=(a,b,c,d,s)=>{if(a<0||b<0||c<0||d<0)return;s?T.push(a,b,c,a,c,d):T.push(a,c,b,a,d,c)};
 for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const s=v[I(i,j,k)]<0;
  if(s!==(v[I(i+1,j,k)]<0))Q(id[I(i,j-1,k-1)],id[I(i,j,k-1)],id[I(i,j,k)],id[I(i,j-1,k)],s);
  if(s!==(v[I(i,j+1,k)]<0))Q(id[I(i-1,j,k-1)],id[I(i-1,j,k)],id[I(i,j,k)],id[I(i,j,k-1)],s);
  if(s!==(v[I(i,j,k+1)]<0))Q(id[I(i-1,j-1,k)],id[I(i,j-1,k)],id[I(i,j,k)],id[I(i-1,j,k)],s)}
 const N=new Float32Array(P.length),e=.012;for(let i=0;i<P.length;i+=3){const x=P[i],y=P[i+1],z=P[i+2];let a=f(x+e,y,z)-f(x-e,y,z),b=f(x,y+e,z)-f(x,y-e,z),c=f(x,y,z+e)-f(x,y,z-e);const l=Math.hypot(a,b,c)||1;N[i]=a/l;N[i+1]=b/l;N[i+2]=c/l}
 return{P:new Float32Array(P),N,T}}
