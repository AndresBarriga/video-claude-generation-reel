// @ts-nocheck
// E137 · tubo asistido genérico + dos manos en 3D (tinta y color plano de mano3d). Unidades: dm. Vista de lado: quien asegura, a la izquierda, mira a +x.
// Mecánica (manual Mammut Smart 2.0): bloqueado = morro abajo; para bajar, el pulgar de la mano guía levanta el morro hasta la horizontal (frena menos)
// y las DOS manos siguen en la cuerda de freno, por debajo del aparato. La cuerda del escalador sube; la de freno baja.
import * as THREE from "three";
import { LoopSubdivision } from "three-subdivide";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { Mano } from "../../piezas/mano3d/mano";
const W = 1080, H = 1920, G = Math.PI / 180, V = (a) => new THREE.Vector3(...a), L = (a, b, t) => a + (b - a) * t;
const ss = (a, b, t) => { t = Math.min(1, Math.max(0, (t - a) / (b - a))); return t * t * (3 - 2 * t); };
let r, t1, t2, grad, mano, listo;
const toon = (c, o = {}) => new THREE.MeshToonMaterial({ color: c, gradientMap: grad, side: 2, ...o });
export const prepara = (url) => listo ??= (async () => {
  const b = await (await fetch(url)).arrayBuffer();
  r = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, alpha: true, premultipliedAlpha: false }); r.setSize(W, H, false); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.NoToneMapping;
  grad = new THREE.DataTexture(new Uint8Array([70, 70, 70, 150, 205, 245, 255, 255]), 8, 1, THREE.RedFormat); grad.magFilter = grad.minFilter = THREE.LinearFilter; grad.needsUpdate = true;
  t1 = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4 }); t2 = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, depthTexture: new THREE.DepthTexture(W, H, THREE.FloatType) });
  mano = new Mano(b);
})();
/** Cuerda con trenza: `fase` la hace correr (dm). */
const cuerda = (pts, fase, id) => {
  const c = new THREE.CatmullRomCurve3(pts.map(V)), l = c.getLength(), n = Math.round(l * 26), g = new THREE.TubeGeometry(c, n, 0.062, 16), u = g.attributes.uv, C = [], a = new THREE.Color("#FF6A1F"), b = new THREE.Color("#B8400C"), k = new THREE.Color("#22304A");
  for (let i = 0; i < u.count; i++) { const s = u.getX(i) * l + fase, t = u.getY(i), h = (s * 3.2 + t) % 1, h2 = (s * 3.2 - t + 40) % 1, q = h < 0.2 ? k : h2 < 0.2 ? b : a; C.push(q.r, q.g, q.b); }
  g.setAttribute("color", new THREE.BufferAttribute(new Float32Array(C), 3)); const m = new THREE.Mesh(g, toon("#fff", { vertexColors: true })); m.userData.id = id; return m;
};
const tubo = (pts, q, c, id, cerrado = false) => { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(V), cerrado), 90, q, 16, cerrado), toon(c)); m.userData.id = id; return m; };
/** Aparato: `morro` 0 = abajo (bloquea), 1 = horizontal (abierto). Gira sobre el mosquetón. */
const PIV = [0, 0, 0];
const angulo = (m) => L(-58, 6, m) * G;
export const punta = (m) => { const a = angulo(m); return [Math.cos(a) * 1.18 - Math.sin(a) * 0.02, Math.sin(a) * 1.18 + Math.cos(a) * 0.02, 0]; };
const aparato = (m) => {
  const g = new THREE.Group(), s = new THREE.Shape(); s.moveTo(-0.34, 0.24); s.quadraticCurveTo(-0.1, 0.36, 0.3, 0.27); s.lineTo(0.72, 0.13); s.quadraticCurveTo(1.0, 0.07, 1.24, 0.13); s.quadraticCurveTo(1.36, 0.1, 1.28, 0.0); s.quadraticCurveTo(1.0, -0.1, 0.7, -0.09); s.quadraticCurveTo(0.3, -0.24, 0.1, -0.33); s.quadraticCurveTo(-0.24, -0.42, -0.36, -0.22); s.quadraticCurveTo(-0.44, 0.04, -0.34, 0.24);
  const lado = (z) => { const e = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.09, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.025, bevelSegments: 3, curveSegments: 20 }), toon("#2E8C8A")); e.position.z = z; e.userData.id = 20; g.add(e); }; lado(0.15); lado(-0.24);
  const n = new THREE.Shape(); n.moveTo(0.5, 0.14); n.quadraticCurveTo(0.95, 0.07, 1.24, 0.13); n.quadraticCurveTo(1.36, 0.1, 1.28, 0); n.quadraticCurveTo(0.95, -0.1, 0.5, -0.09); const nm = new THREE.Mesh(new THREE.ExtrudeGeometry(n, { depth: 0.3, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3 }), toon("#FFC83D")); nm.position.z = -0.15; nm.userData.id = 21; g.add(nm);
  for (const [x, y] of [[0.36, 0.1], [0.36, -0.08]]) { const t = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.56, 14), toon("#DDE3EA")); t.rotation.x = Math.PI / 2; t.position.set(x, y, 0); t.userData.id = 22; g.add(t); }
  g.rotation.z = angulo(m); g.position.set(...PIV); return g;
};
const uña = (d) => d === "thumb" ? new THREE.Vector3(-0.55, -0.1, 0.8) : new THREE.Vector3(0, 0, 1);
/** Mano cerrada (o floja) sobre la cuerda. base: dedos +Y, dorso +Z, pulgar −X. `izq` = reflejada en z (la mano del otro lado). */
const ponMano = (g, { q, pos, rot, izq, codo, piel, manga }) => {
  const H4 = new THREE.Matrix4().compose(V(pos), new THREE.Quaternion().setFromEuler(new THREE.Euler(rot[0] * G, rot[1] * G, rot[2] * G, "ZYX")), new THREE.Vector3(1, 1, 1)); if (izq) H4.premultiply(new THREE.Matrix4().makeScale(1, 1, -1));
  const M = mano.fk(q); let m = mano.geo(M); m.applyMatrix4(H4); m = LoopSubdivision.modify(m, 1, { split: false, uvSmooth: false, preserveEdges: false, flatOnly: false }); m = mergeVertices(new THREE.BufferGeometry().setAttribute("position", m.attributes.position), 1e-4); if (izq) { const I = m.index.array; for (let i = 0; i < I.length; i += 3) { const t = I[i]; I[i] = I[i + 1]; I[i + 1] = t; } } m.computeVertexNormals();
  const id = izq ? 6 : 2, a = new THREE.Mesh(m, toon(piel)); a.userData.id = id; g.add(a);
  const w = new THREE.Vector3(0, 0.05, 0).applyMatrix4(H4), w2 = new THREE.Vector3(0, -0.7, 0).applyMatrix4(H4), e = V(codo), cu = new THREE.CatmullRomCurve3([w, w2, w2.clone().lerp(e, 0.5), e]), dz = new THREE.Vector3(0, 0, 1).transformDirection(H4), br = new THREE.TubeGeometry(cu, 40, 1, 28), P = br.attributes.position;
  for (let i = 0; i <= 40; i++) { const c = cu.getPointAt(i / 40), t = i / 40, rx = 0.31 + 0.15 * ss(0, 0.6, t), rz = 0.22 + 0.2 * ss(0, 0.6, t); for (let j = 0; j < 29; j++) { const n = i * 29 + j, d = new THREE.Vector3().fromBufferAttribute(P, n).sub(c), k = d.dot(dz); d.addScaledVector(dz, -k).multiplyScalar(rx).addScaledVector(dz, k * rz).add(c); P.setXYZ(n, d.x, d.y, d.z); } } br.computeVertexNormals(); const b = new THREE.Mesh(br, toon(piel)); b.userData.id = id; g.add(b);
  const c2 = new THREE.CatmullRomCurve3([0.36, 0.55, 0.78, 1].map((t) => cu.getPointAt(t))), s = new THREE.Mesh(new THREE.TubeGeometry(c2, 24, 0.5, 28), toon(manga)); s.userData.id = id + 1; g.add(s);
  for (const f of ["index", "middle", "ring", "pinky", "thumb"]) { const ch = mano.cadena(f), A = mano.hueso[ch[2]], B = mano.hueso[ch[3]], y = B.clone().sub(A).normalize(), n = uña(f); n.addScaledVector(y, -n.dot(y)).normalize(); const x = y.clone().cross(n), R = { index: 0.075, middle: 0.078, ring: 0.072, pinky: 0.062, thumb: 0.09 }[f], C = A.clone().lerp(B, f === "thumb" ? 0.8 : 0.72).addScaledVector(n, R * 0.72), u = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), toon("#F2CDB2")); u.matrixAutoUpdate = false; u.matrix.copy(H4).multiply(M[ch[2]]).multiply(new THREE.Matrix4().makeBasis(x, y, n).setPosition(C)).multiply(new THREE.Matrix4().makeScale(R * 0.72, R * 0.95, R * 0.35)); u.userData.id = id + 2; g.add(u); }
};
const camara = (c) => { const k = new THREE.PerspectiveCamera(c.fov ?? 30, W / H, 0.2, 400); k.position.set(...c.pos); k.lookAt(...c.mira); k.updateMatrixWorld(); return k; };
export const proy = (p, c) => { const k = camara(c), v = V(p), d = v.clone().applyMatrix4(k.matrixWorldInverse).z, q = v.project(k); return { x: (q.x + 1) * 540, y: (1 - q.y) * 960, m: 960 / Math.tan(((c.fov ?? 30) / 2) * G) / -d }; };
const cierra = (k) => { const a = (x, y, z, s) => [L(x, 78, k), L(y, 98, k), L(z, 58, k), s]; return { index: a(38, 40, 22, -3), middle: a(40, 42, 24, 0), ring: a(42, 44, 24, 2), pinky: a(44, 46, 26, 4), thumb: [L(5, 26, k), L(0, 34, k), L(8, 30, k), L(6, 34, k)] }; };
/** o: { cam, morro 0–1, freno 0–1 (mano de freno: 0 floja, 1 cerrada), fase, guia: true } */
export const dibuja = (o) => {
  const s = new THREE.Scene(), g = new THREE.Group(), m = o.morro, f = o.fase ?? 0; s.add(g);
  g.add(aparato(m)); const P = punta(m), A = angulo(m);
  // mosquetón HMS y anilla ventral
  g.add(tubo([[0.02, -0.24, 0], [-0.3, -0.34, 0], [-0.8, -0.24, 0], [-1.14, -0.1, 0], [-1.2, 0.06, 0], [-1.1, 0.2, 0], [-0.7, 0.3, 0], [-0.22, 0.3, 0], [0.1, 0.12, 0], [0.14, -0.1, 0]], 0.068, "#C9D2DB", 23, true)); const rs = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.42, 20), toon("#8F9BA8")); rs.position.set(-0.62, 0.3, 0); rs.rotation.z = Math.PI / 2 + 0.1; rs.userData.id = 24; g.add(rs);
  const an = tubo([[-1.12, 0.06, 0.05], [-1.5, 0.42, 0.06], [-2.0, 0.4, 0.05], [-2.1, 0, 0.05], [-1.9, -0.4, 0.05], [-1.45, -0.3, 0.06]], 0.1, "#C2338A", 25, true); an.scale.z = 2; g.add(an);
  // cuerda: escalador (sube) → bucle por el mosquetón → freno (baja)
  const cy = Math.sin(A), cx = Math.cos(A), dev = (x, y) => [x * cx - y * cy, x * cy + y * cx, 0], a1 = dev(0.3, 0.3), a2 = dev(0.34, -0.26), X = 0.62;
  g.add(cuerda([[1.15, 7.5, 0], [0.9, 4.5, 0], [0.62, 1.6, 0], a1, dev(0.05, 0.08), [-0.12, -0.02, 0], dev(0.06, -0.12), a2, [X, -1.15, 0], [X + 0.02, -1.8, 0], [X, -2.7, 0], [X - 0.08, -3.4, 0], [X - 0.4, -4.6, 0.1], [X - 1.0, -6.5, 0.2]], f, 26));
  const piel = "#C99068", manga = "#3F7F86", th = [P[0] - 0.12, P[1] - 0.1];
  // guía (izquierda, detrás): puño en la cuerda, pulgar arriba bajo el morro
  if (o.guia !== false) { const q = cierra(0.92), yG = -1.52 + 0.34 * m; q.thumb = [-12, 0, -4, 0]; ponMano(g, { q, pos: [X - 0.74, yG, 0.34], rot: [0, 0, -90 + 10 * m], izq: true, codo: [-5.5, -2.2, 2.6], piel, manga }); }
  // freno (derecha, delante)
  if (o.freno !== undefined) { const k = o.freno; ponMano(g, { q: cierra(k), pos: [X - 0.88 - 0.1 * (1 - k), -2.95, 0.36 + 0.2 * (1 - k)], rot: [0, 0, -90], codo: [-5.5, -4.2, 2.6], piel, manga }); }
  void th; void H;
  g.traverse((x) => { if (x.isMesh) x.castShadow = x.receiveShadow = true; });
  s.add(new THREE.AmbientLight("#c4d0ff", 1.0)); const l = new THREE.DirectionalLight("#fff3e0", 2.5); l.position.set(-5, 9, 11); l.castShadow = true; l.shadow.mapSize.set(2048, 2048); Object.assign(l.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 0.5, far: 34 }); l.shadow.radius = 2; l.shadow.bias = -0.0006; l.shadow.normalBias = 0.03; s.add(l);
  const cam = camara(o.cam); r.setClearColor(0, 0); r.setRenderTarget(t1); r.clear(); r.render(s, cam);
  const cm = []; s.traverse((x) => { if (!x.isMesh) return; const y = new THREE.ShaderMaterial({ side: 2, uniforms: { id: { value: x.userData.id || 2 } }, vertexShader: "varying vec3 n;void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "varying vec3 n;uniform float id;void main(){gl_FragColor=vec4(normalize(n),id);}" }); x.material.dispose(); x.material = y; cm.push(y); });
  r.setRenderTarget(t2); r.clear(); r.render(s, cam);
  const qs = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: { a: { value: t1.texture }, b: { value: t2.texture }, d: { value: t2.depthTexture }, px: { value: new THREE.Vector2(1 / W, 1 / H) } }, vertexShader: "varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",
    fragmentShader: `varying vec2 u;uniform sampler2D a,b,d;uniform vec2 px;float Z(vec2 p){float z=texture2D(d,p).r*2.-1.;return 2.*.2*400./(400.2-z*399.8);}
    void main(){vec4 c4=texture2D(a,u);vec3 c=c4.a>0.?c4.rgb/c4.a:c4.rgb;float e=0.,f=0.;vec4 n0=texture2D(b,u);float z0=Z(u);
    for(int i=0;i<16;i++){float t=float(i)*.3927;vec2 o=vec2(cos(t),sin(t));vec4 n=texture2D(b,u+o*px*3.4);float z=Z(u+o*px*3.4);
    if(abs(n.a-n0.a)>.5)e+=1.;if(abs(z-z0)>.16*max(1.,z0/14.))e+=.8;vec4 m=texture2D(b,u+o*px*1.8);if(n0.a>.5&&m.a>.5&&dot(m.xyz,n0.xyz)<.55)f+=.8;}
    float k=clamp(smoothstep(1.5,5.,e)+.6*smoothstep(1.5,5.,f),0.,1.);c=mix(c,vec3(.006,.012,.03),k);gl_FragColor=vec4(c,max(c4.a,k*step(.5,max(n0.a,e))));
    #include <colorspace_fragment>
    }` })), s2 = new THREE.Scene(); s2.add(qs); r.setRenderTarget(null); r.setClearColor(0, 0); r.clear(); r.render(s2, new THREE.Camera());
  g.traverse((x) => x.isMesh && x.geometry.dispose()); cm.forEach((x) => x.dispose()); qs.material.dispose(); qs.geometry.dispose(); l.shadow.map && l.shadow.map.dispose();
  return r.domElement;
};
