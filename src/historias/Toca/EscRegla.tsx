// E144 · 8) Ahora él. 9) La regla: imagina otra presa 10 cm más arriba, salta a por esa y agarra la de verdad al pasar.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { fuenteTitulo } from "../../tema";
import { Golpe, Polvo } from "../Altos/piezas";
import { Esc, Quien3 } from "./Cero";
import { AZ, camGiro } from "./EscCero";
import { R0, X_ELLA } from "./EscElla";
import { Aire, Cam, Cero, Contador, Raya, Motas, golpe, mix, pop, sv, tr, T, VE } from "./piezas";
import { AGACHA, DESPEGA, PALMO, T as TS, cuelgaDy, kmh, sube } from "./salto";
import { META } from "./sala";
const X = 540, CA = { x: 540, y: 1000, z: 1.2 }, V2 = "#6BE3A8";
export const EscAhora: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fE = pal("él.") ?? 6, r = 20 * Math.exp(-Math.max(0, f - fE) / 6) * Math.sin(Math.max(0, f - fE) * 0.6), k = sv(tr(f, 0, d));
  return <AbsoluteFill><Cam x={X} y={mix(1050, CA.y, k)} z={mix(1.1, CA.z, k)}><Esc><Quien3 q="el" p={sube(X, AGACHA + r)} g="esfuerzo" /><Golpe x={X} y={1190} g={f - fE} r={190} c="#fff" /></Esc></Cam></AbsoluteFill>;
};
export const EscRegla: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fo = pal("otra") ?? 11, fd = pal("diez") ?? 38, fc = pal("centímetros") ?? 43, fs = pal("Salta") ?? 90, fe = pal("esa.") ?? 105, fg = (pal("agarra") ?? 129) + 3, fp = pal("pasar.") ?? 160;
  // agachado → salta en «esa» → sube a cámara lenta mientras la cámara gira → toca la de verdad y aún sube 10 cm
  const f0 = fe - 2, f1 = f0 + 6, D = DESPEGA + PALMO, uf = Math.sqrt(PALMO / D), carga = 26 * sv(tr(f, fs, fs + 9)), fin = f - fp - 3;
  const u = f < fg ? mix(1, uf, tr(f, f1, fg)) : uf * (1 - tr(f, fg, fp + 3)), dy = f < f0 ? AGACHA + carga + 4 * Math.sin(f * 0.25) : f < f1 ? mix(AGACHA + 26, DESPEGA, tr(f, f0, f1) ** 1.7) : fin > 0 ? cuelgaDy(TS(PALMO) + fin * 0.5) : -PALMO + D * u * u;
  const giro = sv(tr(f, f1 - 3, fg + 6)), az = AZ * giro, C = camGiro(1), a = sv(tr(f, 0, 16)), b = sv(tr(f, fs, f1)), en = f >= fg, lat = golpe(f - fg, 9);
  const cx = mix(mix(mix(CA.x, 592, a), X, b), C.x + 6, giro), cy = mix(mix(mix(CA.y, 900, a) - 34 * sv(tr(f, 16, fs + 4)), 832, b), C.y - 50, giro), cz = mix(CA.z, 1.62, a) + 0.1 * sv(tr(f, 16, fs + 4)) * (1 - giro) + 0.06 * sv(tr(f, fg, d));
  const kf = f < fo ? 0 : pop(f, fo, 11), kc = tr(f, fd, fd + 7) * (1 - tr(f, fs, fs + 7)), fle = sv(tr(f, fs + 5, fe)) * (1 - tr(f, f1 + 2, f1 + 8)), ok = pop(f, fg + 3, 8), raya = Math.max(0, Math.min(1, (giro - 0.72) / 0.26)), sube10 = sv(tr(f, fg + 2, fg + 10)) * (1 - tr(f, fp + 4, fp + 12));
  return <AbsoluteFill><Cam x={cx} y={cy} z={cz} sy={lat}><Esc az={az} x0={X} noche={0.2 * a + 0.24 * giro - 0.18 * sv(tr(fin, 0, 10))} fantasma={kf}>
    <Aire x={X} y={1240} k={f > f0 + 1 && f < f1 + 6 ? 1 : 0} />
    {en && <Motas x={X} az={az} x0={X} n={36} t={4 + 0.05 * (f - fg) + (fin > 0 ? fin * 0.4 : 0)} semilla="w" />}
    <Raya x0={130} x1={562} y={META - 14 - PALMO} c={VE} k={raya} w={7} /><Cero x={X_ELLA} y={META - 14 - PALMO} c={VE} k={raya * raya} r={R0} />
    {sube10 > 0 && [0, 1, 2].map((i) => { const c = (f * 0.055 + i / 3) % 1, y = META + 360 - 150 * c; return <path key={i} d={`M286 ${y + 34} l34 -34 l34 34`} stroke={VE} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={sube10 * Math.sin(c * Math.PI)} />; })}
    <Polvo x={492} y={META + 6} g={f - fg} s={0.8} n={9} />
    <Quien3 q="el" az={az} p={sube(X, dy, { en, ag: en ? sv(tr(f, fg + 1, fg + 15)) : 0, nod: mix(30, 26, giro), vaiven: fin > 0 ? 20 * Math.sin(fin * 0.2) : 0 })} g={f > fg + 14 ? "alivio" : "esfuerzo"} />
    {kc > 0 && <g opacity={Math.min(1, kc * 2)}><path d={`M670 ${META - 14} H698 M684 ${META - 14} V${META - 14 - 40 * kc} M670 ${META - 14 - 40 * kc} H698`} stroke={V2} strokeWidth={7} strokeLinecap="round" fill="none" /><g transform={`translate(712 ${META - 17}) scale(${0.6 + 0.4 * pop(f, fc, 7)})`} opacity={tr(f, fc - 1, fc + 2)}><text fontFamily={fuenteTitulo} fontWeight={800} fontSize={58} fill="#fff" stroke={T} strokeWidth={12} paintOrder="stroke" strokeLinejoin="round">10 cm</text></g></g>}
    {fle > 0 && <path d={`M388 ${META + 170} V${META + 170 - 204 * fle} m-32 36 l32 -36 l32 36`} stroke={VE} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={Math.min(1, fle * 3)} />}
    {ok > 0 && <g transform={`translate(300 ${META + 74}) scale(${ok})`}><circle r={54} fill={VE} stroke="#fff" strokeWidth={9} /><path d="M-24 2 L-7 20 L26 -18" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" /></g>}</Esc></Cam>
    {/* se queda en la velocidad del contacto: lo bueno es tocar subiendo, no llegar a cero */}
    <Contador v={f < fg ? kmh(D * u * u) : kmh(PALMO)} c={VE} k={pop(f, fg - 11, 6) * (1 - tr(f, fp + 12, fp + 18))} s={0.96 + 0.28 * (f >= fg ? Math.exp(-(f - fg) / 6) : 0)} /></AbsoluteFill>;
};
