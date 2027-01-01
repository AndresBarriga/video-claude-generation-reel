// @ts-nocheck
// E141 · la roca, el tornillo de expansión y la chapa en 3D a escala real, con la tinta y el color plano de E130. Unidades: dm.
// La pared mira a −x (el vacío, a la izquierda); el tornillo entra hacia +x en y = 0, z = 0; la cámara mira desde +z.
// Medidas: M10 × 70 mm en total (Petzl Coeur Bolt 10, Fixe 10 × 70); dentro quedan ~5,3 cm (la norma pide ≥ 5 diámetros = 5 cm).
import * as THREE from "three";
import { LoopSubdivision } from "three-subdivide";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { Mano, apoya } from "../../piezas/mano3d/mano";
import { fbm, noise } from "../../piezas/mano3d/sdf";
const W = 1080, H = 1920, G = Math.PI / 180, V = (a) => new THREE.Vector3(...a);
let r, t1, t2, grad, mano, listo; const cache = {};
const toon = (c, o = {}) => new THREE.MeshToonMaterial({ color: c, gradientMap: grad, side: 2, ...o });
export const prepara = async (url) => listo ??= (async () => {
  const b = await (await fetch(url)).arrayBuffer();
  r = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, alpha: true, premultipliedAlpha: false }); r.setSize(W, H, false); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.NoToneMapping;
  grad = new THREE.DataTexture(new Uint8Array([84, 84, 84, 158, 208, 246, 255, 255]), 8, 1, THREE.RedFormat); grad.magFilter = grad.minFilter = THREE.LinearFilter; grad.needsUpdate = true;
  t1 = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4 }); t2 = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, depthTexture: new THREE.DepthTexture(W, H, THREE.FloatType) });
  mano = new Mano(b);
})();
const mz = (a, b, t) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), t).getHexString();
const ss = (a, b, t) => { t = Math.min(1, Math.max(0, (t - a) / (b - a))); return t * t * (3 - 2 * t); };
/** Perfil de la pared (x, y): recta; `labio` = un techo 25 cm por debajo del tornillo; «desplome» = la pared sigue hacia abajo y se mete hacia dentro
 *  (quien cae queda en el aire, pero la roca nunca acaba); «cueva» = techo grande que al fondo vuelve a ser pared hasta abajo. */
const perfil = (labio, paso) => {
  const P = [], Y1 = labio ? 34 : 16; const Y0 = labio === true || labio === "cueva" ? -2.2 : labio ? -1.4 : -60;
  for (let y = Y1; y > Y0; y -= paso) P.push([0, y, -1, 0]);
  if (labio === "desplome") for (let y = Y0; y > -46; y -= paso) { const d = Y0 - y, x = 3.4 * (1 - Math.exp(-d / 6.5)) * ss(0, 2.2, d), m = Math.min(0.75, (3.4 / 6.5) * Math.exp(-d / 6.5) * ss(0, 2.2, d)), n = Math.hypot(1, m); P.push([x, y, -1 / n, -m / n]); }
  else if (labio) { for (let i = 0; i <= 8; i++) { const a = (i / 8) * Math.PI / 2; P.push([0.5 - 0.5 * Math.cos(a), -2.2 - 0.5 * Math.sin(a), -Math.cos(a), -Math.sin(a)]); }
    if (labio !== "cueva") for (let x = 0.5 + paso; x < 16; x += paso) P.push([x, -2.7 - x * 0.05, 0, -1]);
    else { const xc = 8.2, R = 3.6, yb = (x) => -2.7 - (x - 0.5) * 0.16; for (let x = 0.5 + paso; x < xc; x += paso) P.push([x, yb(x), -0.16, -0.987]); const n = Math.round((R * Math.PI / 2) / paso); for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI / 2; P.push([xc + R * Math.sin(a), yb(xc) - R * (1 - Math.cos(a)), -Math.sin(a), -Math.cos(a)]); } for (let y = yb(xc) - R - paso; y > -46; y -= paso) P.push([xc + R, y, -1, 0]); } }
  return P;
};
const relieve = (s, z, y, x, cerca, pts) => { const q = 0.55, d = pts ? Math.min(...pts.map(([a, b]) => Math.hypot(y - a, z - b))) : Math.hypot(y, z), k = pts ? 0.8 * ss(0.32, 0.95, d) : ss(0.55, 1.5, d); const bl = Math.floor(noise(s * q + 3, z * q * 1.3 + 9, 2.5) * 5) / 5; return k * ((bl - 0.45) * 0.55 + (fbm(s * 0.9, z * 0.9, 5) - 0.5) * 0.5) + (fbm(s * 5, z * 5, 8) - 0.5) * (cerca ? 0.05 : 0.03) * ss(0.3, 0.7, d); };
/** Lienzo de roca: manchas suaves abajo, grietas y estratos nítidos encima. `dentro` = corte limpio y claro. */
const lienzo = (dentro, x0, y0, L, px) => {
  const k = `t${dentro}${L}`; if (cache[k]) return cache[k];
  const n = 420, c = document.createElement("canvas"); c.width = c.height = n; const g = c.getContext("2d"), im = g.createImageData(n, n), A = new THREE.Color(), B = new THREE.Color(dentro ? "#CDB896" : "#7F8DA0"), D = new THREE.Color(dentro ? "#F6EAD2" : "#B98E68"), base = dentro ? "#E7D6B8" : "#A9B4C2";
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = x0 + (i / n) * L, y = y0 + L - (j / n) * L, f = fbm(x * 0.45 + 3, y * 0.6, 4), h = fbm(x * 0.35 + 30, y * 0.16, 7); A.set(base).lerp(B, 0.8 * ss(0.44, 0.56, f)).lerp(D, (dentro ? 0.6 : 0.62) * ss(0.52, 0.6, h)); const o = 4 * (j * n + i), s = A.clone().convertLinearToSRGB(); im.data[o] = s.r * 255; im.data[o + 1] = s.g * 255; im.data[o + 2] = s.b * 255; im.data[o + 3] = 255; }
  g.putImageData(im, 0, 0);
  const t = document.createElement("canvas"); t.width = t.height = px; const u = t.getContext("2d"); u.imageSmoothingQuality = "high"; u.drawImage(c, 0, 0, px, px); const q = px / L, X = (x) => (x - x0) * q, Y = (y) => (y0 + L - y) * q; u.lineCap = "round"; u.lineJoin = "round";
  const linea = (pts, w, col) => { u.strokeStyle = col; u.lineWidth = w * q; u.beginPath(); pts.forEach(([x, y], i) => (i ? u.lineTo(X(x), Y(y)) : u.moveTo(X(x), Y(y)))); u.stroke(); };
  if (dentro) { // estratos y granos
    for (let i = 0; i < L * 1.1; i++) { const y = y0 + i * 0.93 + 0.3, pts = []; for (let x = x0; x <= x0 + L; x += 0.12) pts.push([x, y + (fbm(x * 0.7, i * 7.3, 2) - 0.5) * 0.7]); linea(pts, 0.022, "rgba(150,122,86,.55)"); }
    for (let i = 0; i < L * L * 9; i++) { const x = x0 + ((i * 0.6180339) % 1) * L, y = y0 + ((i * 0.7548777) % 1) * L, a = 0.014 + (i % 5) * 0.008; u.fillStyle = i % 3 ? "rgba(255,250,236,.75)" : "rgba(140,112,78,.45)"; u.beginPath(); u.ellipse(X(x), Y(y), a * q, a * 0.7 * q, i, 0, 7); u.fill(); }
  } else {
    for (let i = 0; i < L * 1.5; i++) { let x = x0 + ((i * 0.618) % 1) * L, y = y0 + ((i * 0.7548) % 1) * L, a = -1.2 + (i % 4) * 0.35; const pts = [[x, y]]; for (let j = 0; j < 9; j++) { a += (noise(i * 3.1, j * 1.7, 2) - 0.5) * 0.7 + (-1.1 + (i % 4) * 0.3 - a) * 0.4; x += Math.cos(a) * 0.3; y += Math.sin(a) * 0.42; pts.push([x, y]); } linea(pts, 0.05, "rgba(58,70,92,.6)"); linea(pts.map(([x, y]) => [x + 0.045, y - 0.03]), 0.03, "rgba(226,234,244,.55)"); }
    for (let i = 0; i < L * L * 1.6; i++) { const x = x0 + ((i * 0.6180339) % 1) * L, y = y0 + ((i * 0.7548777) % 1) * L; u.fillStyle = i % 2 ? "rgba(70,82,104,.35)" : "rgba(232,238,246,.45)"; u.beginPath(); u.ellipse(X(x), Y(y), (0.03 + (i % 4) * 0.02) * q, 0.025 * q, i, 0, 7); u.fill(); }
  }
  const T = new THREE.CanvasTexture(t); T.colorSpace = THREE.SRGBColorSpace; T.anisotropy = 8; T.wrapS = T.wrapT = THREE.MirroredRepeatWrapping; return cache[k] = T;
};
/** Bloque de roca. zc: dónde acaba por delante (0 = cortado por el centro del tornillo). */
const roca = ({ zc, labio, cerca, dentro, atras = -3.6, pts, tono = 0 }) => {
  const k = `r${zc}${labio}${cerca}${atras}${pts ? "p" : ""}`; const g = new THREE.Group(), paso = cerca ? 0.055 : 0.16, x0 = cerca ? -1 : -2, L = cerca ? 7 : 20, y0 = cerca ? -3.5 : -10;
  if (!cache[k]) {
    const P = perfil(labio, paso).filter(([, y]) => !cerca || (pts ? y < 7 && y > -7.5 : y < 3.5 && y > -4)), nz = Math.ceil((zc - atras) / paso) + 1, pos = [], col = [], idx = [], borde = [], A = new THREE.Color(), B = new THREE.Color("#7F8DA0"), D = new THREE.Color("#B98E68");
    P.forEach(([x, y, nx, ny], i) => { const s = i * paso; for (let j = 0; j < nz; j++) { const z = zc - (j / (nz - 1)) * (zc - atras), fin = ss(atras, atras + 0.9, z), d = relieve(s, z, y, x, cerca, pts) - (1 - fin) * 0.5; const px = x + nx * d, py = y + ny * d; pos.push(px, py, z); if (!j) borde.push([px, py]);
      A.set("#B4BECB").lerp(B, 0.75 * ss(0.42, 0.58, fbm(s * 0.5, z * 0.5, 9))).lerp(D, 0.62 * ss(0.5, 0.6, fbm(s * 0.2 + 20, z * 0.6, 4))); if (noise(s * 9, z * 9, 1) > 0.78) A.multiplyScalar(0.88); col.push(A.r, A.g, A.b); } });
    for (let i = 0; i < P.length - 1; i++) for (let j = 0; j < nz - 1; j++) { const a = i * nz + j; idx.push(a, a + nz, a + 1, a + 1, a + nz, a + nz + 1); }
    const f = new THREE.BufferGeometry(); f.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); f.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); f.setIndex(idx); f.computeVertexNormals();
    const s = new THREE.Shape(); borde.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); const u = borde[borde.length - 1]; if (labio && !cerca) s.lineTo(17, u[1]); else s.lineTo(17, u[1]); s.lineTo(17, borde[0][1]);
    const l = new THREE.ShapeGeometry(s), q = l.attributes.position, uv = l.attributes.uv; for (let i = 0; i < q.count; i++) { uv.setXY(i, (q.getX(i) - x0) / L, (q.getY(i) - y0) / L); q.setZ(i, zc); } cache[k] = [f, l];
  }
  const [f, l] = cache[k]; const lu = mz("#ffffff", "#7C89A6", tono), mf = new THREE.Mesh(f, toon(lu, { vertexColors: true })), ml = new THREE.Mesh(l, toon(lu, { map: lienzo(dentro ? 1 : 0, x0, y0, L, cerca ? 2048 : 2600) })); mf.userData = { id: 1, fijo: 1 }; ml.userData = { id: dentro ? 2 : 1, fijo: 1 }; g.add(mf, ml); return g;
};
const M = (geo, c, id) => { const m = new THREE.Mesh(geo, toon(c)); m.userData.id = id; return m; };
const cil = (r1, r2, x0, x1, c, id, n = 28) => { const m = M(new THREE.CylinderGeometry(r1, r2, x1 - x0, n), c, id); m.rotation.z = Math.PI / 2; m.position.x = (x0 + x1) / 2; return m; }; // r1 en x0… (eje x)
const AC = "#CBD3DC", AC2 = "#AEB9C6", AMA = "#FFC02E";
/** Tuerca (6 lados) o arandela, con su agujero pasante. Eje x, centrada. */
const anillo = (R, r0, L, lados, c, id) => { const s = new THREE.Shape(); for (let i = 0; i < lados; i++) { const a = (i / lados) * Math.PI * 2; s[i ? "lineTo" : "moveTo"](Math.cos(a) * R, Math.sin(a) * R); } s.closePath(); const h = new THREE.Path(); h.absarc(0, 0, r0, 0, Math.PI * 2, true); s.holes.push(h); const g = new THREE.ExtrudeGeometry(s, { depth: L, bevelEnabled: false, curveSegments: 24 }); g.translate(0, 0, -L / 2); g.rotateY(Math.PI / 2); return M(g, c, id); };
/** Tornillo de expansión: varilla roscada, cuello fino, pieza que se abre (amarilla) y cono ANCHO EN LA PUNTA (fondo del agujero): al apretar, el cono viene hacia la tuerca,
 *  se mete en la pieza y la abre. `flojo` 1 = cono aún al fondo; `abre` 0–1 (exagerado para que se vea). */
export const tornillo = ({ abre = 1, saca = 0, tuerca = 0, sin = false, fuera = false, /** solo la tuerca y la arandela */ solo = false, flojo = 0, tg = 0, cae = null, oxt = 0 } = {}) => {
  const G0 = new THREE.Group(), g = new THREE.Group(); g.position.x = 0.075 * flojo; if (!solo) G0.add(g); g.add(cil(0.047, 0.047, -0.17, fuera ? 0 : 0.3, AC, 10)); for (let i = 0; i < (fuera ? 11 : 15); i++) { const t = M(new THREE.TorusGeometry(0.047, 0.0052, 8, 28), AC2, 10); t.rotation.y = Math.PI / 2; t.position.x = -0.163 + i * 0.0155; g.add(t); }
  if (!fuera) { g.add(cil(0.05, 0.05, 0.12, 0.33, AC, 10), cil(0.033, 0.033, 0.33, 0.43, AC2, 10), cil(0.033, 0.056, 0.42, 0.52, "#E6EBF0", 11), cil(0.056, 0.05, 0.52, 0.532, AC2, 11));
  for (let i = 0; i < 3; i++) { const a = 0.05 + 0.022 * abre, pts = [[0.038, 0], [0.05, 0], [0.051 + 0.003 * abre, 0.05], [a, 0.115], [a - 0.012, 0.115], [0.038 + 0.003 * abre, 0.05], [0.038, 0]].map(([x, y]) => new THREE.Vector2(x, y)), m = M(new THREE.LatheGeometry(pts, 14, i * 2.094 + 0.12 + 0.5, 1.85), AMA, 12); m.rotation.z = -Math.PI / 2; m.position.x = 0.36; G0.add(m); } }
  if (!sin) { const N = new THREE.Group(), n = anillo(0.098, 0.0515, 0.08, 6, oxt ? "#A9673F" : "#DDE3EA", 13); const gi = new THREE.Group(); gi.add(n); gi.rotation.x = 0.3 + tg; const w = anillo(0.112, 0.0525, 0.015, 30, AC2, 14);
    gi.position.x = -0.088 - tuerca; w.position.x += -0.04 - tuerca * 0.8; N.add(gi, w); if (cae) { N.position.set(cae[0], cae[1], 0); gi.rotation.z = cae[2]; w.rotation.z += cae[2] * 0.6; w.position.y -= Math.abs(cae[1]) * 0.12; } G0.add(N); }
  G0.position.x = -saca; return G0;
};
/** Chapa genérica: placa contra la roca y oreja doblada a 90° con el ojo. `giro` en grados alrededor del tornillo. */
const chapa = (giro = 0, hueco = 0, cae = null, oxido = 0, claro = 0, motas = 120) => {
  const col = (c) => (oxido ? "#" + new THREE.Color(c).lerp(new THREE.Color("#A8562B"), 0.8 * oxido).getHexString() : c);
  const g = new THREE.Group(), p = new THREE.Shape(); p.moveTo(-0.2, -0.16); p.lineTo(-0.2, 0.1); p.quadraticCurveTo(-0.2, 0.19, -0.1, 0.19); p.lineTo(0.08, 0.19); p.quadraticCurveTo(0.17, 0.19, 0.17, 0.1); p.lineTo(0.17, -0.12); p.quadraticCurveTo(0.17, -0.2, 0.08, -0.22); p.lineTo(-0.2, -0.3); const h = new THREE.Path(); h.absarc(0, 0, 0.056, 0, Math.PI * 2, false); p.holes.push(h);
  const b = M(new THREE.ExtrudeGeometry(p, { depth: 0.026, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.005, bevelSegments: 2 }), col(mz("#8FA0B4", "#CBD8E6", claro)), 15); b.rotation.y = -Math.PI / 2; b.position.x = -0.004; g.add(b); // (z, y) → plano de la pared
  const o = new THREE.Shape(); o.moveTo(0, 0.1); o.quadraticCurveTo(-0.1, 0.1, -0.2, 0); o.quadraticCurveTo(-0.46, -0.1, -0.46, -0.3); o.quadraticCurveTo(-0.45, -0.5, -0.26, -0.5); o.quadraticCurveTo(-0.1, -0.5, 0, -0.32); o.closePath(); const e = new THREE.Path(); e.absellipse(-0.265, -0.29, 0.118, 0.132, 0, Math.PI * 2, false, 0); o.holes.push(e);
  const q = M(new THREE.ExtrudeGeometry(o, { depth: 0.026, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.006, bevelSegments: 2 }), col(mz("#A3B3C6", "#E9F0F6", claro)), 16); q.position.z = -0.222; g.add(q);
  if (oxido) for (let i = 0; i < motas; i++) { const pl = i % 3 === 0, R = (0.008 + (i % 5) * 0.006) * oxido, tono = i % 4 === 0 ? "#D88A4A" : i % 2 ? "#7A3416" : "#95481F", u = (i * 0.6180339) % 1, v = (i * 0.7548777) % 1, m = M(new THREE.CircleGeometry(R, 9), tono, pl ? 15 : 16);
    if (pl) { const z = -0.18 + u * 0.32, y = -0.17 + v * 0.33; if (Math.hypot(z, y) < 0.12) continue; m.rotation.y = -Math.PI / 2; m.position.set(-0.0405, y, z); } else { const x = -0.03 - u * 0.4, y = 0.05 - v * 0.52, e = Math.hypot((x + 0.265) / 0.135, (y + 0.29) / 0.15), fu = Math.hypot((x + 0.25) / 0.19, (y + 0.28) / 0.2); if (e < 1 || (fu > 1 && !(x > -0.24 && y < 0.03 && y > -0.36 + (x + 0.24) * 0.2))) continue; m.position.set(x, y, -0.1885); } g.add(m); }
  g.rotation.x = giro * G; g.position.x = -hueco; if (cae) { g.position.x += cae[0]; g.position.y += cae[1]; g.rotation.z = cae[2]; } return g;
};
/* ---- la prueba de los diez seguros: cada uno en su sitio de la pared, y lo que deja al salir ---- */
const borde = (i, R, n = 13) => Array.from({ length: n }, (_, j) => { const a = (j / n) * Math.PI * 2, q = R * (0.8 + 0.42 * noise(i * 5.3 + Math.cos(a) * 1.7, Math.sin(a) * 1.7 + 4, 3)); return [Math.cos(a) * q * 1.08, Math.sin(a) * q]; });
/** Mancha irregular pegada a la pared, a `x` de ella. */
const plano = (B, k, x, c, id) => { const s = new THREE.Shape(); B.forEach(([y, z], j) => (j ? s.lineTo(z * k, y * k) : s.moveTo(z * k, y * k))); const m = M(new THREE.ShapeGeometry(s), c, id); m.rotation.y = -Math.PI / 2; m.scale.x = 1; m.position.x = x; return m; };
/** Trozo de roca que sale con el tornillo: ancho fuera, en punta dentro. */
const cono = (B, x0) => { const an = [[0, 1], [0.07, 0.95], [0.2, 0.66], [0.34, 0.36], [0.47, 0.17]], n = B.length, pos = [], P = (i, j) => { const [x, k] = an[i], [y, z] = B[j % n], q = k * (1 + (i && i < 4 ? 0.16 * (((j * 7 + i * 5) % 5) / 4 - 0.5) : 0)); return [x0 + x, y * q, z * q]; };
  for (let i = 0; i < an.length - 1; i++) for (let j = 0; j < n; j++) pos.push(...P(i, j), ...P(i + 1, j), ...P(i, j + 1), ...P(i, j + 1), ...P(i + 1, j), ...P(i + 1, j + 1)); for (let j = 0; j < n; j++) pos.push(x0 + 0.47, 0, 0, ...P(4, j + 1), ...P(4, j));
  const f = new THREE.BufferGeometry(); f.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); f.computeVertexNormals(); const g = new THREE.Group(); g.add(M(f, "#EBD9B6", 41)); g.add(plano(B, 1, x0 - 0.004, "#AEB9C7", 42)); return g; };
/** q: { y, z, tipo: roca|sale|parte, giro, oxido, sal (dm hacia fuera), cae: [dy, rz, rx], roto } */
const seguro = (q, i) => { const G0 = new THREE.Group(), m = new THREE.Group(), B = borde(i, 0.37); G0.position.set(0, q.y, q.z); G0.add(m); m.scale.setScalar(Math.max(0.01, q.esc ?? 1));
  if (q.roto) { if (q.tipo === "roca") G0.add(plano(B, 1.06, -0.03, "#F0DFBE", 43), plano(B.map(([y, z]) => [y - 0.02, z + 0.03]), 0.72, -0.034, "#C2A272", 44), plano(B.map(([y, z]) => [y - 0.03, z + 0.05]), 0.36, -0.038, "#6B5538", 45)); else if (q.tipo === "sale") { const h = M(new THREE.CircleGeometry(0.085, 18), "#2E2A2B", 46); h.rotation.y = -Math.PI / 2; h.position.x = -0.03; G0.add(h); } else G0.add(cil(0.05, 0.05, -0.05, 0.02, "#EDF2F7", 47, 14)); }
  if (q.ido || q.esc <= 0) return G0;
  m.position.set(-(q.sal ?? 0), -(q.cae?.[0] ?? 0), 0); m.rotation.set((q.cae?.[2] ?? 0), 0, (q.cae?.[1] ?? 0));
  m.add(tornillo({ tuerca: 0.012, abre: 0.6, fuera: q.tipo === "parte", oxt: q.oxido > 0.5 }), chapa(q.giro ?? -36, 0.004, null, q.oxido, 0.75, 26)); if (q.tipo === "roca" && q.roto) m.add(cono(B, -0.01)); return G0; };
const OJO = [-0.265, -0.37, -0.21];
const aro = (x, y, z, h, w, c, id) => { const P = [], n = 40; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, e = (v) => Math.sign(v) * Math.abs(v) ** 0.72; P.push(new THREE.Vector3(x, y + e(Math.cos(a)) * h / 2, z + e(Math.sin(a)) * w / 2)); } return M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P, true), 90, 0.052, 12, true), c, id); };
/** Cinta exprés que cuelga del ojo de la chapa. `larga` = hasta el arnés. */
const cinta = (pend = 0) => { const p = new THREE.Group(), g = new THREE.Group(), [x, y, z] = [0, 0, 0]; p.add(g); p.position.set(...OJO); p.rotation.z = pend * G; g.add(aro(x, y - 0.49, z, 0.98, 0.56, "#E3E8EE", 20), aro(x, y - 2.33, z, 0.98, 0.56, "#E3E8EE", 23)); const c = M(new THREE.BoxGeometry(0.05, 1.02, 0.17), "#12A594", 21); c.position.set(x, y - 1.41, z); g.add(c); for (const d of [0.98, 1.84]) { const t = M(new THREE.BoxGeometry(0.08, 0.16, 0.2), "#0B7F72", 22); t.position.set(x, y - d, z); g.add(t); } return p; };
export const ENGANCHE = [OJO[0], OJO[1] - 2.7, OJO[2]];
/** Fondo del mosquetón de abajo con la cinta girada `pend` grados. */
export const engancheEn = (pend = 0) => [OJO[0] + 2.7 * Math.sin(pend * G), OJO[1] - 2.7 * Math.cos(pend * G), OJO[2]];
/** Punto de la chapa (x, y, z locales) con giro `th`. */
export const enChapa = (th, x = -0.27, y = -0.3, z = -0.21) => [x, y * Math.cos(th * G) - z * Math.sin(th * G), y * Math.sin(th * G) + z * Math.cos(th * G)];
/* ---- la mano: índice estirado hacia +x, dorso a cámara, pulgar arriba ---- */
const uña = (d) => d === "thumb" ? new THREE.Vector3(-0.55, -0.1, 0.8) : new THREE.Vector3(0, 0, 1);
const poses = {};
const ponMano = (g, { pos, rot, tipo }, piel, manga) => {
  const H4 = new THREE.Matrix4().compose(V(pos), new THREE.Quaternion().setFromEuler(new THREE.Euler(rot[0] * G, rot[1] * G, rot[2] * G, "ZYX")), new THREE.Vector3(1, 1, 1)), k = tipo;
  if (!poses[k]) { const q = { index: [4, 5, 3, 0], middle: [74, 92, 50, 0], ring: [80, 94, 52, 0], pinky: [84, 92, 52, 2], thumb: [6, 10, 10, 14] }; if (tipo === "sujeta") q.thumb = [26, 34, 26, 34]; if (tipo === "empuja") q.thumb = [14, 26, 24, 30]; if (tipo === "puno") { q.index = [78, 96, 52, 0]; q.thumb = [34, 44, 34, 44]; } if (tipo === "abierta") { q.index = [4, 6, 4, -13]; q.middle = [2, 5, 4, -3]; q.ring = [4, 6, 4, 7]; q.pinky = [6, 8, 5, 16]; q.thumb = [-34, 30, -6, -4]; } poses[k] = q; }
  const q = poses[k], Mt = mano.fk(q); let m = mano.geo(Mt); m.applyMatrix4(H4); m = LoopSubdivision.modify(m, 1, { split: false, uvSmooth: false, preserveEdges: false, flatOnly: false }); m = mergeVertices(new THREE.BufferGeometry().setAttribute("position", m.attributes.position), 1e-4); m.computeVertexNormals(); g.add(M(m, piel, 30));
  const R3 = new THREE.Matrix4().extractRotation(H4), pts = [[0, 0, 0], [0, -0.8, 0.02], [0, -2.2, 0.0], [0, -4.8, -0.1]].map((p) => V(p).applyMatrix4(H4)), cu = new THREE.CatmullRomCurve3(pts), br = new THREE.TubeGeometry(cu, 40, 1, 28), P = br.attributes.position, N = 29, zz = new THREE.Vector3(0, 0, 1).applyMatrix4(R3);
  for (let i = 0; i <= 40; i++) { const c = cu.getPointAt(i / 40), t = i / 40, a = (tipo === "abierta" ? 0.265 : 0.31) + 0.16 * ss(0, 0.6, t), b = 0.22 + 0.17 * ss(0, 0.6, t); for (let j = 0; j < N; j++) { const n = i * N + j, d = new THREE.Vector3(P.getX(n), P.getY(n), P.getZ(n)).sub(c), dz = d.dot(zz); d.addScaledVector(zz, -dz).multiplyScalar(a).addScaledVector(zz, dz * b); P.setXYZ(n, c.x + d.x, c.y + d.y, c.z + d.z); } } br.computeVertexNormals(); g.add(M(br, piel, 30));
  g.add(M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([0.24, 0.5, 0.75, 1].map((t) => cu.getPointAt(t))), 24, 0.5, 28), manga, 31));
  for (const f of ["index", "thumb"]) { const ch = mano.cadena(f), A = mano.hueso[ch[2]], B = mano.hueso[ch[3]], y = B.clone().sub(A).normalize(), n = uña(f); n.addScaledVector(y, -n.dot(y)).normalize(); const x = y.clone().cross(n), Rr = f === "thumb" ? 0.09 : 0.075, C = A.clone().lerp(B, f === "thumb" ? 0.8 : 0.72).addScaledVector(n, Rr * 0.72), e = M(new THREE.SphereGeometry(1, 16, 12), "#F6D3BA", 32); e.matrixAutoUpdate = false; e.matrix.copy(H4).multiply(Mt[ch[2]]).multiply(new THREE.Matrix4().makeBasis(x, y, n).setPosition(C)).multiply(new THREE.Matrix4().makeScale(Rr * 0.72, Rr * 0.95, Rr * 0.35)); g.add(e); }
};
const camara = (c) => { const k = new THREE.PerspectiveCamera(c.fov ?? 24, W / H, 0.2, 400); k.position.set(...c.pos); if (c.roll) k.up.set(Math.sin(c.roll * G), Math.cos(c.roll * G), 0); k.lookAt(...c.mira); k.updateMatrixWorld(); return k; };
/** Cámara por giro (°, desde el frente hacia el vacío), alto de lo que se ve (dm) y centro. */
export const cam = (giro, alto, mira, pica = 6, roll = 0) => { const d = alto / 2 / Math.tan(12 * G), a = giro * G, p = pica * G; return { pos: [mira[0] - Math.sin(a) * Math.cos(p) * d, mira[1] + Math.sin(p) * d, mira[2] + Math.cos(a) * Math.cos(p) * d], mira, roll }; };
export const proy = (p, c) => { const k = camara(c), v = V(p), d = v.clone().applyMatrix4(k.matrixWorldInverse).z, q = v.project(k); return { x: (q.x + 1) * 540, y: (1 - q.y) * 960, m: 960 / Math.tan(((c.fov ?? 24) / 2) * G) / -d }; };
/** Dónde están los diez seguros de la prueba [y, z] (dos columnas de cinco). */
export const DIEZ = [[1.72, -1.5], [1.64, 0.5], [0.84, -1.36], [0.88, 0.6], [0.02, -1.52], [-0.04, 0.46], [-0.86, -1.38], [-0.82, 0.62], [-1.7, -1.52], [-1.74, 0.5]];
/** o: { cam, roca: null | { zc, labio, cerca, dentro }, tornillo, chapa: { giro, hueco }, cinta, mano } */
export const dibuja = (o) => {
  const s = new THREE.Scene(), g = new THREE.Group(); if (o.roca) s.add(roca(o.roca)); s.add(g);
  if (o.roca?.dentro) { const h = M(new THREE.PlaneGeometry(0.63, 0.128), "#5B4A36", 3); h.position.set(0.315, 0, 0.004); g.add(h); }
  if (o.tornillo) { const t = tornillo(o.tornillo); if (o.tornillo.pos) { t.position.set(...o.tornillo.pos); t.rotation.set(...(o.tornillo.rot ?? [0, 0, 0]).map((v) => v * G)); } g.add(t); } if (o.chapa) g.add(chapa(o.chapa.giro, o.chapa.hueco, o.chapa.cae, o.chapa.oxido, o.chapa.claro)); if (o.prueba) o.prueba.forEach((q, i) => g.add(seguro(q, i))); if (o.cinta) g.add(cinta(o.pend)); if (o.mueve) g.position.set(...o.mueve); if (o.mano) ponMano(g, o.mano, o.mano.piel ?? "#C98F66", o.mano.manga ?? "#C8453B");
  s.traverse((m) => { if (m.isMesh) m.castShadow = m.receiveShadow = true; });
  const cerca = o.roca ? o.roca.cerca : (o.escala ?? 1), alta = typeof o.roca?.labio === "string" /* la pared baja mucho: la sombra tiene que llegar */, e = o.prueba ? 4.6 : cerca ? 3.4 : alta ? 28 : 13, K = cerca ? 1.4 : 4; s.add(new THREE.AmbientLight("#cfd8ff", 1.05)); const l = new THREE.DirectionalLight("#fff1dc", 2.4); l.position.set(-3.4 * K, 5.2 * K, 6.4 * K); l.castShadow = true; l.shadow.mapSize.set(alta ? 4096 : 2048, alta ? 4096 : 2048); Object.assign(l.shadow.camera, { left: -e, right: e, top: e, bottom: -e, near: alta ? -30 : 0.5, far: alta ? 90 : 60 }); l.shadow.radius = 2; l.shadow.bias = -0.0006; l.shadow.normalBias = cerca ? 0.008 : 0.03; s.add(l);
  const C = camara(o.cam), dist = V(o.cam.pos).distanceTo(V(o.cam.mira)); r.setClearColor(0, 0); r.setRenderTarget(t1); r.clear(); r.render(s, C);
  const cm = []; s.traverse((m) => { if (!m.isMesh) return; const x = new THREE.ShaderMaterial({ side: 2, uniforms: { id: { value: m.userData.id || 2 } }, vertexShader: "varying vec3 n;void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "varying vec3 n;uniform float id;void main(){gl_FragColor=vec4(normalize(n),id);}" }); m.material.dispose(); m.material = x; cm.push(x); });
  r.setRenderTarget(t2); r.clear(); r.render(s, C);
  const zl = (dist * 0.012).toFixed(3), gr = cerca ? "3.2" : "2.2", qs = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: { a: { value: t1.texture }, b: { value: t2.texture }, d: { value: t2.depthTexture }, px: { value: new THREE.Vector2(1 / W, 1 / H) } }, vertexShader: "varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",
    fragmentShader: `varying vec2 u;uniform sampler2D a,b,d;uniform vec2 px;float Z(vec2 p){float z=texture2D(d,p).r*2.-1.;return 2.*.2*400./(400.2-z*399.8);}
    void main(){vec4 c4=texture2D(a,u);vec3 c=c4.a>0.?c4.rgb/c4.a:c4.rgb;float e=0.,f=0.;vec4 n0=texture2D(b,u);float z0=Z(u);
    for(int i=0;i<16;i++){float t=float(i)*.3927;vec2 o=vec2(cos(t),sin(t));vec4 n=texture2D(b,u+o*px*${gr});float z=Z(u+o*px*${gr});
    if(abs(n.a-n0.a)>.5)e+=1.;if(abs(z-z0)>${zl})e+=.8;vec4 m=texture2D(b,u+o*px*1.8);if(n0.a>.5&&m.a>.5&&dot(m.xyz,n0.xyz)<.5)f+=.7;}
    float k=clamp(smoothstep(1.5,5.,e)+.55*smoothstep(1.5,5.,f),0.,1.);c=mix(c,vec3(.006,.012,.03),k);gl_FragColor=vec4(c,max(c4.a,k*step(.5,max(n0.a,e))));
    #include <colorspace_fragment>
    }` })), s2 = new THREE.Scene(); s2.add(qs); r.setRenderTarget(null); r.setClearColor(0, 0); r.clear(); r.render(s2, new THREE.Camera());
  g.traverse((m) => m.isMesh && m.geometry.dispose()); cm.forEach((x) => x.dispose()); qs.material.dispose(); qs.geometry.dispose(); l.shadow.map && l.shadow.map.dispose();
  return r.domElement;
};
