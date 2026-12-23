// @ts-nocheck
// E130 · fisura de granito + friend en 3D, con la misma tinta y color plano que mano3d. Unidades: dm. La fisura es vertical, en x = 0; la pared mira a +z.
// LEVA REAL: espiral logarítmica r = R·e^(tan α·ψ), α = 13,75° (Wild Country). El contacto queda α por DEBAJO del eje: por eso el peso la abre.
import * as THREE from "three";
import { LoopSubdivision } from "three-subdivide";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { Mano, apoya } from "../../piezas/mano3d/mano";
import { fbm, noise } from "../../piezas/mano3d/sdf";
const W = 1080, H = 1920, G = Math.PI / 180, V = (a) => new THREE.Vector3(...a);
export const ALFA = 13.75 * G, HW = 0.56, EJE = [0, 0, -0.62], PSI0 = 0.62; // HW: media fisura; PSI0: giro de la leva apoyada
const TA = Math.tan(ALFA), R0 = HW / Math.cos(ALFA) / Math.exp(TA * (PSI0 + ALFA));
let r, t1, t2, grad, mano, listo; const rocas = {};
const toon = (c, o = {}) => new THREE.MeshToonMaterial({ color: c, gradientMap: grad, side: 2, ...o });
export const prepara = async (url) => {
  if (listo) return listo;
  return listo = (async () => {
    const b = await (await fetch(url)).arrayBuffer();
    r = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, alpha: true, premultipliedAlpha: false }); r.setSize(W, H, false); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.NoToneMapping;
    grad = new THREE.DataTexture(new Uint8Array([70, 70, 70, 150, 205, 245, 255, 255]), 8, 1, THREE.RedFormat); grad.magFilter = grad.minFilter = THREE.LinearFilter; grad.needsUpdate = true;
    t1 = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4 }); t2 = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, depthTexture: new THREE.DepthTexture(W, H, THREE.FloatType) });
    mano = new Mano(b);
  })();
};
const ss = (a, b, t) => { t = Math.min(1, Math.max(0, (t - a) / (b - a))); return t * t * (3 - 2 * t); };
/** Pared con la fisura. `lejos`: tramo grande para planos generales (acaba en una arista a la derecha). */
const roca = (lejos) => {
  const k = lejos ? "l" : "c"; if (rocas[k]) return rocas[k];
  const X = [], paso = lejos ? 0.42 : 0.07, x0 = lejos ? -34 : -6, x1 = lejos ? 4.6 : 6, y0 = lejos ? -46 : -8, y1 = lejos ? 34 : 6;
  // perfil: frente izquierdo → borde redondeado → fondo → borde → frente derecho
  for (let x = x0; x < -HW - 0.3; x += Math.min(paso, 0.05 + (-HW - 0.25 - x) * 0.3)) X.push([x, 0, 0]);
  for (let i = 0; i <= 8; i++) { const a = (i / 8) * Math.PI / 2; X.push([-HW - 0.25 + 0.25 * Math.sin(a), -0.25 + 0.25 * Math.cos(a), i / 8]); }
  for (let i = 1; i <= 12; i++) X.push([-HW, -0.25 - (i / 12) * 2.6, 1]);
  const m = X.slice().reverse().map(([x, z, c]) => [-x, z, c]).filter(([x]) => x < x1); X.push(...m);
  if (lejos) for (let i = 1; i <= 14; i++) X.push([x1 + Math.min(1, i / 3) * 1.2, -i * 0.9, 0]);
  const ny = Math.ceil((y1 - y0) / paso) + 1, P = [], C = [], I = [], A = new THREE.Color(), B = new THREE.Color("#9A8F86"), D = new THREE.Color("#8C6A55");
  for (let j = 0; j < ny; j++) { const y = y0 + j * paso; X.forEach(([x, z, c]) => {
    const f = Math.min(1, Math.max(0, (Math.abs(x) - HW - 0.2) / (lejos ? 1.4 : 0.55))), e = lejos ? 0.16 : 0.42;
    const q = lejos ? 0.2 : 0.42, bl = Math.floor(noise(x * q + 3, y * q * 0.45, 2.5) * 5) / 5 + 0.35 * Math.floor(noise(x * q * 0.8 + 11, y * q * 1.3, 7.5) * 4) / 4, relieve = (bl - 0.55) * (lejos ? 2.6 : 1.5) + (fbm(x * e * 3, y * e * 3, 5) - 0.5) * (lejos ? 0.7 : 0.3);
    const di = Math.min(Math.abs(noise(x * q * 0.7 + 30, y * q * 0.35, 1.5) - 0.5), Math.abs(noise(x * q * 0.45 + 60, y * q * 1.1, 4.5) - 0.47)) / (lejos ? 0.02 : 0.013), surco = di < 1 ? 1 - di : 0;
    P.push(x + (lejos && c ? (fbm(1, y * 0.2, 3) - 0.5) * 0.0 : 0), y, z + f * (relieve - surco * (lejos ? 0.7 : 0.25)) * (c ? 0 : 1));
    const n = fbm(x * e * 1.1, y * e * 0.5, 9), g = noise(x * (lejos ? 3.2 : 9), y * (lejos ? 3.2 : 9), 1);
    A.set("#D9CDBE").lerp(B, 0.85 * ss(0.4, 0.6, n)).lerp(D, 0.55 * ss(0.45, 0.62, fbm(x * e * 0.6 + 20, y * e * 0.22, 4))); if (g > 0.76) A.multiplyScalar(0.86); if (!c) A.multiplyScalar(0.86 + 0.24 * ss(0.3, 0.75, bl)); if (surco && f > 0.3) A.multiplyScalar(1 - 0.5 * surco);
    if (c) A.multiplyScalar(1 - 0.72 * ss(-0.15, -1.5, z)); C.push(A.r, A.g, A.b); }); }
  const nx = X.length; for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i; I.push(a, a + 1, a + nx, a + 1, a + nx + 1, a + nx); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(P), 3)); g.setAttribute("color", new THREE.BufferAttribute(new Float32Array(C), 3)); g.setIndex(I); g.computeVertexNormals(); return rocas[k] = g;
};
/** Una leva mirando a la derecha, girada `rho` (rad): más rho = más abierta. Contacto en el ángulo −α desde el eje. */
const leva = (rho) => {
  const s = new THREE.Shape(), pt = (f) => { const q = R0 * Math.exp(TA * f), a = -(f - rho); return [q * Math.cos(a), q * Math.sin(a)]; }; // a: ángulo en pantalla (y arriba)
  const f0 = -0.75, f1 = 1.5; let first = true;
  for (let i = 0; i <= 60; i++) { const f = f0 + (i / 60) * (f1 - f0), [x, y] = pt(f + 0 * rho); first ? s.moveTo(x, y) : s.lineTo(x, y); first = false; }
  const u = (a, q) => [q * Math.cos(a + rho), q * Math.sin(a + rho)];
  s.quadraticCurveTo(...u(-1.66, 0.76), ...u(-1.76, 0.57)); s.quadraticCurveTo(...u(-2.0, 0.34), ...u(-2.3, 0.2)); s.absarc(0, 0, 0.2, -2.3 + rho, 1.9 + rho, true); s.quadraticCurveTo(...u(1.25, 0.42), ...pt(f0));
  for (const [a, q, z] of [[-0.2, 0.33, 0.085], [-0.86, 0.39, 0.1]]) { const h = new THREE.Path(), c = u(a, q); h.absarc(c[0], c[1], z, 0, Math.PI * 2, false); s.holes.push(h); }
  return s;
};
const tubo = (pts, q, c, n = 40) => new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(V)), n, q, 14), toon(c));
export const TALLO = (t) => [0, EJE[1] - t * 2.45, EJE[2] + t * 0.95]; // t 0 = eje, 1 = lazo del final
/** Friend: `cierra` 0 = levas apoyadas, 1 = recogidas por el gatillo (un 25 % más estrechas; con más giro o más cola sobresalen por el otro lado y parece que se abren). `baja`: cuánto ha bajado el eje (dm). */
const friend = (cierra, cinta, mosq, cuerda, abre = 0, baja = 0) => {
  const g = new THREE.Group(), ro = PSI0 - cierra * 1.15 + abre * 0.85, met = "#C9D2DB";
  [[-0.27, 1, "#D8432B"], [-0.1, -1, "#D8432B"], [0.1, -1, "#D8432B"], [0.27, 1, "#D8432B"]].forEach(([z, d, c]) => {
    const e = new THREE.ExtrudeGeometry(leva(ro), { depth: 0.1, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2, curveSegments: 24 }), m = new THREE.Mesh(e, toon(c)); m.scale.x = d; m.position.z = z - 0.05; g.add(m); });
  const eje = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.78, 20), toon(met)); eje.rotation.x = Math.PI / 2; g.add(eje);
  const T = (t) => { const a = TALLO(t); return [a[0] - EJE[0], a[1] - EJE[1], a[2] - EJE[2]]; };
  g.add(tubo([T(0.02), T(0.3), T(0.62), T(0.86)], 0.066, "#39424F"));
  // lazo del pulgar
  const F = T(0.94); const an = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.05, 14, 36), toon(met)); an.position.set(...F); g.add(an);
  // gatillo: barra con dos alas; baja al tirar
  const tg = 0.56 + cierra * 0.12, K = T(tg), bar = new THREE.Shape(); bar.moveTo(-0.52, 0.1); bar.quadraticCurveTo(-0.3, -0.03, -0.12, 0.06); bar.lineTo(0.12, 0.06); bar.quadraticCurveTo(0.3, -0.03, 0.52, 0.1); bar.quadraticCurveTo(0.6, 0.02, 0.5, -0.05); bar.quadraticCurveTo(0.3, -0.16, 0.12, -0.12); bar.lineTo(-0.12, -0.12); bar.quadraticCurveTo(-0.3, -0.16, -0.5, -0.05); bar.quadraticCurveTo(-0.6, 0.02, -0.52, 0.1);
  const bm = new THREE.Mesh(new THREE.ExtrudeGeometry(bar, { depth: 0.13, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2 }), toon("#F2B01E")); bm.position.set(K[0], K[1], K[2] - 0.06); g.add(bm);
  // cables del gatillo a la parte de abajo de cada leva
  for (const d of [-1, 1]) { const a = -1.22 + ro, q = 0.52, p = [d * Math.max(0.1, q * Math.cos(a)), q * Math.sin(a), 0.34]; g.add(tubo([[d * 0.33, K[1] + 0.02, K[2]], [d * 0.36, (K[1] + p[1]) / 2, (K[2] + p[2]) / 2], p], 0.016, "#7F8A97", 16)); }
  if (cinta) { const S = cinta.map((p) => [p[0], p[1], p[2]]); const s1 = tubo([[F[0] - 0.02, F[1] - 0.12, F[2] + 0.04], ...S], 0.085, "#2F7DE0"); s1.scale.z = 1; g.add(s1); }
  if (mosq) { const p = new THREE.Shape(); const M = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.052, 14, 40), toon("#DDE3EA")); M.scale.y = 1.55; M.position.set(...mosq); g.add(M); void p; }
  if (cuerda) { const c = tubo(cuerda, 0.052, "#FF6A1F", 90); g.add(c); } g.position.set(EJE[0], EJE[1] - baja, EJE[2]); return g;
};
const cap = (p, a, b, q) => { const ab = b.clone().sub(a), t = Math.min(1, Math.max(0, p.clone().sub(a).dot(ab) / ab.lengthSq())); return p.distanceTo(a.clone().addScaledVector(ab, t)) - q; };
const Q = () => ({ index: [0, 4, 2, 0], middle: [0, 4, 2, 0], ring: [0, 4, 2, 0], pinky: [0, 4, 2, 0], thumb: [0, 0, 0, 0] }), poses = {};
/** Mano en el gatillo: índice y corazón enganchan las alas por arriba, pulgar en el lazo. */
const enGatillo = (cierra) => {
  if (poses[cierra]) return poses[cierra];
  const k = V(TALLO(0.56 + cierra * 0.12)), l = V(TALLO(0.98)), f = (x, y, z) => { const p = new THREE.Vector3(x, y, z); return Math.min(cap(p, new THREE.Vector3(-0.5, k.y, k.z), new THREE.Vector3(0.5, k.y, k.z), 0.09), cap(p, V(EJE), l, 0.08)); };
  const pos = [0.14, k.y - 1.16, k.z + 0.78], H4 = new THREE.Matrix4().compose(V(pos), new THREE.Quaternion().setFromEuler(new THREE.Euler(-14 * G, 6 * G, 2 * G, "YXZ")), new THREE.Vector3(1, 1, 1)), q = Q();
  q.ring = [58, 92, 56, 2]; q.pinky = [60, 92, 56, 5];
  apoya(mano, q, { index: [-0.24, k.y + 0.1, k.z - 0.12], middle: [0.23, k.y + 0.1, k.z - 0.12], thumb: [-0.05, l.y - 0.1, l.z + 0.12] }, f, H4);
  return poses[cierra] = { q, H4 };
};
const L = (a, b, t) => a + (b - a) * t;
const manoEn = (c) => { const A = enGatillo(0), B = enGatillo(1), q = {}; for (const d in A.q) q[d] = [0, 1, 2, 3].map((i) => L(A.q[d][i], B.q[d][i], c)); const M = A.H4.clone(), a = new THREE.Vector3().setFromMatrixPosition(A.H4), b = new THREE.Vector3().setFromMatrixPosition(B.H4); M.setPosition(a.lerp(b, c)); return { q, H4: M }; };
/** Laja suelta: el lado derecho se separa `k` dm y vuelca. */
const conLaja = (k) => { const g = roca(false).clone(), P = g.attributes.position; for (let i = 0; i < P.count; i++) if (P.getX(i) > 0) { const y = P.getY(i); P.setX(i, P.getX(i) + k * (1 + (y + 8) * 0.07)); P.setY(i, y - k * 0.5); } P.needsUpdate = true; return g; };
const uña = (d) => d === "thumb" ? new THREE.Vector3(-0.55, -0.1, 0.8) : new THREE.Vector3(0, 0, 1);
const ponMano = (g, { q, H4 }, piel, manga) => {
  const M = mano.fk(q); let m = mano.geo(M); m.applyMatrix4(H4); m = LoopSubdivision.modify(m, 1, { split: false, uvSmooth: false, preserveEdges: false, flatOnly: false }); m = mergeVertices(new THREE.BufferGeometry().setAttribute("position", m.attributes.position), 1e-4); m.computeVertexNormals();
  const a = new THREE.Mesh(m, toon(piel)); a.userData.id = 2; g.add(a);
  const w = new THREE.Vector3(0, 0.05, 0.0).applyMatrix4(H4), d = (n) => new THREE.Vector3(...n), pts = [[0, 0, 0], [0.05, -0.8, 0.12], [0.2, -2.2, 0.5], [0.45, -4.6, 1.2]].map((p) => w.clone().add(d(p))), cu = new THREE.CatmullRomCurve3(pts);
  const br = new THREE.TubeGeometry(cu, 40, 1, 28), P = br.attributes.position, N = 29; for (let i = 0; i <= 40; i++) { const c = cu.getPointAt(i / 40), t = i / 40, rx = 0.31 + 0.16 * ss(0, 0.6, t), rz = 0.22 + 0.17 * ss(0, 0.6, t); for (let j = 0; j < N; j++) { const n = i * N + j; P.setXYZ(n, c.x + (P.getX(n) - c.x) * rx, c.y + (P.getY(n) - c.y) * 0.3, c.z + (P.getZ(n) - c.z) * rz); } } br.computeVertexNormals(); const b = new THREE.Mesh(br, toon(piel)); b.userData.id = 2; g.add(b);
  const c2 = new THREE.CatmullRomCurve3(pts.map((_, i) => cu.getPointAt(0.3 + i * 0.7 / 3))), s = new THREE.Mesh(new THREE.TubeGeometry(c2, 24, 0.53, 28), toon(manga)); s.userData.id = 4; g.add(s);
  for (const f of ["index", "middle", "ring", "pinky", "thumb"]) { const ch = mano.cadena(f), A = mano.hueso[ch[2]], B = mano.hueso[ch[3]], y = B.clone().sub(A).normalize(), n = uña(f); n.addScaledVector(y, -n.dot(y)).normalize(); const x = y.clone().cross(n), Rr = { index: 0.075, middle: 0.078, ring: 0.072, pinky: 0.062, thumb: 0.09 }[f], C = A.clone().lerp(B, f === "thumb" ? 0.8 : 0.72).addScaledVector(n, Rr * 0.72), e = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), toon("#F2CDB2")); e.matrixAutoUpdate = false; e.matrix.copy(H4).multiply(M[ch[2]]).multiply(new THREE.Matrix4().makeBasis(x, y, n).setPosition(C)).multiply(new THREE.Matrix4().makeScale(Rr * 0.72, Rr * 0.95, Rr * 0.35)); e.userData.id = 3; g.add(e); }
};
const camara = (c) => { const k = new THREE.PerspectiveCamera(c.fov ?? 30, W / H, 0.2, 400); k.position.set(...c.pos); k.lookAt(...c.mira); k.updateMatrixWorld(); return k; };
/** Punto 3D → píxel, y m = píxeles por metro ahí. */
export const proy = (p, c) => { const k = camara(c), v = V(p), d = v.clone().applyMatrix4(k.matrixWorldInverse).z, q = v.project(k); return { x: (q.x + 1) * 540, y: (1 - q.y) * 960, m: 960 / Math.tan(((c.fov ?? 30) / 2) * G) / -d }; };
/** o: { cam, lejos, friend: null | { cierra, cinta, mosq, fuera:[x,y,z] }, mano, corte } */
export const dibuja = (o) => {
  const s = new THREE.Scene(), pared = new THREE.Mesh(o.laja ? conLaja(o.laja) : roca(o.lejos), toon("#fff", { vertexColors: true })); pared.receiveShadow = pared.castShadow = true; pared.userData.id = 1; if (o.solo !== "friend") s.add(pared);
  const g = new THREE.Group(); s.add(g); if (o.friend && o.solo !== "roca") { const f = friend(o.friend.cierra ?? 0, o.friend.cinta, o.friend.mosq, o.friend.cuerda, o.friend.abre, o.friend.baja); f.children.forEach((m, i) => (m.userData.id = 5 + i)); g.add(f); if (o.mano) { const h = new THREE.Group(); ponMano(h, manoEn(o.friend.cierra ?? 0), "#D9A57C", "#C9A23C"); if (o.mano !== true) h.position.set(...o.mano); g.add(h); } if (o.friend.fuera) { g.position.set(...o.friend.fuera); g.rotation.z = (o.friend.rz ?? 0) * G; } }
  g.traverse((m) => { if (m.isMesh) m.castShadow = m.receiveShadow = true; });
  s.add(new THREE.AmbientLight("#c4d0ff", 0.95)); const l = new THREE.DirectionalLight("#fff3e0", 2.5), e = o.lejos ? 40 : 7; l.position.set(-4.2 * (o.lejos ? 6 : 1.6), 6.2 * (o.lejos ? 6 : 1.6), 6 * (o.lejos ? 6 : 1.6)); l.castShadow = true; l.shadow.mapSize.set(2048, 2048); Object.assign(l.shadow.camera, { left: -e, right: e, top: e, bottom: -e, near: 0.5, far: o.lejos ? 140 : 34 }); l.shadow.radius = 2; l.shadow.bias = -0.0006; l.shadow.normalBias = 0.03; s.add(l);
  const cam = camara(o.cam); r.setClearColor(0, 0); r.setRenderTarget(t1); r.clear(); r.render(s, cam);
  const cm = []; s.traverse((m) => { if (!m.isMesh) return; const x = new THREE.ShaderMaterial({ side: 2, uniforms: { id: { value: m.userData.id || 2 } }, vertexShader: "varying vec3 n;void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "varying vec3 n;uniform float id;void main(){gl_FragColor=vec4(normalize(n),id);}" }); m.material.dispose(); m.material = x; cm.push(x); });
  r.setRenderTarget(t2); r.clear(); r.render(s, cam);
  const zl = o.lejos ? 1.1 : 0.16, qs = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ transparent: false, uniforms: { a: { value: t1.texture }, b: { value: t2.texture }, d: { value: t2.depthTexture }, px: { value: new THREE.Vector2(1 / W, 1 / H) } }, vertexShader: "varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",
    fragmentShader: `varying vec2 u;uniform sampler2D a,b,d;uniform vec2 px;float Z(vec2 p){float z=texture2D(d,p).r*2.-1.;return 2.*.2*400./(400.2-z*399.8);}
    void main(){vec4 c4=texture2D(a,u);vec3 c=c4.a>0.?c4.rgb/c4.a:c4.rgb;float e=0.,f=0.;vec4 n0=texture2D(b,u);float z0=Z(u);
    for(int i=0;i<16;i++){float t=float(i)*.3927;vec2 o=vec2(cos(t),sin(t));vec4 n=texture2D(b,u+o*px*${o.lejos ? "2.0" : "3.4"});float z=Z(u+o*px*${o.lejos ? "2.0" : "3.4"});
    if(abs(n.a-n0.a)>.5)e+=1.;if(abs(z-z0)>${zl.toFixed(2)}*max(1.,z0/14.))e+=.8;vec4 m=texture2D(b,u+o*px*1.8);if(n0.a>.5&&m.a>.5&&dot(m.xyz,n0.xyz)<${o.lejos ? ".5" : ".55"})f+=.8;}
    float k=clamp(smoothstep(1.5,5.,e)+.6*smoothstep(1.5,5.,f),0.,1.);c=mix(c,vec3(.006,.012,.03),k);gl_FragColor=vec4(c,max(c4.a,k*step(.5,max(n0.a,e))));
    #include <colorspace_fragment>
    }` })), s2 = new THREE.Scene(); s2.add(qs); r.setRenderTarget(null); r.setClearColor(0, 0); r.clear(); r.render(s2, new THREE.Camera());
  g.traverse((m) => m.isMesh && m.geometry.dispose()); cm.forEach((x) => x.dispose()); qs.material.dispose(); qs.geometry.dispose(); l.shadow.map && l.shadow.map.dispose();
  return r.domElement;
};
