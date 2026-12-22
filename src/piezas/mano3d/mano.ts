// @ts-nocheck
// MANO 3D articulada (malla generic-hand, MIT) + IK que apoya cada dedo en la presa sin atravesarla. La usa Mano3D.tsx.
import * as THREE from 'three';
const V=(a)=>new THREE.Vector3(...a);
const D={index:['index-finger',4],middle:['middle-finger',4],ring:['ring-finger',4],pinky:['pinky-finger',4]};
export class Mano{
 constructor(buf){const dv=new DataView(buf),n=dv.getUint32(12,true),j=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,20,n))),off=20+n+8;
  const acc=(i)=>{const a=j.accessors[i],b=j.bufferViews[a.bufferView],C={5126:Float32Array,5121:Uint8Array,5123:Uint16Array}[a.componentType],c={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16}[a.type];const s=off+(b.byteOffset||0)+(a.byteOffset||0);return new C(buf.slice(s,s+a.count*c*C.BYTES_PER_ELEMENT))};
  const p=j.meshes[0].primitives[0];const P=acc(p.attributes.POSITION),J=acc(p.attributes.JOINTS_0),W=acc(p.attributes.WEIGHTS_0);this.idx=Array.from(acc(p.indices));
  // base: dedos +Y, dorso +Z, pulgar -X, en dm, muñeca en origen
  const w=j.nodes[0].translation,c=(x,y,z)=>new THREE.Vector3((z-.012)*10,-(y-w[1])*10,(x-w[0])*10);
  // soldar vértices duplicados (costuras UV)
  const mapa=new Map(),re=[];this.v=[];this.j=[];this.w=[];
  for(let i=0;i<P.length/3;i++){const k=[0,1,2].map(q=>Math.round(P[3*i+q]*2e5)).join();if(!mapa.has(k)){mapa.set(k,this.v.length);this.v.push(c(P[3*i],P[3*i+1],P[3*i+2]));this.j.push([...J.slice(4*i,4*i+4)]);this.w.push([...W.slice(4*i,4*i+4)])}re.push(mapa.get(k))}
  this.idx=this.idx.map(i=>re[i]);
  {const y0=Math.min(...this.v.map(v=>v.y)),I=[];for(let i=0;i<this.idx.length;i+=3){const t=[0,1,2].map(k=>this.idx[i+k]);if(new Set(t).size<3)continue;if(t.every(k=>this.v[k].y<y0+.16))continue;I.push(...t)}this.idx=I}
  const skin=j.skins[0].joints;this.hueso={};this.nom=skin.map(i=>j.nodes[i].name);skin.forEach(i=>this.hueso[j.nodes[i].name]=c(...j.nodes[i].translation));
 }
 cadena(d){return d==='thumb'?['thumb-metacarpal','thumb-phalanx-proximal','thumb-phalanx-distal','thumb-tip']:['phalanx-proximal','phalanx-intermediate','phalanx-distal','tip'].map(x=>`${d}-finger-${x}`)}
 // q: {index:[mcp,pip,dip,abd], ..., thumb:[flex,opone,mcp,ip]} en grados → matrices por hueso
 fk(q){const M={};this.nom.forEach(n=>M[n]=new THREE.Matrix4());const g=Math.PI/180;
  for(const d of['index','middle','ring','pinky','thumb']){const c=this.cadena(d),b=c.map(n=>this.hueso[n]);let A=new THREE.Matrix4();const a=q[d];
   for(let i=0;i<3;i++){const dir=b[i+1].clone().sub(b[i]).normalize();let R;
    if(d==='thumb'){const n=new THREE.Vector3(.75,.1,.65).normalize();const eje=dir.clone().cross(n).normalize();
      R=new THREE.Matrix4().makeRotationAxis(eje,-[a[0],a[2],a[3]][i]*g*-1);if(i===0)R.premultiply(new THREE.Matrix4().makeRotationAxis(new THREE.Vector3(0,1,0),a[1]*g))}
    else{const eje=new THREE.Vector3(dir.y,-dir.x,0).normalize();R=new THREE.Matrix4().makeRotationAxis(eje,-a[i]*g);if(i===0)R.premultiply(new THREE.Matrix4().makeRotationZ(-(a[3]||0)*g))}
    const T=new THREE.Matrix4().makeTranslation(b[i]).multiply(R).multiply(new THREE.Matrix4().makeTranslation(b[i].clone().negate()));
    A=A.clone().multiply(T);M[c[i]]=A.clone()}
   M[c[3]]=A.clone()}
  return M}
 borde(){const e=new Map();for(let i=0;i<this.idx.length;i+=3)for(let k=0;k<3;k++){const a=this.idx[i+k],b=this.idx[i+(k+1)%3];e.set(a+'_'+b,[a,b])}const sig=new Map();for(const[k,[a,b]]of e)if(!e.has(b+'_'+a))sig.set(b,a);let i0=null;for(const k of sig.keys())if(i0===null||this.v[k].y<this.v[i0].y)i0=k;const L=[i0];let c=sig.get(i0);while(c!==i0&&c!==undefined&&L.length<500){L.push(c);c=sig.get(c)}return L}
 geo(M){const p=new Float32Array(this.v.length*3),t=new THREE.Vector3(),s=new THREE.Vector3();
  this.v.forEach((v,i)=>{s.set(0,0,0);let W=0;for(let k=0;k<4;k++){const w=this.w[i][k];if(!w)continue;t.copy(v).applyMatrix4(M[this.nom[this.j[i][k]]]);s.addScaledVector(t,w);W+=w}s.multiplyScalar(1/W);s.toArray(p,i*3)});
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setIndex(this.idx);g.computeVertexNormals();return g}
}
const RD={index:.085,middle:.088,ring:.082,pinky:.072,thumb:.105};
export function proyecta(f,p,r){p=p.clone();const e=.01;for(let i=0;i<30;i++){const d=f(p.x,p.y,p.z)-r;if(Math.abs(d)<.003)break;const g=new THREE.Vector3(f(p.x+e,p.y,p.z)-f(p.x-e,p.y,p.z),f(p.x,p.y+e,p.z)-f(p.x,p.y-e,p.z),f(p.x,p.y,p.z+e)-f(p.x,p.y,p.z-e)).normalize();p.addScaledVector(g,-d*.7)}return p}
// IK: lleva cada punta a su apoyo sin atravesar la presa
export function apoya(m,q,ap,f,H){
 for(const d of['middle','ring','index','pinky','thumb']){if(!ap[d])continue;const c=m.cadena(d),b=c.map(n=>m.hueso[n]);const[x,y,z,lib]=ap[d];let t=new THREE.Vector3(x,y,z);if(!lib)t=proyecta(f,t,RD[d]*.8);
  if(ap[d][5]==='monta'){const Mi=m.fk(q)['index-finger-phalanx-distal'],a=m.hueso['index-finger-phalanx-distal'],e=m.hueso['index-finger-tip'],y=e.clone().sub(a).normalize(),n=new THREE.Vector3(-.25,0,1);n.addScaledVector(y,-n.dot(y)).normalize();t=a.clone().lerp(e,.55).addScaledVector(n,RD.index+RD.thumb*.9).applyMatrix4(Mi).applyMatrix4(H);t.x+=.17;t.y-=.03;t.z+=.05}
  const pega=ap[d][5]==='pega';const lims=d==='thumb'?[[-35,60],[-60,70],[-10,65],[-15,75]]:[[-15,95],[pega?0:(ap[d][4]||0),pega?55:112],[-12,75],[-16,16]];const pre=d==='thumb'?[10,5,15,15]:[30,45,25,0];
  const coste=(a)=>{q[d]=a;const M=m.fk(q);let C=0,P=null;for(let s=0;s<3;s++){const A=b[s].clone().applyMatrix4(M[c[s]]).applyMatrix4(H),B=b[s+1].clone().applyMatrix4(M[c[s]]).applyMatrix4(H);for(let k=s?.0:.45;k<=1.01;k+=.25){const p=A.clone().lerp(B,k),v=RD[d]*(k>.9&&s===2?.8:1)*(s===0?1.12:1)-f(p.x,p.y,p.z);if(v>0)C+=v*v*90}P=B}
   if(pega){let Pp=null;for(let s=0;s<3;s++){const B=b[s+1].clone().applyMatrix4(M[c[s]]).applyMatrix4(H);C+=(f(B.x,B.y,B.z)-RD[d]*(s===2?.8:1))**2*14}C+=((P.x-x)**2)*4+((P.y-y)**2+(P.z-z)**2)*.4}else C+=P.distanceToSquared(t)*30;if(d!=='thumb')C+=((a[2]-a[1]*.55)/90)**2*.12+(a[3]/16)**2*.02;for(let i=0;i<4;i++)C+=((a[i]-pre[i])/90)**2*.02;return C};
  let mejor=null,mc=1e9;for(const s of[[10,20,10,0],[30,60,30,0],[60,60,30,0],[80,30,10,0],[45,90,40,0]]){let a=s.map((v,i)=>Math.min(lims[i][1],Math.max(lims[i][0],v))),k=coste(a);for(let paso=16;paso>.4;paso*=.6)for(let it=0;it<5;it++)for(let i=0;i<4;i++)for(const g of[-1,1]){const n=a.slice();n[i]=Math.min(lims[i][1],Math.max(lims[i][0],n[i]+g*paso));const kn=coste(n);if(kn<k){k=kn;a=n}}
   if(k<mc){mc=k;mejor=a}}q[d]=mejor;q[d].c=mc}
 return q}

// Dedos que sí entran en un hueco de la presa.
export const ENTRA={agujero:['middle','ring'],mono:['index'],cazo:['index','middle','ring','pinky']};
/** Separa la mano de la presa (hacia el dorso) lo justo para que ningún dedo quede hundido en los pasos intermedios. */
export function saca(m,p,tipo,f,matriz){const fuera=ENTRA[tipo]||[];let pos=p.pos.slice();const M=m.fk(p.q),pts=[];
 for(const d of['index','middle','ring','pinky','thumb']){const c=m.cadena(d),b=c.map(n=>m.hueso[n]);for(let s=0;s<3;s++)for(const k of s?[.35,.7,1]:[0,.35,.7,1]){if(fuera.includes(d)&&(s>0||k>.3))continue;pts.push([b[s].clone().lerp(b[s+1],k).applyMatrix4(M[c[s]]),RD[d]*(s===2&&k===1?.62:.72)])}}
 const n=new THREE.Vector3(0,0,1).transformDirection(matriz(p.pos,p.rot));n.z=Math.max(n.z,.5);n.normalize();
 for(let it=0;it<10;it++){const H=matriz(pos,p.rot);let peor=0;for(const[q,r]of pts){const w=q.clone().applyMatrix4(H);peor=Math.max(peor,r-f(w.x,w.y,w.z))}if(peor<.004)break;pos=pos.map((v,i)=>v+n.getComponent(i)*peor*.9)}
 return{...p,pos}}
