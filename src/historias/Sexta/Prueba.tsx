import React from "react";
import { AbsoluteFill } from "remotion";
import { Muneco, faltan } from "./Muneco";
import { ASE, CHAPA, FALLA, NUDO, SUELO, X0, Y, aire } from "./poses";
export const PruebaSexta: React.FC = () => { console.log(JSON.stringify([faltan("el", CHAPA), faltan("el", FALLA), faltan("el", aire(4)), faltan("ella", ASE)])); return <AbsoluteFill style={{ background: "#AFBFCE" }}><svg viewBox="0 0 2400 1000">
  {([[CHAPA, "el", "esfuerzo", Y(NUDO) - 40, 560], [FALLA, "el", "miedo", Y(NUDO) - 40, 1130], [aire(4), "el", "miedo", Y(4) + 20, 1760], [ASE, "ella", "normal", SUELO - 420, 2360]] as const).map(([p, q, g, y, x], i) => <g key={i} transform={`translate(${x - X0} ${500 - y})`}><path d={`M${X0} ${y - 480} v960`} stroke="#DDBE90" strokeWidth={14} />{i === 3 && <path d={`M100 ${SUELO} h620`} stroke="#2C4668" strokeWidth={12} />}<Muneco q={q} p={p} g={g as any} /></g>)}
</svg></AbsoluteFill>; };
