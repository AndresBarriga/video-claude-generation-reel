// E139 · gancho, medidor y laboratorio.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { Escena, type Cam } from "./Escena";
import { proy } from "./escena3d";
import { camL, Clic, Escala, Flecha, Foco, Fuente, GOLPE, L, L0, ORO, pasa, Polvo, POV, primera, PROF, ROJO, sv, tembl, Titular, tr } from "./comun";
const LADO: Cam = { pos: [7.5, 2.2, 8.5], mira: [-0.1, 0.15, 1.2], fov: 30 };
/** Primera persona → el pie, de cerca → la mano se abre → el anillo topa. Corte antes del tirón. */
export const Gancho: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, a = Math.max(16, w("el", 30) - 1), b = w("La", 48) - 1, c = w("abre.", 80) + 9, imp = w("no.", 116) - 1;
  if (f < a) { const t = f / a, u = 1 + 0.2 * t + 0.75 * t * t, cam: Cam = { ...POV, pos: [POV.pos[0], POV.pos[1] - 0.12 * t, POV.pos[2]], mira: [POV.mira[0] + tembl(f, 0, 0.05, 26), POV.mira[1] - 0.1 * t, POV.mira[2]] }; return <><Escena o={primera(u, "agarra", cam)}>{() => { const p = proy([-1.05, -6.6, 0.9], cam); return <><Polvo c={cam} p={[-1.45, -5.7, 0.55]} k={0.12 + t * 0.6} /><Flecha x={p.x} y={p.y} a={90} largo={210} k={0.82 + 0.18 * Math.sin(f / 2.2)} c={ROJO} w={50} /></>; }}</Escena><Titular l={["RESBALAS CON", "EL ANILLO"]} /></>; }
  if (f < b) { const t = (f - a) / (b - a), y = 0.42 - 0.35 * t - 2.1 * t ** 2.4; return <><Escena o={{ cam: { ...LADO, mira: [LADO.mira[0], LADO.mira[1] - 0.25 * t, LADO.mira[2]] }, sinCanto: true, apoyo: [-0.1, 0.45], pie: { p: [-0.02, y - 0.1, 0.5 + 0.35 * t], rx: 8 + 26 * t, ry: 5, pierna: [[-0.2, y + 4.3, 3.9], [-0.1, y + 7.5, 4.6]] }, area: 8, luz: [0, 0, 0] }}>{() => <Polvo c={LADO} p={[-0.05, 0.12, 0.55]} k={0.05 + 0.9 * t} s={1.1} />}</Escena><Titular l={["RESBALAS CON", "EL ANILLO"]} /></>; }
  if (f < c) { const t = tr(f, b + 3, c), cam: Cam = { pos: [1.2, 2.6, 5.6], mira: [-0.05, 0.12 - 0.06 * t, 0.8], fov: 31 - 2 * t }; return <><Escena o={{ cam, mano: { de: "agarra", a: "abre", t: sv(t), d: [tembl(f, b, 0.02, 30), -0.06 * t * t, 0.05 * t] }, brazo: [0.3, -1, 0.35], ...L0 }} /><Titular l={["LA MANO", "SE ABRE"]} k={tr(f, b, b + 6)} /></>; }
  const t = tr(f, c, imp) ** 1.6, g = f >= imp, cam = camL(PROF, GOLPE, sv(tr(f, imp + 4, d + 6)) * 0.55), sh = tembl(f, imp, 0.045), cs: Cam = { ...cam, mira: [cam.mira[0] + sh, cam.mira[1] + sh * 0.7, cam.mira[2]] };
  return <><Escena o={{ cam: cs, mano: g ? { de: "engancha", d: [0, 0.02 * Math.exp(-(f - imp) / 4), 0] } : pasa("abre", "engancha", 0.35 + 0.65 * t, 0.32), anillo: { sube: L(0, ORO.sube, t), ladea: L(0, ORO.ladea, g ? 1 : t * 0.4) }, ...L0 }}>{() => <Clic c={cs} k={tr(f, imp, imp + 22)} />}</Escena><Titular l={g ? ["EL ANILLO,", "NO"] : ["EL ANILLO…"]} col={g ? ROJO : undefined} k={g ? tr(f, imp, imp + 5) : tr(f, c, c + 5)} /></>;
};
/** Todo se apaga menos el anillo; la escala no sabe qué marcar. */
export const Medidor: React.FC<P> = ({ d }) => { const f = useCurrentFrame(), cam = camL(camL(PROF, GOLPE, 0.55), GOLPE, sv(f / d)); return <><Escena o={{ cam, mano: "engancha", anillo: ORO, ...L0 }}>{() => <><Foco c={cam} m="engancha" k={tr(f, 0, 14)} /><Escala v={null} k={tr(f, 4, 16)} f={f} /></>}</Escena></>; };
const A = [{ r: 0.62, h: 0.2, c: "#2F3642" }, { r: 0.5, h: 0.16, c: "#D8432B" }, { r: 0.3, h: 0.1, c: "#F4F1EA" }], B = [{ r: 1.0, h: 0.26, c: "#D8432B" }, { r: 1.0, h: 0.22, c: "#2F7DE0" }, { r: 0.62, h: 0.2, c: "#2F3642" }, { r: 0.5, h: 0.16, c: "#F2B705" }];
/** Se tira del anillo hacia la punta, como en el ensayo: 16 kg → 50 kg → tu peso. La mano, siempre entera. */
export const Laboratorio: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, k16 = w("dieciséis", 45), ot = w("otro,", 80), k50 = w("cincuenta.", 92), tu = w("Tú", 116);
  const dos = f >= ot - 3, base = dos ? k50 : k16, D = dos ? B : A, n = D.length, fin = base + 2, golpe = (i: number) => fin - (n - 1 - i) * (dos ? 4 : 5);
  const discos = D.map((q, i) => { const t = tr(f, golpe(i) - 9, golpe(i)); return { ...q, x: (i % 2 ? -1 : 1) * 4.2 * (1 - t) ** 2, dy: 0.35 * (1 - t) }; }).filter((_, i) => f > golpe(i) - 9), carga = D.reduce((s, _, i) => s + tr(f, golpe(i), golpe(i) + 3) / n, 0), bota = tembl(f, golpe(n - 1), 0.05, 12);
  const cam: Cam = { pos: [1.1, -0.6, 13.5], mira: [-0.42 + bota * 0.4, -0.98 + bota, 1.3], fov: dos ? 27.5 : L(34, 26.8, sv(tr(f, 0, k16 - 8))) }, v = dos ? L(16, 50, sv(tr(f, golpe(0), k50 + 6))) : L(0, 16, sv(tr(f, golpe(0), k16 + 5)));
  return <><Escena o={{ cam, mano: { de: "abajo", d: [0, -0.05 * carga + bota * 0.3, 0] }, anillo: { sube: 0.03 + 0.03 * carga, ladea: 5 + 8 * carga }, lab: { p: [0, -0.05 * carga + bota * 0.3, 1.4], discos }, area: 7, luz: [0, 0, 0] }}>{() => <Escala v={v} marcas={[{ kg: 16, k: tr(f, k16 + 1, k16 + 9), c: dos ? "#E9D9A6" : undefined }, { kg: 50, k: tr(f, k50 + 1, k50 + 9) }]} tu={tr(f, tu, tu + 9)} />}</Escena>
    <Fuente k={dos ? tr(f, ot, ot + 8) : tr(f, 4, 12)} l={dos ? ["Jewett 2021 · anillo de metal, de media", "hasta romper la piel o salirse el anillo"] : ["Kupfer 1999 · 44 dedos de cadáver", f < k16 ? "¿con cuánto se pierde el dedo?" : "amputación: de 4 a 35 kg"]} /></>;
};
