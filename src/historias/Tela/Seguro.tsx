// E155 · baja de un solo seguro → para en el de abajo → segundo maillón con la cuerda del asegurador → los dos puestos.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { sv, tr } from "../Friend/comun";
import { Escena, type Cam } from "../Tornillo/Escena";
import { cam, proy } from "../Tornillo/escena3d";
import { Foco, mezclaCam, ROJO, Sello, type Gesto3 } from "../Tornillo/comun";
import { ABAJO, Banco, CERCA, Letrero, MA, Maillon2, mez, Mini, OJ, px, type Q } from "./maniobra";
import { Colgada, Ramal, Valle } from "./piezas";
import { COLG } from "./PonMaillon";
const S2 = -16;
/** General: dos seguros; ella a la altura y. */
export const General: React.FC<{ c: Cam; y: number; cara: Gesto3; mira?: Q; dos?: boolean; coge?: Q; d?: number; children?: React.ReactNode }> = ({ c, y, cara, mira, dos, coge, d = -160, children }) => { const a = px(c, [OJ[0], -0.95]), b = px(c, [OJ[0], S2 + (dos ? -0.95 : -2.8)]), v = px(c, [OJ[0] + 0.1, -75]), m = proy([0, 0, -0.2], c).m, o1 = px(c, OJ), o2 = px(c, [OJ[0], S2 + OJ[1]]);
  return <><Valle d={d} /><Escena o={{ cam: c, roca: {}, tornillo: {}, chapa: { giro: 0, claro: 0.9 } }} /><svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><Ramal d={`M${a[0] + 0.1 * m} ${a[1]} L${b[0]} ${b[1]} L${v[0]} ${v[1]}`} w={m * 0.1} /><Colgada c={c} y={y} cara={cara} mira={mira} arriba={a} coge={coge} />
    {[o1, ...(dos ? [o2] : [])].map((o, i) => <Maillon2 key={i} x={o[0]} y={o[1]} m={m * 1.35} cierra={1} />)}{!dos && <Mini c={c} y={S2} />}<Mini c={c} y={2 * S2} />{children}</svg></>; };
export const Seguro: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, so = w("solo", 24), no = w("No", 52) - 2, pa = w("Para", 76), po = w("pon", 104) - 4, ma = w("otro", 112), me = w("Mete", 132), ci = w("ciérralo", 180), qu = w("quita", 196), fin = w("exprés.", 214) + 8;
  if (f < po || f >= fin) { const u = f >= fin, k = sv(tr(f, 0, pa + 10)), y = u ? -20 - 0.16 * (f - fin) : -7 - 12.6 * k, c = u ? cam(20, 48, [-6, -12, 0]) : mezclaCam(cam(20, 36, [-5, -5, 0]), cam(20, 42, [-5.4, -12, 0]), k), a = px(c, [0.9, 0]), b = px(c, [0.9, S2]);
    return <General c={c} y={y} cara={f < no ? "chulo" : f < pa ? "miedo" : "duda"} mira={f < pa ? [-0.3, 0] : [-0.3, S2]} dos={u}><Foco c={c} p={[-0.2, -0.5, -0.2]} r={2.6} k={u ? 0 : sv(tr(f, so - 4, so + 4))} f={f} col={ROJO} /><Foco c={c} p={[-0.2, S2 - 0.9, -0.2]} r={2.8} k={u ? 0 : sv(tr(f, pa + 2, pa + 10))} f={f} /><Sello x={a[0] + 90} y={a[1]} k={u ? tr(f, fin, fin + 7) : 0} ok s={0.8} /><Sello x={b[0] + 90} y={b[1]} k={u ? tr(f, fin + 5, fin + 12) : 0} ok s={0.8} /></General>; }
  // primer plano del seguro de abajo: la cuerda del asegurador sube por la exprés hacia el maillón de arriba
  const e = sv(tr(f, ma - 4, ma + 12)), p = mez([-2.4, -1.4], COLG, e), m1 = sv(tr(f, me + 4, me + 24)), bu: Q = [-0.95, -1.9], q = m1 < 0.5 ? mez(ABAJO, bu, m1 * 2) : mez(bu, MA, m1 * 2 - 1), cie = sv(tr(f, ci - 2, ci + 14)), s1 = sv(tr(f, qu - 6, qu + 4)), s2 = sv(tr(f, qu + 4, fin - 2)), p2 = mez(ABAJO, MA, s1);
  return <Banco d={-90} s={{ e1: s2 < 1 ? { a: [OJ[0] - 2.9 * s2, OJ[1] - 0.8 * s2 * s2], b: [ABAJO[0] - 3.3 * s2, ABAJO[1] - 0.6 * s2] } : null, ma: { p, cierra: cie, s: 1.5 - 0.5 * e, rot: -12 * (1 - e) }, soga: [[-2.2, 9], q, p2, [0.05, -8]], comba: [0, 0.25 * Math.sin(Math.PI * m1) + 0.2 * (m1 > 0.5 ? 1 - s1 : 0), 0] }}
    antes={<Ramal d={(() => { const a = px(CERCA, [-2.75, 9]), b = px(CERCA, [-1.25, -5]); return `M${a[0]} ${a[1]} L${b[0]} ${b[1]}`; })()} w={proy([0, 0, -0.2], CERCA).m * 0.1} />}><Letrero y={1480} t="LA DEL ASEGURADOR" col="#FFC83D" tam={70} k={f < qu - 6 ? tr(f, me + 8, me + 15) : 0} /><Letrero x={200} y={1190} t="LA TUYA" tam={48} k={f < qu - 6 ? tr(f, me, me + 7) : 0} /></Banco>;
};
