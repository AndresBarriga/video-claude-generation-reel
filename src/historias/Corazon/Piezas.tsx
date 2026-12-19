// E118 · pictogramas: escalador de un color (con cuerda de top rope o de primero), paredes del estudio y comparaciones tranquilo / con miedo.
import React from "react";
import { PICTO, CUERDA, AMBAR, ROJO, VERDE, cl01, sv } from "./comun";
import { Expres } from "../../piezas/kit";

const T = "#050B14";
const Linea: React.FC<{ d: string; w: number; c: string }> = ({ d, w, c }) => <><path d={d} stroke={T} strokeWidth={w + 10} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" /></>;

/** Escalador pictograma de espaldas, origen = pelvis. `alcanza` 0–1 = cuánto sube la mano derecha. `cuerda`: top (sube a la reunión) · primero (baja a la última cinta, con cinta junto a la mano). */
export const Trepa: React.FC<{ x: number; y: number; s?: number; color?: string; alcanza?: number; cuerda?: "top" | "primero"; arriba?: number }> = ({ x, y, s = 1, color = PICTO, alcanza = 0.6, cuerda, arriba = -600 }) => {
  const hx = 70, hy = -200 - 120 * alcanza;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {cuerda === "top" && <Linea d={`M0 0 Q-30 -120 -20 ${arriba}`} w={10} c={CUERDA} />}
      {cuerda === "primero" && <><Expres x={-40} y={150} /><Linea d="M0 0 Q-20 70 -46 196" w={10} c={CUERDA} /></>}
      <Linea d="M-24 4 L-68 78 L-76 170" w={34} c={color} /><Linea d="M24 4 L60 96 L66 186" w={34} c={color} />
      <Linea d="M0 0 L0 -150" w={56} c={color} />
      <Linea d="M-26 -140 L-86 -210 L-112 -290" w={30} c={color} />
      <Linea d={`M26 -140 L${(26 + hx) / 2 + 28} ${(-140 + hy) / 2 + 8} L${hx} ${hy}`} w={30} c={color} />
      <circle cx={0} cy={-205} r={38} fill={color} stroke={T} strokeWidth={9} />
      <rect x={-34} y={-14} width={68} height={22} rx={8} fill="#5B6B80" stroke={T} strokeWidth={5} />
      <circle cx={0} cy={0} r={9} fill={CUERDA} stroke={T} strokeWidth={4} />
    </g>
  );
};

/** Pared del estudio: 10 escaladores (5 × 2); los `rojos` primeros en rojo con su corazón. */
export const ParedEstudio: React.FC<{ x: number; y: number; modo: "top" | "primero"; rojos: number; k: number; t: number; color: string }> = ({ x, y, modo, rojos, k, t, color }) => (
  <g opacity={cl01(k * 3)}>
    <rect x={x} y={y} width={420} height={640} rx={26} fill="#16233A" stroke={color} strokeWidth={4} strokeOpacity={0.6} />
    {modo === "top" && [0, 1, 2, 3, 4].map((c) => <circle key={c} cx={x + 44 + c * 83} cy={y + 24} r={7} fill="#AEB8C6" />)}
    {Array.from({ length: 10 }, (_, i) => {
      const r = Math.floor(i / 5), c = i % 5, rojo = [7, 2, 9, 4, 0, 6, 1, 8, 3, 5].indexOf(i) < rojos;
      const cx = x + 44 + c * 83, cy = y + 230 + r * 290, ki = sv((k - i * 0.04) * 2);
      return <g key={i} opacity={ki}>
        <Trepa x={cx} y={cy} s={0.3} color={rojo ? ROJO : "#7D8AA0"} alcanza={0.5 + 0.3 * ((i * 7) % 3) / 2} cuerda={modo} arriba={-(cy - y - 24) / 0.3} />
        {rojo && <path d={`M${cx} ${cy - 100} c-12 -14 -30 -4 -18 12 l18 16 l18 -16 c12 -16 -6 -26 -18 -12 z`} fill={ROJO} stroke={T} strokeWidth={4} transform={`translate(0 ${-8 * Math.abs(Math.sin(t * 8 + i))})`} />}
      </g>;
    })}
  </g>
);

/** Columna de comparación (tranquilo / con miedo): marco. */
export const Columna: React.FC<{ x: number; color: string; k: number; children: React.ReactNode }> = ({ x, color, k, children }) => (
  <g opacity={cl01(k * 3)}><rect x={x} y={640} width={410} height={660} rx={28} fill="#121D31" stroke={color} strokeWidth={5} strokeOpacity={0.8} />{children}</g>
);

const PRESAS = [[0.62, 0.9], [0.3, 0.82], [0.7, 0.72], [0.38, 0.64], [0.68, 0.55], [0.3, 0.47], [0.62, 0.39], [0.36, 0.3], [0.66, 0.2], [0.42, 0.1]];
/** Misma vía, dos escaladores que suben a la vez. Tranquilo: 4 movimientos seguidos y arriba. Con miedo: 3 movimientos con paradas, toca muchas más presas y se queda a media altura.
 *  p = 0–1 del tiempo de la escena; marca = qué se resalta (0 nada · 1 altura · 2 presas · 3 reloj). */
export const Ruta: React.FC<{ x: number; miedo: boolean; p: number; marca: number; t: number }> = ({ x, miedo, p, marca, t }) => {
  const c = miedo ? ROJO : VERDE, N = miedo ? 3 : 4, q = cl01(p) * (miedo ? 1.6 : 1.05) * N;
  const paso = Math.min(N, Math.floor(q)), fr = q - Math.floor(q), mov = miedo ? sv(cl01((fr - 0.55) / 0.45)) : sv(fr);
  const prog = Math.min(N, paso + (paso < N ? mov : 0)) / N;
  const y = 1270 - (miedo ? 170 : 310) * prog, alc = paso < N ? 0.35 + 0.65 * Math.sin(Math.PI * (miedo ? cl01((fr - 0.55) / 0.45) : fr)) : 1;
  const tiembla = miedo ? 2.5 * Math.sin(t * 40) * (fr < 0.55 ? 1 : 0) : 0;
  const pt = (i: number) => [x + 30 + PRESAS[i][0] * 350, 660 + PRESAS[i][1] * 620];
  const usadas = miedo ? Math.min(9, Math.round(cl01(p) * 1.6 * 9)) : Math.min(4, paso + 1);
  const ruta = miedo ? [0, 1, 2, 3, 4, 5, 6, 7, 8] : [0, 3, 6, 9];
  const reloj = cl01(p) * Math.PI * 2 * 1.4, cx = x + 345, cy = 700;
  return <g>
    {PRESAS.map((_, i) => { const [px, py] = pt(i), on = ruta.indexOf(i) > -1 && ruta.indexOf(i) < usadas; return <ellipse key={i} cx={px} cy={py} rx={on ? 28 : 22} ry={on ? 17 : 13} fill={on ? c : "#4B5A70"} stroke={T} strokeWidth={6} opacity={marca === 2 && !on ? 0.5 : 1} />; })}
    {marca === 2 && miedo && <text x={x + 30} y={1280} fontFamily="Bricolage Grotesque" fontWeight={800} fontSize={44} fill={ROJO}>×2</text>}
    <Trepa x={x + 205 + tiembla} y={y} s={0.9} color={c} alcanza={alc} cuerda="top" arriba={(650 - y) / 0.9} />
    {marca === 1 && <path d={`M${x + 20} ${1270 - (miedo ? 170 : 310) - 0.9 * 330} h370`} stroke={c} strokeWidth={6} strokeDasharray="14 10" />}
    <circle cx={cx} cy={cy} r={34} fill="#0B1220" stroke={marca === 3 ? AMBAR : "#7D8AA0"} strokeWidth={marca === 3 ? 9 : 6} />
    <path d={`M${cx} ${cy} L${cx + 24 * Math.sin(reloj)} ${cy - 24 * Math.cos(reloj)}`} stroke={c} strokeWidth={7} strokeLinecap="round" />
    {!miedo && prog >= 1 && <path d={`M${x + 120} 700 l18 18 l36 -36`} stroke={VERDE} strokeWidth={12} fill="none" strokeLinecap="round" />}
  </g>;
};

const PIEL = "#D9A57C", PIELS = "#B6835C";
const Dedo: React.FC<{ d: string; w: number }> = ({ d, w }) => <><path d={d} stroke={T} strokeWidth={w + 10} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke={PIEL} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke={PIELS} strokeWidth={w * 0.3} fill="none" strokeLinecap="round" transform={`translate(${w * 0.18} ${w * 0.18})`} opacity={0.6} /></>;
/** Mano en pinza (pulgar e índice) vista de lado; (0,0) = punto de la pinza; el antebrazo sale hacia abajo-izquierda. */
export const ManoPinza: React.FC<{ x: number; y: number; s?: number; espejo?: boolean; op?: number }> = ({ x, y, s = 1, espejo, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${espejo ? -s : s} ${s})`} opacity={op}>
    <path d="M-110 150 L-290 390" stroke={T} strokeWidth={122} strokeLinecap="round" /><path d="M-110 150 L-290 390" stroke={PIEL} strokeWidth={108} strokeLinecap="round" />
    <path d="M-235 318 L-330 445" stroke={T} strokeWidth={140} /><path d="M-235 318 L-330 445" stroke="#3B5B8C" strokeWidth={126} />
    <path d="M-150 170 C-190 110 -165 40 -102 22 C-55 10 -18 32 -6 64 C8 104 -28 162 -80 190 C-110 206 -140 196 -150 170 Z" fill={PIEL} stroke={T} strokeWidth={9} />
    {[[-16, 100, 24], [-30, 140, 23], [-54, 172, 21]].map(([a, b, r], i) => <g key={i}><ellipse cx={a} cy={b} rx={r + 4} ry={r} fill={PIEL} stroke={T} strokeWidth={8} /><path d={`M${a - r * 0.6} ${b + 2} q${r * 0.6} ${-r * 0.5} ${r * 1.1} ${-r * 0.1}`} stroke={PIELS} strokeWidth={5} fill="none" /></g>)}
    <Dedo d="M-62 34 C-50 -6 -30 -30 -8 -18 L4 -6" w={30} />
    <Dedo d="M-120 52 C-98 22 -60 18 -30 18 L2 12" w={36} />
    <ellipse cx={-6} cy={12} rx={11} ry={8} fill="#F3D2BA" stroke={T} strokeWidth={4} />
  </g>
);

/** Chapar de verdad: la pinza sube la cuerda (U invertida: un ramal al arnés, otro a la cinta de abajo), el pulgar la empuja contra el gatillo,
 *  el gatillo cede hacia dentro, la cuerda entra, el gatillo se cierra (clic), la cinta se balancea, la mano suelta y la cuerda oscila hasta pararse. */
export const ChapajeReal: React.FC<{ f: number; per?: number; Expres: React.FC<{ x: number; y: number; s?: number; abre?: number; gira?: number; gatillo?: "izq" | "der"; pared?: boolean }> }> = ({ f, per = 75, Expres: EG }) => {
  const u = (f % per) / per, n = Math.floor(f / per), lado = n % 2 === 0 ? -1 : 1;
  const EX = 520, EY = 1170, S = 0.8;
  const S0 = [EX + lado * 300, EY + 250], G0 = [EX + lado * 92 * S, EY + 24 * S], CC = [EX, EY + 70 * S];
  const lerp = (a: number[], b: number[], k: number) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  const ap = u < 0.4 ? lerp(S0, G0, sv(u / 0.4)) : u < 0.55 ? [G0[0] + lado * 4 * Math.sin((u - 0.4) * 60), G0[1]] : u < 0.7 ? lerp(G0, CC, sv((u - 0.55) / 0.15)) : CC;
  const abre = u < 0.55 ? 0 : u < 0.66 ? sv((u - 0.55) / 0.11) : u < 0.72 ? 1 - (u - 0.66) / 0.06 : 0;
  const dt = Math.max(0, u - 0.55) * per, gira = u < 0.55 ? 0 : -lado * 7 * Math.sin(dt / 4) * Math.exp(-dt / 14);
  const dentro = u >= 0.7, suelta = sv(cl01((u - 0.72) / 0.15));
  const sw = dentro ? 26 * Math.sin((u - 0.7) * per / 5) * Math.exp(-(u - 0.7) * per / 18) : 0;
  const L = [EX - 260, 1460], R = [EX + 140, 1460];
  const cuerda = `M${L[0]} ${L[1]} C${L[0] + sw} ${ap[1] + 220} ${ap[0] - 70} ${ap[1] + 26} ${ap[0]} ${ap[1]} C${ap[0] + 70} ${ap[1] + 26} ${R[0] - sw} ${ap[1] + 220} ${R[0]} ${R[1]}`;
  const Cab = () => <><path d={cuerda} stroke={T} strokeWidth={40} fill="none" strokeLinecap="round" /><path d={cuerda} stroke={CUERDA} strokeWidth={28} fill="none" strokeLinecap="round" /><path d={cuerda} stroke="#FFC59C" strokeWidth={6} fill="none" strokeDasharray="22 26" opacity={0.7} /></>;
  const ring = u > 0.66 && u < 0.86;
  return (
    <g>
      <defs><clipPath id="rp-chap"><rect x={60} y={660} width={880} height={780} rx={30} /></clipPath></defs>
      <g clipPath="url(#rp-chap)">
        {dentro && <Cab />}
        <EG x={EX} y={EY} s={S} abre={abre} gira={gira} gatillo={lado < 0 ? "izq" : "der"} />
        {!dentro && <Cab />}
        <ManoPinza x={ap[0] + lado * 34 + lado * 220 * suelta} y={ap[1] + 34 + 240 * suelta} s={1.0} espejo={lado > 0} op={1 - suelta} />
      </g>
      {ring && <circle cx={EX + lado * 40 * S} cy={EY + 10} r={40 + 220 * (u - 0.66)} fill="none" stroke="#fff" strokeWidth={6} opacity={1 - (u - 0.66) / 0.2} />}
    </g>
  );
};
