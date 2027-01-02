// @ts-nocheck
// E150 · primer plano 3D: dos cabos de cuerda, cordino enrollado (machard, como la lámina de Petzl), aparato de tubo encima y mano de freno debajo. Unidades: dm.
// Quien rapela queda a la izquierda (−x), la pared a la derecha. La cuerda corre hacia arriba cuando baja (`fase`).
import * as THREE from "three";
import { agarre, cuerda, ID, L, malla, mezQ, pinta, placa, puno, RC, ss, toon, tubo, V } from "../Bajar/motor3d";
import { empuna } from "../Bajar/aparato3d";
export { prepara, proy } from "../Bajar/motor3d";
const SX = 0.066, CO = "#35C9C1", COS = "#F2FFFE", rc = 0.043;
/** Contorno que abraza los dos cabos: `u` en vueltas, `D` distancia al centro de cada cabo. Empieza a la izquierda, por delante. */
const abraza = (u, D) => { const a = Math.PI * 2 * u + Math.PI, c = Math.cos(a), s = -Math.sin(a), k = Math.tanh(c * 3.2); return [k * SX + D * c, s * D]; };
/** o: n vueltas (admite fracciones) · aprieta 0–1 · y altura del nudo · largo de los cabos al arnés · fase de la cuerda · mano {k 0 abierta–1 cerrada, y} · aparato y · brilla: vuelta que se enciende · nudo {y, k} */
export const dibuja = (o) => {
  const g = new THREE.Group(), A = o.aprieta ?? 0, y0 = o.y ?? 0, n = Math.max(0.02, o.n ?? 4), pas = L(0.125, 0.088, A), D = RC + rc * L(1.75, 0.88, A), alto = n * pas, yA = o.aparato ?? 2.1;
  // cuerda: dos cabos. Con nudo de respaldo, los dos hacen el mismo nudo simple
  for (const s of [-1, 1]) { const tope = o.nudo ? o.nudo.y + 1.25 : -9, P = [9, 5, 2.5, 1, 0, -1, -2.5].filter((y) => y > tope).map((y) => [s * SX, y, 0]);
    if (o.nudo) { const { y, k } = o.nudo, e = L(0.2, 0.084, ss(0, 1, k)), q = L(0.2, 0.115, k); P.push([s * SX, y + 3.2 * e + 0.5, 0]); for (let i = 0; i <= 30; i++) { const t = Math.PI + (i / 30) * Math.PI * 2, x = Math.sin(t) + 2 * Math.sin(2 * t), v = Math.cos(t) - 2 * Math.cos(2 * t), z = -Math.sin(3 * t); P.push([-(v + 3) * e + s * SX * 0.8, y + x * e * -1, z * q + s * 0.05]); } P.push([s * SX, y - 3.2 * e - 0.5, 0]); }
    P.push([s * SX, -5.2, 0], [s * SX - 0.1, -7, 0.1], [s * SX - 0.3, -10, 0.2]); g.add(cuerda(P, (o.fase ?? 0) + s * 0.07)); }
  // cordino: cabo de arriba → vueltas → cabo de abajo; los dos al mosquetón del arnés
  if (n > 0.05) { const lar = o.largo ?? 1, M = [-1.35, y0 - 0.5 * lar - 0.15, 0.5], top = y0 + alto / 2, N = Math.max(4, Math.round(n * 22)), H = []; for (let i = 0; i <= N; i++) { const u = (i / N) * n, [x, z] = abraza(u, D); H.push([x, top - u * pas, z]); }
    const sale = (p, u, arriba) => { const [x, z] = abraza(u, D * 2.4), f = ss(-0.1, 0.25, p[0]); return [[L(x, 0, f), p[1] + (arriba ? 0.02 : -0.04), L(z, 0.42, f)], [L(M[0], p[0], 0.55), L(M[1], p[1], 0.62) - (1 - A) * 0.08, L(M[2], p[2], 0.5) + 0.12 * f]]; };
    const a = sale(H[0], 0, true), b = sale(H[N], n, false), pts = [[M[0], M[1] + 0.05, M[2]], a[1], a[0], ...H, b[0], b[1], [M[0], M[1] - 0.05, M[2]]];
    const c = new THREE.CatmullRomCurve3(pts.map(V), false, "centripetal"), l = c.getLength(), G = new THREE.TubeGeometry(c, Math.round(l * 60), rc, 14), uv = G.attributes.uv, pos = G.attributes.position, C = [], ca = new THREE.Color(CO), cb = new THREE.Color("#0F6F6B"), cw = new THREE.Color("#FFE27A");
    for (let i = 0; i < uv.count; i++) { const s = uv.getX(i) * l, t = uv.getY(i), m = (((s * 5 + t) % 1) + 1) % 1, vta = Math.floor((top - pos.getY(i)) / pas + 0.1), q = m < 0.16 ? cb : ca, on = o.brilla !== undefined && pos.getX(i) > -0.3 && vta <= o.brilla && vta >= 0 && vta < n; const z = on ? q.clone().lerp(cw, 0.75) : q; C.push(z.r, z.g, z.b); }
    G.setAttribute("color", new THREE.BufferAttribute(new Float32Array(C), 3)); const me = new THREE.Mesh(G, toon("#fff", { vertexColors: true })); me.userData.id = 30; g.add(me);
    const aro = []; for (let i = 0; i < 12; i++) { const t = (i / 12) * Math.PI * 2; aro.push([M[0] - 0.3 + 0.38 * Math.cos(t), M[1] - 0.05 + 0.24 * Math.sin(t) * (1 + 0.15 * Math.cos(t)), M[2] + 0.02 * Math.sin(t)]); } g.add(tubo(aro, 0.062, "#AEB9C6", ID.mosq, true, 90)); g.add(tubo([[M[0] - 0.62, M[1] + 0.25, M[2]], [M[0] - 0.55, M[1] - 0.02, M[2]], [M[0] - 1.6, M[1] - 0.1, M[2] - 0.1], [-5, M[1] - 0.1, 0]], 0.13, "#F2B632", ID.mosq + 2)); }
  // aparato de tubo: cuerpo metálico con sus dos ranuras, mosquetón y el cabo que lo aleja del arnés
  if (yA < 6) { const d = new THREE.Group(); d.add(placa([[-0.42, 0.3], [0.42, 0.3], [0.34, -0.34], [-0.34, -0.34]], -0.17, 0.34, "#5B6B86", ID.aparato, [], 0.05)); for (const x of [-SX - 0.03, SX + 0.03]) d.add(placa([[x - 0.055, 0.2], [x + 0.055, 0.2], [x + 0.05, -0.24], [x - 0.05, -0.24]], 0.2, 0.03, "#2A3346", ID.aparato + 1, [], 0.01));
    const a = []; for (let i = 0; i < 12; i++) { const t = (i / 12) * Math.PI * 2; a.push([-0.42 + 0.52 * Math.cos(t), 0.12 + 0.27 * Math.sin(t), 0.3]); } d.add(tubo(a, 0.065, "#C7D0DA", ID.mosq, true, 90)); d.add(tubo([[-0.9, 0.12, 0.3], [-1.6, -0.5, 0.3], [-3.5, -2.1, 0.2], [-6, -4.2, 0]], 0.1, "#8A5BC7", ID.mosq + 2)); d.position.y = yA; g.add(d); }
  if (o.mano) { const R = 0.088, k = o.mano.k, q = mezQ(puno(0, [30, 20, 8, 6]), agarre(R), k), y = o.mano.y; empuna(g, { c: [0, y, 0], R, q, abre: 0.16 * (1 - k), codo: [-2.7, y - 1.5, 1.9] }); }
  if (o.mano2) { const R = 0.088, k = o.mano2.k, y = o.mano2.y; empuna(g, { c: [0, y, 0], R, q: mezQ(puno(0, [30, 20, 8, 6]), agarre(R), k), abre: 0, izq: true, codo: [-2.9, y - 1.3, -1.7] }); g.traverse((x) => { if (!x.isMesh) return; if (x.userData.id === ID.guia && o.piel) x.material.color.set(o.piel); if (x.userData.id === ID.guia + 1 && o.manga) x.material.color.set(o.manga); }); }
  g.traverse((x) => { if (x.isMesh && o.manga && x.userData.id === ID.freno + 1) x.material.color.set(o.manga); if (x.isMesh && o.piel && x.userData.id === ID.freno) x.material.color.set(o.piel); });
  return pinta(g, o.cam);
};
void malla; void COS;
import { ponMano } from "../Bajar/motor3d";
/** Las dos manos abiertas delante de ti (primera persona). `a` 0–1: cuánto se abren. */
export const dibujaManos = (o) => { const g = new THREE.Group(); for (const s of [-1, 1]) ponMano(g, { q: { index: [6, 10, 6, 9], middle: [3, 8, 5, 1], ring: [6, 10, 6, -7], pinky: [10, 12, 8, -16], thumb: [-8, -6, 4, 2] }, pos: [s * 1.15, -1.55, 0], rot: s > 0 ? [-18, 180, 16] : [-18, 0, 16], izq: s > 0, codo: [s * 2.6, -5.4, 2.4] }); g.traverse((x) => { if (!x.isMesh) return; if ([ID.freno, ID.guia].includes(x.userData.id)) x.material.color.set(o.piel); if ([ID.freno + 1, ID.guia + 1].includes(x.userData.id)) x.material.color.set(o.manga); }); return pinta(g, o.cam); };
