// @ts-nocheck
// Mosquetón de rosca en 3D con tinta (mismo acabado que mano3d): cuerpo HMS, gatillo, casquillo que gira y baja, aro rojo y cuerda.
import * as THREE from "three";
const W = 1080, Hh = 1920; let r, t1, t2, grad;
const ini = () => { if (r) return; r = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, alpha: true, premultipliedAlpha: false }); r.setSize(W, Hh, false); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.NoToneMapping;
  grad = new THREE.DataTexture(new Uint8Array([80, 80, 90, 165, 205, 245, 255, 255]), 8, 1, THREE.RedFormat); grad.magFilter = grad.minFilter = THREE.LinearFilter; grad.needsUpdate = true;
  t1 = new THREE.WebGLRenderTarget(W, Hh, { type: THREE.HalfFloatType, samples: 4 }); t2 = new THREE.WebGLRenderTarget(W, Hh, { type: THREE.HalfFloatType, depthTexture: new THREE.DepthTexture(W, Hh, THREE.FloatType) }); };
const v3 = (a) => new THREE.Vector3(...a);
const toon = (o) => new THREE.MeshToonMaterial({ gradientMap: grad, ...o });
const HINGE = v3([0.66, -0.78, 0]), NARIZ = v3([0.93, 0.86, 0]);
/** Cuerda con trenzado: `corre` desplaza el dibujo a lo largo. */
const cuerda = (pts, R = 0.125, corre = 0) => { const c = new THREE.CatmullRomCurve3(pts.map(v3), false, "centripetal"), L = c.getLength(), n = Math.round(L * 34), g = new THREE.TubeGeometry(c, n, R, 28), k = new Float32Array(g.attributes.position.count * 3), A = new THREE.Color(), a = new THREE.Color("#FF6A1F"), b = new THREE.Color("#C9450E"), d = new THREE.Color("#FFD9A8");
  for (let i = 0; i <= n; i++) for (let j = 0; j <= 28; j++) { const s = (i / n) * L * 5.2 + corre, t = (j / 28) * 6, u = ((s + t) % 1 + 1) % 1, w = ((s - t) % 1 + 1) % 1; A.copy(a); if (u < 0.2) A.copy(b); else if (w < 0.13) A.copy(d); A.toArray(k, (i * 29 + j) * 3); }
  g.setAttribute("color", new THREE.BufferAttribute(k, 3)); return g; };
/** giro = vueltas abiertas (0 cerrado, 1 = suelto del todo) · abre = gatillo (grados). */
const mosqueton = (giro, abre, x = 0) => { const G = new THREE.Group(), add = (g, m, id, p = G) => { const e = new THREE.Mesh(g, m); e.castShadow = e.receiveShadow = true; e.userData.id = id; p.add(e); return e; };
  const c = new THREE.CatmullRomCurve3([[0.95, 0.98, 0], [0.8, 1.38, 0], [0.32, 1.62, 0], [-0.3, 1.6, 0], [-0.78, 1.28, 0], [-0.9, 0.7, 0], [-0.76, -0.2, 0], [-0.62, -1.0, 0], [-0.36, -1.42, 0], [0.12, -1.5, 0], [0.5, -1.28, 0], [0.65, -0.8, 0]].map(v3), false, "centripetal");
  add(new THREE.TubeGeometry(c, 160, 0.15, 24), toon({ color: "#D5DCE4" }), 1); for (const p of [c.getPoint(0), c.getPoint(1)]) add(new THREE.SphereGeometry(0.15, 24, 16), toon({ color: "#D5DCE4" }), 1).position.copy(p);
  const P = new THREE.Group(); P.position.copy(HINGE); const eje = NARIZ.clone().sub(HINGE), Lg = eje.length(); P.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), eje.normalize()); const Q = new THREE.Group(); Q.rotation.z = (abre * Math.PI) / 180; P.add(Q); G.add(P);
  add(new THREE.CylinderGeometry(0.118, 0.118, Lg, 28), toon({ color: "#AEBBC8" }), 2, Q).position.y = Lg / 2;
  add(new THREE.CylinderGeometry(0.128, 0.128, 0.26, 28), toon({ color: "#F0322B" }), 4, Q).position.y = Lg - 0.12;
  const h = 0.86, y0 = Lg + 0.06 - h / 2 - 0.42 * giro, nr = 40, na = 168, pos = [], col = [], idx = [], A = new THREE.Color(), az = new THREE.Color("#2467C9"), cl = new THREE.Color("#FFFFFF");
  for (let i = 0; i <= nr; i++) for (let j = 0; j <= na; j++) { const t = i / nr, th = (j / na) * Math.PI * 2, borde = Math.min(t, 1 - t), banda = borde > 0.13; let R = 0.212 - 0.05 * Math.max(0, 1 - borde / 0.06) ** 2; if (banda) R += 0.022 * Math.max(-1, Math.min(1, Math.cos(th * 16) * 2.4)); const ph = th + giro * Math.PI * 5; pos.push(R * Math.sin(ph), y0 + (t - 0.5) * h, R * Math.cos(ph));
    const u = Math.abs(((th + Math.PI) % (2 * Math.PI)) - Math.PI), fl = banda && (u < 0.13 && t < 0.62 || (t > 0.56 && t < 0.84 && u < 0.5 * (0.84 - t) / 0.28)); A.copy(fl ? cl : az); A.toArray(col, col.length); }
  for (let i = 0; i < nr; i++) for (let j = 0; j < na; j++) { const a = i * (na + 1) + j, b = a + na + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals(); add(g, toon({ vertexColors: true, side: 2 }), 3, Q);
  G.position.x = x; return G; };
/** Nudo dinámico simplificado para boceto. lado = 1: la cuerda de freno sale por el gatillo y roza el casquillo (`tras`: por detrás); −1: por el lomo. */
const nudo = (lado, tras, corre) => { const z = tras ? -0.36 : 0.36, fin = lado > 0 ? [[0.5, 1.05, -z * 0.5], [0.72, 0.62, z * 0.72], [0.98, 0.1, z], [1.32, -0.75, z * 1.1], [1.9, -2.2, z], [2.9, -5, z]] : [[-0.45, 1.0, 0.3], [-0.62, 0.5, 0.36], [-0.98, 0.0, 0.32], [-1.35, -0.8, 0.3], [-1.9, -2.2, 0.3], [-2.9, -5, 0.3]];
  const s = lado; return cuerda([[-0.08 * s, 7, 0.1], [-0.1 * s, 2.6, 0.2], [-0.16 * s, 1.8, 0.3], [-0.2 * s, 1.36, 0.12], [-0.22 * s, 1.42, -0.22], [-0.3 * s, 1.95, -0.24], [-0.42 * s, 2.18, 0.08], [-0.2 * s, 2.26, 0.42], [0.18 * s, 2.12, 0.36], [0.34 * s, 1.95, 0.02], [0.36 * s, 1.62, -0.3], [0.42 * s, 1.3, -0.24], ...fin], 0.125, corre); };
export const dibujaRosca = ({ piezas, cam: c }) => { ini(); const s = new THREE.Scene();
  for (const p of piezas) { const G = mosqueton(p.giro ?? 0, p.abre ?? 0); const cu = new THREE.Mesh(nudo(p.lado ?? 1, p.tras, p.corre ?? 0), toon({ vertexColors: true })); cu.castShadow = cu.receiveShadow = true; cu.userData.id = 6; G.add(cu);
    const an = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, -1.24, 0.24], [0.02, -1.25, -0.24], [0.05, -1.8, -0.3], [0, -3.4, -0.2], [0, -5, 0], [-0.02, -3.4, 0.26], [-0.02, -1.8, 0.32]].map(v3), true, "centripetal"), 140, 0.16, 18), toon({ color: "#3A4A63" })); an.userData.id = 8; an.castShadow = an.receiveShadow = true; G.add(an); G.position.x = p.x ?? 0; s.add(G); }
  s.add(new THREE.AmbientLight("#c4d0ff", 0.95)); const l = new THREE.DirectionalLight("#fff3e0", 2.5); l.position.set(-4.2, 6.2, 6.6); l.castShadow = true; l.shadow.mapSize.set(2048, 2048); Object.assign(l.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 0.5, far: 20 }); l.shadow.bias = -0.0006; l.shadow.normalBias = 0.02; s.add(l);
  const cam = new THREE.PerspectiveCamera(c.fov ?? 30, W / Hh, 0.1, 40); cam.position.set(...c.pos); if (c.gira) cam.up.set(Math.sin(c.gira), Math.cos(c.gira), 0); cam.lookAt(...c.mira);
  r.setClearColor(0, 0); r.setRenderTarget(t1); r.clear(); r.render(s, cam);
  const mat = (id) => new THREE.ShaderMaterial({ side: 2, uniforms: { id: { value: id } }, vertexShader: "varying vec3 n;void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "varying vec3 n;uniform float id;void main(){gl_FragColor=vec4(normalize(n),id);}" });
  s.traverse((e) => { if (e.isMesh) e.material = mat(e.userData.id); }); r.setRenderTarget(t2); r.clear(); r.render(s, cam);
  const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ transparent: true, blending: THREE.NoBlending, uniforms: { a: { value: t1.texture }, b: { value: t2.texture }, d: { value: t2.depthTexture }, px: { value: new THREE.Vector2(1 / W, 1 / Hh) } }, vertexShader: "varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",
    fragmentShader: `varying vec2 u;uniform sampler2D a,b,d;uniform vec2 px;float Z(vec2 p){float z=texture2D(d,p).r*2.-1.;return 2.*.1*40./(40.1-z*39.9);}
    void main(){vec4 c=texture2D(a,u);float e=0.,fi=0.;vec4 n0=texture2D(b,u);float z0=Z(u);
    for(int i=0;i<16;i++){float t=float(i)*.3927;vec2 o=vec2(cos(t),sin(t));vec4 n=texture2D(b,u+o*px*4.);float z=Z(u+o*px*4.);if(abs(n.a-n0.a)>.5)e+=1.;if(abs(z-z0)>.16)e+=1.;vec4 m=texture2D(b,u+o*px*2.);if(n0.a>.5&&n0.a<3.5&&m.a==n0.a&&dot(m.xyz,n0.xyz)<.7)fi+=1.;}
    float k=clamp(smoothstep(1.5,5.,e)+.5*smoothstep(2.,6.,fi),0.,1.);vec3 col=mix(c.a>0.01?c.rgb/c.a:vec3(0.),vec3(.006,.012,.03),k);gl_FragColor=vec4(col,max(k,c.a));
    #include <colorspace_fragment>
    }` }));
  const s2 = new THREE.Scene(); s2.add(q); r.setRenderTarget(null); r.setClearColor(0, 0); r.clear(); r.render(s2, new THREE.Camera()); return r.domElement; };
