// E96 · 6 Sale (Brad baja hacia el arbusto; en la lupa la cola se acaba; la punta sale del aparato; sin su peso, el compañero cae)
// · 7 Lejos (plano muy abierto: el compañero en la repisa; la pared sigue cientos de metros; sin cuerpo de Brad).
import React from "react";
import { useCurrentFrame } from "remotion";
import { Persona, Soga, Lupa, Destello, Polvo, POSE, mix } from "../../piezas/kit";
import { PlanoP, Rapelador, Anclaje, Punta, Aparato, Rotulo, rapel, ANC, VP, REPISA, BRAD, COMP, golpe, T, ROJO, type P } from "./comun";
import { BradCae, YB } from "./Gancho";

const G = 1.85, finComp = { x: VP.xF(REPISA) - 200, y: REPISA - 8 };

export const PSale: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fS = (pal("salió") ?? Math.round(d * 0.45)) + 2, fK = pal("cayó.") ?? pal("cayó") ?? Math.round(d * 0.85);
  const k = f - fS, kk = k > 0 ? k * 0.45 : k, k2 = kk - 2, yC = ANC.y + 760; // cámara lenta tras «salió»
  const yb = k > 0 ? YB : YB - 260 + 260 * Math.min(1, f / Math.max(10, fS - 4)), rb = rapel(yb, f / 30);
  const cola = Math.max(0, (YB + 60 - yb) * 0.9 + 30); // lo que queda de cola bajo el aparato (px)
  const rc = rapel(yC), dyC = k2 > 0 ? 0.5 * G * k2 * k2 : 0;
  const zoom = k > 0 ? Math.max(0.85, 1.25 - kk * 0.015) : 1.25;
  return (
    <>
      <PlanoP cx={rb.p.x + 40 - (k > 0 ? Math.min(160, kk * 6) : 0)} cy={k > 0 ? YB + 60 + 0.45 * G * Math.min(kk, 30) ** 2 : yb - 80} z={zoom} sh={golpe(f, fS, 12) + golpe(f, fS + 5, 8)} arbusto={k > 0 ? 1 : 0}>
        <Anclaje />
        {k2 <= 0 ? <Rapelador y={yC} aspecto={COMP} fin={finComp} cara={k > 0 ? "miedo" : "normal"} />
          : rc.p.y + dyC >= REPISA - 40
            ? <><Persona p={{ x: rc.p.x - 60, y: REPISA - 40 }} ang={POSE.sentado} aspecto={COMP} cara="miedo" rot={0} /><Polvo x={rc.p.x - 60} k={k2 - Math.sqrt((2 * (REPISA - 40 - rc.p.y)) / G)} suelo={REPISA} /></>
            : <><Soga pts={[{ x: ANC.x - 30, y: ANC.y + 60 + dyC * 0.2 }, { ...rc.ap, y: rc.ap.y + dyC }]} /><Persona p={{ x: rc.p.x - 20, y: rc.p.y + dyC }} ang={mix(rc.ang, POSE.cae, Math.min(1, k2 / 8))} aspecto={COMP} cara="miedo" rot={-Math.min(20, k2 * 1.5)} /></>}
        {k <= 0 ? <>
          <Soga pts={[ANC, { ...rb.ap, sag: 4 }]} />
          <Soga pts={[rb.ap, { x: rb.ap.x - 8, y: rb.ap.y + cola }]} />
          <Punta x={rb.ap.x - 8} y={rb.ap.y + cola} />
          <Persona p={rb.p} ang={mix(rb.ang, POSE.agarreMira, f > fS - 20 ? 0.4 : 0)} aspecto={BRAD} cara="esfuerzo" />
          <Aparato p={rb.ap} />
        </> : <>
          <Soga pts={[{ x: ANC.x - 30, y: ANC.y + 60 }, { x: rb.ap.x + 20, y: rb.ap.y - 30 - kk * 30, sag: 30 }]} />
          <BradCae k={kk} />
        </>}
        <Destello x={rb.ap.x} y={rb.ap.y} k={k} r={80} />
      </PlanoP>
      {k <= 0 && <Lupa x={790} y={1260} r={180} fondo="#DAD6CC" k={(f - 6) / 8}>
        <g transform="scale(1.6)"><path d={`M0 -140 L0 ${Math.min(90, cola * 0.4)}`} stroke="#B8460E" strokeWidth={24} /><path d={`M0 -140 L0 ${Math.min(90, cola * 0.4)}`} stroke="#FF6A1F" strokeWidth={18} />
          <rect x={-34} y={-60} width={68} height={92} rx={22} fill="#7E8B99" stroke={T} strokeWidth={6} /><Punta x={0} y={Math.min(90, cola * 0.4)} s={2} /></g>
      </Lupa>}
      {k > 0 && f < fK && <Rotulo t="SIN SU PESO…" top={1440} k={k - 4} tam={86} col="#FFE3A0" />}
      {f >= fK && <Rotulo t="CAEN LOS DOS" top={1440} k={f - fK} tam={92} col={ROJO} />}
    </>
  );
};

export const PLejos: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fR = pal("repisa.") ?? pal("repisa") ?? Math.round(d * 0.35), fC = pal("cientos") ?? Math.round(d * 0.65);
  const t = Math.min(1, f / d), xs = VP.xF(REPISA) - 230, kC = (f - fC + 2) / 12;
  return (
    <>
      <PlanoP cx={xs + 200 + 200 * t} cy={REPISA + 100 + 1500 * t} z={1.1 - 0.8 * t} sh={golpe(f, 2, 6)}>
        <Persona p={{ x: xs, y: REPISA - 40 }} ang={POSE.sentado} aspecto={COMP} cara="miedo" rot={0} />
        <Polvo x={xs} k={f} suelo={REPISA} />
        <Punta x={finComp.x} y={finComp.y} s={1.2} />
        {kC > 0 && <g opacity={Math.min(1, kC)}>
          <line x1={VP.xF(REPISA) - 640} y1={REPISA + 120} x2={VP.xF(REPISA) - 640} y2={REPISA + 120 + 4200 * Math.min(1, kC)} stroke={T} strokeWidth={30} strokeDasharray="60 40" />
          <line x1={VP.xF(REPISA) - 640} y1={REPISA + 120} x2={VP.xF(REPISA) - 640} y2={REPISA + 120 + 4200 * Math.min(1, kC)} stroke="#fff" strokeWidth={16} strokeDasharray="60 40" />
        </g>}
      </PlanoP>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 700, background: "linear-gradient(rgba(231,168,110,0), rgba(231,180,130,.85))" }} />
      {f >= fR - 4 && <Rotulo t="LO PARÓ UNA REPISA" top={1180} k={f - fR + 4} tam={72} />}
      {kC > 0 && <Rotulo t="CIENTOS DE METROS" top={1400} k={f - fC + 2} tam={90} col="#fff" />}
    </>
  );
};
