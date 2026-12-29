// @ts-nocheck
// E149 · el grigri abierto, en 3D: placa fija de atrás, leva con su eje, placa de fricción, mosquetón y cuerda. Mismo motor y medidas que el aparato cerrado (Bajar/aparato3d.ts).
import * as THREE from "three";
import { arnes, baja, empuna, freno, vesteElla } from "../Bajar/aparato3d";
import { cuerda, G, ID, malla, pinta, placa } from "../Bajar/motor3d";
export { prepara, proy } from "../Bajar/motor3d";
const AC = "#D3DAE2", ACS = "#8C99A8", ORO = "#F2B632", PLACA = "#6B7C93";
export const EJE = [0.28, 0.2];
const FONDO = [[-0.36, -0.1], [-0.2, -0.33], [0.12, -0.42], [0.5, -0.36], [0.82, -0.12], [0.96, 0.2], [0.92, 0.5], [0.72, 0.68], [0.36, 0.73], [0.02, 0.7], [-0.22, 0.52], [-0.36, 0.2]];
/** Leva: redonda, con un morro que muerde. El morro apunta a +Y con giro 0. */
const LEVA = [...Array(40)].map((_, i) => { const a = (i / 40) * Math.PI * 2, q = Math.atan2(Math.sin(a), Math.cos(a)), r = 0.178 + 0.098 * Math.exp(-((q / 0.5) ** 2)); return [Math.sin(a) * r, Math.cos(a) * r]; });
/** o: { cam, giro 0 abierta – 1 muerde, fase, freno?: 0–1, agarra?: boolean } */
export const dibuja = (o) => {
  const g = new THREE.Group(); arnes(g, 0.55);
  g.add(placa(FONDO, -0.2, 0.05, PLACA, ID.aparato)); g.add(placa(FONDO.map(([x, y]) => [0.3 + (x - 0.3) * 0.88, 0.16 + (y - 0.16) * 0.88]), -0.145, 0.012, "#8495AC", ID.aparato, [], 0.004));
  // labio por donde sale la cuerda de freno y placa de fricción
  g.add(placa([[0.655, 0.06], [0.735, 0.05], [0.755, 0.42], [0.74, 0.5], [0.67, 0.5], [0.655, 0.42]], -0.14, 0.28, AC, ID.aparato + 1, [], 0.02));
  for (let i = 0; i < 6; i++) { const b = malla(new THREE.BoxGeometry(0.02, 0.018, 0.26), ACS, ID.aparato + 1); b.position.set(0.634, 0.13 + i * 0.055, 0); g.add(b); }
  // leva
  const a = (10 - 92 * o.giro) * G, l = new THREE.Group(); l.add(placa(LEVA, -0.09, 0.19, ORO, ID.aparato + 2, [], 0.018));
  l.add(placa(LEVA.map(([x, y]) => [x * 0.72, y * 0.72]), 0.118, 0.012, "#FFD66B", ID.aparato + 2, [], 0.006));
  for (const d of [-26, -13, 0, 13, 26]) { const t = d * G, r = 0.178 + 0.098 * Math.exp(-((t / 0.5) ** 2)) + 0.012, b = malla(new THREE.CylinderGeometry(0.013, 0.013, 0.2, 10), "#B27E12", ID.aparato + 2); b.rotation.x = Math.PI / 2; b.position.set(Math.sin(t) * r, Math.cos(t) * r, 0.005); l.add(b); }
  const ej = malla(new THREE.CylinderGeometry(0.066, 0.066, 0.36, 32), AC, ID.aparato + 1); ej.rotation.x = Math.PI / 2; l.add(ej); const e2 = malla(new THREE.CylinderGeometry(0.03, 0.03, 0.39, 6), "#4A566B", ID.aparato); e2.rotation.x = Math.PI / 2; l.add(e2);
  l.position.set(EJE[0], EJE[1], 0); l.rotation.z = a; g.add(l);
  // cuerda: entra por arriba (escalador), pasa por debajo de la leva, sube entre leva y placa y sale por el labio hacia la mano de freno
  const [ex, ey] = EJE, R = 0.258, arco = [...Array(9)].map((_, i) => { const t = (180 + i * 22.5) * G; return [ex + Math.cos(t) * R, ey + Math.sin(t) * R, 0]; }), X = 1.12, yF = o.yF ?? -1.0;
  g.add(cuerda([...baja([0.03, 0.62]), [ex - R, 0.42, 0], ...arco, [ex + R + 0.005, 0.38, 0], [ex + R + 0.03, 0.52, 0], [0.7, 0.62, 0], [0.88, 0.62, 0], [X - 0.05, 0.5, 0], [X, 0.22, 0], [X, yF + 0.5, 0], [X - 0.04, yF, 0], [X - 0.07, yF - 0.6, 0], [X - 0.25, yF - 1.7, 0.1], [X - 0.7, yF - 3.6, 0.3], [X - 1, yF - 6, 0.4]], o.fase));
  if (o.freno !== undefined) freno(g, [X - 0.04, yF, 0], o.freno, yF);
  if (o.agarra) empuna(g, { c: [0.2, 0.14, 0.1], ang: 96, R: 0.32, izq: false, codo: [-2.6, -1.7, 2.6] });
  vesteElla(g); return pinta(g, o.cam, o.foco && { de: [20, 22], k: o.foco });
};
