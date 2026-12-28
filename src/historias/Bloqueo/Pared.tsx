// E146 · desplome de rocódromo de perfil: el brazo que se queda sujeta doblado (abre 0) o se estira (abre 1).
import React from "react";
import type { Aspecto } from "../../piezas/Rasgos";
import { Ella, type P } from "../Panic/perfil";
import { NA, AZ, RS, VD } from "../Altos/muro";
import { RO, T } from "./piezas";
export const ELLA: Aspecto = { chaqueta: "#E4674F", chaquetaSombra: "#B4452F", pantalon: "#3A3F6B", casco: null, pelo: "#B5532A", peinado: "melena", piel: "#E3AE84", pielSombra: "#C48A60", manos: "piel", arnes: false };
const wx = (y: number) => 520 + (y - 560) * 0.36, L = (a: number, b: number, t: number) => a + (b - a) * t;
export const MANO: P = [wx(1000) - 26, 1000], META: P = [wx(690) - 26, 690];
/** Presa vista de lado, atornillada a la pared. */
const Lado: React.FC<{ y: number; c: string[]; s?: number; aro?: boolean }> = ({ y, c, s = 1, aro }) => <g transform={`translate(${wx(y)} ${y}) rotate(-19.8) scale(${s})`}>{aro && <circle cx={-20} r={74} fill="none" stroke={NA[0]} strokeWidth={9} />}<path d="M4 -34 Q-34 -30 -48 -14 Q-56 -4 -42 0 Q-24 4 -22 16 Q-14 38 4 40 Z" fill={c[1]} stroke={T} strokeWidth={6} strokeLinejoin="round" /><path d="M2 -30 Q-32 -26 -44 -12 Q-24 -8 2 -8 Z" fill={c[0]} /></g>;
export const Desplome: React.FC<{ abre: number; marca?: boolean; cerca?: boolean; /** 0–1: cuánto ha viajado la mano libre */ mano?: number; /** 0–1: bloquea, sube y coge la presa */ llega?: number; tb?: number }> = ({ abre: t, marca, cerca, mano = 1, llega, tb = 0 }) => {
  const n = llega ?? 0, cad: P = [L(L(626, 548, t), 600, n) + tb, L(L(1196, 1276, t), 1092, n)], to = L(-18, -22, t), h: P = [cad[0] + Math.sin((to * Math.PI) / 180) * 202, cad[1] - Math.cos((to * Math.PI) / 180) * 202];
  return <g><defs><linearGradient id="dp-f" x2="0" y2="1"><stop stopColor="#4B7F8C" /><stop offset="1" stopColor="#28505C" /></linearGradient><linearGradient id="dp-w" x2="1" y2="0.3"><stop stopColor="#F0DCC0" /><stop offset="1" stopColor="#C9A77F" /></linearGradient></defs>
    <rect x={-600} y={-600} width={2400} height={3200} fill="url(#dp-f)" /><ellipse cx={330} cy={1050} rx={640} ry={760} fill="#8FC0C4" opacity={0.28} />
    <path d={`M${wx(-600)} -600 L${wx(1900)} 1900 H2200 V-600 Z`} fill="url(#dp-w)" /><path d={`M${wx(-600)} -600 L${wx(1900)} 1900`} stroke={T} strokeWidth={9} />
    {[-100, 380, 860, 1340].map((y) => <path key={y} d={`M${wx(y)} ${y} L${wx(y) + 1200} ${y - 432}`} stroke="#A98660" strokeWidth={6} opacity={0.5} />)}
    <rect x={-600} y={1900} width={2800} height={700} fill="#C98B3A" />
    {!cerca && <Lado y={470} c={VD} s={0.8} />}{!cerca && <Lado y={690} c={NA} aro />}<Lado y={860} c={AZ} s={0.75} /><Lado y={1000} c={NA} /><Lado y={1180} c={RS} s={0.7} /><Lado y={1330} c={NA} s={0.8} /><Lado y={1430} c={NA} s={0.8} /><Lado y={1610} c={AZ} s={0.8} />
    <Ella id="dp" s={2.3} aspecto={ELLA} cad={cad} torso={to} cabeza={L(6, 20, t)} cara={n > 0.8 ? "alivio" : "esfuerzo"} mA={MANO} mB={[L(500, META[0], mano), L(900, META[1], mano)]} pA={llega === undefined ? [wx(1430) - 30, 1408] : [wx(1330) - 30, 1308]} pB={llega === undefined ? [wx(1330) - 30, 1308] : [wx(1180) - 30, 1158]} />
    {marca && <g fill="none" stroke={RO} strokeWidth={15} strokeLinecap="round"><path d={`M${h[0] - 95} ${h[1] + 70} L${h[0] - 215} ${h[1] + 114}`} /><path d={`M${h[0] - 160} ${h[1] + 62} L${h[0] - 218} ${h[1] + 115} L${h[0] - 142} ${h[1] + 132}`} /></g>}
  </g>; };
