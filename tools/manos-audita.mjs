// Audita las manos 3D: para cada presa, estado y paso intermedio, qué parte del DORSO de cada dedo queda dentro de la presa
// (un dedo hundido se ve cortado o suelto). Los dedos que deben entrar en un hueco se excluyen. Uso: node tools/manos-audita.mjs
import { build } from "esbuild"; import fs from "fs";
await build({ stdin: { contents: 'export * from "./src/piezas/mano3d/mano";export * from "./src/piezas/mano3d/sdf";export * from "./src/piezas/mano3d/estados";export * as THREE from "three";', resolveDir: process.cwd() }, bundle: true, format: "esm", platform: "node", outfile: "/tmp/audita.mjs", logLevel: "error" });
const { Mano, apoya, saca, ENTRA, presa, ESTADOS, THREE } = await import("/tmp/audita.mjs");
const b = fs.readFileSync("public/mano3d/mano-der.glb"), m = new Mano(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
const Q = () => Object.fromEntries(["index", "middle", "ring", "pinky", "thumb"].map((d) => [d, d === "thumb" ? [0, 0, 0, 0] : [0, 4, 2, 0]])), g = Math.PI / 180;
const HM = (p, o) => new THREE.Matrix4().compose(new THREE.Vector3(...p), new THREE.Quaternion().setFromEuler(new THREE.Euler(o[0] * g, o[1] * g, o[2] * g, "YXZ")), new THREE.Vector3(1, 1, 1));
const dueno = m.v.map((_, i) => { let k = 0; for (let j = 1; j < 4; j++) if (m.w[i][j] > m.w[i][k]) k = j; return m.nom[m.j[i][k]].split("-")[0]; });
const base = m.geo(m.fk(Q())), nb = base.attributes.normal, dorsal = m.v.map((_, i) => nb.getZ(i) > 0.35);
const MET = m.v.map((_, i) => { let s = 0; for (let j = 0; j < 4; j++) if (/metacarpal|wrist/.test(m.nom[m.j[i][j]])) s += m.w[i][j]; return s > 0.5; });
const pose = (t, r, e) => { const E = ESTADOS[t][e], q = Q(); Object.assign(q, JSON.parse(JSON.stringify(E.fijo || {}))); if (E.ap) apoya(m, q, E.ap, presa(t, r), HM(E.pos, E.rot)); return { q, pos: E.pos, rot: E.rot }; };
const L = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);
const PASOS = { cazo: [["fuera", "agarra"]], regleta: [["fuera", "agarra"], ["agarra", "pulgar"]], pinza: [["sinpulgar", "agarra"], ["sinpulgar", "resbala"]], agujero: [["fuera", "agarra"]], canto: [["fuera", "agarra"], ["invertido", "invertido"]], mono: [["fuera", "agarra"], ["agarra", "lejos"]], romo: [["garra", "escurre"], ["escurre", "fuera"], ["fuera", "agarra"]] };
let mal = 0;
for (const t in PASOS) for (const r of t === "canto" ? [false] : [false, true]) for (const [A, B] of PASOS[t]) { const a = pose(t, r, A), c = pose(t, r, B), f = presa(t, r);
  for (const k of [0, 0.25, 0.5, 0.75, 1]) { const q = {}; for (const d in a.q) q[d] = L(a.q[d], c.q[d], k); const sp = saca(m, { q, pos: L(a.pos, c.pos, k), rot: L(a.rot, c.rot, k) }, t, f, HM); const G = m.geo(m.fk(q)).applyMatrix4(HM(sp.pos, sp.rot)).attributes.position; const S = {};
    for (let i = 0; i < m.v.length; i++) { if (!dorsal[i]) continue; const d = MET[i] ? "palma" : dueno[i]; (S[d] ??= [0, 0]); S[d][1]++; if (f(G.getX(i), G.getY(i), G.getZ(i)) < -0.01) S[d][0]++; }
    const p = Object.entries(S).map(([d, [x, n]]) => [d, Math.round((100 * x) / n)]).filter(([d, x]) => x > 3 && !(ENTRA[t] || []).includes(d)); if (p.length) { mal++; console.log(`✗ ${t} ${r ? "roca" : "roco"} ${A}→${B} ${k}: ${p.map(([d, x]) => `${d} ${x}%`).join(", ")}`); } } }
console.log(mal ? `${mal} posturas con dedos hundidos` : "✓ ningún dedo hundido");
