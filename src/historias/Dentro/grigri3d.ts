// @ts-nocheck
// E149 · el grigri en 3D, uno solo para todo el vídeo: cerrado, sin la tapa y con la mano encima. Recorrido de la cuerda, muelle y zapata según la patente de Petzl (EP0688581):
// el cabo del escalador rodea la leva por abajo, sube entre la leva y la placa fija y sale por encima de ella hacia la mano de freno; el muelle empuja la leva a la posición abierta.
import * as THREE from "three";
import { arnes, baja, empuna, freno, vesteElla } from "../Bajar/aparato3d";
import { cuerda, G, ID, L, malla, pinta, placa, RC, tubo } from "../Bajar/motor3d";
export { prepara, proy } from "../Bajar/motor3d";
const AC = "#D3DAE2", ACS = "#8C99A8", NE = "#2B313B", ORO = "#F2B632", FON = "#64748C", FON2 = "#7F90A8", MUE = "#4FC3E8";
export const ZAPA = ID.aparato + 1, LEV = ID.aparato + 2, MUELLE = 22.6, TAPA = 25;
/** Rangos de foco: la leva con su muelle · solo el muelle. */
export const F_LEVA = [22, 22.2], F_MUELLE = [23, 22.2];
/** Eje de la leva y radio al que va la cuerda, en el marco del aparato. El mosquetón pasa por el origen del mundo. */
export const EJE = [0.28, 0.2], R0 = 0.258, OFF = [0.12, 0.05];
const FONDO = [[-0.3, -0.1], [-0.18, -0.27], [0.12, -0.38], [0.5, -0.34], [0.82, -0.12], [0.95, 0.2], [0.9, 0.48], [0.7, 0.64], [0.36, 0.7], [0.02, 0.67], [-0.2, 0.5], [-0.31, 0.2]];
const FRENTE = [[-0.3, -0.1], [-0.18, -0.27], [0.12, -0.38], [0.48, -0.33], [0.76, -0.12], [0.87, 0.18], [0.81, 0.42], [0.62, 0.54], [0.34, 0.62], [0.02, 0.61], [-0.2, 0.48], [-0.31, 0.2]];
/** Radio de la leva según el ángulo desde el morro. */
const radio = (q) => 0.178 + 0.1 * Math.exp(-((q / 0.46) ** 2)), env = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const LEVA = (m = 0) => [...Array(44)].map((_, i) => { const a = (i / 44) * Math.PI * 2, r = radio(env(a)) + m; return [Math.cos(a) * r, Math.sin(a) * r]; });
/** Ángulo del morro (rad): 66° arriba, con el muelle; 6°, mordiendo la cuerda contra la placa. */
export const angLeva = (giro) => (66 - 60 * giro) * G;
const cil = (x, y, r, l, c, id, z = 0, n = 32) => { const t = malla(new THREE.CylinderGeometry(r, r, l, n), c, id); t.rotation.x = Math.PI / 2; t.position.set(x, y, z); return t; };
/** Giro del aparato sobre el mosquetón (grados) → punto del aparato en el mundo. */
export const mundo = (ap = 0) => { const a = (4 + ap) * G, c = Math.cos(a), s = Math.sin(a); return (x, y, z = 0) => { const u = x + OFF[0], v = y + OFF[1]; return [u * c - v * s, u * s + v * c, z]; }; };
/** Aplasta la cuerda donde la leva la empuja contra la placa fija. */
const aplasta = (m, giro, ap) => {
  const P = m.geometry.attributes.position, a = (4 + ap) * G, c = Math.cos(a), s = Math.sin(a), al = angLeva(giro), borde = LEVA(0.016).map(([x, y]) => [EJE[0] + x * Math.cos(al) - y * Math.sin(al), EJE[1] + x * Math.sin(al) + y * Math.cos(al)]), PX = 0.63;
  const xs = (y) => { let M = -9; for (let i = 0; i < borde.length; i++) { const p = borde[i], q = borde[(i + 1) % borde.length]; if ((p[1] - y) * (q[1] - y) <= 0 && p[1] !== q[1]) M = Math.max(M, p[0] + ((y - p[1]) / (q[1] - p[1])) * (q[0] - p[0])); } return M; };
  for (let i = 0; i < P.count; i++) { const X = P.getX(i), Yy = P.getY(i), u = X * c + Yy * s - OFF[0], v = -X * s + Yy * c - OFF[1]; if (v < -0.02 || v > 0.5 || u < 0.42 || u > 0.7) continue;
    const xc = 0.541 + Math.max(0, v - 0.38) * 0.2, iz = xs(v); if (iz <= xc - RC) continue; const de = Math.max(iz + 0.05, Math.min(PX, iz + 2 * RC)), k = (de - iz) / (2 * RC), t = (u - (xc - RC)) / (2 * RC), nu = iz + t * (de - iz), x = nu + OFF[0], y = v + OFF[1]; P.setXYZ(i, x * c - y * s, x * s + y * c, P.getZ(i) * (1 + (1 - k) * 0.55)); }
  m.geometry.computeVertexNormals(); return m;
};
/** o: { cam, giro 0–1, ap grados, fase dm, freno 0–1|undefined, yF, mano [dx,dy,dz] de la mano de freno, bal dm (la cuerda de freno suelta se balancea), tapa bool, sale dm (la tapa se despega), agarra bool, tiembla dm, foco: id|[id,id], fk } */
export const dibuja = (o) => {
  const g = new THREE.Group(), d = new THREE.Group(), ap = o.ap ?? 0, R = mundo(ap), giro = o.giro ?? 0; arnes(g, 0.55);
  const D = (x) => { d.add(x); return x; };
  // palanca, detrás de la placa fija
  const pa = 122 * G, h = (t, w) => new THREE.Vector3(EJE[0] - 0.14 + Math.cos(pa) * t - Math.sin(pa) * w, EJE[1] + 0.04 + Math.sin(pa) * t + Math.cos(pa) * w, -0.33), cu = new THREE.CatmullRomCurve3([h(0, 0), h(0.4, 0.04), h(0.75, 0.05), h(1.08, 0.02), h(1.36, -0.05)]); D(malla(new THREE.TubeGeometry(cu, 60, 0.105, 24), NE, ID.aparato)); const pu = D(malla(new THREE.SphereGeometry(0.105, 24, 18), NE, ID.aparato)); pu.position.copy(h(1.36, -0.05)); 
  // placa fija y su cara de dentro
  D(placa(FONDO, -0.22, 0.05, o.tapa ? AC : FON, ID.aparato)); if (!o.tapa) D(placa(FONDO.map(([x, y]) => [0.32 + (x - 0.32) * 0.9, 0.16 + (y - 0.16) * 0.88]), -0.165, 0.012, FON2, ID.aparato, [], 0.004));
  // zapata: la placa fija contra la que se muerde la cuerda; por encima dobla hacia la mano de freno
  D(placa([[0.655, 0.0], [0.72, -0.05], [0.79, 0.02], [0.82, 0.24], [0.79, 0.44], [0.735, 0.525], [0.67, 0.5], [0.652, 0.4]], -0.15, 0.3, AC, ZAPA, [], 0.02)); for (let i = 0; i < 7; i++) { const b = malla(new THREE.BoxGeometry(0.018, 0.017, 0.27), ACS, ZAPA); b.position.set(0.634, 0.07 + i * 0.05, 0); D(b); } for (const [x, y] of [[0.735, 0.1], [0.745, 0.36]]) { D(cil(x, y, 0.036, 0.38, ACS, ZAPA)); D(cil(x, y, 0.016, 0.4, NE, ZAPA, 0, 6)); }
  // leva: polea con garganta y morro dentado
  const l = new THREE.Group(), LL = (x) => l.add(x); LL(placa(LEVA(0.04), -0.135, 0.022, "#C98F1E", LEV, [], 0.008)); LL(placa(LEVA(), -0.1, 0.2, ORO, LEV, [], 0.016)); LL(placa(LEVA().map(([x, y]) => [x * 0.8, y * 0.8]), 0.115, 0.012, "#FFD56A", LEV, [], 0.005));
  for (let q = -30; q <= 30; q += 10) { const t = q * G, r = radio(t) + 0.008; const b = cil(Math.cos(t) * r, Math.sin(t) * r, 0.0125, 0.2, "#A87410", LEV, 0.005, 10); LL(b); }
  l.position.set(EJE[0], EJE[1], 0); l.rotation.z = angLeva(giro); D(l);
  D(cil(EJE[0], EJE[1], 0.062, 0.42, AC, ID.aparato)); D(cil(EJE[0], EJE[1], 0.03, 0.445, "#4A566B", ID.aparato, 0, 6));
  // muelle de torsión: un cabo en el pivote fijo, el otro en la leva. Al girar la leva, se enrosca
  { const a0 = -90 * G, a1 = angLeva(giro) + Math.PI, V = 3 * 2 * Math.PI, tot = a1 - a0 - V, ab = 0.142 * Math.pow(V / Math.abs(tot), 0.35), n = 130, pts = [[EJE[0], -0.2, 0.17], [EJE[0], EJE[1] - ab - 0.05, 0.168]]; for (let i = 0; i <= n; i++) { const k = i / n, t = a0 + tot * k, r = L(ab, 0.076, k); pts.push([EJE[0] + Math.cos(t) * r, EJE[1] + Math.sin(t) * r, 0.168 + 0.02 * k]); } D(tubo(pts, 0.0095, MUE, MUELLE, false, 420)); D(cil(EJE[0], -0.2, 0.026, 0.4, ACS, ID.aparato, 0, 16)); }
  // tapa: placa delantera con su relieve, los dos dibujos (persona y mano) y los remaches
  if (o.tapa) { const t = new THREE.Group(), A = (x) => t.add(x), gr = (p) => A(placa(p, 0.312, 0.01, "#5A6778", TAPA, [], 0.004)); A(placa(FRENTE, 0.2, 0.05, AC, TAPA)); A(placa([[-0.16, 0.0], [0.04, -0.21], [0.4, -0.2], [0.64, 0.0], [0.72, 0.24], [0.58, 0.41], [0.24, 0.49], [-0.06, 0.4]], 0.262, 0.026, "#B4BECB", TAPA));
    A(cil(EJE[0], EJE[1], 0.085, 0.05, "#E9EDF2", TAPA, 0.3)); A(cil(EJE[0], EJE[1], 0.04, 0.06, ACS, TAPA, 0.302, 6)); for (const [x, y] of [[0.735, 0.3], [0.32, -0.29]]) A(cil(x, y, 0.036, 0.05, ACS, TAPA, 0.25));
    const M = [0.5, 0.06]; gr([[0, 0], [0.11, 0], [0.125, 0.06], [0.12, 0.1], [0, 0.1], [-0.01, 0.05]].map(([x, y]) => [M[0] + x, M[1] + y])); for (let i = 0; i < 4; i++) gr([[0, 0.09], [0.024, 0.09], [0.024, 0.165], [0.012, 0.178], [0, 0.165]].map(([x, y]) => [M[0] + x + i * 0.031, M[1] + y]));
    const E = [0.03, 0.24]; A(cil(E[0], E[1] + 0.12, 0.028, 0.012, "#5A6778", TAPA, 0.317, 20)); gr([[-0.022, 0], [0.022, 0], [0.03, 0.045], [0.022, 0.08], [-0.022, 0.08], [-0.03, 0.045]].map(([x, y]) => [E[0] + x, E[1] + y])); t.position.z = o.sale ?? 0; D(t); }
  const b = 4 + ap; d.rotation.z = b * G; d.position.set(OFF[0] * Math.cos(b * G) - OFF[1] * Math.sin(b * G), OFF[0] * Math.sin(b * G) + OFF[1] * Math.cos(b * G), 0); g.add(d);
  // cuerda
  const [ex, ey] = EJE, arco = [...Array(11)].map((_, i) => { const t = (180 + i * 18) * G; return R(ex + Math.cos(t) * R0, ey + Math.sin(t) * R0); }), X = 1.24, yF = o.yF ?? -1.0, tb = o.tiembla ?? 0, ba = o.bal ?? 0, arr = baja(R(ex - R0 + 0.02, 0.74)).map(([x, y, z], i) => [x + [0, 1, 0.6, 0.2, 0][i] * tb, y, z]);
  const sal = R(0.9, 0.62), s2 = R(1.04, 0.5); g.add(aplasta(cuerda([...arr, R(ex - R0, 0.46), ...arco, R(ex + R0 + 0.004, 0.36), R(ex + R0 + 0.03, 0.5), R(0.66, 0.6), R(0.78, 0.635), sal, s2, [X + 0.1 * ba, s2[1] - 0.32, 0], [X + 0.35 * ba, yF + 0.45, 0], [X - 0.04 + 0.7 * ba, yF, 0], [X - 0.07 + ba, yF - 0.6, 0], [X - 0.25 + 1.3 * ba, yF - 1.7, 0.1], [X - 0.7 + ba, yF - 3.6, 0.3], [X - 1, yF - 6, 0.4]], o.fase ?? 0), giro, ap));
  if (o.freno !== undefined) { const m = o.mano ?? [0, 0, 0]; freno(g, [X - 0.04 + m[0], yF + m[1], m[2]], o.freno, yF, [-2.5, yF - 1.3 + m[1], 1.9 + m[2]]); }
  if (o.agarra) empuna(g, { c: [0.3, 0.16, 0.12], ang: 97, R: 0.36, izq: false, codo: [-2.6, -1.7, 2.6] });
  vesteElla(g); const fo = o.foco && (Array.isArray(o.foco) ? o.foco : [o.foco, o.foco]);
  return pinta(g, o.cam, fo && (o.fk ?? 1) > 0.01 ? { de: fo, k: o.fk ?? 1 } : undefined);
};
/** Camino de la cuerda en el sentido en que corre (de la mano de freno al escalador), para dibujar encima. */
export const camino = (ap = 0, yF = -1) => { const R = mundo(ap), [ex, ey] = EJE, X = 1.24; return [[X - 0.04, yF + 0.45, 0], [X, 0.1, 0], R(1.04, 0.5), R(0.9, 0.62), R(0.78, 0.635), R(0.66, 0.6), R(ex + R0 + 0.03, 0.5), ...[...Array(7)].map((_, i) => { const t = -i * 30 * G; return R(ex + Math.cos(t) * R0, ey + Math.sin(t) * R0); }), R(ex - R0, 0.46), ...baja(R(ex - R0 + 0.02, 0.74)).reverse().slice(0, 3)]; };
