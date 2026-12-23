// @ts-nocheck
// E137 · motor 3D de los primeros planos: sombreado plano + tinta, cuerda trenzada, mano articulada y foco («mira esta mano»). Unidades: dm.
// Vista de lado (la de los manuales de Petzl y Mammut): quien asegura a la izquierda, la pared a la derecha (+x), +z hacia el espectador.
import * as THREE from "three";
import { LoopSubdivision } from "three-subdivide";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { Mano } from "../../piezas/mano3d/mano";
export const W = 1080, H = 1920, G = Math.PI / 180, V = (a) => new THREE.Vector3(...a), L = (a, b, t) => a + (b - a) * t;
export const ss = (a, b, t) => { t = Math.min(1, Math.max(0, (t - a) / (b - a))); return t * t * (3 - 2 * t); };
export const PIEL = "#C99068", MANGA = "#3F7F86", ID = { freno: 2, guia: 6, aparato: 20, mosq: 23, cuerda: 26, cuerpo: 40 };
let r, t1, t2, grad, mano, listo;
export const prepara = (url) => listo ??= (async () => {
  const b = await (await fetch(url)).arrayBuffer();
  r = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, alpha: true, premultipliedAlpha: false }); r.setSize(W, H, false); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.NoToneMapping;
  grad = new THREE.DataTexture(new Uint8Array([70, 70, 70, 150, 205, 245, 255, 255]), 8, 1, THREE.RedFormat); grad.magFilter = grad.minFilter = THREE.LinearFilter; grad.needsUpdate = true;
  t1 = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4 }); t2 = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, magFilter: THREE.NearestFilter, minFilter: THREE.NearestFilter, depthTexture: new THREE.DepthTexture(W, H, THREE.FloatType) });
  mano = new Mano(b); if (globalThis.DEP) for (const y of [0, .1, .2, .3, .4]) { const v = mano.v.filter((v) => Math.abs(v.y - y) < .06); console.error('muñeca', y, v.length, ['x', 'z'].map((k) => [Math.min(...v.map((q) => q[k])).toFixed(2), Math.max(...v.map((q) => q[k])).toFixed(2)].join('..')).join('  ')); }
})();
export const toon = (c, o = {}) => new THREE.MeshToonMaterial({ color: c, gradientMap: grad, side: 2, ...o });
export const malla = (geo, c, id) => { const m = new THREE.Mesh(geo, toon(c)); m.userData.id = id; return m; };
export const RC = 0.062; // radio de la cuerda (algo más gruesa que una de 9,8 mm, para que se lea en el móvil)
/** Cuerda trenzada; `pts` va del escalador al suelo y `fase` (dm) la hace correr hacia el escalador. */
export const cuerda = (pts, fase = 0) => {
  const c = new THREE.CatmullRomCurve3(pts.map(V), false, "centripetal"), l = c.getLength(), n = Math.min(1700, Math.round(l * 70)), g = new THREE.TubeGeometry(c, n, RC, 36), u = g.attributes.uv, C = [], a = new THREE.Color("#FF6A1F"), b = new THREE.Color("#B8400C"), k = new THREE.Color("#22304A"), mod = (x) => ((x % 1) + 1) % 1;
  for (let i = 0; i < u.count; i++) { const s = u.getX(i) * l + fase, t = u.getY(i), q = mod(s * 3.2 + t) < 0.2 ? k : mod(s * 3.2 - t) < 0.2 ? b : a; C.push(q.r, q.g, q.b); }
  g.setAttribute("color", new THREE.BufferAttribute(new Float32Array(C), 3)); const m = new THREE.Mesh(g, toon("#fff", { vertexColors: true })); m.userData.id = ID.cuerda; return m;
};
export const tubo = (pts, q, c, id, cerrado = false, n = 90) => malla(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(V), cerrado, "centripetal"), n, q, 16, cerrado), c, id);
/** Placa recortada (contorno cerrado y suave, con huecos), de z0 a z0 + grueso. */
export const placa = (pts, z0, grueso, c, id, huecos = [], bis = 0.02) => {
  const cur = (p) => new THREE.CatmullRomCurve3(p.map(([x, y]) => new THREE.Vector3(x, y, 0)), true, "centripetal").getPoints(p.length * 8).map((v) => new THREE.Vector2(v.x, v.y));
  const s = new THREE.Shape(cur(pts)); huecos.forEach((h) => s.holes.push(new THREE.Path(cur(h)))); const m = malla(new THREE.ExtrudeGeometry(s, { depth: grueso, bevelEnabled: true, bevelSize: bis, bevelThickness: bis, bevelSegments: 2 }), c, id); m.position.z = z0; return m;
};
const uña = (d) => d === "thumb" ? new THREE.Vector3(-0.55, -0.1, 0.8) : new THREE.Vector3(0, 0, 1);
/** Puño alrededor de una cuerda: k 0 = floja (dedos abiertos, sin apretar) · 1 = cerrada. */
export const puno = (k, pulgar) => { const a = (x, y, z, s) => [L(x, 74, k), L(y, 100, k), L(z, 58, k), s]; return { index: a(40, 38, 20, -3), middle: a(43, 42, 22, 0), ring: a(46, 45, 24, 2), pinky: a(49, 48, 26, 4), thumb: pulgar ?? [L(5, 26, k), L(0, 34, k), L(8, 30, k), L(6, 34, k)] }; };
/** Ángulos del pulgar para que la yema llegue a `t` (en el marco de la mano). */
const pulgarA = (q, t) => { const c = mano.cadena("thumb"), lim = [[-40, 60], [-60, 70], [-10, 60], [-25, 60]], coste = (a) => { const M = mano.fk({ ...q, thumb: a }), y = mano.hueso[c[3]].clone().applyMatrix4(M[c[2]]); return y.distanceToSquared(t) * 40 + a.reduce((s, v) => s + (v / 90) ** 2, 0) * 0.03; }; let a = [0, 0, 5, 5], k = coste(a);
  for (let d = 16; d > 0.5; d *= 0.6) for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) for (const g of [-1, 1]) { const n = a.slice(); n[j] = Math.min(lim[j][1], Math.max(lim[j][0], n[j] + g * d)); const kn = coste(n); if (kn < k) { k = kn; a = n; } } if (globalThis.DEP) console.error('pulgar', a.map((v) => v.toFixed(0)).join(), Math.sqrt(k / 40).toFixed(3), t.toArray().map((v) => v.toFixed(2)).join()); return a; };
/** Mano con antebrazo y manga. Base: dedos +Y, dorso +Z, pulgar −X (derecha). `izq` = la izquierda (reflejada en z). pos = muñeca. */
export const ponMano = (g, { q, pos, rot, izq, codo, pulgar, piel = PIEL, manga = MANGA }) => {
  const M4 = new THREE.Matrix4().compose(V(pos), new THREE.Quaternion().setFromEuler(new THREE.Euler(rot[0] * G, rot[1] * G, rot[2] * G, "ZYX")), new THREE.Vector3(1, 1, 1)); if (izq) M4.premultiply(new THREE.Matrix4().makeScale(1, 1, -1)); 
  if (pulgar) q = { ...q, thumb: pulgarA(q, V(pulgar).applyMatrix4(M4.clone().invert())) };
  const M = mano.fk(q); let m = mano.geo(M); m.applyMatrix4(M4); m = LoopSubdivision.modify(m, 1, { split: false, uvSmooth: false, preserveEdges: false, flatOnly: false }); m = mergeVertices(new THREE.BufferGeometry().setAttribute("position", m.attributes.position), 1e-4);
  if (izq) { const I = m.index.array; for (let i = 0; i < I.length; i += 3) { const t = I[i]; I[i] = I[i + 1]; I[i + 1] = t; } } m.computeVertexNormals();
  const id = izq ? ID.guia : ID.freno; g.add(malla(m, piel, id));
  const w = new THREE.Vector3(0, 0.16, 0).applyMatrix4(M4), w2 = new THREE.Vector3(0, -0.6, 0).applyMatrix4(M4), e = V(codo), cu = new THREE.CatmullRomCurve3([w, w2, w2.clone().lerp(e, 0.5), e]), dz = new THREE.Vector3(0, 0, 1).transformDirection(M4), br = new THREE.TubeGeometry(cu, 40, 1, 28), P = br.attributes.position;
  for (let i = 0; i <= 40; i++) { const c = cu.getPointAt(i / 40), t = i / 40, af = 0.76 + 0.24 * ss(-0.02, 0.09, t), rx = (0.325 + 0.135 * ss(0.05, 0.6, t)) * af, rz = (0.235 + 0.185 * ss(0.05, 0.6, t)) * af; for (let j = 0; j < 29; j++) { const n = i * 29 + j, d = new THREE.Vector3().fromBufferAttribute(P, n).sub(c), k = d.dot(dz); d.addScaledVector(dz, -k).multiplyScalar(rx).addScaledVector(dz, k * rz).add(c); P.setXYZ(n, d.x, d.y, d.z); } } br.computeVertexNormals(); g.add(malla(br, piel, id));
  const c2 = new THREE.CatmullRomCurve3([0.42, 0.6, 0.8, 1].map((t) => cu.getPointAt(t))); g.add(malla(new THREE.TubeGeometry(c2, 24, 0.5, 28), manga, id + 1)); const pu = c2.getPointAt(0), tg = c2.getTangentAt(0), aro = malla(new THREE.TorusGeometry(0.47, 0.075, 12, 30), manga, id + 1); aro.position.copy(pu); aro.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), tg); g.add(aro);
  for (const f of ["index", "middle", "ring", "pinky", "thumb"]) { const ch = mano.cadena(f), A = mano.hueso[ch[2]], B = mano.hueso[ch[3]], y = B.clone().sub(A).normalize(), n = uña(f); n.addScaledVector(y, -n.dot(y)).normalize(); const x = y.clone().cross(n), R = { index: 0.075, middle: 0.078, ring: 0.072, pinky: 0.062, thumb: 0.09 }[f], C = A.clone().lerp(B, f === "thumb" ? 0.8 : 0.72).addScaledVector(n, R * 0.72), u = malla(new THREE.SphereGeometry(1, 16, 12), "#F2CDB2", id + 2); u.matrixAutoUpdate = false; u.matrix.copy(M4).multiply(M[ch[2]]).multiply(new THREE.Matrix4().makeBasis(x, y, n).setPosition(C)).multiply(new THREE.Matrix4().makeScale(R * 0.72, R * 0.95, R * 0.35)); g.add(u); }
};
const camara = (c) => { const k = new THREE.PerspectiveCamera(c.fov ?? 30, W / H, 0.2, 400); k.position.set(...c.pos); k.lookAt(...c.mira); k.updateMatrixWorld(); return k; };
/** Punto 3D (dm) → píxeles, con `m` = px por dm. */
export const proy = (p, c) => { const k = camara(c), v = V(p), d = v.clone().applyMatrix4(k.matrixWorldInverse).z, q = v.project(k); return { x: (q.x + 1) * 540, y: (1 - q.y) * 960, m: 960 / Math.tan(((c.fov ?? 30) / 2) * G) / -d }; };
/** Pinta el grupo. foco: { de: [idMin, idMax], k 0–1 } apaga lo demás y perfila en amarillo (la cuerda no se apaga). */
export const pinta = (g, cam0, foco) => {
  const s = new THREE.Scene(); s.add(g); g.traverse((x) => { if (x.isMesh) x.castShadow = x.receiveShadow = true; });
  s.add(new THREE.AmbientLight("#c4d0ff", 1.05)); const l = new THREE.DirectionalLight("#fff3e0", 2.5); l.position.set(3, 10, 11); l.castShadow = true; l.shadow.mapSize.set(2048, 2048); Object.assign(l.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 0.5, far: 34 }); l.shadow.radius = 2; l.shadow.bias = -0.0006; l.shadow.normalBias = 0.03; s.add(l);
  const cam = camara(cam0); r.setClearColor(0, 0); r.setRenderTarget(t1); r.clear(); r.render(s, cam);
  const cm = []; s.traverse((x) => { if (!x.isMesh) return; const y = new THREE.ShaderMaterial({ side: 2, uniforms: { id: { value: x.userData.id || 1 } }, vertexShader: "varying vec3 n;void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "varying vec3 n;uniform float id;void main(){gl_FragColor=vec4(normalize(n),id);}" }); x.material.dispose(); x.material = y; cm.push(y); });
  r.setRenderTarget(t2); r.clear(); r.render(s, cam);
  const qs = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: { a: { value: t1.texture }, b: { value: t2.texture }, d: { value: t2.depthTexture }, px: { value: new THREE.Vector2(1 / W, 1 / H) }, F: { value: new THREE.Vector3(foco?.de?.[0] ?? -1, foco?.de?.[1] ?? -1, foco?.k ?? 0) } }, vertexShader: "varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",
    fragmentShader: `varying vec2 u;uniform sampler2D a,b,d;uniform vec2 px;uniform vec3 F;float Z(vec2 p){float z=texture2D(d,p).r*2.-1.;return 2.*.2*400./(400.2-z*399.8);}
    float en(float i){return step(F.x-.5,i)*step(i,F.y+.5);}
    void main(){vec4 c4=texture2D(a,u);vec3 c=c4.a>0.?c4.rgb/c4.a:c4.rgb;float e=0.,f=0.,h=0.;vec4 n0=texture2D(b,u);float z0=Z(u);
    for(int i=0;i<16;i++){float t=float(i)*.3927;vec2 o=vec2(cos(t),sin(t));vec4 n=texture2D(b,u+o*px*3.4);float z=Z(u+o*px*3.4);
    if(abs(n.a-n0.a)>.5)e+=1.;if(abs(z-z0)>.16*max(1.,z0/14.))e+=.8;vec4 m=texture2D(b,u+o*px*1.8);if(n0.a>.5&&m.a>.5&&dot(m.xyz,n0.xyz)<.55)f+=.8;h=max(h,max(en(texture2D(b,u+o*px*15.).a),en(texture2D(b,u+o*px*9.).a)));}
    float k=clamp(smoothstep(1.5,5.,e)+.6*smoothstep(1.5,5.,f),0.,1.),yo=en(n0.a);
    if(n0.a<25.5||n0.a>26.5)c=mix(c,mix(vec3(dot(c,vec3(.3,.59,.11))),vec3(.05,.09,.17),.62),F.z*(1.-yo)*.8);
    c=mix(c,vec3(.006,.012,.03),k);float al=max(c4.a,k*step(.5,max(n0.a,e)));float w=F.z*h*(1.-yo);c=mix(c,vec3(1.,.57,.045),w);al=max(al,w);gl_FragColor=vec4(c,al);
    #include <colorspace_fragment>
    }` })), s2 = new THREE.Scene(); s2.add(qs); r.setRenderTarget(null); r.setClearColor(0, 0); r.clear(); r.render(s2, new THREE.Camera());
  g.traverse((x) => x.isMesh && x.geometry.dispose()); cm.forEach((x) => x.dispose()); qs.material.dispose(); qs.geometry.dispose(); l.shadow.map && l.shadow.map.dispose();
  return r.domElement;
};
