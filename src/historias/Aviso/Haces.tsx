// E151 · qué haces: suelta la cinta → baja paso a paso hasta la última buena → avisa con una foto.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { fuenteTexto } from "../../tema";
import type { P } from "../../piezas/kit";
import { rebote, sv, tr } from "../Friend/comun";
import { cam, proy } from "../Tornillo/escena3d";
import { mezclaCam, Sello, T } from "../Tornillo/comun";
import { Escena } from "../Tornillo/Escena";
import { Canon, CER, Chorro, DUDA, Ivo, MED, Toma, ULT } from "./comun";
export const Haces: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, no = w("No", 26), a = w("Si", 58) - 4, bu = w("buena.", 142), b = w("avisa", 160) - 2;
  if (f < a) { const c = mezclaCam(MED(7.2, -1.1), MED(6.8, -1.0), sv(tr(f, 0, a))), s = sv(tr(f, no - 2, no + 12)), q = proy([-0.1, -0.1, 0], c); return <Toma o={{ cam: c, roca: {}, ...DUDA, cinta: true, pend: 6 * s * Math.sin((f - no) / 4) * Math.exp(-(f - no) / 16) * (f > no ? 1 : 0) }}><Chorro c={c} o={0.75} /><Ivo c={c} cara={f < no ? "duda" : "miedo"} mano={[-0.62 + 0.32 * s, -2.75 - 1.45 * s]} /><Sello x={q.x + 150} y={q.y - 30} k={tr(f, no + 2, no + 10)} s={0.95} /></Toma>; }
  if (f < b) { const t = tr(f, a + 2, bu - 6), c = mezclaCam(cam(18, 23, [-2.7, -5.9, 0]), cam(18, 21, [-2.7, -14.9, 0]), sv(tr(f, a + 6, bu))), q = proy([-0.1, ULT, 0], c); return <Toma o={{ cam: c, roca: {}, ...DUDA }} d={-120 - 200 * t}><Ivo c={c} D={Math.min(1.999, 2 * t)} cara={f < bu - 10 ? "duda" : "chulo"} mira={[-0.6, ULT]} ultima baja /><Sello x={q.x + 150} y={q.y + 20} k={tr(f, bu - 2, bu + 7)} ok s={0.95} /></Toma>; }
  const k = rebote(tr(f, b, b + 10)), m = tr(f, b + 16, b + 23), c = CER(38, 2.5, [-0.15, -0.15, 0]), dY = 500 * (1 - k);
  return <><Canon d={-320} /><AbsoluteFill style={{ background: "rgba(20,27,38,.35)" }} />
    <div style={{ position: "absolute", left: 210, top: 470 + dY, width: 660, height: 1080, borderRadius: 76, background: T, boxShadow: "0 24px 0 rgba(0,0,0,.25)" }}>
      <div style={{ position: "absolute", left: 26, top: 26, width: 608, height: 1028, borderRadius: 54, overflow: "hidden", background: "#E9F0EA" }}>
        <div style={{ position: "absolute", left: 90, top: 60, width: 480, height: 620, borderRadius: 34, overflow: "hidden", border: "10px solid #BFE6C4", background: "#BFE6C4" }}><div style={{ position: "absolute", left: -60, top: -230, width: 1080, height: 1920, transform: "scale(.56)", transformOrigin: "0 0" }}><Canon /><Escena o={{ cam: c, roca: { cerca: true }, ...DUDA }} /><svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><Chorro c={c} o={0.8} /></svg></div></div>
        {m > 0 && <div style={{ position: "absolute", right: 38, top: 724, maxWidth: 500, transform: `scale(${rebote(m)})`, transformOrigin: "100% 0", background: "#BFE6C4", borderRadius: 34, padding: "22px 32px", fontFamily: fuenteTexto, fontWeight: 700, fontSize: 50, lineHeight: 1.15, color: T }}>Esta chapa está mal. ¿La podéis mirar?</div>}
      </div></div></>;
};
