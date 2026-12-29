// @ts-nocheck
// E137 · los tres aparatos con el recorrido REAL de la cuerda (láminas de Petzl «Lowering» y manual Mammut Smart 2.0, fig. 2 y 6).
// La cuerda del escalador entra por arriba, da la vuelta al mosquetón y la de freno sale por encima del morro y cuelga por delante.
import * as THREE from "three";
import { REPARTO } from "../../piezas/kit/Personas";
import { agarre, cuerda, fino, G, ID, L, malla, MANGA, mezQ, pinta, placa, ponMano, puno, tubo, V } from "./motor3d";
export { ID, prepara, proy } from "./motor3d";
const AC = "#D3DAE2", ACS = "#8C99A8", NE = "#2F3646", U = [0.4, 0.917]; // U: dirección de la cuerda hacia el escalador
const gira = (a, [x, y, z = 0]) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a), z];
export const baja = (p) => [[p[0] + 3.4 * U[0] * 2.2, p[1] + 3.4 * U[1] * 2.2, 0], [p[0] + 3.4 * U[0], p[1] + 3.4 * U[1], 0], [p[0] + 1.2 * U[0], p[1] + 1.2 * U[1], 0], [p[0] + 0.35 * U[0], p[1] + 0.35 * U[1], 0], p];
/** Quien asegura (tronco, arnés, anilla) y el mosquetón de seguro, cuyo lado ancho pasa por el origen. */
export const arnes = (g, giroMosq = 0.55) => {
  const c = ID.cuerpo, tr = malla(new THREE.CylinderGeometry(1.45, 1.26, 5.4, 40), MANGA, c); tr.scale.z = 1.25; tr.position.set(-3.3, 2.72, 0); tr.rotation.z = 0.05; g.add(tr);
  const pa = malla(new THREE.CylinderGeometry(1.24, 1.5, 1.9, 40), "#6A5C50", c + 1); pa.scale.z = 1.25; pa.position.set(-3.2, -0.95, 0); g.add(pa);
  for (const z of [-0.95, 0.95]) { const p = malla(new THREE.CylinderGeometry(0.98, 0.8, 6, 32), "#6A5C50", c + 2); p.position.set(-3.05, -4.4, z); p.rotation.z = -0.05; g.add(p); const b = malla(new THREE.CylinderGeometry(1.06, 1.05, 0.42, 36, 1), "#8E2A66", c + 3); b.position.set(-3.08, -2.55, z); b.rotation.z = 0.16; g.add(b); }
  const ci = malla(new THREE.CylinderGeometry(1.47, 1.47, 0.6, 44), "#8E2A66", c + 3); ci.scale.z = 1.25; ci.position.set(-3.3, -0.05, 0); g.add(ci); const ri = malla(new THREE.CylinderGeometry(1.52, 1.52, 0.17, 44), "#C2338A", c + 3); ri.scale.z = 1.25; ri.position.set(-3.3, 0.05, 0); g.add(ri);
  const l = V([-0.86, -0.51, 0]).normalize(), n = V([-l.y, l.x, 0]), w = V([0, 0, 1]).multiplyScalar(Math.cos(giroMosq)).addScaledVector(n, Math.sin(giroMosq)), p = (a, b) => l.clone().multiplyScalar(a).addScaledVector(w, b).toArray();
  g.add(tubo([p(0, 0), p(0.02, 0.2), p(0.13, 0.35), p(0.34, 0.39), p(0.78, 0.28), p(1.06, 0.17), p(1.16, 0), p(1.06, -0.17), p(0.78, -0.26), p(0.34, -0.37), p(0.13, -0.34), p(0.02, -0.2)], 0.068, "#A9B4C2", ID.mosq, true, 140));
  const se = malla(new THREE.CylinderGeometry(0.115, 0.115, 0.4, 20), ACS, ID.mosq + 1); se.position.set(...p(0.6, 0.325)); se.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), V(p(0.78, 0.28)).sub(V(p(0.4, 0.375))).normalize()); g.add(se);
  const f = p(1.1, 0), an = tubo([[f[0] + 0.02, f[1] + 0.03, 0], [f[0] - 0.12, f[1] + 0.17, 0], [-1.5, 0.02, 0], [-1.72, 0.02, 0], [-1.78, -0.45, 0], [-1.72, -0.95, 0], [-1.45, -0.95, 0], [f[0] - 0.12, f[1] - 0.14, 0]], 0.085, "#C2338A", ID.mosq + 2, true); an.scale.z = 1.9; g.add(an);
};
/** Mano que empuña un mango de radio R: el punto `c` queda en el centro del puño, `ang` (grados) es hacia dónde apunta el mango por el lado del pulgar. */
export const empuna = (g, { c, ang = 90, R, izq, codo, q, abre = 0, y = 0.8, z = -0.24 - R }) => { const a = (ang - 168.7) * G, w = [c[0] + Math.sin(a) * y, c[1] - Math.cos(a) * y, izq ? -(c[2] ?? 0) - z : (c[2] ?? 0) - z + abre]; ponMano(g, { q: q ?? agarre(R, y, z), pos: w, rot: [0, 0, a / G], izq, codo }); return w; };
/* ---------- tubo asistido (genérico) ---------- */
const CUERPO = [[-0.34, 0.36], [-0.1, 0.47], [0.4, 0.42], [0.95, 0.33], [1.16, 0.22], [1.15, 0.03], [1.03, 0.0], [0.93, 0.12], [0.7, 0.14], [0.52, 0.02], [0.42, -0.2], [0.24, -0.44], [0.0, -0.5], [-0.22, -0.38], [-0.4, -0.05]];
const HUECO = [[-0.1, -0.3], [0.04, -0.36], [0.17, -0.22], [0.27, 0.1], [0.2, 0.25], [0.06, 0.2], [-0.06, 0.0]];
/** morro 0 = abajo (bloquea) · 1 = horizontal (bajar normal) · 2 = arriba del todo (abierto de más: casi no frena). */
export const angulo = (m) => (m <= 1 ? L(-30, 6, m) : L(6, 50, m - 1)) * G;
export const tuboAsistido = (g, m) => {
  const a = angulo(m), d = new THREE.Group(); d.add(placa(CUERPO, 0.1, 0.055, AC, ID.aparato, [HUECO])); d.add(placa(CUERPO, -0.155, 0.055, AC, ID.aparato, [HUECO]));
  d.add(placa([[0.46, 0.26], [0.95, 0.2], [1.12, 0.14], [1.2, -0.02], [1.04, -0.08], [0.93, 0.05], [0.72, 0.07], [0.55, -0.04], [0.46, -0.2], [0.36, -0.1]], -0.11, 0.22, NE, ID.aparato + 1, [], 0.03));
  for (const [x, y] of [[-0.24, 0.3], [0.56, 0.22], [1.0, 0.2]]) { const t = malla(new THREE.CylinderGeometry(0.045, 0.045, 0.37, 16), ACS, ID.aparato + 2); t.rotation.x = Math.PI / 2; t.position.set(x, y, 0); d.add(t); }
  d.rotation.z = a; g.add(d); return a;
};
/** La mano que frena, en la cuerda. k 1 = puño cerrado · 0 = floja. */
const CERRADA = () => ({ ...agarre(0.066, 0.66, -0.285, false, [8, 1, -7, -15]), thumb: [-31, -73, -10, -25] }); // el pulgar queda por dentro, tapado por el puño
export const freno = (g, c, k, yF, codo) => { const y = L(0.8, 0.66, k), z = L(-0.32, -0.285, k); return empuna(g, { c, R: 0.066, y, z, q: mezQ(puno(0, [30, 20, 8, 6]), CERRADA(), k), abre: 0.1 * (1 - k), codo: codo ?? [-2.5, yF - 1.3, 1.9] }); };
/** Dónde queda el puño de la mano guía: la cuerda cuelga justo delante de la punta del morro. */
const colgada = (a) => { const p = gira(a, [1.16, 0.4]); return p[0] + 0.24; };
export type _ = 0;
/** o: { cam, tipo?, morro, freno 0 floja–1 cerrada (sin definir = sin mano), guia, fase, foco } */
const escenaTubo = (g, o) => {
  const m = o.morro, a = tuboAsistido(g, m), R = (x, y) => gira(a, [x, y]), mu = R(0.83, 0), X = Math.max(colgada(a), mu[0] + 0.6), yp = R(1.16, 0.4)[1], xp = R(1.16, 0.4)[0], yG = mu[1] - 0.86 - 0.1 * Math.max(0, 1 - m), yF = o.yF ?? L(-2.3, -2.02, Math.min(1, m)), k = o.freno ?? 1;
  g.add(cuerda([...baja(R(-0.02, 0.44)), R(-0.1, 0.22), [-0.13, 0, 0], [-0.06, -0.12, 0], [0.06, -0.12, 0], [0.14, 0.0, 0], R(0.26, 0.24), R(0.38, 0.42), R(0.62, 0.49), R(0.98, 0.43), [xp + 0.17, yp + 0.0, 0], [L(xp + 0.24, X, 0.6), L(yp, yG, 0.45), 0], [X, yG + 0.12, 0], [X, yG - 0.3, 0], [X - 0.02, yF + 0.45, 0], [X - 0.05, yF, 0], [X - 0.08, yF - 0.6, 0], [X - 0.25, yF - 1.7, 0.1], [X - 0.7, yF - 3.6, 0.3], [X - 1.0, yF - 6, 0.4]], o.fase));
  // el pulgar empuja en la muesca de debajo del morro (`mu`)
  if (o.guia !== false) ponMano(g, { q: puno(0.92), pulgar: [mu[0], mu[1] - 0.09, 0], pos: [X - 0.78, yG - 0.1, 0.33], rot: [0, 0, -84], izq: true, codo: [-2.4, yG - 1.75, 1.7] });
  if (o.freno !== undefined) freno(g, [X - 0.05, yF, 0], k, yF);
};
/* ---------- aparato con leva y palanca (GriGri, como el dibujo del repo: placas plateadas y palanca negra) ---------- */
const GG = [[-0.34, -0.08], [-0.2, -0.27], [0.1, -0.34], [0.46, -0.27], [0.74, -0.06], [0.86, 0.22], [0.8, 0.46], [0.6, 0.58], [0.3, 0.6], [0.02, 0.56], [-0.2, 0.42], [-0.34, 0.18]];
const PIV = [0.06, 0.22];
/** palanca 0 = recogida · 1 = abierta del todo (tira hacia quien asegura). */
const escenaGrigri = (g, o) => {
  const gi = 0.08, R = (x, y) => gira(gi, [x, y]), d = new THREE.Group(), pg = L(116, 166, o.palanca ?? 0.5), pa = pg * G, u = [Math.cos(pa), Math.sin(pa)], h = (t, w = 0) => [PIV[0] + u[0] * t - u[1] * w, PIV[1] + u[1] * t + u[0] * w];
  d.add(placa(GG, 0.13, 0.05, AC, ID.aparato)); d.add(placa(GG, -0.18, 0.05, AC, ID.aparato));
  // cuerpo interior con el labio de delante, por donde dobla la cuerda de freno
  d.add(placa([[-0.1, -0.18], [0.4, -0.2], [0.7, 0.0], [0.93, 0.2], [0.98, 0.42], [0.88, 0.58], [0.74, 0.56], [0.62, 0.4], [0.2, 0.38], [-0.14, 0.2]], -0.11, 0.22, ACS, ID.aparato + 1, [], 0.03));
  // placa móvil, con su eje
  d.add(placa([[-0.26, 0.02], [0.0, -0.2], [0.4, -0.16], [0.66, 0.06], [0.72, 0.3], [0.56, 0.44], [0.2, 0.46], [-0.12, 0.34]], 0.195, 0.025, "#B4BECB", ID.aparato + 2));
  for (const [x, y, q, col] of [[PIV[0], PIV[1], 0.1, "#E3E8EE"], [0.74, 0.42, 0.04, ACS], [0.36, -0.22, 0.04, ACS]]) { const t = malla(new THREE.CylinderGeometry(q, q, 0.5, 28), col, ID.aparato); t.rotation.x = Math.PI / 2; t.position.set(x, y, 0); d.add(t); }
  // grabados: la mano, en el lado de la cuerda de freno
  const gr = (pts) => d.add(placa(pts, 0.225, 0.012, "#5A6778", ID.aparato + 2, [], 0.004));
  if (o.plus) { gr([[0.42, 0.16], [0.42, 0.2], [0.66, 0.2], [0.66, 0.16]].map(([x, y]) => [x, y])); gr([[0.52, 0.06], [0.52, 0.3], [0.56, 0.3], [0.56, 0.06]]); } else { gr([[0.44, 0.06], [0.58, 0.06], [0.6, 0.14], [0.6, 0.2], [0.43, 0.2], [0.42, 0.12]]); for (let i = 0; i < 4; i++) gr([[0.432 + i * 0.044, 0.2], [0.464 + i * 0.044, 0.2], [0.464 + i * 0.044, 0.29], [0.448 + i * 0.044, 0.305], [0.432 + i * 0.044, 0.29]]); }
  // palanca negra, detrás de la placa de delante: sale del eje y se curva un poco
  const pal = new THREE.Group(), pt = [h(0, 0), h(0.35, 0.03), h(0.7, 0.03), h(1.05, 0.0), h(1.36, -0.06)], cu = new THREE.CatmullRomCurve3(pt.map(([x, y]) => new THREE.Vector3(x, y, 0))), ge = new THREE.TubeGeometry(cu, 60, 0.115, 24); pal.add(malla(ge, NE, ID.aparato + 1)); const fi = malla(new THREE.SphereGeometry(0.115, 24, 18), NE, ID.aparato + 1); fi.position.set(...pt[4], 0); pal.add(fi); pal.scale.z = 0.85; pal.position.z = -0.02; d.add(pal);
  d.rotation.z = gi; g.add(d); const E = R(0.28, 0.58), X = 1.16, yF = o.yF ?? -1.35, k = o.freno ?? 1;
  g.add(cuerda([...baja(E), R(0.2, 0.26), R(0.34, 0.02), R(0.56, 0.16), R(0.64, 0.5), R(0.76, 0.68), R(0.95, 0.66), [X - 0.02, 0.48, 0], [X, 0.1, 0], [X - 0.01, yF + 0.5, 0], [X - 0.05, yF, 0], [X - 0.08, yF - 0.6, 0], [X - 0.25, yF - 1.7, 0.1], [X - 0.7, yF - 3.6, 0.3], [X - 1, yF - 6, 0.4]], o.fase));
  if (o.guia !== false) { const c = R(...h(0.88, 0.02)), f = (pg - 90) * 0.75 * G; empuna(g, { c: [c[0], c[1], -0.02], ang: pg + gi / G, R: 0.115, izq: true, codo: [c[0] - 0.8 * Math.cos(f) - 2.5 * Math.cos(f * 0.9), c[1] - 0.8 * Math.sin(f) - 2.5 * Math.sin(f * 0.9) - 0.5, 1.5] }); }
  if (o.agarra) empuna(g, { c: [0.12, 0.12, 0.1], ang: 96, R: 0.3, izq: false, codo: [-2.6, -1.7, 2.6] }); // E149: la mano agarra el aparato entero (mal)
  if (o.freno !== undefined) freno(g, [X - 0.05, yF, 0], k, yF);
};
/* ---------- nudo dinámico en el mosquetón HMS: los dos cabos suben paralelos (así se baja y así frena más) ---------- */
const escenaHms = (g, o) => {
  const gm = o.giroMosq ?? 0.55, l = V([-0.86, -0.51, 0]).normalize(), n = V([-l.y, l.x, 0]), b = V([0, 0, 1]).multiplyScalar(Math.cos(gm)).addScaledVector(n, Math.sin(gm)), u0 = V([U[0], U[1], 0]), u = u0.clone().addScaledVector(b, -u0.dot(b)).normalize(), f = b.clone().cross(u).normalize().multiplyScalar(-1);
  const P = (x, y, z) => new THREE.Vector3().addScaledVector(b, x).addScaledVector(f, y).addScaledVector(u, z).toArray(), k = o.freno ?? 1, hy = o.yF ?? 1.75, s = o.lado ?? 1;
  const nudo = [[-0.09, 0.13, 0.32], [-0.09, 0.135, 0.05], [-0.1, 0.05, -0.12], [-0.12, -0.1, -0.08], [-0.17, -0.15, 0.08], [-0.26, -0.03, 0.2], [-0.24, 0.17, 0.26], [-0.1, 0.27, 0.27], [0.1, 0.27, 0.27], [0.24, 0.17, 0.26], [0.26, -0.03, 0.2], [0.17, -0.15, 0.08], [0.12, -0.1, -0.08], [0.1, 0.05, -0.12], [0.09, 0.135, 0.05], [0.09, 0.13, 0.32]].map(([x, y, z]) => P(x * s, y, z));
  const e = V(nudo[0]), c = nudo[15], m = [c[0] - 0.12, hy, c[2] + 0.5];
  g.add(cuerda([[e.x + 7.5 * U[0], e.y + 7.5 * U[1], e.z], [e.x + 3 * U[0], e.y + 3 * U[1], e.z], [e.x + 1 * U[0], e.y + 1 * U[1], e.z], ...nudo, [L(c[0], m[0], 0.5) + 0.05, L(c[1], m[1], 0.5), L(c[2], m[2], 0.5)], [m[0], m[1] - 0.35, m[2]], m, [m[0], m[1] + 0.42, m[2]], [m[0] - 0.1, m[1] + 0.68, m[2] - 0.12], [m[0] - 0.45, m[1] + 0.62, m[2] - 0.35], [m[0] - 1.4, m[1] + 0.25, m[2] - 1.2], [-3.0, m[1] - 0.4, -2.3], [-4, m[1] - 3, -2.4], [-4, m[1] - 9, -2.4]], o.fase));
  if (o.freno !== undefined) freno(g, m, k, m[1], [-2.6, m[1] - 1.9, 2.1]);
};
const TIPOS = { tubo: escenaTubo, grigri: escenaGrigri, hms: escenaHms };
/** Viste a quien asegura como la ella del kit: manga corta mostaza, malla azul y arnés amarillo. */
export const vesteElla = (g) => { const C = REPARTO.ella, n = { [MANGA]: C.chaqueta, "#6A5C50": "#35425A", "#8E2A66": "#C98F1E", "#C2338A": "#F2B632", "#C99068": C.piel }, k = Object.fromEntries(Object.entries(n).map(([a, b]) => [new THREE.Color(a).getHexString(), b])), fuera = [];
  g.traverse((x) => { if (!x.isMesh) return; if ([ID.freno + 1, ID.guia + 1].includes(x.userData.id)) return fuera.push(x); const c = k[x.material.color.getHexString()]; if (c) { x.material = x.material.clone(); x.material.color.set(c); } }); fuera.forEach((x) => x.parent.remove(x)); };
export const dibuja = (o) => { fino.k = o.cam.pos[2] > 20 ? .45 : 1; const g = new THREE.Group(); if (o.arnes !== false) arnes(g, o.giroMosq); TIPOS[o.tipo ?? "tubo"](g, o); if (o.ella) vesteElla(g); return pinta(g, o.cam, o.foco && { de: o.foco === "guia" ? [6, 8] : o.foco === "freno" ? [2, 4] : [20, 22], k: o.fk ?? 1 }); };
