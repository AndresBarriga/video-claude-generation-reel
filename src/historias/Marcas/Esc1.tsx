// E147 · 1) gancho, 2) pista (blanco / negro) y 3) la goma, saltando de roca a roco.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { Cam, pop, sv, tr, mix, T, AM, RO } from "../Toca/piezas";
import { Titular } from "../Friend/comun";
import { Aro, busca, MANOS, RocaM, RocoM } from "./mundo";
import { Quien } from "./dibujo";
import { Cerca, Grande, Zapa } from "./Zapa";
export const Gancho: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), f1 = (pal("Y") ?? 50) - 2, f2 = (pal("Los") ?? 95) - 2;
  if (f < f1) return <AbsoluteFill><Cam x={556} y={1094 + 8 * tr(f, 0, f1)} z={1.42 + 0.05 * tr(f, 0, f1)}><RocaM><Quien p={busca(f)} g="esfuerzo" /></RocaM></Cam><Titular l={["4 APOYOS", "¿LOS VES?"]} /></AbsoluteFill>;
  if (f < f2) { const g = f - f1; return <AbsoluteFill><Cam x={552 + 5 * Math.sin(f / 4.2)} y={1104} z={1.4 + 0.05 * tr(g, 0, 40)}><RocaM><Quien p={busca(f)} g="miedo" /></RocaM></Cam><Titular l={["ELLA NO VE", "NINGUNO"]} col={RO} /></AbsoluteFill>; }
  const g = f - f2; return <AbsoluteFill><Cam x={564} y={1150} z={1.42 + 0.16 * tr(g, 0, d - f2)}><RocaM /></Cam><Titular l={["¿LOS VES", "TÚ?"]} k={pop(f, f2 - 3, 6)} />
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><g transform="translate(930 1500)"><circle r={62} fill={T} stroke="#fff" strokeWidth={8} /><path d={`M0 -44 A44 44 0 ${tr(g, 4, d - f2) > 0.5 ? 1 : 0} 1 ${44 * Math.sin(6.28 * Math.min(0.999, tr(g, 4, d - f2)))} ${-44 * Math.cos(6.28 * Math.min(0.999, tr(g, 4, d - f2)))} L0 0 Z`} fill={AM} /></g></svg></AbsoluteFill>;
};
export const Pista: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fb = pal("blanco.") ?? 40, fp = (pal("Los") ?? 60) - 2, fn = pal("negro.") ?? 85;
  if (f < fp) return <AbsoluteFill><Cam x={556} y={mix(780, 740, tr(f, 0, fp))} z={2.05 + 0.08 * tr(f, 0, fp)}><RocaM>{MANOS.map((m, i) => <Aro key={i} x={m.x} y={m.y - 4} r={86} c="#fff" k={sv(tr(f, fb - 14 + i * 5, fb - 2 + i * 5))} />)}</RocaM></Cam></AbsoluteFill>;
  const g = f - fp, z = mix(1.02, 1.3, sv(tr(g, 0, fn - fp + 6)));
  return <AbsoluteFill><Cam x={540} y={1030} z={z}><Cerca goma={1} /><Aro x={540} y={1016} r={300} k={sv(tr(f, fn - 6, fn + 8))} /></Cam>{void d}</AbsoluteFill>;
};
/** El pie roza la repisa y deja la goma; luego la misma repisa salta roca ↔ roco (cortes de 8 fotogramas, luz parecida: sin parpadeo). */
export const Goma: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fg = pal("goma") ?? 10, fD = (pal("Donde") ?? 60) - 1, fa = pal("alguien") ?? 75, fY = (pal("Y") ?? 100) - 2;
  const y = f < fg ? mix(560, 0, sv(tr(f, 0, fg + 4))) : f < fD - 10 ? 0 : -760 * sv(tr(f, fD - 12, fD + 4)), roza = 34 * Math.sin((f - fg) / 2.6) * tr(f, fg + 2, fg + 6) * (1 - tr(f, fD - 18, fD - 12)), sale = f >= fD - 12;
  const n = f < fD ? 0 : Math.min(3, Math.floor((f - fD) / 13)), roco = n % 2 === 1, fin = f >= fY;
  if (fin) { const g = f - fY, l = [["ambar", 0], ["azul", 1], ["verde", 2]] as const; return <AbsoluteFill><Cam x={540} y={1080} z={1}><RocoFondo />{l.map(([c, i]) => { const k = pop(f, fY - 6 + i * 5, 8); return k <= 0 ? null : <g key={c} transform={`translate(540 ${700 + i * 400}) scale(${k})`}><Grande n={c} x={0} y={0} k={0.5} /></g>; })}</Cam>{void g}</AbsoluteFill>; }
  return <AbsoluteFill><Cam x={540} y={1060} z={1.12 + 0.04 * tr(f, fD, fY)}>{roco ? <><RocoFondo /><Grande n="ambar" y={1066} k={0.68} /></> : <Cerca goma={f < fD ? tr(f, fg + 4, fD - 14) : 1} />}
    {f < fD + 5 && <Zapa x={545 + roza} y={(sale ? y : -y) + 994} s={1.55} rot={2} pierna={-98} aplasta={f > fg && !sale ? 1 : 0} />}
    {f >= fa && <Huella x={540} y={1010} k={tr(f, fa, fa + 8)} />}</Cam>{void d}</AbsoluteFill>;
};
export const RocoFondo: React.FC = () => <g transform="translate(0 -520)"><RocoLiso /></g>;
const RocoLiso: React.FC = () => <g><defs><linearGradient id="rl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#D3DDE6" /><stop offset="1" stopColor="#B7C5D2" /></linearGradient></defs><rect x={-900} y={-900} width={2900} height={5000} fill="url(#rl)" />{[60, 1010].map((x) => <g key={x}><path d={`M${x} -900 V4000`} stroke="#A3B3C2" strokeWidth={12} /><path d={`M${x + 10} -900 V4000`} stroke="#E4EBF1" strokeWidth={7} /></g>)}<path d="M-900 2350 H2000" stroke="#A3B3C2" strokeWidth={12} />{Array.from({ length: 40 }, (_, i) => <circle key={i} cx={-140 + (i % 5) * 340} cy={420 + Math.floor(i / 5) * 330} r={12} fill="#8497A9" />)}</g>;
/** Contorno del pie que pisó ahí. */
const Huella: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => <g transform={`translate(${x} ${y - 14}) scale(1.55)`} opacity={k}><path d="M-138 -120 C-152 -72 -148 -30 -128 -4 L-60 6 C0 4 60 14 122 16 C150 12 160 -8 147 -30 C122 -56 72 -68 38 -94 C20 -110 6 -126 -6 -134 C-50 -148 -100 -142 -138 -120 Z" fill="rgba(255,255,255,.16)" stroke={T} strokeWidth={10} /><path d="M-138 -120 C-152 -72 -148 -30 -128 -4 L-60 6 C0 4 60 14 122 16 C150 12 160 -8 147 -30 C122 -56 72 -68 38 -94 C20 -110 6 -126 -6 -134 C-50 -148 -100 -142 -138 -120 Z" fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="16 11" /></g>;
