// E147 · primeros planos: presa grande con su goma, repisa de roca y pie de gato de lado (talón a la izquierda).
import React from "react";
import { img } from "./mundo";
const T = "#141B26";
/** Presa pintada (tools/piezas-marcas.py). (x, y) = centro; k = escala. goma 0–1. */
export const Grande: React.FC<{ n: "ambar" | "azul" | "verde"; x?: number; y?: number; k?: number; goma?: number }> = ({ n, x = 540, y = 1060, k = 0.85, goma = 1 }) => <g transform={`translate(${x - 620 * k} ${y - 430 * k}) scale(${k})`}><g style={{ filter: "drop-shadow(26px 34px 0 rgba(60,74,96,.40))" }}><image href={img(`presa-${n}.png`)} width={1240} height={860} /></g><image href={img(`presa-${n}-goma.png`)} width={1240} height={860} opacity={goma} /></g>;
/** Roca de cerca: la repisa cae en (x, y). */
export const Cerca: React.FC<{ x?: number; y?: number; goma?: number }> = ({ x = 540, y = 1010, goma = 1 }) => <g transform={`translate(${x - 650} ${y - 1190})`}><image href={img("cerca.jpg")} width={1300} height={2100} /><image href={img("cerca-goma.png")} width={1300} height={2100} opacity={goma} /></g>;
/** Pie de gato. Origen: centro de la suela. pierna = hacia dónde sale (grados, −90 arriba). aplasta 0–1 = la suela cede. */
export const Zapa: React.FC<{ x: number; y: number; s?: number; rot?: number; pierna?: number; aplasta?: number }> = ({ x, y, s = 1.55, rot = 0, pierna = -100, aplasta = 0 }) => {
  const a = ((pierna - rot) * Math.PI) / 180, c = Math.cos(a), n = Math.sin(a), P = (l: number, o: number) => `${-72 + c * l - n * o} ${-104 + n * l + c * o}`;
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * (1 + 0.03 * aplasta)} ${s * (1 - 0.05 * aplasta)})`} style={{ filter: "drop-shadow(16px 20px 0 rgba(40,48,66,.28))" }}>
    <path d={`M${P(-10, 44)} L${P(92, 47)} L${P(92, -47)} L${P(-10, -46)} Z`} fill="#E3AE84" /><path d={`M${P(-10, 44)} L${P(92, 47)} L${P(92, 20)} L${P(-10, 16)} Z`} fill="#C98F66" />
    <path d={`M${P(66, 60)} Q${P(80, 0)} ${P(62, -60)} L${P(900, -92)} L${P(900, 92)} Z`} fill="#2B6263" /><path d={`M${P(66, 60)} Q${P(72, 40)} ${P(74, 16)} L${P(900, 24)} L${P(900, 92)} Z`} fill="#1E4B4D" /><path d={`M${P(66, 60)} Q${P(80, 0)} ${P(62, -60)}`} stroke="#3C7F7F" strokeWidth={9} fill="none" strokeLinecap="round" /><path d={`M${P(150, -40)} L${P(196, 14)} M${P(236, -52)} L${P(270, -6)}`} stroke="#1E4B4D" strokeWidth={7} strokeLinecap="round" />
    <path d="M-138 -120 C-152 -72 -148 -30 -128 -4 L-60 6 C0 4 60 14 122 16 C150 12 160 -8 147 -30 C122 -56 72 -68 38 -94 C20 -110 6 -126 -6 -134 C-50 -148 -100 -142 -138 -120 Z" fill="#DB4A31" />
    <path d="M-148 -58 C-110 -44 -40 -44 30 -58 C70 -64 110 -56 147 -30 C160 -8 150 12 122 16 C60 14 0 4 -60 6 L-128 -4 C-142 -20 -148 -38 -148 -58 Z" fill="#B23622" />
    <path d="M-149 -50 C-149 -24 -140 -8 -128 -3 L-60 7 C0 5 60 15 122 17 C152 13 161 -10 146 -31 C134 -41 116 -46 102 -44 C62 -26 0 -18 -60 -17 C-100 -17 -132 -30 -149 -50 Z" fill="#23242C" /><path d="M-140 -30 C-100 -8 -30 -8 20 -10 C70 -12 110 -24 140 -26" stroke="#4A4C58" strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M96 -40 C112 -34 128 -32 144 -30" stroke="#4A4C58" strokeWidth={5} fill="none" strokeLinecap="round" />
    <path d="M-144 -98 C-120 -88 -112 -60 -118 -28" stroke="#23242C" strokeWidth={15} fill="none" strokeLinecap="round" /><path d="M-138 -120 C-100 -142 -50 -148 -6 -134" stroke="#F0745A" strokeWidth={11} fill="none" strokeLinecap="round" />
    {[[-34, 0], [14, 20]].map(([u, v]) => <g key={u} transform={`translate(${u} ${v}) rotate(18)`}><path d="M-22 -112 L16 -104 L-14 -34 L-52 -42 Z" fill="#F3EDE2" /><path d="M-22 -112 L-8 -109 L-38 -39 L-52 -42 Z" fill="#CFC6B6" /><path d="M-6 -58 L-40 -66" stroke="#8D8577" strokeWidth={4} /></g>)}
    <path d="M-150 -112 q-26 -6 -22 14 q4 16 24 10" stroke={T} strokeWidth={9} fill="none" strokeLinecap="round" />
  </g>; };
