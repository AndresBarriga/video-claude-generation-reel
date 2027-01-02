// E155 · gancho: tira de la exprés que la sujeta → la mano → el vacío → el precio → cae → ¿cómo la sacas?
import React from "react";
import { useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { sv, Titular, tr } from "../Friend/comun";
import { Escena } from "../Tornillo/Escena";
import { cam, proy } from "../Tornillo/escena3d";
import { mezclaCam, ROJO } from "../Tornillo/comun";
import { Colgada, Ramal, Valle } from "./piezas";
import { Mini, OJ, Precio, px, type Q } from "./maniobra";
const PARTE = { tornillo: {}, chapa: { giro: 0, claro: 0.9 } }, Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>{children}</svg>;
/** Ella colgada, tirando de la exprés. */
export const Tira: React.FC<{ f: number; z?: number }> = ({ f, z = 0 }) => { const u = Math.max(0, Math.sin(f / 3.6)) ** 2, c = mezclaCam(cam(22, 15.5, [-3.6, -2.4, 0]), cam(22, 13, [-3.3, -1.9, 0]), z), y = -8 + 0.28 * u, a = px(c, [OJ[0], -2.9]), b = px(c, [OJ[0] + 0.1, -40]), m = proy([0, 0, -0.2], c).m;
  return <><Valle /><Escena o={{ cam: c, roca: {}, ...PARTE, cinta: true, pend: -2.5 * u }} /><Svg><Ramal d={`M${a[0]} ${a[1]} L${b[0]} ${b[1]}`} w={m * 0.1} /><Colgada c={c} y={y} cara="miedo" cabeza={-2 - 5 * u} mira={[-0.3, -1.3]} coge={[-0.34 - 0.1 * u, -1.55 - 0.12 * u]} arriba={a} pies={[-9.9, -12.3]} /></Svg></>; };
const FIN = -40.6;
export const Lejos: React.FC<{ k: number; z: number; t?: number }> = ({ k, z, t: av = 1 }) => { // k = fotogramas desde que se suelta (<0: aún colgada)
  const c = mezclaCam(cam(20, 30 + 20 * sv(av), [-4.6 - 1.4 * sv(av), -5.5 - 3.5 * sv(av), 0]), cam(20, 62, [-7, -19, 0]), z), cae = k >= 0, y = cae ? Math.max(FIN, -8 - 0.5 * 98 * (k / 30) ** 2) : -8, fin = y <= FIN, r = fin ? k - Math.sqrt((-8 - FIN) / 49) * 30 : 0, Y = fin ? FIN - 2.2 * Math.exp(-r / 7) * Math.sin(r * 0.55) : y;
  const t = px(c, [OJ[0], -2.7]), u = px(c, [OJ[0], -18.4]), v = px(c, [OJ[0] + 0.1, -70]), m = proy([0, 0, -0.2], c).m, suelta = 1 - Math.min(1, (-8 - Y) / 32);
  return <><Valle d={-120 - 120 * z} /><Escena o={{ cam: c, roca: {}, ...PARTE }} /><Svg><Ramal d={`M${u[0]} ${u[1]} L${v[0]} ${v[1]}`} w={m * 0.1} />{!cae && <Ramal d={`M${t[0]} ${t[1]} L${u[0]} ${u[1]}`} w={m * 0.1} />}
    <Colgada c={c} x={cae ? -3.6 - 1.2 * Math.sin(Math.min(1, k / 26) * Math.PI) : -3.6} y={Y} cara="miedo" mira={cae ? [-0.3, -2] : [-9, -40]} arriba={cae ? u : t} soga={cae ? (n) => `M${n.x} ${n.y} Q${n.x - 60 * suelta} ${(n.y + u[1]) / 2 - 300 * suelta} ${u[0]} ${u[1]}` : undefined} />
    {!cae && <Mini c={c} y={0} />}<Mini c={c} y={-16} /><Mini c={c} y={-32} /></Svg></>; };
const MANO = (u: number) => ({ pos: [-1.15 - 0.16 * u, -2.0 - 0.1 * u, -0.42] as Q | number[], rot: [0, 180, -78], tipo: "puno", piel: "#DDA27A", manga: "#6C55B8" });
export const Gancho: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, cu = w("Cuelgas", 36) - 2, y = w("Y", 74) - 2, va = w("vale", 112) - 2, si = w("Si", 160) - 2, ca = w("quitas,", 176) + 3, co = w("Cómo", 205) - 3;
  if (f < cu) return <><Tira f={f + 3} z={0.5 * sv(tr(f, 0, cu))} /><Titular l={["NO LLEGAS", "ARRIBA"]} tam={120} /></>;
  const cerca = f < y || (f >= va && f < si);
  if (cerca) { const k = f < y ? tr(f, cu, y) : tr(f, va, si), u = f < y ? Math.max(0, Math.sin((f - cu) / 3.6)) ** 2 : 0, c = f < y ? cam(30, 4.5 - 0.4 * k, [-0.45, -1.5, 0]) : cam(36, 4.4 - 0.3 * k, [-0.3, -1.35, 0]), a = px(c, [OJ[0], -2.9]), b = px(c, [OJ[0] - 0.25, -7]), e = px(c, [OJ[0] + 0.15, -7]), m = proy([0, 0, -0.2], c).m, ve = w("veinte", va + 14) - 3, t = px(c, [OJ[0] + 0.12, -1.45]);
    return <><Valle /><Escena o={{ cam: c, roca: { cerca: true }, ...PARTE, cinta: true, pend: -3 * u, mano: f < y ? MANO(u) : undefined }} /><Svg><Ramal d={`M${a[0] + 0.05 * m} ${a[1]} L${e[0]} ${e[1]}`} w={m * 0.1} /><Ramal d={`M${a[0] - 0.03 * m} ${a[1]} L${b[0]} ${b[1]}`} w={m * 0.1} /><Precio x={t[0] + 150} y={t[1] - 60} t="20 €" k={f >= va ? tr(f, ve, ve + 7) : 0} f={f - ve} s={1.15} /></Svg><Titular l={f < y ? ["CUELGAS", "DE ESTA"] : ["VALE 20 €"]} tam={124} k={f < y ? 1 : tr(f, va, va + 5)} /></>; }
  if (f < co) { const cae = f >= si, z = cae ? sv(tr(f, ca - 4, ca + 20)) : 0; return <><Lejos k={f >= ca ? f - ca : -1} z={z} t={cae ? 1 : tr(f, y, va)} /><Titular l={cae ? ["SI LA QUITAS", "CAES"] : ["Y TE LA", "QUIERES LLEVAR"]} col={cae ? ROJO : undefined} tam={112} k={cae ? tr(f, si, si + 5) : tr(f, y, y + 5)} /></>; }
  return <><Tira f={f - co} z={0.5 + 0.5 * sv(tr(f, co, d))} /><Titular l={["¿CÓMO", "LA SACAS?"]} tam={124} k={tr(f, co, co + 5)} /></>;
};
