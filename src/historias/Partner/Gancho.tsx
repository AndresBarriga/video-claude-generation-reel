// E97 · gancho (Zoe cae al suelo con el nudo perfecto: la cuerda corre por el GriGri, rebobina) y «es de ida y vuelta».
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";
import { Persona, Asegurador, Soga, Expres, Lupa, Polvo, caeSuelo, nudo, POSE } from "../../piezas/kit";
import { Pared, Hud, Grigri, Rotulo, VIA, XA, AP, ZOE, BRUNO, VERDE, ROJO, AMA, T, F, cl, type P } from "./comun";

const P0 = VIA.cadera(VIA.mos(2).y - 70);
const Cintas: React.FC = () => <g>{[0, 1, 2, 3].map((i) => <Expres key={i} x={VIA.xF(VIA.chapas[i])} y={VIA.chapas[i]} />)}</g>;

/** La caída del gancho en el fotograma k (k < 0 = aún agarrada). Se usa también como recuerdo en «al revés». */
export const Caida: React.FC<{ k: number; filtro?: string; lupa?: number }> = ({ k, filtro, lupa = 0 }) => {
  const c = caeSuelo(VIA, Math.max(0, k), P0, POSE.agarre, P0.x - 40);
  const p = k > 0 ? c : P0, ang = k > 0 ? c.ang : POSE.agarre, posado = k > 0 && c.j >= 0, n = nudo(p);
  const cy0 = interpolate(p.y, [P0.y, VIA.pie], [P0.y + 60, VIA.pie - 560], cl), cx0 = interpolate(p.y, [P0.y, VIA.pie], [p.x - 60, (p.x + XA) / 2], cl);
  const cerca = interpolate(k, [0, 14], [1, 0], { ...cl, easing: Easing.inOut(Easing.cubic) }), cy = cy0 + (n.y - cy0) * cerca, cx = cx0 + (n.x - cx0) * cerca;
  const zz = k < 14 ? interpolate(k, [0, 14], [2.6, 1.25], { ...cl, easing: Easing.inOut(Easing.cubic) }) : interpolate(p.y, [P0.y, VIA.pie], [1.25, 0.95], cl);
  const sh = posado && c.j < 8 ? Math.sin(c.j * 2.4) * 18 : 0;
  return (
    <AbsoluteFill>
      <Pared cx={cx} cy={cy} z={zz} sh={sh} filtro={filtro}>
        <Cintas />
        <Asegurador via={VIA} x={XA} aspecto={BRUNO} cuerda={false} cara={k > 2 ? "miedo" : "serio"} alza={1} comba={0.1} />
        <Soga pts={[AP, VIA.mos(0), VIA.mos(1), VIA.mos(2), { ...n, sag: 10 }]} />
        <Persona p={p} ang={ang} rot={k > 0 ? c.rot : 0} aspecto={ZOE} cara={posado ? "dolor" : k > 0 ? "miedo" : "esfuerzo"} />
        {/* el nudo, bien hecho: aro verde */}
        {!posado && <g><circle cx={n.x} cy={n.y} r={62} fill="none" stroke={T} strokeWidth={18} /><circle cx={n.x} cy={n.y} r={62} fill="none" stroke={VERDE} strokeWidth={10} /></g>}
        {posado && <Polvo x={p.x} k={c.j} suelo={VIA.suelo} />}
      </Pared>
      {/* la cuerda corre por el aparato: lupa sobre las manos de Bruno */}
      <Lupa x={270} y={980} r={180} k={lupa} fondo="#C7CDD4">
        <g transform="translate(0 30)"><Grigri x={0} y={0} s={0.5} reves corre={Math.max(0, k) * 60} /></g>
      </Lupa>
    </AbsoluteFill>
  );
};

export const KGancho: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fI = pal("igual.") ?? Math.round(d * 0.55);
  const kSuelta = 3, vel = 0.72, fLand = Math.round(fI + 10);
  // hasta tocar suelo, cámara lenta suave; luego rebobina en los últimos 14 fotogramas
  const fR = d - 14, kk = f < fR ? (f + kSuelta) * vel : interpolate(f, [fR, d], [(fR + kSuelta) * vel, -6], cl);
  const rebob = f >= fR;
  return (
    <AbsoluteFill>
      <Caida k={kk} lupa={interpolate(f, [8, 14], [0, 1], cl) * (kk > 40 ? 0 : 1)} filtro={rebob ? "grayscale(0.8) contrast(1.1)" : undefined} />
      {f < 4 && <AbsoluteFill style={{ background: ROJO, opacity: 0.25 * (1 - f / 4) }} />}
      <Rotulo t="EL NUDO ESTABA BIEN" top={1300} k={f + 6} c="#fff" tam={78} />
      {rebob && <div style={{ position: "absolute", top: 860, width: 1080, textAlign: "center", fontFamily: F, fontWeight: 900, fontSize: 200, color: "#fff", WebkitTextStroke: `12px ${T}`, paintOrder: "stroke" }}>◀◀</div>}
      {void fLand}
    </AbsoluteFill>
  );
};

/** «Es de ida y vuelta»: los dos a pie de vía, frente a frente; dos flechas (él → ella, ella → él) y aparece el marcador. */
export const KIda: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fI = pal("ida") ?? Math.round(d * 0.6), fV = pal("vuelta.") ?? Math.round(d * 0.85);
  const pz = VIA.cadera(VIA.pie), zz = interpolate(f, [0, d], [1.45, 1.6], { ...cl, easing: Easing.inOut(Easing.quad) });
  const cabZ = { x: pz.x - 10, y: pz.y - 170 }, cabB = { x: XA + 10, y: VIA.pie - 170 };
  const arco = (a: { x: number; y: number }, b: { x: number; y: number }, alto: number, t: number, c: string) => {
    const m = { x: (a.x + b.x) / 2, y: Math.min(a.y, b.y) - alto }, dd = `M${a.x} ${a.y} Q${m.x} ${m.y} ${b.x} ${b.y}`;
    return t <= 0 ? null : <g><path d={dd} fill="none" stroke={T} strokeWidth={26} strokeLinecap="round" pathLength={1} strokeDasharray={`${t} 1`} /><path d={dd} fill="none" stroke={c} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray={`${t} 1`} /></g>;
  };
  const tI = interpolate(f, [fI - 4, fI + 8], [0, 1], cl), tV = interpolate(f, [fV - 4, fV + 8], [0, 1], cl);
  return (
    <AbsoluteFill>
      <Pared cx={(pz.x + XA) / 2} cy={VIA.pie - 160} z={zz}>
        <Asegurador via={VIA} x={XA} hacia={pz} aspecto={BRUNO} cuerda={false} cara="normal" comba={0.1} />
        <Soga pts={[AP, { x: XA + 120, y: VIA.suelo - 10 }, { ...nudo(pz), sag: 60 }]} />
        <Persona p={pz} ang={POSE.pie} aspecto={ZOE} cara="normal" />
        {arco(cabB, { x: cabZ.x, y: cabZ.y + 20 }, 150, tI, AMA)}
        {arco({ x: cabZ.x - 20, y: cabZ.y + 170 }, { x: cabB.x + 40, y: cabB.y + 190 }, -200, tV, AMA)}
      </Pared>
      <Rotulo t="PARTNER CHECK" top={720} k={f - (pal("partner") ?? 10) + 3} c={AMA} tam={96} />
      <Hud n={0} k={f - fI + 4} />
    </AbsoluteFill>
  );
};
