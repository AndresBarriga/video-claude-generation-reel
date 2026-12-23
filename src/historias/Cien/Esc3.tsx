// E138 · los seguros (15 clavos en más de mil metros), los tres metros, el giro, el vuelo y el cierre que vuelve al F0.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { P as POSE, Presas, suelta } from "./Arranques";
import { Cota, Escuela, ParedAlpina, Suelo } from "./Asegurar";
import { Cabo, T, type V } from "./Cabo";
import { DefsMat, SeguroAhora, SeguroAntes } from "./Materiales";
import { Muro, type Cam } from "./Muro";
import { F0, paso, PresasMas, Resbala, VACIO } from "./Esc1";
import { Barrido, camL, cl, Ficha, Grava, L, mez, muelle, pop, Seguro, tr, Vivo, type P } from "./comun";
export const Pared: React.FC<P> = ({ en, d }) => {
  const f = useCurrentFrame(), a = en("La") - 2, m = en("más") - 2, q = en("unos") - 4, t = en("Tú") - 2, v = en("veinticinco.") - 12;
  if (f < a) { const cam: Cam = { x: 0, y: 0, z: 1.04 + 0.08 * tr(f, 0, a) }; return <Barrido k={tr(f, Math.round(a * 0.42), 10)} antes={<Muro cam={cam} grieta={-10}><DefsMat /><g transform="translate(-10 -190) scale(1.32)"><SeguroAntes /><Cabo w={40} p={[[390, -1000], [330, -420], [250, 0], [176, 210], [150, 330], [120, 560], [150, 900], [110, 1300]] as V[]} /><SeguroAntes frente /></g></Muro>} ahora={<Muro cam={cam}><DefsMat /><g transform="translate(0 -290) scale(1.02)"><SeguroAhora /><Cabo w={48} moderna p={[[420, -1000], [350, -100], [220, 420], [70, 610], [10, 700], [-30, 900], [10, 1300], [-30, 1700]] as V[]} /><SeguroAhora frente /></g></Muro>} />; }
  const s = Math.max(t + 18, v), corte = m - 10;
  if (f < corte) { const u = tr(f, a, corte - a), w = paso(f, 46, 1); return <Muro cam={camL({ x: 60, y: -60, z: 1.25 }, { x: 60, y: 700, z: 0.3 }, u ** 1.5)}><PresasMas /><Seguro viejo><Vivo p={w.p} dx={w.dx} dy={w.dy} g="esfuerzo" r={{ viejo: true }} baja={[...suelta.slice(0, 3), [-40, 3200]] as V[]} sudor /></Seguro></Muro>; }
  const z = L(3.1, 1, 1 - (1 - tr(f, corte, 26)) ** 1.4), n = 15 * cl((f - q) / Math.max(20, en("clavos.") + 6 - q)), mia = pop(f, t + 3), zz = tr(f, s - 8, 14);
  return <AbsoluteFill><Barrido k={tr(f, s, 12)} antes={<ParedAlpina z={z * (1 + zz)} cx={L(L(600, 540, (3.1 - z) / 2.1), 800, zz)} cy={L(L(1200, 960, (3.1 - z) / 2.1), 1330, zz)} cota={tr(f, m + 6, 24)} n={n} mia={mia} />} ahora={<Escuela z={1.05 - 0.05 * tr(f, s, 40)} n={11 * cl((f - s - 6) / 22)} cota={tr(f, s + 6, 18)} />} /><Ficha t="Civetta (Dolomitas), 1925" o={tr(f, corte + 16, 8) * (1 - tr(f, s - 4, 6))} y={1560} /></AbsoluteFill>;
};
/** Sigue colgado de una mano: tres metros de caída bajo los pies… y se vuelve a agarrar. */
export const Tres: React.FC<P> = ({ en, d }) => {
  const f = useCurrentFrame(), t = en("tres") - 3, j = en("jugársela.") - 2, w = Math.sin(f / 6.5) * (1 - tr(f, j - 4, 8)), k = tr(f, j, 9), b = mez(POSE.unaMano, POSE.sube, k), p = { ...b, incl: b.incl + 7 * w, manoI: { x: b.manoI.x + 24 * w, y: b.manoI.y - 30 * w - 60 * Math.sin(Math.PI * k) }, pieD: { x: b.pieD.x + 34 * w, y: b.pieD.y }, pieI: { x: b.pieI.x + 34 * w, y: b.pieI.y } };
  return <AbsoluteFill><Muro cam={camL({ x: 60, y: 260, z: 0.96 }, { x: 40, y: 180, z: 1.05 }, tr(f, 0, d))} borde={300} cielo={420} giro={-2.5 * (1 - k)}><Presas /><Seguro viejo y={-120}><Vivo p={p} dx={9 * w} dy={26 * (1 - k) + 1.6 * Math.sin(f * 1.8)} g={k > 0.7 ? "esfuerzo" : "miedo"} r={{ viejo: true }} baja={suelta} sudor /></Seguro><Grava x={-138} y={-300} u={f - j - 7} /><g transform="translate(-330 0)"><g transform="translate(0 1000) scale(1 -1) translate(0 -1000)" /><Cota x={0} y0={0} y1={1080} t="3 m" w={210} k={tr(f, t, 14)} /></g></Muro><Ficha t="Alpine Journal, 2022" o={tr(f, t + 6, 8)} y={1560} /></AbsoluteFill>;
};
/** Los dos en la misma roca, haciendo a la vez el mismo paso. */
export const Giro: React.FC<P> = ({ en, d }) => {
  const f = useCurrentFrame(), c = en("caerse.") - 4, w = paso(f, 52, 1), g = tr(f, c, 8), cam = camL({ x: 0, y: -110, z: 1.02 }, { x: 190, y: -60, z: 1.2 }, tr(f, c - 16, d - c + 16)), r = w.p;
  return <Muro cam={cam}><g transform="translate(-265 0) scale(1.18)"><PresasMas /><Seguro><Vivo p={r} dx={w.dx} dy={w.dy} g="normal" baja={suelta} /></Seguro></g>
    <g transform="translate(265 0) scale(1.18)"><PresasMas /><Seguro viejo gira={4 * Math.sin(f / 2.4) * g * Math.exp(-(f - c) / 20)}><Vivo p={{ ...r, mira: f > c ? -1 : 1 }} dx={w.dx} dy={w.dy + 4 * g} g={f > c ? "miedo" : "normal"} r={{ viejo: true }} baja={suelta} sudor={f > c} /></Seguro><Grava x={-79} y={600} u={f - c - 2} /></g>
    <path d="M0 -1400 V1600" stroke={T} strokeWidth={16} /><path d="M0 -1400 V1600" stroke="#fff" strokeWidth={9} /></Muro>;
};
/** «Tú, sí.» Se suelta, cae con física de verdad (394 px = 1 m), la cuerda se alarga y le frena; su compañero sube un poco. */
export const Vuelo: React.FC<P> = ({ en, d }) => {
  const f = useCurrentFrame(), a = Math.max(8, en("Tú,") + 5), CY = 250, YS = 2330, u = Math.max(0, f - a), libre = 1.95 * u * u, tensa = 2 * CY + 60, ft = Math.sqrt(tensa / 1.95), x = u <= ft ? 0 : Math.sin(((u - ft) / 13) * Math.PI) * Math.exp(-(u - ft) / 13), y = u <= ft ? libre : tensa + 150 * (1 - Math.exp(-(u - ft) / 7)) + 135 * x, fr = tr(u, ft, 6), XS = -330, lado = 20 + 62 * tr(u, 0, ft) * Math.cos(u / 17) * Math.exp(-u / 60);
  const suel = tr(u, 0, 7), rie = tr(u, ft + 9, 10), aire = { ...POSE.sube, incl: -12, manoD: { x: 214, y: -250 }, dirD: -35, manoI: { x: -226, y: -240 }, dirI: -145, pieD: { x: 150, y: 232 }, pieI: { x: -128, y: 262 }, puntaD: 26, puntaI: 26, mira: 1 }, sent = { ...aire, incl: 14, manoD: { x: 188, y: -372 }, dirD: -78, manoI: { x: -196, y: -70 }, dirI: 140, pieD: { x: 176, y: 160 }, pieI: { x: -40, y: 250 }, puntaD: 30, puntaI: 30 };
  const p = mez(mez(POSE.sube, aire, suel), sent, rie), mx = -30, my = CY + 90, alza = 74 * fr * (0.75 + 0.25 * Math.cos(u / 9)), cam = camL({ x: 20, y: -10, z: 1.28 }, { x: -130, y: 1330, z: 0.7 }, tr(f, a + 2, 26)), rs = rie * 7 * Math.abs(Math.sin(f / 3.1)), q: V = [lado, y - 24];
  const arr: V[] = y < my - 40 ? [q, [q[0] - 46, (q[1] + my) / 2 + 20], [mx, my]] : [q, [L(q[0], mx, 0.5), (q[1] + my) / 2], [mx, my]];
  return <Muro cam={cam}><Presas /><g transform={`translate(${mx} ${my - 116})`}><Seg /></g>
    <Cabo w={20} moderna p={[[mx, my], [L(mx - 40, L(mx, XS - 132, 420 / (YS - 330 - my)), fr), my + 420], [L(mx, XS - 132, 0.55), L(my, YS, 0.55)], [XS - 102, YS - 440], [XS - 132, YS - 330 - alza]]} /><Cabo w={20} moderna p={arr} /><g transform={`translate(${mx} ${my - 116})`}><Seg frente /></g>
    <g transform={`translate(${XS} ${YS})`}><Suelo sube={[[-130, -380 - alza]]} alza={alza} frena={fr} g={rie > 0.5 ? "alivio" : fr > 0 ? "esfuerzo" : "normal"} /></g>
    <g transform={`translate(${lado} ${y - rs})`}><Vivo p={u > 0 ? { ...p, pieD: { x: p.pieD.x + 16 * Math.sin(u / 7) * rie, y: p.pieD.y }, pieI: { x: p.pieI.x + 16 * Math.sin(u / 7 + 1) * rie, y: p.pieI.y } } : POSE.sube} g={u === 0 ? "normal" : rie > 0.4 ? "alivio" : "miedo"} baja={[[0, -20], [0, -22]] as V[]} /></g></Muro>;
};
const Seg: React.FC<{ frente?: boolean }> = ({ frente }) => <g transform="scale(.24) translate(-10 -240)"><DefsMat /><SeguroAhora frente={frente} /></g>;
/** El de hoy, quejándose en su 6a; el de 1926 le mira… y se le va el pie: fotograma 0. */
export const Cierre: React.FC<P> = ({ en, d }) => {
  const f = useCurrentFrame(), n = d - 1, m = en("Mándaselo") + 4, q = en("queja.") - 3, v = tr(f, Math.max(q + 10, n - 26), 18), c1: Cam = { x: -480, y: -150, z: 1.4 }, cam = camL(camL(c1, { x: -300, y: -140, z: 1.2 }, tr(f, q - 10, 18)), F0, v), w = paso(f + 20, 60, 0.7), res = Math.max(0, f - (n - 7)), ne = 5 * Math.sin(f * 1.1) * tr(f, q, 4), av = pop(f, m) * (1 - tr(f, en("calienta") - 6, 7)), bo = pop(f, q) * (1 - cl(v * 4));
  const Gl: React.FC<{ k: number; children: React.ReactNode }> = ({ k, children }) => k <= 0 ? null : <g transform={`translate(-352 -486) scale(${k})`}><path d="M-150 -96 H150 Q186 -96 186 -60 V66 Q186 102 150 102 H-54 L-146 166 L-122 96 Q-186 92 -186 60 V-60 Q-186 -96 -150 -96 Z" fill="#fff" stroke={T} strokeWidth={11} strokeLinejoin="round" />{children}</g>;
  return <Muro cam={cam} {...VACIO}><g transform="translate(-600 0)"><PresasMas /><Seguro><Vivo p={w.p} dx={w.dx + ne} dy={w.dy} g={f > q - 4 ? "esfuerzo" : "normal"} baja={suelta} /></Seguro></g>
    <Gl k={av}><path d="M-86 6 L92 -58 L36 74 L4 22 Z M4 22 L92 -58" fill="#FFC83D" stroke={T} strokeWidth={10} strokeLinejoin="round" /></Gl><Gl k={bo}><path d="M-128 10 q26 -56 50 -4 t48 -2 M-6 -40 l22 84 M32 -44 l-34 82 M66 -34 h52 M66 4 h52 M66 40 h52" stroke={T} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" /></Gl>
    <Presas />{f < n - 7 ? <Vivo p={{ ...POSE.sube, mira: v > 0.5 ? 1 : -1 }} dx={6} dy={6 + 2 * Math.sin(f / 9)} g="normal" r={{ viejo: true }} baja={suelta} /> : res < 7 ? <Vivo p={mez({ ...POSE.sube }, POSE.resbala, res / 7)} dx={6} dy={L(8, 6, res / 7)} g="miedo" r={{ viejo: true }} baja={suelta} sudor /> : <Resbala u={0} />}</Muro>;
};
void muelle;
