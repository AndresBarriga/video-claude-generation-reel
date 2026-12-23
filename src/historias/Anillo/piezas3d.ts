// @ts-nocheck
// E139 · piezas 3D (dm): alianza a medida del dedo, pie de gato con pierna, apoyo de pie, pared y presas de relleno.
import * as THREE from "three";
import { fbm, malla, noise, smin } from "../../piezas/mano3d/sdf";
const G = Math.PI / 180, V = (a) => new THREE.Vector3(...a);
export const ss = (a, b, t) => { t = Math.min(1, Math.max(0, (t - a) / (b - a))); return t * t * (3 - 2 * t); };
const ell = (x, y, z, a, b, c) => { const k0 = Math.hypot(x / a, y / b, z / c), k1 = Math.hypot(x / (a * a), y / (b * b), z / (c * c)); return k1 < 1e-6 ? -Math.min(a, b, c) : k0 * (k0 - 1) / k1; };
const cap = (p, a, b, ra, rb) => { const ab = b.map((v, i) => v - a[i]), ap = p.map((v, i) => v - a[i]), t = Math.min(1, Math.max(0, (ap[0] * ab[0] + ap[1] * ab[1] + ap[2] * ab[2]) / (ab[0] ** 2 + ab[1] ** 2 + ab[2] ** 2))); return Math.hypot(...ap.map((v, i) => v - ab[i] * t)) - (ra + (rb - ra) * t); };
const geoSdf = (f, caja, h, color) => { const m = malla(f, caja, h), g = new THREE.BufferGeometry(), C = new Float32Array(m.P.length), A = new THREE.Color(); for (let i = 0; i < C.length; i += 3) { color(A, m.P[i], m.P[i + 1], m.P[i + 2], m.N[i + 1]); A.toArray(C, i); } g.setAttribute("position", new THREE.BufferAttribute(m.P, 3)); g.setAttribute("normal", new THREE.BufferAttribute(m.N, 3)); g.setAttribute("color", new THREE.BufferAttribute(C, 3)); g.setIndex(m.T); return g; };

/** Alianza: aro que sigue la sección real del dedo. `sube` = desliza hacia la punta (dm), `ladea` = grados que se inclina (Kupfer 1999: el anillo se ladea y muerde por un lado). */
export const alianza = (mano, { t = 0.5, sube = 0, ladea = 0, ancho = 0.036, grueso = 0.019, arco = null } = {}) => {
  const a = mano.hueso["ring-finger-phalanx-proximal"], b = mano.hueso["ring-finger-phalanx-intermediate"], y = b.clone().sub(a), l = y.length(); y.normalize();
  const n = new THREE.Vector3(0, 0, 1); n.addScaledVector(y, -n.dot(y)).normalize(); const x = y.clone().cross(n), k = mano.nom.indexOf("ring-finger-phalanx-proximal"), E = [9, -9, 9, -9], d = new THREE.Vector3();
  mano.v.forEach((v, i) => { const w = mano.j[i].reduce((s, q, c) => s + (q === k ? mano.w[i][c] : 0), 0); d.copy(v).sub(a); const h = d.dot(y); if (w < 0.5 || Math.abs(h - t * l) > 0.05) return; const px = d.dot(x), pn = d.dot(n); E[0] = Math.min(E[0], px); E[1] = Math.max(E[1], px); E[2] = Math.min(E[2], pn); E[3] = Math.max(E[3], pn); });
  const rx = (E[1] - E[0]) / 2 + 0.002, rn = (E[3] - E[2]) / 2 + 0.002, c = a.clone().addScaledVector(y, t * l + sube).addScaledVector(x, (E[0] + E[1]) / 2).addScaledVector(n, (E[2] + E[3]) / 2);
  const N = 72, S = 14, P = [], I = [], sp = (v, e) => Math.sign(v) * Math.abs(v) ** e;
  for (let i = 0; i < N; i++) { const q = arco ? (arco[0] + ((arco[1] - arco[0]) * i) / (N - 1)) * G : (i / N) * Math.PI * 2; for (let j = 0; j < S; j++) { const f = (j / S) * Math.PI * 2, r = grueso * sp(Math.cos(f), 0.7) + grueso * 0.4, h = ancho * sp(Math.sin(f), 0.6); const X = Math.cos(q) * (rx + r), Z = Math.sin(q) * (rn + r), la = ladea * G; const p = c.clone().addScaledVector(x, X).addScaledVector(n, Z * Math.cos(la) - h * Math.sin(la)).addScaledVector(y, h * Math.cos(la) + Z * Math.sin(la)); P.push(p.x, p.y, p.z); if (!arco || i < N - 1) I.push(i * S + j, ((i + 1) % N) * S + j, i * S + (j + 1) % S, ((i + 1) % N) * S + j, ((i + 1) % N) * S + (j + 1) % S, i * S + (j + 1) % S); } }
  if (arco) for (const i of [0, N - 1]) for (let j = 1; j < S - 1; j++) i ? I.push(i * S, i * S + j, i * S + j + 1) : I.push(0, j + 1, j);
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(P), 3)); g.setIndex(I); g.computeVertexNormals(); return { g, c, x, y, n };
};

/** Pie de gato: punta en el origen mirando a −z, talón en +z. Goma negra abajo y en la puntera, dos velcros. */
let gato; export const pieDeGato = () => {
  if (gato) return gato;
  const f = (x, y, z) => {
    const cx = x + 0.1 * Math.sin(Math.min(1, z / 1.3) * 1.6) - 0.05; // horma algo asimétrica
    let d = ell(cx, y - 0.2 + 0.05 * z, z - 0.52, 0.4, 0.27, 0.58); d = smin(d, ell(cx, y - 0.3, z - 1.15, 0.42, 0.38, 0.8), 0.25); d = smin(d, ell(x, y - 0.42, z - 1.95, 0.34, 0.5, 0.5), 0.3); d = smin(d, cap([x, y, z], [0, 0.6, 1.72], [0, 1.15, 1.9], 0.33, 0.3), 0.22);
    d = Math.max(d, y - 1.02 + 0.1 * (z - 1.8)); d = Math.max(d, -(y + 0.02 - 0.09 * Math.sin((z - 0.5) * 1.6)));
    for (const [z0, s] of [[1.02, 0.35], [1.38, 0.45]]) { const q = Math.abs(z - z0 - s * (y - 0.6)) - 0.12; d = Math.min(d, Math.max(d - 0.035, q, 0.3 - y)); }
    return d; };
  return gato = geoSdf(f, [-0.65, 0.65, -0.2, 1.2, -0.2, 2.6], 0.0165, (A, x, y, z) => {
    const e = 0.022, mez = (c, k) => k > 0 && A.lerp(new THREE.Color(c), k); A.set("#E5484D"); // bordes suavizados: el color va por vértice
    for (const [z0, q] of [[1.02, 0.35], [1.38, 0.45]]) mez("#F4F1EA", ss(e, -e, Math.abs(z - z0 - q * (y - 0.6)) - 0.118) * ss(0.3, 0.34, y)); mez("#8E2B31", ss(0.92, 0.95, y));
    const b = 0.17 + 0.17 * ss(0.75, 0.1, z) + 0.2 * ss(1.95, 2.3, z); mez("#23262E", ss(b + e, b - e, y)); mez("#4A505D", ss(0.02, 0.008, Math.abs(y - 0.075))); });
};
/** Pierna desde el tobillo del pie de gato: piel, y pantalón con arrugas. pts en el mundo. */
export const pierna = (pts, r0 = 0.3, r1 = 0.78) => {
  const cu = new THREE.CatmullRomCurve3(pts.map(V)), tira = (a, b, f, n) => { const L = b - a, g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 14 }, (_, i) => cu.getPointAt(a + (L * i) / 13))), n, 1, 30), P = g.attributes.position, c = new THREE.Vector3(); for (let i = 0; i <= n; i++) { cu.getPointAt(a + (L * i) / n, c); for (let j = 0; j <= 30; j++) { const k = i * 31 + j, q = (j / 30) * Math.PI * 2, R = f(i / n, q); P.setXYZ(k, c.x + (P.getX(k) - c.x) * R, c.y + (P.getY(k) - c.y) * R, c.z + (P.getZ(k) - c.z) * R); } } g.computeVertexNormals(); return g; };
  return { piel: tira(0, 0.24, (t) => r0 * (1 - 0.1 * Math.sin(t * 3)), 12), tela: tira(0.17, 1, (t, q) => (r0 + 0.1 + (r1 - r0) * ss(0, 0.75, t)) * (1 + 0.035 * Math.sin(t * 34 + 2 * Math.sin(q)) * (1 - t)) + (t < 0.03 ? 0.03 : 0), 64) };
};
/** Apoyo de pie: canto pequeño y redondeado, limpio. */
let apoyoG; export const apoyoPie = () => apoyoG ??= geoSdf((x, y, z) => { const X = Math.abs(x) - 0.62 + 0.3 * z, Y = Math.abs(y + 0.12 * z) - 0.2, Z = Math.abs(z) - 0.42, r = 0.13; return Math.hypot(Math.max(X, 0), Math.max(Y, 0), Math.max(Z, 0)) + Math.min(Math.max(X, Y, Z), 0) - r + 0.05 * fbm(x * 1.6, y * 1.6, z * 1.6 + 4); }, [-0.95, 0.95, -0.55, 0.5, -0.1, 0.75], 0.025, (A, x, y, z) => A.set("#F2B705"));

/** Presa de relleno, distinta con cada semilla. */
export const relleno = (s) => { const g = new THREE.SphereGeometry(1, 40, 26), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), k = 1 + 0.35 * fbm(x * 1.3 + s * 9, y * 1.3, z * 1.3 + s) + 0.1 * Math.floor(noise(x * 2 + s, y * 2, z * 2) * 3); P.setXYZ(i, x * k, y * k * 0.62 + (y > 0 ? -0.1 * z : 0), Math.max(0, z) * k * 0.7); } g.computeVertexNormals(); return g; };
/** Panel de rocódromo pintado, con juntas, insertos y brochazos. */
export const texPared = (base) => {
  const c = document.createElement("canvas"); c.width = c.height = 1536; const x = c.getContext("2d"), u = 1536 / 12.2; x.fillStyle = base; x.fillRect(0, 0, 1536, 1536);
  for (let i = 0; i < 420; i++) { const a = (i * 733) % 1536, b = (i * 1291) % 1536, l = 60 + ((i * 97) % 240); x.strokeStyle = i % 2 ? "rgba(255,255,255,.028)" : "rgba(0,20,30,.035)"; x.lineWidth = 6 + (i % 5) * 5; x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(a + l / 2, b + 12, a + l, b - 6); x.stroke(); }
  for (let i = 0; i < 26; i++) { const a = (i * 911) % 1536, b = (i * 577) % 1536; x.fillStyle = "rgba(255,255,255,.07)"; x.beginPath(); x.ellipse(a, b, 26 + (i % 4) * 14, 14 + (i % 3) * 9, i, 0, 7); x.fill(); }
  for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { const a = (i * 2.03 + (j & 1 ? 1.4 : 0.4)) * u, b = (j * 2.03 + 1) * u; x.fillStyle = "rgba(255,255,255,.16)"; x.beginPath(); x.arc(a + 2, b + 3, 0.085 * u, 0, 7); x.fill(); x.fillStyle = "#12262B"; x.beginPath(); x.arc(a, b, 0.075 * u, 0, 7); x.fill(); }
  x.strokeStyle = "rgba(8,24,30,.75)"; x.lineWidth = 7; x.strokeRect(0, 0, 1536, 1536); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
};
/** Pared del laboratorio: clara, con rejilla de medida. */
export const texRejilla = () => { const c = document.createElement("canvas"); c.width = c.height = 1024; const x = c.getContext("2d"); x.fillStyle = "#DCE5E4"; x.fillRect(0, 0, 1024, 1024); for (let i = 0; i <= 24; i++) { const q = (i / 24) * 1024; x.strokeStyle = i % 6 ? "rgba(60,100,110,.13)" : "rgba(60,100,110,.34)"; x.lineWidth = i % 6 ? 2 : 4; x.beginPath(); x.moveTo(q, 0); x.lineTo(q, 1024); x.moveTo(0, q); x.lineTo(1024, q); x.stroke(); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(8, 8); t.anisotropy = 8; return t; };
/** Banco del ensayo: el anillo se carga hacia la punta con dos cables, un gancho y un poste con discos. lab: { p: centro del anillo, baja, discos: [{ r, h, c, x }] } (x: desplazamiento lateral al entrar). */
export const banco = (mas, toon, { p: [X, Y, Z], baja = 0, discos = [] }) => {
  const tubo = (pts, r, c) => mas(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(V)), 40, r, 12), toon(c)), 12), y1 = Y - 1.12 - baja;
  for (const d of [-1, 1]) tubo([[X, Y - 0.03, Z + d * 0.125], [X, Y - 0.45, Z + d * 0.19], [X, y1 + 0.14, Z + d * 0.1], [X, y1, Z]], 0.02, "#5D6B78");
  const an = mas(new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.034, 12, 36), toon("#C9D2DB")), 15, [X, y1 - 0.11, Z]); an.rotation.y = 0.5; const pie = y1 - 1.5;
  const po = mas(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.28, 18), toon("#AEB6C0")), 16, [X, y1 - 0.86, Z]); po.userData.id = 16; mas(new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.33, 0.1, 40), toon("#7F8A97")), 17, [X, pie, Z]);
  let y = pie + 0.05; discos.forEach(({ r, h, c, x = 0, dy = 0 }, i) => { const g = new THREE.Group(); void g; mas(new THREE.Mesh(new THREE.LatheGeometry([[0.06, 0], [r * 0.94, 0], [r, h * 0.14], [r, h * 0.86], [r * 0.94, h], [r * 0.5, h], [r * 0.46, h * 0.86], [0.2, h * 0.86], [0.18, h * 1.04], [0.06, h * 1.04]].map(([a, b]) => new THREE.Vector2(a, b)), 64), toon(c)), 18 + i, [X + x, y + dy, Z]); y += h + 0.012; });
};
