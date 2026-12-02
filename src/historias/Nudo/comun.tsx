// E92 «¿Lo terminaste?» (el nudo a medias). Escenario propio: caliza amarilla de Provenza a mediodía, con olivos (Buoux),
// distinto de E86 (atardecer), E89 (cielo azul) y E90 (pinar). Hilo visual: el ocho en primer plano con `repaso` (0–1).
import React from "react";
import { AbsoluteFill, random } from "remotion";
import { crearVia, PERFILES, Plano, aparato, OchoGrande, Agarre, type Via } from "../../piezas/kit";
import { COL, F, pop, cl, c01, Grande, IRENE, DANI, type P } from "../Frenada/comun";
import { Pill } from "../Maniobra/comun";
export { COL, F, pop, cl, c01, Grande, IRENE, DANI, Pill, type P };

export const T = "#050B14", ROJO = "#E5483B", VERDE = "#2FB36B";
export const VIA: Via = crearVia({ perfil: PERFILES.vertical, metros: [3, 6, 9, 12] });
export const XA = VIA.xF(VIA.pie) - 520;
export const AP = aparato(VIA, XA);
export const ANCLA = { x: VIA.xF(VIA.aM(14)) - 8, y: VIA.aM(14) };
export const ARBOL = { x: VIA.xF(VIA.pie) - 300, y: VIA.pie - 560 };
const FILTRO = "sepia(0.22) saturate(1.15) hue-rotate(8deg) brightness(1.05)";

export const FondoOlivos: React.FC<{ cx: number; cy: number; z: number }> = ({ cx, cy, z }) => {
  const px = (cx - 600) * 0.22, py = (cy - 2000) * 0.12, s = 1 + (z - 1) * 0.22;
  return (
    <g>
      <defs><linearGradient id="e92-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9FD3F0" /><stop offset="1" stopColor="#F3EFD9" /></linearGradient></defs>
      <rect x={-800} y={-600} width={2800} height={3400} fill="url(#e92-cielo)" />
      <g transform={`translate(540 960) scale(${s}) translate(${-540 - px} ${-960 - py})`}>
        <path d="M-700 1180 Q-300 1080 100 1150 Q500 1060 900 1140 T1700 1120 L1700 2600 L-700 2600 Z" fill="#C9B98A" />
        <path d="M-700 1320 Q-200 1260 300 1300 T1700 1290 L1700 2600 L-700 2600 Z" fill="#B7AE6E" />
        {Array.from({ length: 30 }).map((_, i) => { const x = -600 + random(`ox${i}`) * 2200, y = 1330 + random(`oy${i}`) * 360, r = 26 + random(`or${i}`) * 26; return <g key={i}><rect x={x - 5} y={y} width={10} height={26} fill="#6B5233" /><ellipse cx={x} cy={y - 6} rx={r * 1.3} ry={r} fill={i % 3 ? "#7E8C5A" : "#93A06A"} /></g>; })}
      </g>
    </g>
  );
};
export const Pared: React.FC<{ cx: number; cy: number; z: number; sh?: number; children?: React.ReactNode }> = ({ cx, cy, z, sh, children }) => (
  <AbsoluteFill style={{ filter: FILTRO }}>
    <Plano via={VIA} cx={cx} cy={cy} z={z} sh={sh} decorado="roca" cintas={false} fondo={<FondoOlivos cx={cx} cy={cy} z={z} />}>{children}</Plano>
  </AbsoluteFill>
);
/** Árbol al pie (mundo) que frena la caída del caso. */
export const Arbol: React.FC = () => (
  <g>
    <path d={`M${ARBOL.x} ${VIA.suelo} L${ARBOL.x + 10} ${ARBOL.y + 120}`} stroke="#5A4128" strokeWidth={34} strokeLinecap="round" />
    {[[0, 0, 150], [-110, 60, 110], [110, 70, 110], [0, -70, 110]].map(([dx, dy, r], i) => <circle key={i} cx={ARBOL.x + dx} cy={ARBOL.y + dy} r={r} fill={i % 2 ? "#6F8048" : "#7E8F55"} stroke={T} strokeWidth={6} />)}
  </g>
);

/** Primer plano del nudo con la mano. `repaso` 0–1; `mano` 0–1 = cuánto está la mano (0 fuera). */
/** Punto del recorrido del ocho (coords del nudo) en la fracción t (4 tramos cúbicos). */
const SEG = [[[0, -170], [84, -170], [84, -62], [0, -62]], [[0, -62], [-84, -62], [-84, 46], [0, 46]], [[0, 46], [84, 46], [84, -62], [0, -62]], [[0, -62], [-84, -62], [-84, -170], [0, -170]]];
export const puntoOcho = (t: number) => {
  const u = Math.min(3.999, Math.max(0, t) * 4), i = Math.floor(u), q = u - i, [a, b, c, d] = SEG[i], m = 1 - q;
  const w = [m * m * m, 3 * m * m * q, 3 * m * q * q, q * q * q];
  return { x: w[0] * a[0] + w[1] * b[0] + w[2] * c[0] + w[3] * d[0], y: w[0] * a[1] + w[1] * b[1] + w[2] * c[1] + w[3] * d[1] };
};
const OCHO_D = "M0 -170 C84 -170 84 -62 0 -62 C-84 -62 -84 46 0 46 C84 46 84 -62 0 -62 C-84 -62 -84 -170 0 -170";
export const NudoCerca: React.FC<{ repaso: number; mano?: number; f?: number; mal?: boolean; pulso?: boolean; fondo?: string }> = ({ repaso, mano = 1, f = 0, mal, pulso, fondo = "linear-gradient(#F3EFD9, #E3D7B6)" }) => {
  const K = { x: 520, y: 1080, s: 1.35 }, q = puntoOcho(repaso), P = { x: K.x + K.s * (q.x + 13), y: K.y + K.s * (q.y + 9) };
  const sw = Math.sin(f / 9) * 14, cola = `M${P.x} ${P.y} Q${P.x + 260} ${P.y + 40 + sw} ${P.x + 300} ${P.y + 420} T${P.x + 260} ${P.y + 900}`;
  return (
  <AbsoluteFill style={{ background: fondo }}>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <OchoGrande x={K.x} y={K.y} s={K.s} repaso={repaso} />
      {repaso < 0.97 && <g><path d={cola} stroke="#C2441A" strokeWidth={58} fill="none" strokeLinecap="round" /><path d={cola} stroke="#FF9A4A" strokeWidth={46} fill="none" strokeLinecap="round" /></g>}
      {mal && repaso < 0.97 && <g transform={`translate(${K.x + 13 * K.s} ${K.y + 9 * K.s}) scale(${K.s})`} opacity={pulso ? 0.75 + 0.25 * Math.sin(f / 2.5) : 1}>
        <mask id="e92-falta" maskUnits="userSpaceOnUse" x={-300} y={-400} width={600} height={700}><path d={OCHO_D} pathLength={1} strokeDasharray={`${1 - repaso} 1`} strokeDashoffset={-repaso} stroke="#fff" strokeWidth={34} fill="none" /></mask>
        <path d={OCHO_D} pathLength={1} strokeDasharray={`${1 - repaso} 1`} strokeDashoffset={-repaso} stroke="#fff" strokeWidth={30} fill="none" opacity={0.85} />
        <path d={OCHO_D} pathLength={100} strokeDasharray="5 4" stroke={ROJO} strokeWidth={22} fill="none" mask="url(#e92-falta)" />
      </g>}
      {mano > 0 && <Agarre x={P.x + 250 + 420 * (1 - mano)} y={P.y + 330 + 20 * Math.sin(f / 5)} s={0.72} rot={-25} cierra={0.55} piel={IRENE.piel} pielS={IRENE.pielSombra} manga={IRENE.chaqueta} />}
    </svg>
  </AbsoluteFill>
  );
};

/** Contador de pasos 1/3 → 3/3. */
export const Paso: React.FC<{ n: number; t: string; k: number; top?: number }> = ({ n, t, k, top = 1470 }) => {
  const e = pop(k);
  return e <= 0 ? null : (
    <div style={{ position: "absolute", top, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `scale(${e})` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, background: COL.crema, border: `7px solid ${T}`, borderRadius: 40, padding: "8px 26px" }}>
        {[1, 2, 3].map((i) => <div key={i} style={{ width: 34, height: 34, borderRadius: 17, border: `5px solid ${T}`, background: i < n ? VERDE : i === n ? COL.amarillo : "#fff" }} />)}
        <div style={{ fontFamily: F, fontWeight: 900, fontSize: 50, color: T, marginLeft: 8, whiteSpace: "nowrap" }}>{n}/3 · {t}</div>
      </div>
    </div>
  );
};
export const Chip: React.FC<{ t: string; k: number; top?: number; tam?: number }> = ({ t, k, top = 430, tam = 46 }) => k <= 0 ? null : (
  <div style={{ position: "absolute", top, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `scale(${pop(k)})` }}>
    <div style={{ fontFamily: F, fontWeight: 900, fontSize: tam, color: "#fff", background: "rgba(5,11,20,.86)", borderRadius: 34, padding: "10px 28px" }}>{t}</div>
  </div>
);
void cl; void c01; void Grande; void DANI;
