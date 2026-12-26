// @ts-nocheck
// Escena 3D de una mano en una presa, pintada con tinta y color plano para que case con el kit. Un solo renderer para todo el vídeo.
import * as THREE from "three";
import { LoopSubdivision } from "three-subdivide";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { Mano, apoya, saca } from "./mano";
import { presa, SITIO, malla, fbm, noise } from "./sdf";
import { ESTADOS, COLOR } from "./estados";

// REMOTION_BORRADOR=1: la mano se pinta a media resolución (sin GPU, ~3× más rápido). El final, siempre completo.
const EB=process.env.REMOTION_BORRADOR?.55:1,W=Math.round(1080*EB),Hh=Math.round(1920*EB);let r,t1,t2,mano;const cache={},poses={};
const E=(x,y,z)=>new THREE.Euler(x*Math.PI/180,y*Math.PI/180,z*Math.PI/180,'YXZ');
let grad;const toon=(c,o={})=>new THREE.MeshToonMaterial({color:c,gradientMap:grad,...o});
export const prepara=async(url)=>{if(mano)return;const b=await(await fetch(url)).arrayBuffer();if(mano)return;
 r=new THREE.WebGLRenderer({antialias:false,preserveDrawingBuffer:true});r.setSize(W,Hh,false);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFShadowMap;r.toneMapping=THREE.NoToneMapping;
 grad=new THREE.DataTexture(new Uint8Array([70,70,70,150,205,245,255,255]),8,1,THREE.RedFormat);grad.magFilter=grad.minFilter=THREE.LinearFilter;grad.needsUpdate=true;
 t1=new THREE.WebGLRenderTarget(W,Hh,{type:THREE.HalfFloatType,samples:4});t2=new THREE.WebGLRenderTarget(W,Hh,{type:THREE.HalfFloatType,depthTexture:new THREE.DepthTexture(W,Hh,THREE.FloatType)});mano=new Mano(b)};
const Q=()=>({index:[0,4,2,0],middle:[0,4,2,0],ring:[0,4,2,0],pinky:[0,4,2,0],thumb:[0,0,0,0]});
const matriz=(p,o)=>new THREE.Matrix4().compose(new THREE.Vector3(...p),new THREE.Quaternion().setFromEuler(E(...o)),new THREE.Vector3(1,1,1));
/** Pose resuelta (dedos apoyados) de un estado; se calcula una vez. */
export const pose=(tipo,roca,est)=>{const k=tipo+roca+est;if(poses[k])return poses[k];const e=ESTADOS[tipo][est],q=Q();Object.assign(q,JSON.parse(JSON.stringify(e.fijo||{})));if(e.ap)apoya(mano,q,e.ap,presa(tipo,roca),matriz(e.pos,e.rot));return poses[k]={q,pos:e.pos,rot:e.rot,brazo:e.brazo||[0,-1,.12]}};
export const separa=(p,tipo,roca)=>saca(mano,p,tipo,presa(tipo,roca),matriz);
const L=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
export const mezcla=(A,B,t)=>{if(t<=0)return A;if(t>=1)return B;const q={};for(const d in A.q)q[d]=L(A.q[d],B.q[d],t);return{q,pos:L(A.pos,B.pos,t),rot:L(A.rot,B.rot,t),brazo:L(A.brazo,B.brazo,t)}};
// brazo: continúa la malla desde el borde abierto de la muñeca
function conBrazo(g,H,dir){const L=mano.borde(),P=Array.from(g.attributes.position.array),I=Array.from(g.index.array);
 const v=L.map(i=>new THREE.Vector3().fromBufferAttribute(g.attributes.position,i));const C=v.reduce((s,x)=>s.add(x),new THREE.Vector3()).multiplyScalar(1/v.length);
 const X=new THREE.Vector3(1,0,0).transformDirection(H),Y0=new THREE.Vector3(0,-1,0).transformDirection(H),Z0=new THREE.Vector3(0,0,1).transformDirection(H),D=new THREE.Vector3(...dir).normalize();
 const loc=v.map(p=>{const d=p.clone().sub(C);return[d.dot(X),d.dot(Z0),d.dot(Y0)]});const c=C.clone();let prev=L;const filas=[],us=[];const N=34,Lg=4.4;
 for(let n=1;n<=N;n++){const s=n/N,t=s*s*.35+s*.65,k=Math.min(1,t*Lg/.55),kk=k*k*(3-2*k);const Y=Y0.clone().lerp(D,kk).normalize(),Z=X.clone().cross(Y).multiplyScalar(-1);if(Z.dot(Z0)<0)Z.negate();const Xp=Y.clone().cross(Z);if(Xp.dot(X)<0)Xp.negate();
  const ant=(n-1)/N,ta=ant*ant*.35+ant*.65;c.addScaledVector(Y,(t-ta)*Lg);const u=t*Lg,b=Math.sin(Math.min(1,u/3.4)*Math.PI*.55);const w=.27+.2*b,h=.2+.23*b,m=Math.min(1,u/.8),mm=m*m*(3-2*m);const fila=[];
  loc.forEach(([x,z,y])=>{const an=Math.atan2(z,x*.75),ex=Math.cos(an)*w,ez=Math.sin(an)*h;const px=x+(ex-x)*mm,pz=z+(ez-z)*mm,py=y*(1-mm);const p=c.clone().addScaledVector(Xp,px).addScaledVector(Z,pz).addScaledVector(Y,py);fila.push(P.length/3);P.push(p.x,p.y,p.z)});
  for(let i=0;i<L.length;i++){const q=(i+1)%L.length;I.push(prev[i],prev[q],fila[i],prev[q],fila[q],fila[i])}prev=fila;filas.push(fila);us.push(u)}
 const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.BufferAttribute(new Float32Array(P),3));o.setIndex(I);
 // manga: desde ~1 dm de la muñeca
 const SP=[],SI=[];let k=0,an=null;for(let n=0;n<filas.length;n++){if(us[n]<.95)continue;const F=filas[n].map(i=>new THREE.Vector3(P[3*i],P[3*i+1],P[3*i+2])),ce=F.reduce((s,x)=>s.add(x),new THREE.Vector3()).multiplyScalar(1/F.length);for(const e of(k===0?[1.02,1.24]:[1.2+.05*Math.sin(us[n]*5)])){const fila=F.map(p=>{const q=ce.clone().addScaledVector(p.clone().sub(ce),e);SP.push(q.x,q.y,q.z);return SP.length/3-1});if(an)for(let i=0;i<fila.length;i++){const q=(i+1)%fila.length;SI.push(an[i],an[q],fila[i],an[q],fila[q],fila[i])}an=fila}k++}
 const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(SP),3));sg.setIndex(SI);sg.computeVertexNormals();
 return [o,sg]}
const hond=(x,y,z,t)=>t==='pared'?Math.max(hond(x-SITIO.cazo[0],y-SITIO.cazo[1],z,'cazo'),hond(x-SITIO.agujero[0],y-SITIO.agujero[1],z,'agujero')):t==='agujero'||t==='mono'?Math.max(0,Math.min(1,(.66-z)/.3))*(Math.hypot(x/(t==='mono'?.2:.32),(y-.03)/(t==='mono'?.19:.28))<1?1:0):t==='cazo'?Math.max(0,Math.min(1,(.1-y)/.45))*(Math.abs(x)<.9&&z<.82&&z>.02&&y>-.6&&Math.hypot(x/.92,(y-.2)/.72,(z-.42)/.42)<1.1?1:0):0;

const geoPresa=(tipo,roca,color=COLOR[tipo])=>{const key=tipo+roca+color;if(cache[key])return cache[key];const f=presa(tipo,roca),c={color,ap:tipo==='pared'?{}:ESTADOS[tipo].agarra.ap};
 const m=tipo==='pared'?malla(f,roca?[-5.2,5.2,-8,7.4,-.7,1.6]:[-4,4,-6.6,5.2,-.3,1.4],.062):malla(f,roca?[-3.6,3.6,-4.8,4.2,-.6,1.6]:[-1.9,1.9,-2,1.6,-.3,1.4],roca?.036:.03);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(m.P,3));g.setAttribute('normal',new THREE.BufferAttribute(m.N,3));g.setIndex(m.T);
 const col=new Float32Array(m.P.length),A=new THREE.Color();const pal={cazo:['#C9C3B6','#A79F92'],regleta:['#C4C3C6','#9C9BA3'],pinza:['#D0C2A6','#A8977B'],agujero:['#CBC6BA','#A39C8F'],mono:['#CBC6BA','#A39C8F'],romo:['#B9C6D6','#8496AB'],canto:['#C4C3C6','#9C9BA3'],pared:['#BFC5CC','#959DA8']}[tipo];const B=new THREE.Color(),K=new THREE.Color('#F7F4EC');const ss=(a,b,t)=>{t=Math.min(1,Math.max(0,(t-a)/(b-a)));return t*t*(3-2*t)};
  for(let i=0;i<m.P.length;i+=3){const x=m.P[i],y=m.P[i+1],z=m.P[i+2];if(roca){const n=tipo==='romo'?fbm(x*.35,y*2.4,z):fbm(x*.55,y*.4,z);A.set(pal[0]).lerp(B.set(pal[1]),.75*ss(-.05,.12,-n))}else if(tipo==='pared'){let mj=9,mt='romo';for(const t in SITIO){const D=Math.hypot(x-SITIO[t][0],(y-SITIO[t][1])*.8);if(D<mj){mj=D;mt=t}}A.set(COLOR[mt])}else A.set(c.color);if(tipo==='canto'&&!roca)A.lerp(B.set('#FFC48A'),ss(-.17,-.13,y-.2*z+.08));
   let k=0;for(const d in c.ap){const a=c.ap[d],w=d==='thumb'?.18:.3;k=Math.max(k,1-Math.hypot(x-a[0],(y-a[1])*1.1,(z-a[2])*.6)/w)}k=k>0?ss(.12,.6,k+.5*fbm(x*5,y*5,z*5)):0;if(roca){const t=ss(-.05,.75,z);A.multiplyScalar(tipo==='romo'?.5+.62*t:.66+.46*t);if(tipo==='romo'&&noise(x*13,y*13,z*13)>.62)A.multiplyScalar(.72)}A.lerp(K,k*(roca?.85:.6));
   const h=hond(x,y,z,tipo);if(h>0)A.multiplyScalar(1-(roca?.8:.62)*h);A.toArray(col,i)}
  g.setAttribute('color',new THREE.BufferAttribute(col,3));return cache[key]=g};
const nor=(d)=>d==='thumb'?new THREE.Vector3(-.55,-.1,.8):new THREE.Vector3(0,0,1);
/** Dibuja el fotograma y devuelve el canvas. p = pose (o null: sin mano). cam: {pos, mira, fov}. */
export const dibuja=({tipo,roca,p,cam:c,giro=0,giroMano=giro,piel='#D9A57C',manga='#C9A23C',presa:cPresa,pared:cPared='#D8D2C4',tuerca='#8E897F'})=>{
 const s=new THREE.Scene(),mg=new THREE.Group(),pr=new THREE.Mesh(geoPresa(tipo,roca,cPresa),toon('#fff',{vertexColors:true}));pr.receiveShadow=pr.castShadow=true;pr.rotation.z=giro*Math.PI/180;mg.rotation.z=giroMano*Math.PI/180;s.add(pr);const torn=new THREE.Group();torn.rotation.z=pr.rotation.z;torn.userData.fuera=1;s.add(torn);const f=presa(tipo,roca);let pared=null;const basura=[];
 if(!roca){pared=new THREE.Mesh(new THREE.PlaneGeometry(24,24),toon(cPared));pared.receiveShadow=true;s.add(pared);
  for(let i=-5;i<6;i++)for(let j=-6;j<7;j++){const e=new THREE.Mesh(new THREE.CircleGeometry(.055,16),new THREE.MeshBasicMaterial({color:tuerca}));e.position.set(i*1.25+(j&1?.62:0)+.2,j*1.1+.3,.006);e.userData.fuera=1;s.add(e)}
  if(tipo!=='pared'){const[bx,by]={cazo:[.72,-.62],regleta:[.72,-.22],pinza:[0,.78],agujero:[.05,.6],mono:[.05,.55],romo:[.62,-.75],canto:[.6,-.36]}[tipo];let bz=1.6;while(f(bx,by,bz)>0&&bz>0)bz-=.005;const N=new THREE.Vector3(f(bx+.01,by,bz)-f(bx-.01,by,bz),f(bx,by+.01,bz)-f(bx,by-.01,bz),f(bx,by,bz+.01)-f(bx,by,bz-.01)).normalize();
  for(const[R,co,o]of[[.13,'#2A2F3A',.012],[.085,'#AEB6C0',.016],[.045,'#1B2029',.02]]){const e=new THREE.Mesh(new THREE.CircleGeometry(R,R<.05?6:28),new THREE.MeshBasicMaterial({color:co}));e.position.set(bx,by,bz).addScaledVector(N,o);e.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),N);torn.add(e)}}}
 if(p){const H=matriz(p.pos,p.rot),M=mano.fk(p.q);let g=mano.geo(M);g.applyMatrix4(H);const[gb,sg]=conBrazo(g,H,p.brazo);g=LoopSubdivision.modify(gb,1,{split:false,uvSmooth:false,preserveEdges:false,flatOnly:false});g=mergeVertices(new THREE.BufferGeometry().setAttribute('position',g.attributes.position),1e-4);g.computeVertexNormals();
  const mm=new THREE.Mesh(g,toon(piel,{side:2})),ms=new THREE.Mesh(sg,toon(manga,{side:2}));ms.userData.id=-1;for(const x of[mm,ms])x.castShadow=x.receiveShadow=true;mg.add(mm,ms);basura.push(g,sg,gb);
  for(const d of['index','middle','ring','pinky','thumb']){const ch=mano.cadena(d);{const a=mano.hueso[ch[2]],b=mano.hueso[ch[3]],y=b.clone().sub(a).normalize(),n=nor(d);n.addScaledVector(y,-n.dot(y)).normalize();const x=y.clone().cross(n),R={index:.075,middle:.078,ring:.072,pinky:.062,thumb:.09}[d],C=a.clone().lerp(b,d==='thumb'?.8:.72).addScaledVector(n,R*.72),e=new THREE.Mesh(new THREE.SphereGeometry(1,16,12),toon('#F2CDB2'));
    e.matrixAutoUpdate=false;e.matrix.copy(H).multiply(M[ch[2]]).multiply(new THREE.Matrix4().makeBasis(x,y,n).setPosition(C)).multiply(new THREE.Matrix4().makeScale(R*.72,R*.95,R*.35));e.userData.id=3;mg.add(e)}
   for(const i of d==='thumb'?[]:[1,2]){if(p.q[d][d==='thumb'?3:i]>24)continue;const a=mano.hueso[ch[i]],b=mano.hueso[ch[i+1]],y=b.clone().sub(a).normalize(),n=nor(d);n.addScaledVector(y,-n.dot(y)).normalize();const x=y.clone().cross(n),R={index:.088,middle:.09,ring:.085,pinky:.074,thumb:.105}[d]*(i===2?.92:1);
    for(const o of i===1?[-.035,.02]:[0]){const pts=[];for(let k=-4;k<=4;k++){const t=k/4*.62;pts.push(a.clone().addScaledVector(y,o+.012*(1-k*k/16)*Math.sign(o||1)).addScaledVector(x,Math.sin(t)*R*1.02).addScaledVector(n,Math.cos(t)*R*1.02))}const e=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),10,.0065,4),new THREE.MeshBasicMaterial({color:'#8F5A38'}));e.matrixAutoUpdate=false;e.matrix.copy(H).multiply(M[ch[i-(o<0?1:0)]]);e.userData.raya=1;mg.add(e)}}}
  s.add(mg)}
 s.add(new THREE.AmbientLight('#c4d0ff',.95));const l=new THREE.DirectionalLight('#fff3e0',2.5);l.position.set(-4.2,6.2,4.6);l.castShadow=true;l.shadow.mapSize.set(2048,2048);Object.assign(l.shadow.camera,tipo==='pared'?{left:-9,right:9,top:9,bottom:-9,near:-8,far:22}:{left:-5,right:5,top:5,bottom:-5,near:.5,far:18});l.shadow.radius=2;l.shadow.bias=-.0006;l.shadow.normalBias=.02;s.add(l);
 const cam=new THREE.PerspectiveCamera(c.fov||30,W/Hh,.1,40);cam.position.set(...c.pos);cam.lookAt(...c.mira);
 s.background=new THREE.Color(roca?'#8C8779':cPared);r.setRenderTarget(t1);r.render(s,cam);
 const mat=id=>new THREE.ShaderMaterial({side:2,uniforms:{id:{value:id}},vertexShader:'varying vec3 n;void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 n;uniform float id;void main(){gl_FragColor=vec4(normalize(n),id);}'});
 const cm=[];const pon=(e,id)=>{e.material.dispose();e.material=mat(id);cm.push(e.material)};pon(pr,1);if(pared)pon(pared,0);s.children.forEach(e=>{if(e.userData.fuera)e.visible=false});mg.children.forEach(e=>{if(e.userData.raya)e.visible=false;else pon(e,e.userData.id||2)});
 s.background=null;r.setClearColor(0,0);r.setRenderTarget(t2);r.clear();r.render(s,cam);
 const qs=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({uniforms:{a:{value:t1.texture},b:{value:t2.texture},d:{value:t2.depthTexture},px:{value:new THREE.Vector2(1/W,1/Hh)},roca:{value:roca?1:0}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`varying vec2 u;uniform sampler2D a,b,d;uniform vec2 px;uniform float roca;float Z(vec2 p){float z=texture2D(d,p).r*2.-1.;return 2.*.1*40./(40.1-z*39.9);}
 void main(){vec3 c=texture2D(a,u).rgb;float e=0.,fino=0.;vec4 n0=texture2D(b,u);float z0=Z(u);
 for(int i=0;i<16;i++){float t=float(i)*.3927;vec2 o=vec2(cos(t),sin(t));vec4 n=texture2D(b,u+o*px*${(3.6*EB).toFixed(2)});float z=Z(u+o*px*${(3.6*EB).toFixed(2)});
  if(abs(n.a-n0.a)>.5&&max(n.a,n0.a)<2.5)e+=1.;if(max(n.a,n0.a)>2.5&&abs(n.a-n0.a)>.5)fino+=.5;
  if(abs(z-z0)>.13)e+=1.;
  vec4 m=texture2D(b,u+o*px*${Math.max(1.2,2*EB).toFixed(2)});if(n0.a>1.5&&m.a>1.5&&dot(m.xyz,n0.xyz)<.55)fino+=1.;if(n0.a<1.5&&m.a<1.5&&dot(m.xyz,n0.xyz)<.45)fino+=.8;}
 float k=clamp(smoothstep(1.5,5.,e)+.65*smoothstep(1.5,5.,fino),0.,1.);c=mix(c,vec3(.006,.012,.03),k);gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}));

 const s2=new THREE.Scene();s2.add(qs);r.setRenderTarget(null);r.render(s2,new THREE.Camera());
 basura.forEach(g=>g.dispose());mg.children.forEach(e=>e.geometry.dispose());qs.material.dispose();qs.geometry.dispose();cm.forEach(x=>x.dispose());l.shadow.map&&l.shadow.map.dispose();
 return r.domElement};
