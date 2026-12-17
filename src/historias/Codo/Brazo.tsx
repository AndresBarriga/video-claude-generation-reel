// E113 · ilustraciones del ejercicio y del porqué, en el estilo de los personajes (contorno oscuro, color plano con luz y
// sombra): CurlBanco (antebrazo de lado sobre un banco acolchado, mancuerna vista de canto, se resalta el músculo que
// trabaja), GiroMano (puño de frente con la mancuerna, gira) y BrazoLupa (brazo con rayos X suaves y lupa al tendón).
import React from "react";
import { K } from "./comun";

const T = K.tinta, PIEL = "#C99A72", PIEL_S = "#A67A55", PIEL_L = "#E2BC95", MANGA = "#2F5D8C", MANGA_S = "#22476D";
const HIERRO = "#3E4A63", HIERRO_L = "#6A7894", CROMO = "#B9C2CE", CROMO_S = "#7C8796";
const rad = (g: number) => (g * Math.PI) / 180;

/** Placa hexagonal de mancuerna vista de frente, centrada en (0,0). */
const Hex: React.FC<{ r: number }> = ({ r }) => {
  const pts = (rr: number) => Array.from({ length: 6 }, (_, i) => `${Math.cos(rad(60 * i + 30)) * rr},${Math.sin(rad(60 * i + 30)) * rr}`).join(" ");
  return (
    <g>
      <polygon points={pts(r)} fill={HIERRO} stroke={T} strokeWidth={9} strokeLinejoin="round" />
      <polygon points={pts(r * 0.72)} fill={HIERRO_L} opacity={0.5} />
      <circle r={r * 0.3} fill={CROMO} stroke={T} strokeWidth={7} />
      <circle r={r * 0.12} fill={CROMO_S} />
      <path d={`M${-r * 0.55} ${-r * 0.62} L${-r * 0.1} ${-r * 0.82}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.35} />
    </g>
  );
};

/** Antebrazo de lado (codo a la izquierda, muñeca en (700,1125)) sobre un banco; la mano gira `ang` grados en la muñeca.
 * `palma`: arriba (trabajan los flexores) o abajo (los extensores). `brillo` 0–1 resalta el músculo que trabaja. */
export const CurlBanco: React.FC<{ ang: number; palma: "arriba" | "abajo"; brillo: number; estela?: number[] }> = ({ ang, palma, brillo, estela = [] }) => {
  const mano = (a: number, fant = false) => (
    <g transform={`rotate(${-a} 700 1125)`} opacity={fant ? 0.16 : 1}>
      <g transform="translate(905 1125)"><Hex r={118} /></g>
      {/* mano: palma de la muñeca a la barra */}
      <path d="M690 1078 Q760 1066 830 1080 L862 1090 L862 1160 L830 1172 Q760 1186 690 1172 Z" fill={PIEL} stroke={T} strokeWidth={9} strokeLinejoin="round" />
      {palma === "abajo"
        ? [0, 1, 2, 3].map((i) => <ellipse key={i} cx={780 + i * 22} cy={1080 - (i % 2) * 2} rx={14} ry={9} fill={PIEL_L} stroke={T} strokeWidth={5} />)
        : <path d="M706 1160 Q770 1176 836 1160" stroke={PIEL_S} strokeWidth={8} fill="none" strokeLinecap="round" />}
      {/* barra y dedos cerrados alrededor */}
      <circle cx={905} cy={1125} r={30} fill={CROMO} stroke={T} strokeWidth={7} />
      <path d={palma === "arriba" ? "M850 1078 A60 60 0 1 1 860 1170" : "M860 1080 A60 60 0 1 0 850 1172"} stroke={T} strokeWidth={62} fill="none" strokeLinecap="round" />
      <path d={palma === "arriba" ? "M850 1078 A60 60 0 1 1 860 1170" : "M860 1080 A60 60 0 1 0 850 1172"} stroke={PIEL} strokeWidth={46} fill="none" strokeLinecap="round" />
      {[0, 1, 2].map((i) => { const a0 = (palma === "arriba" ? -50 : 50) + i * (palma === "arriba" ? 50 : -50); return <path key={i} d={`M${905 + Math.cos(rad(a0)) * 40} ${1125 + Math.sin(rad(a0)) * 40} L${905 + Math.cos(rad(a0)) * 78} ${1125 + Math.sin(rad(a0)) * 78}`} stroke={PIEL_S} strokeWidth={5} strokeLinecap="round" />; })}
      {/* pulgar */}
      <path d={palma === "arriba" ? "M820 1176 Q870 1205 900 1170" : "M820 1074 Q870 1045 900 1080"} stroke={T} strokeWidth={44} fill="none" strokeLinecap="round" />
      <path d={palma === "arriba" ? "M820 1176 Q870 1205 900 1170" : "M820 1074 Q870 1045 900 1080"} stroke={PIEL} strokeWidth={30} fill="none" strokeLinecap="round" />
    </g>
  );
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <radialGradient id="cbBrillo" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor={K.rojo} stopOpacity={0.9} /><stop offset="1" stopColor={K.rojo} stopOpacity={0} /></radialGradient>
        <linearGradient id="cbCojin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4A5262" /><stop offset="1" stopColor="#2B303B" /></linearGradient>
      </defs>
      {/* banco: cojín con costura y estructura metálica */}
      <rect x={-40} y={1200} width={760} height={120} rx={40} fill="url(#cbCojin)" stroke={T} strokeWidth={10} />
      <path d="M0 1222 H690" stroke="#69728A" strokeWidth={6} strokeDasharray="16 12" />
      <rect x={120} y={1320} width={60} height={330} fill="#59616C" stroke={T} strokeWidth={8} /><rect x={520} y={1320} width={60} height={330} fill="#59616C" stroke={T} strokeWidth={8} />
      <rect x={80} y={1640} width={540} height={36} rx={12} fill="#59616C" stroke={T} strokeWidth={8} />
      {/* sombra del brazo en el cojín */}
      <ellipse cx={380} cy={1206} rx={330} ry={16} fill="#000" opacity={0.25} />
      {estela.map((a, i) => <React.Fragment key={i}>{mano(a, true)}</React.Fragment>)}
      {/* antebrazo: más grueso junto al codo, fino en la muñeca */}
      <path d="M-20 1040 C200 990 470 1040 712 1078 L712 1172 C470 1192 200 1218 -20 1206 Z" fill={PIEL} stroke={T} strokeWidth={10} strokeLinejoin="round" />
      <path d="M20 1190 C220 1196 450 1176 690 1160" stroke={PIEL_S} strokeWidth={18} fill="none" strokeLinecap="round" opacity={0.8} />
      <path d="M60 1040 C220 1012 420 1040 600 1066" stroke={PIEL_L} strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.8} />
      {/* el músculo que trabaja: vientre del antebrazo, arriba */}
      <ellipse cx={260} cy={1052} rx={250} ry={70} fill="url(#cbBrillo)" opacity={brillo} />
      <path d="M90 1036 C200 1006 330 1014 440 1046" stroke={K.rojo} strokeWidth={10} fill="none" strokeLinecap="round" opacity={brillo} />
      {mano(ang)}
      {/* manga corta y hombro fuera de plano */}
      <path d="M-60 990 L110 1004 Q140 1120 112 1224 L-60 1236 Z" fill={MANGA} stroke={T} strokeWidth={10} strokeLinejoin="round" />
      <path d="M96 1010 Q124 1120 98 1216" stroke={MANGA_S} strokeWidth={14} fill="none" />
    </svg>
  );
};

/** Puño de frente con la mancuerna (agarre neutro), girando `a` grados; el antebrazo se aleja hacia el fondo, apoyado. */
export const GiroMano: React.FC<{ a: number }> = ({ a }) => (
  <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
    <defs>
      <linearGradient id="gmBrazo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={PIEL_S} /><stop offset="1" stopColor={PIEL} /></linearGradient>
      <linearGradient id="gmPlaca" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={HIERRO_L} /><stop offset="0.5" stopColor={HIERRO} /><stop offset="1" stopColor="#1B2230" /></linearGradient>
    </defs>
    {/* banco en perspectiva */}
    <path d="M300 820 L780 820 L960 1560 L120 1560 Z" fill="#3A404D" stroke={T} strokeWidth={10} strokeLinejoin="round" />
    <path d="M330 860 L750 860" stroke="#69728A" strokeWidth={6} strokeDasharray="16 12" />
    {/* antebrazo alejándose: estrecho al fondo, ancho delante */}
    <path d="M470 860 Q540 845 610 860 L680 1200 L400 1200 Z" fill="url(#gmBrazo)" stroke={T} strokeWidth={10} strokeLinejoin="round" />
    <path d="M500 880 L440 1180" stroke={PIEL_L} strokeWidth={10} strokeLinecap="round" opacity={0.7} />
    <ellipse cx={540} cy={860} rx={70} ry={22} fill={MANGA} stroke={T} strokeWidth={8} />
    {/* flechas de giro */}
    {[-1, 1].map((s) => <g key={s} opacity={0.95}>
      <path d={`M${540 + s * 300} 1060 A300 300 0 0 ${s > 0 ? 1 : 0} ${540 + s * 212} ${1060 + 212}`} stroke={K.amar} strokeWidth={14} fill="none" strokeDasharray="22 14" strokeLinecap="round" />
      <path d={`M${540 + s * 212} ${1060 + 212} l${s * 46} 2 l${-s * 10} -44 Z`} fill={K.amar} stroke={T} strokeWidth={5} strokeLinejoin="round" />
    </g>)}
    <g transform={`rotate(${a} 540 1210)`}>
      {/* barra que atraviesa el puño y dos placas con volumen */}
      <rect x={280} y={1192} width={520} height={36} rx={14} fill={CROMO} stroke={T} strokeWidth={8} />
      {[230, 790].map((x, i) => <g key={i}>
        <rect x={x - 50} y={1100} width={100} height={220} rx={22} fill="url(#gmPlaca)" stroke={T} strokeWidth={9} />
        <path d={`M${x - 30} 1118 V1302`} stroke="#fff" strokeWidth={8} opacity={0.18} strokeLinecap="round" />
      </g>)}
      {/* puño de frente: cuatro dedos enrollados y el pulgar cruzando */}
      <rect x={430} y={1110} width={220} height={210} rx={70} fill={PIEL} stroke={T} strokeWidth={10} />
      {[0, 1, 2, 3].map((i) => <g key={i}>
        <rect x={442 + i * 50} y={1150} width={48} height={150} rx={24} fill={PIEL} stroke={T} strokeWidth={7} />
        <path d={`M${452 + i * 50} 1230 q14 8 28 0`} stroke={PIEL_S} strokeWidth={5} fill="none" strokeLinecap="round" />
        <rect x={452 + i * 50} y={1266} width={28} height={22} rx={9} fill={PIEL_L} />
      </g>)}
      <path d="M440 1132 Q540 1100 640 1150" stroke={T} strokeWidth={50} fill="none" strokeLinecap="round" />
      <path d="M440 1132 Q540 1100 640 1150" stroke={PIEL} strokeWidth={36} fill="none" strokeLinecap="round" />
      <path d="M600 1140 q20 4 34 14" stroke={PIEL_L} strokeWidth={10} fill="none" strokeLinecap="round" />
    </g>
  </svg>
);

/** Brazo de lado con el codo en (430,1160), dibujado con rayos X suaves (hueso y músculo del antebrazo visibles), y una
 * lupa al tendón que une músculo y hueso: `fibras` (5–14) y `grosor` (0–1) crecen con la carga; `tira` 0–1 lo estira. */
export const BrazoLupa: React.FC<{ fibras: number; grosor: number; tira: number; pesas: number; f: number }> = ({ fibras, grosor, tira, pesas, f }) => {
  const LX = 560, LY = 740, LR = 240, n = Math.round(fibras), hT = 70 + 90 * grosor;
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <clipPath id="blLupa"><circle cx={LX} cy={LY} r={LR - 8} /></clipPath>
        <linearGradient id="blMusc" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#B83A3F" /><stop offset="1" stopColor="#E06A5F" /></linearGradient>
      </defs>
      {/* brazo: superior baja desde arriba a la izquierda, antebrazo horizontal hacia la derecha */}
      <path d="M120 760 Q200 690 300 700 Q420 860 500 1110 Q520 1210 440 1240 Q370 1236 360 1170 Q300 1000 120 860 Z" fill={PIEL} stroke={T} strokeWidth={10} strokeLinejoin="round" />
      <path d="M290 740 Q400 880 470 1080" stroke={PIEL_L} strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.8} />
      <path d="M150 870 Q290 980 370 1150" stroke={PIEL_S} strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.7} />
      <path d="M60 700 Q180 600 320 640 L350 760 Q220 780 110 880 Z" fill={MANGA} stroke={T} strokeWidth={10} strokeLinejoin="round" />
      <path d="M330 660 L352 756" stroke={MANGA_S} strokeWidth={12} />
      <path d="M380 1100 Q420 1080 470 1094 C620 1096 780 1110 880 1120 L880 1210 C780 1220 600 1240 440 1250 Q370 1240 380 1100 Z" fill={PIEL} stroke={T} strokeWidth={10} strokeLinejoin="round" />
      {/* rayos X: hueso (cúbito) y músculo del antebrazo */}
      <g opacity={0.9}>
        <path d="M430 1176 Q470 1150 520 1168 L860 1174" stroke="#E9ECEF" strokeWidth={26} fill="none" strokeLinecap="round" />
        <circle cx={432} cy={1170} r={34} fill="#E9ECEF" stroke={T} strokeWidth={6} />
        <path d="M560 1130 C650 1110 760 1126 820 1140 C760 1160 650 1168 560 1160 Z" fill="url(#blMusc)" stroke={T} strokeWidth={6} />
        <path d="M478 1150 L560 1144" stroke="#F1E3C4" strokeWidth={10 + 8 * grosor} strokeLinecap="round" />
      </g>
      {/* mano con mancuerna colgando; cada carga la baja un poco */}
      <g transform={`translate(0 ${tira * 16})`}>
        <rect x={860} y={1112} width={110} height={110} rx={40} fill={PIEL} stroke={T} strokeWidth={9} />
        <path d="M915 1222 V1300" stroke={CROMO} strokeWidth={22} /><path d="M915 1222 V1300" stroke={T} strokeWidth={4} opacity={0.4} />
        <g transform="translate(915 1350)"><Hex r={60 + pesas * 10} /></g>
      </g>
      {/* lupa: conector y círculo */}
      <path d={`M${LX - 70} ${LY + LR - 20} L500 1120`} stroke="#fff" strokeWidth={8} strokeDasharray="14 12" opacity={0.8} />
      <circle cx={500} cy={1146} r={46} fill="none" stroke="#fff" strokeWidth={8} />
      <circle cx={LX} cy={LY} r={LR} fill="#1A2236" stroke="#fff" strokeWidth={14} />
      <g clipPath="url(#blLupa)">
        {/* hueso a la izquierda, músculo a la derecha, el tendón en medio */}
        <path d={`M${LX - LR} ${LY - 170} Q${LX - 140} ${LY} ${LX - LR} ${LY + 170} Z`} fill="#E9ECEF" stroke={T} strokeWidth={8} />
        <path d={`M${LX + 120} ${LY - 150} C${LX + 200} ${LY - 170} ${LX + LR} ${LY - 120} ${LX + LR} ${LY} C${LX + LR} ${LY + 120} ${LX + 200} ${LY + 170} ${LX + 120} ${LY + 150} Q${LX + 90} ${LY} ${LX + 120} ${LY - 150} Z`} fill="url(#blMusc)" stroke={T} strokeWidth={8} />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${LX + 140} ${LY - 110 + i * 44} q80 ${-10 + (i % 2) * 20} 160 0`} stroke="#9E2F35" strokeWidth={5} fill="none" opacity={0.6} />)}
        <path d={`M${LX - 180} ${LY - hT / 2 - 6} L${LX + 130} ${LY - hT / 2 - 6} L${LX + 130} ${LY + hT / 2 + 6} L${LX - 180} ${LY + hT / 2 + 6} Z`} fill="#F1E3C4" stroke={T} strokeWidth={8} strokeLinejoin="round" />
        {Array.from({ length: n }, (_, i) => {
          const y = LY - hT / 2 + (hT * (i + 0.5)) / n, w = 6 * Math.sin((f + i * 7) / 9) * (1 - tira);
          return <path key={i} d={`M${LX - 178} ${y} q60 ${w} 120 0 t120 0 t66 0`} stroke="#C7A877" strokeWidth={Math.max(3, 8 - n * 0.25)} fill="none" strokeLinecap="round" />;
        })}
      </g>
      <text x={LX - 115} y={LY + 150} textAnchor="middle" fontFamily="Bricolage Grotesque" fontWeight={800} fontSize={28} fill="#2A3346">HUESO</text>
      <text x={LX} y={LY + 150} textAnchor="middle" fontFamily="Bricolage Grotesque" fontWeight={800} fontSize={28} fill={K.amar}>TENDÓN</text>
      <text x={LX + 125} y={LY + 150} textAnchor="middle" fontFamily="Bricolage Grotesque" fontWeight={800} fontSize={28} fill="#fff">MÚSCULO</text>
    </svg>
  );
};
