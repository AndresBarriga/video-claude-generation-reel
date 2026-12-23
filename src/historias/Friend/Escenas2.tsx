// E130 · escalera, cifra, dedos, roca y cierre.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { Escena, type Cam } from "./Escena";
import { proy } from "./escena3d";
import { AMA, camL, cl, Diana, Ella, Flecha, L, mez, Mota, Placa, Plano, POS, rebote, sv, T, Titular, tr, Valle } from "./comun";
import { AGARRADA, CERCA, GAT, LAZO, SENTADA, Sv, TIRA } from "./Escenas1";
const SUE = 1500, LE = 530;
/** Escalera de tijera de perfil; `a` = grados de cada pata desde la vertical. */
const Escalera: React.FC<{ a: number }> = ({ a }) => {
  const r = (a * Math.PI) / 180, X = 540, Y = SUE - LE * Math.cos(r), pata = (d: 1 | -1, c: string, cs: string) => { const fx = X + d * LE * Math.sin(r); return <g strokeLinecap="round"><path d={`M${X + d * 10} ${Y + 8} L${fx} ${SUE - 12}`} stroke={T} strokeWidth={48} /><path d={`M${X + d * 10} ${Y + 8} L${fx} ${SUE - 12}`} stroke={c} strokeWidth={32} /><path d={`M${X + d * 14} ${Y + 14} L${fx + 4} ${SUE - 12}`} stroke={cs} strokeWidth={9} /><g transform={`translate(${fx} ${SUE - 6})`}><rect x={-34} y={-16} width={68} height={26} rx={9} fill="#2B3442" stroke={T} strokeWidth={7} /></g></g>; };
  return <g>{pata(1, "#C98A2B", "#96631B")}{pata(-1, "#F2B01E", "#B97F10")}
    {[0.26, 0.46, 0.66, 0.86].map((t) => <g key={t} transform={`translate(${X - LE * t * Math.sin(r)} ${Y + LE * t * Math.cos(r)})`}><rect x={-62} y={-11} width={96} height={24} rx={8} fill="#DDE3EA" stroke={T} strokeWidth={7} /><path d="M-50 6 H24" stroke="#9AA5B2" strokeWidth={5} /></g>)}
    <rect x={X - 82} y={Y - 22} width={164} height={36} rx={12} fill="#DDE3EA" stroke={T} strokeWidth={8} /><path d={`M${X - 66} ${Y + 4} H${X + 66}`} stroke="#9AA5B2" strokeWidth={6} /><circle cx={X} cy={Y + 38} r={15} fill="#7F8A97" stroke={T} strokeWidth={7} /></g>;
};
const Bloque: React.FC<{ x: number; d: 1 | -1 }> = ({ x, d }) => <g transform={`translate(${x} 0) scale(${d} 1)`} strokeLinejoin="round"><path d="M0 700 L26 820 L4 960 L30 1130 L2 1290 L14 1430 L0 1530 H620 V640 L300 610 L120 660 Z" fill="#CDBFAF" stroke={T} strokeWidth={12} /><path d="M120 660 L160 860 L110 1060 L170 1290 L130 1530 H620 V640 L300 610 Z" fill="#A89A8C" /><path d="M26 820 L150 850 M30 1130 L128 1100 M2 1290 L170 1290" stroke="#6F645A" strokeWidth={8} /><path d="M52 730 L66 790 M60 990 L48 1060 M50 1350 L64 1420" stroke="#EDE4D8" strokeWidth={10} strokeLinecap="round" /></g>;
/** Te subes y se abre; entre dos rocas, no puede. */
export const Tijera: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, su = w("subes,", 46), pa = w("patas", 71), so = w("Solo", 100) - 1, no = w("pueden.", 149), s = 0.82, sen = Math.PI / 180;
  const dos = f >= so, ab = tr(f, pa + 2, pa + 22), a = dos ? 21 + 1.1 * Math.max(0, Math.sin((f - no + 6) / 2.4)) * (f > no - 8 ? 1 : 0) : L(3 + 15 * rebote(tr(f, 1, 15)), 57, ab * ab), top = SUE - LE * Math.cos(a * sen) - 22;
  const t = f >= su + 6 ? 1 : 0, and = 1 - sv(tr(f, 0, 14)), paso = and > 0.02 ? Math.abs(Math.sin(f / 2.4)) * 16 : 0, x = dos ? 540 : L(175 - 330 * and, 540, sv(t)), yP = SUE - 338 * s, yT = top - 338 * s, y = dos || t >= 1 ? yT : L(yP, yT, t) - paso - 130 * Math.sin(Math.PI * t) * (t > 0 ? 1 : 0);
  const p = t > 0 && t < 1 ? mez(POS.pie, POS.salta, Math.sin(Math.PI * t)) : dos ? mez(POS.equilibrio, POS.pie, sv(tr(f, so + 24, so + 40))) : mez(POS.pie, POS.equilibrio, tr(f, su + 8, pa + 4)), en = dos ? 1 - sv(tr(f, so, so + 13)) : 1, px = LE * Math.sin(21 * sen) + 31;
  // sube peldaño a peldaño: siempre un pie apoyado y las manos en la escalera
  const X = 540, sube = !dos && f >= 14 && f < su + 7, qF = 5 * tr(f, 14, su + 6), pel = (i: number) => { const u = [0, 0.86, 0.66, 0.46, 0.26][i]; return i <= 0 ? { x: 215, y: SUE } : i >= 5 ? { x: X, y: top } : { x: X - LE * u * Math.sin(a * sen) - 22, y: top + 22 + LE * u * Math.cos(a * sen) - 12 }; };
  const pie = (par: number) => { const k = Math.floor(qF), u = qF - k, mueve = k % 2 === par, de = pel(Math.min(5, k - 1)), h = pel(Math.min(5, k + 1)), q = pel(Math.min(5, k)); return mueve ? { x: L(de.x, h.x, sv(u)), y: L(de.y, h.y, sv(u)) - 26 * Math.sin(Math.PI * u) } : q; };
  const trepa = () => { const A = pie(0), B = pie(1), fin = sv(tr(qF, 4.1, 5)), hx = L((A.x + B.x) / 2 - 34, X, fin), hy = L((A.y + B.y) / 2 - 262 * s, yT, fin), my = Math.max(top - 6, hy - 150 * s), rx = X - (my - top) * Math.tan(a * sen), re = (p: { x: number; y: number }) => ({ x: (p.x - hx) / s, y: (p.y - hy) / s }), m = { x: rx, y: my }, md = re(m), mi = re({ x: rx - 26, y: my + 74 * s }), pA = re(A), pB = re(B), F = POS.pie, z = (u: any, v: any) => ({ x: L(u.x, v.x, fin), y: L(u.y, v.y, fin) });
    return <Ella x={hx} y={hy} s={s} g="normal" sombra={false} p={{ ...F, incl: 8 * (1 - fin), manoD: z(md, F.manoD), dirD: L(-20, 80, fin), manoI: z(mi, F.manoI), dirI: L(-10, 100, fin), pieD: z({ x: pA.x, y: pA.y - 8 }, F.pieD), pieI: z({ x: pB.x, y: pB.y - 8 }, F.pieI), codoD: L(1, -1, fin) as any, codoI: 1, rodD: -1, rodI: -1 + 2 * fin as any }} />; };
  return (<><Valle d={40 - f * 0.12} /><Sv>
    <path d={`M0 ${SUE - 6} Q300 ${SUE - 34} 560 ${SUE - 10} T1080 ${SUE - 14} V1920 H0 Z`} fill="#7FA35A" stroke={T} strokeWidth={10} /><path d={`M0 ${SUE + 70} Q320 ${SUE + 40} 620 ${SUE + 74} T1080 ${SUE + 60} V1920 H0 Z`} fill="#5E8A46" />
    {Array.from({ length: 26 }, (_, i) => <path key={i} d={`M${(i * 167) % 1080} ${SUE + 24 + ((i * 71) % 330)} q4 -24 -8 -34 m8 34 q2 -26 12 -34`} stroke="#3F6B34" strokeWidth={6} fill="none" strokeLinecap="round" />)}
    <ellipse cx={540} cy={SUE + 6} rx={LE * Math.sin(a * sen) + 60} ry={18} fill={T} opacity={0.25} />
    <Escalera a={a} />
    {sube ? trepa() : <Ella x={x} y={y} s={s} p={p} g={dos ? "alivio" : f > pa ? "miedo" : "normal"} sombra={false} />}
    {!dos && <><Flecha x={540 - LE * Math.sin(a * sen) - 20} y={SUE - 90} a={180} largo={150} k={sv(tr(f, pa, pa + 6)) * (f < pa + 14 ? 1 : 0)} /><Flecha x={540 + LE * Math.sin(a * sen) + 20} y={SUE - 90} a={0} largo={150} k={sv(tr(f, pa, pa + 6)) * (f < pa + 14 ? 1 : 0)} /></>}
    {dos && f > no - 12 && [-1, 1].map((z) => <Flecha key={z} x={540 + z * 40} y={SUE - 70} a={z < 0 ? 180 : 0} largo={122 + 14 * Math.sin((f - no) / 1.9)} k={sv(tr(f, no - 12, no - 4))} w={50} />)}
    {dos && <><Bloque x={540 - px - 620 * en} d={-1} /><Bloque x={540 + px + 620 * en} d={1} /><Mota x={540 - px} y={SUE - 30} d={1} t={f - no + 4} n={9} /><Mota x={540 + px} y={SUE - 30} d={-1} t={f - no + 4} n={9} /></>}
  </Sv></>);
};
const Peso: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 0.34 }) => k <= 0 ? null : <><circle cx={x} cy={y - s * 60} r={s * 345 * rebote(k)} fill="#F6ECD6" stroke={T} strokeWidth={8} /><Ella x={x} y={y} s={s * 0.8 * rebote(k)} p={POS.cuelgaMini ?? POS.sentada} g="alivio" sombra={false} /></>;
/** 80 abajo → 160 a cada lado: «dos como ella». */
export const Cifra: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, em = w("empujan.", 14), oc = w("ochenta", 58), ci = w("ciento", 92), ca = w("cada", 129), se = w("sesenta", 100), dob = w("doble.", 156);
  const cam: Cam = camL(CERCA, { pos: [0.4, -0.9, 12.4], mira: [0, -1.05, -0.3] }, sv(tr(f, em + 14, oc))), E = proy([0, 0, -0.35], cam), cI = proy([-0.56, -0.14, -0.4], cam), cD = proy([0.56, -0.14, -0.4], cam), q = sv(tr(f, em - 6, em + 5)), kc = tr(f, ci - 2, se + 5), n = 160, lin = tr(f, 0, 10), A = (1 - tr(f, em + 10, em + 18));
  const lat = 0.03 * Math.sin(f / 3) * q;
  return (<><Escena o={{ cam, friend: { cinta: f >= oc - 8 ? [[0, -2.62, 1], [0, -2.8, 1]] : [[0, -4, 1.02], [0, -12, 1.06]], abre: 0.02 * q + 0.004 * Math.sin(f / 2) } }} /><Sv>
    {A > 0 && <g opacity={A} strokeLinecap="round">{[cI, cD].map((c, i) => <g key={i}><path d={`M${E.x} ${E.y} L${L(E.x, c.x, sv(lin))} ${L(E.y, c.y, sv(lin))}`} stroke={T} strokeWidth={36} /><path d={`M${E.x} ${E.y} L${L(E.x, c.x, sv(lin))} ${L(E.y, c.y, sv(lin))}`} stroke="#F2B01E" strokeWidth={20} /></g>)}<circle cx={E.x} cy={E.y} r={20} fill="#fff" stroke={T} strokeWidth={9} /></g>}
    <Flecha x={cI.x + 4} y={cI.y} a={180} largo={230 * (1 + lat)} k={q} /><Flecha x={cD.x - 4} y={cD.y} a={0} largo={230 * (1 + lat)} k={q} />
    <Mota x={cI.x} y={cI.y} d={-1} t={f - em} /><Mota x={cD.x} y={cD.y} d={1} t={f - em} />
    <Placa x={E.x} y={1290} t="80 kg" k={tr(f, oc, oc + 9)} c="#fff" tinta={T} /><Peso x={E.x + 6} y={1465} k={tr(f, oc - 8, oc + 4)} />
    {kc > 0 && <><Placa x={208} y={cI.y - 150} t={`${n} kg`} k={tr(f, ci, ci + 8)} c={AMA} tinta={T} w={300} tam={88} /><Placa x={872} y={cI.y - 150} t={`${n} kg`} k={tr(f, ci, ci + 8)} c={AMA} tinta={T} w={300} tam={88} /></>}
    {[[122, 0], [294, 1], [786, 2], [958, 3]].map(([x, i]) => <Peso key={i} x={x} y={cI.y + 265} s={0.22} k={tr(f, ca - 10 + (i % 2) * 6, ca + 2 + (i % 2) * 6)} />)}
    <Placa x={208} y={cI.y + 440} t="× 2" k={tr(f, dob - 4, dob + 6)} tam={74} /><Placa x={872} y={cI.y + 440} t="× 2" k={tr(f, dob - 4, dob + 6)} tam={74} />
  </Sv></>);
};
/** Primero sin peso; luego el gatillo cierra las levas y sale. */
export const Dedos: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, qu = w("quitas", 65), lu = w("luego,", 96) - 3, dd = w("dos", 114), de = w("dedos:", 121), ga = w("gatillo", 146), ci = w("cierra,", 164), sa = w("sale.", 184);
  if (f < lu) { const t = sv(tr(f, qu - 4, qu + 14)), pe = sv(tr(f, 6, 16)) * (1 - tr(f, qu - 12, qu - 4)), kg = Math.round(80 * (1 - t)), cam = camL(LAZO, { pos: [5, -3, 36], mira: [1.3, -3.7, 0] }, f / lu), c = proy([-2.2, -4.2, 0.5], cam);
    return <><Plano cam={cam} x={L(SENTADA.x, AGARRADA.x, t)} y={L(SENTADA.y, AGARRADA.y, t)} p={mez(mez(POS.sentada, POS.piensa, pe), POS.agarra, t)} g="normal" comba={1.5 * t} fondo={-30} />{f > qu - 26 && <Sv><Placa x={c.x + 6} y={c.y} t={`${kg} kg`} k={tr(f, qu - 26, qu - 17)} c={kg ? "#fff" : AMA} tinta={T} w={250} tam={76} /></Sv>}</>; }
  const en = sv(tr(f, lu, lu + 15)), g = sv(tr(f, ci - 6, ci + 6)), o = sv(tr(f, sa - 3, sa + 10)), tira = sv(tr(f, ga - 2, ga + 8)), cam = camL(GAT, { pos: [1.5, -0.8, 9.6], mira: [0.1, -0.7, 0] }, sv(tr(f, ga - 6, ci))), gt = proy([0.85, -1.45, 0], cam), a = proy([-0.56, -0.14, -0.4], cam), b = proy([0.56, -0.14, -0.4], cam), q = sv(tr(f, ci - 6, ci + 3)) * (1 - tr(f, sa - 6, sa));
  return (<><Escena o={{ cam, friend: { cinta: [[0.3, -2.95, 0.95], [1.3, -3.35, 0.95], [3.4, -2.9, 0.9]], cierra: g, fuera: [0.6 * o, -0.5 * o, 1.5 * o], rz: -14 * o }, mano: [0.1 * (1 - en), -3.8 * (1 - en), 0.8 * (1 - en)] }} /><Sv>
    {[[-0.24, dd, "1"], [0.23, de, "2"]].map(([x, t, n]) => { const u = proy([x as number, -1.36, 0.3], cam); return f < ga + 2 && <Placa key={n} x={u.x + (x as number) * 420} y={u.y - 130} t={n as string} k={tr(f, (t as number) - 2, (t as number) + 6)} w={96} tam={72} c={AMA} tinta={T} />; })}
    <Flecha x={gt.x + 60} y={gt.y - 60} a={90} largo={230} k={tira * (1 - tr(f, sa - 8, sa - 2))} c="#fff" />
    <Flecha x={a.x - 190} y={a.y} a={0} largo={190} k={q} /><Flecha x={b.x + 190} y={b.y} a={180} largo={190} k={q} /></Sv></>);
};
/** Aguanta lo que aguante la roca: firme ✓ · mojada: resbala · suelta: la laja se abre. Nunca hay nadie colgado. */
export const Roca: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, aq = w("aguante", 43), mo = w("Mojada", 74) - 2, su = w("suelta,", 92) - 2, fi = w("fíes.", 122), cam: Cam = camL(CERCA, { pos: [1.2, -0.7, 10.6], mira: [0, -0.6, -0.3] }, sv(tr(f, 0, 74)));
  const moj = sv(tr(f, mo - 3, mo + 5)) * (1 - tr(f, su, su + 2)), res = f >= mo && f < su ? tr(f, mo + 2, su) : 0, lj = f >= su ? sv(tr(f, su, su + 16)) : 0, cae = f >= su ? tr(f, su + 5, su + 62) ** 2.4 : 0, q = sv(tr(f, 8, 18)) * (1 - tr(f, mo - 8, mo - 2)), cI = proy([-0.56, -0.14, -0.4], cam), cD = proy([0.56, -0.14, -0.4], cam);
  return (<><Escena o={{ cam, laja: lj ? 0.55 * lj : undefined, friend: { abre: 0.5 * lj, fuera: [0.05 * res - 0.1 * cae, -0.75 * res - 9 * cae, 0.5 * cae], rz: 9 * res + 40 * cae } }} /><Sv>
    {moj > 0 && <g opacity={moj}><rect width={1080} height={1920} fill="#1F4E78" opacity={0.42} style={{ mixBlendMode: "multiply" }} />{Array.from({ length: 34 }, (_, i) => { const x = (i * 197) % 1080, l = 60 + ((i * 53) % 150), y = ((i * 331 + f * (16 + (i % 5) * 5)) % 2100) - 100; return <g key={i} strokeLinecap="round"><path d={`M${x} ${y - l} V${y}`} stroke="#BFE3F5" strokeWidth={5 + (i % 3) * 3} opacity={0.55} /><circle cx={x} cy={y} r={8 + (i % 3) * 3} fill="#DDF1FA" opacity={0.85} /></g>; })}</g>}
    <Flecha x={cI.x + 4} y={cI.y} a={180} largo={230 + 26 * Math.sin(f / 2.6)} k={q} /><Flecha x={cD.x - 4} y={cD.y} a={0} largo={230 + 26 * Math.sin(f / 2.6)} k={q} />
    {f >= aq - 4 && f < mo - 2 && <g transform={`translate(860 1180) scale(${rebote(tr(f, aq - 4, aq + 6))})`}><circle r={88} fill="#3FA76A" stroke={T} strokeWidth={14} /><path d="M-36 2 L-10 30 L38 -28" stroke="#fff" strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>}
    <Mota x={cI.x} y={cI.y} d={-1} t={f - 20} /><Mota x={cD.x} y={cD.y} d={1} t={f - 20} /><Mota x={cI.x} y={cI.y} d={-1} t={f - aq} n={8} /><Mota x={cD.x} y={cD.y} d={1} t={f - aq} n={8} />
    <Mota x={cD.x} y={cD.y + 60} d={1} t={f - su} n={16} s={1.5} />{[[60, 420, 5], [20, -160, 11], [90, 240, 17], [40, 560, 24]].map(([x, y, r]) => <Mota key={r} x={cD.x + x} y={cD.y + y} d={-1} t={f - su - r} n={14} s={1.6} />)}
    {f >= fi - 8 && <g transform={`translate(${cI.x - 170} 1180) scale(${rebote(tr(f, fi - 8, fi + 2))})`}><circle r={88} fill="#FF4D4F" stroke={T} strokeWidth={14} /><path d="M-34 -34 L34 34 M34 -34 L-34 34" stroke="#fff" strokeWidth={22} strokeLinecap="round" /></g>}
  </Sv></>);
};
/** Colgada y tranquila → vuelve a agarrarse → fotograma 0. */
export const Cierre: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, am = w("amigo,", 34), ma = w("Mándaselo", 70), ve = w("ver", 107), t = sv(tr(f, ve, ve + 18)), pe = 0.15 * Math.sin(f / 13) * (1 - t), cam = camL({ pos: [9, -2, 46], mira: [1.4, -4.6, 0] }, LAZO, sv(tr(f, 0, ma)));
  const ti: [string[], number] = f < am - 2 ? [["SE LLAMA", "FRIEND:"], 0] : f < ma - 2 ? [["AMIGO,", "EN INGLÉS"], am - 2] : f < ve - 4 ? [["MÁNDASELO", "AL TUYO,"], ma - 2] : [["A VER SI ÉL", "SE COLGARÍA"], ve - 4];
  return <><Plano cam={cam} x={L(SENTADA.x, AGARRADA.x, t) + pe} y={L(SENTADA.y, AGARRADA.y, t)} p={mez(POS.sentada, POS.agarra, t)} g={f < ve + 6 ? "alivio" : "miedo"} comba={1.5 * t} fondo={0}><Diana cam={cam} f={f} k={Math.max(1 - tr(f, ma - 8, ma), tr(f, d - 14, d - 4))} /></Plano><Titular l={ti[0]} k={tr(f, ti[1], ti[1] + 6)} /></>;
};
