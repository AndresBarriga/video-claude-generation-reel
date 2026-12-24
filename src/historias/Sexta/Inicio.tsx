// E136 · gancho (0–5 s): tranquilo en la sexta → se va el pie → cae y se congela.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { AM, Escena, RO, VE, Vertigo } from "./mundo";
import { CHAPA, FALLA, NUDO, PRESAS, X0, Y, chapando, mezclaPos, quedaFloja, vuela } from "./poses";
import { Cam, Estela, Pill, Polvo, TODO, Titulo, en, entre, gr, mix, pop, sv, tr } from "./comun";
/** Altura del nudo en la caída del gancho: cae de verdad medio segundo y se queda casi quieto. */
export const mGancho = (f: number, f0: number) => { const t = Math.max(0, f - f0) / 30, r = 0.62; return t < r ? 7.95 - 4.9 * t * t : 7.95 - 4.9 * r * r - 0.42 * (1 - Math.exp(-(t - r) * 5)) - 0.1 * (t - r); };
export const PGancho: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), f1 = (pal("Del") ?? 34) - 1, f2 = (pal("Y") ?? 87) - 2, fv = pal("va") ?? 98, fc = fv + 13, f3 = (pal("Hasta") ?? 119) - 1, fd = pal("dónde") ?? 125;
  if (f < f2) {
    const v = sv(tr(f, f1 - 2, f1 + 9)), z = 1 + 0.0011 * Math.min(f, f1) + 0.24 * v + 0.42 * sv(tr(f, f1 + 6, f2 + 8)), tem = Math.sin(f * 1.7) * 1.6 * (1 - v), g = sv(tr(f, f1 + 4, f1 + 18)), p0 = chapando(0.9 + 0.1 * sv(tr(f, 0, 14))), p = { ...p0, cad: { ...p0.cad, x: p0.cad.x + tem - 7 * g }, mD: { ...p0.mD, x: p0.mD.x + tem * 0.7, y: p0.mD.y + 3 * Math.sin(f / 4) }, nod: mix(20, 6, g), mira: mix(90, 132, g) };
    return <AbsoluteFill><svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: 1080, height: 1920 }}><g transform={`translate(${mix(753, 700, v) * (1 - z)} ${300 * (1 - z)}) scale(${z})`}><Vertigo p={p} g={f < f1 + 4 ? "esfuerzo" : "alivio"} marcas={v < 0.9} km={1 - v} aro={0.65 + 0.35 * Math.sin(f / 3)} /></g></svg>
      {f < f1 ? <><div style={{ position: "absolute", left: -250, top: 60, width: 1080 }}><Titulo l={[{ t: "SEXTA", k: 1 }, { t: "CHAPA", k: 1, c: AM }]} y={262} tam={116} /></div><Pill t="7 m" x={146} y={1105} k={1 - tr(f, f1 - 4, f1)} c="#141B26" f="#fff" tam={78} /></>
        : <div style={{ position: "absolute", left: -158, top: 0, width: 1080 }}><Titulo l={[{ t: "DEL SUELO", k: pop(f, f1, 7) }, { t: "NI TE ACUERDAS", k: pop(f, f1 + 14, 7), c: VE }]} y={1180} tam={78} /></div>}</AbsoluteFill>;
  }
  if (f < f3) {
    const tem = Math.sin(f * 2.3) * 5 * tr(f, f2, fv - 1) * (f < fv ? 1 : 0), s = sv(tr(f, fv - 1, fv + 6)), m = mGancho(f, fc), c = sv(tr(f, fc - 1, fc + 5));
    const a = { ...CHAPA, mira: mix(132, 90, sv(tr(f, f2, f2 + 6))), pD: { ...CHAPA.pD, x: CHAPA.pD.x + tem, a: 6 + tem } }, p = c > 0 ? mezclaPos(FALLA, vuela(m, f), c) : mezclaPos(a, FALLA, s), z = 1.04 + 0.004 * (f - f2) - 0.18 * c;
    return <AbsoluteFill><Cam v={en(mix(448, 392, s), mix(7.95, 7.45, s) - 0.5 * c, z)} f={f} s={f > fv && f < fv + 7 ? 6 : 0}><Escena p={p} g={s > 0.4 ? "miedo" : f > f2 + 6 ? "esfuerzo" : "alivio"} mano={s < 0.35} lazo={s >= 0.35 && c < 0.6 ? [X0 - 88, Y(NUDO) - 214 + 60 * s] : undefined} larga={2.45} w={8.5} encima={<Polvo x={X0 - 60} y={PRESAS.pd} g={f - fv} s={0.9} />} /></Cam>
      <div style={{ position: "absolute", left: -268, width: 1080 }}><Titulo l={[{ t: "Y EL PIE", k: pop(f, f2 + 2, 7) }, { t: "SE TE VA", k: pop(f, fv - 1, 6), c: RO }]} y={262} tam={102} /></div></AbsoluteFill>;
  }
  const m = mGancho(f, fc), v = entre(en(400, m - 0.35, 0.72), { ...TODO, x: TODO.x }, sv(tr(f, f3 + 3, f3 + 20))), vel = Math.max(0, 1 - tr(f, fc + 12, fc + 24));
  return <AbsoluteFill><Cam v={v} f={f}><Escena p={vuela(m, f * (0.4 + 0.6 * vel))} g="miedo" mano={false} w={gr(v.z)} c={quedaFloja(m)} fondo={<Estela x={X0 - 280} y={Y(m)} v={vel} z={v.z} />} /></Cam>
    <div style={{ position: "absolute", left: -252, width: 1080 }}><Titulo l={[{ t: "¿HASTA", k: pop(f, f3, 6) }, { t: "DÓNDE?", k: pop(f, fd - 2, 7), c: AM }]} y={930} tam={122} /></div>{void d}</AbsoluteFill>;
};
