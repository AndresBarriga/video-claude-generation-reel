// E85 · escena 4 (rehook «pasa todo el rato»): fichas de informes que caen una tras otra (5 casos reales del AAC: solo lugar y altura)
// y el sello «CASI 80 al descolgar, en diez años» (AAC, Know the Ropes 2013), luego el anillo «MÁS DE LA MITAD»; al decir «accidentes» el anillo
// sube y abajo el grigri en grande: el cabo corre y se escapa en «pasó».
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Svg, COL, F, pop, ROJO, T, GrigriCabo, type P } from "./comun";

const ci = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const FICHAS: [string, string, string][] = [["COLORADO", "7,5 m", "cuerda recortada"], ["CALIFORNIA", "12 m", "dos tobillos rotos"], ["IDAHO", "10 m", "vía de 33 m"], ["YOSEMITE", "7,5 m", "cuerda recortada"], ["RUMNEY", "8 m", "cuerda de rocódromo"]];
const N = FICHAS.length;

export const DDato: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fM = pal("mitad") ?? Math.round(d * 0.4), fA = pal("accidentes") ?? fM + 14, fP = pal("pasó") ?? Math.round(d * 0.85);
  const anillo = interpolate(f, [fM - 4, fM + 14], [0, 0.56], ci), fuera = interpolate(f, [fM - 10, fM - 2], [0, 1], ci);
  const sube = 1 - Math.pow(1 - interpolate(f, [fA + 4, fA + 16], [0, 1], ci), 3);
  const R = 230, L = 2 * Math.PI * R;
  // cabo: baja desde que sube el anillo y se acaba justo en «pasó»; luego sale disparado
  const cabo = f < fP ? interpolate(f, [fA + 10, fP], [420, 0], ci) : -(f - fP) * 26;
  return (
    <>
      <div style={{ position: "absolute", inset: 0, background: f >= fP ? "radial-gradient(circle at 50% 60%, #FFFFFF 0%, #F6D9D2 85%)" : "radial-gradient(circle at 50% 45%, #FFFFFF 0%, #DCE7F2 80%)" }} />
      <Svg>
        {Array.from({ length: N }, (_, i) => i).map((i) => {
          const k = f - i * 7, real = true, fila = i % 5;
          const y = interpolate(k, [0, 8], [-400, 540 + fila * 205], ci), x = 540 + ((i * 137) % 220) - 110, rot = ((i * 53) % 14) - 7;
          if (k < 0) return null;
          const [lugar, m, nota] = FICHAS[i];
          return (
            <g key={i} transform={`translate(${x} ${y - 1200 * fuera}) rotate(${rot}) scale(${real ? 1 : 0.92})`} opacity={1 - fuera}>
              <rect x={-310} y={-110} width={620} height={230} rx={18} fill={COL.crema} stroke={T} strokeWidth={8} />
              <rect x={-310} y={-110} width={620} height={52} rx={18} fill={T} />
              <text x={-284} y={-73} fontFamily={F} fontWeight={800} fontSize={28} fill="#fff">ACCIDENTE AL DESCOLGAR · INFORME</text>
              {real ? <>
                <text x={-284} y={20} fontFamily={F} fontWeight={900} fontSize={62} fill={T}>{lugar}</text>
                <text x={284} y={20} textAnchor="end" fontFamily={F} fontWeight={900} fontSize={66} fill={ROJO}>{m}</text>
                <text x={-284} y={88} fontFamily="Figtree" fontWeight={700} fontSize={40} fill="#5A6478">{nota}</text>
              </> : [0, 1, 2].map((r) => <rect key={r} x={-284} y={-20 + r * 40} width={[460, 380, 300][r]} height={18} rx={9} fill="#D8CFC1" />)}
            </g>
          );
        })}
        {f >= N * 7 + 4 && <g opacity={1 - fuera} transform={`translate(540 1020) rotate(-8) scale(${pop((f - N * 7 - 4) * 1.4) * (1 + 0.15 * Math.max(0, 1 - (f - N * 7 - 4) / 5))})`}>
          <rect x={-330} y={-95} width={660} height={190} rx={26} fill={ROJO} stroke={T} strokeWidth={10} />
          <text y={-10} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={78} fill="#fff">CASI 80</text>
          <text y={62} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={40} fill="#fff">al descolgar, en diez años</text>
        </g>}
        {fuera > 0 && <g transform={`translate(540 ${880 - 330 * sube}) scale(${pop((f - fM + 10) * 1.2) * (1 - 0.38 * sube)})`}>
          <circle r={R} fill="none" stroke="#fff" strokeWidth={86} /><circle r={R} fill="none" stroke={T} strokeWidth={6} opacity={0.2} />
          <circle r={R} fill="none" stroke={ROJO} strokeWidth={86} strokeDasharray={`${anillo * L} ${L}`} transform="rotate(-90)" />
          <text y={-10} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={84} fill={T}>MÁS DE</text>
          <text y={80} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={84} fill={T}>LA MITAD</text>
          <g opacity={1 - sube}>
            <text y={R + 110} textAnchor="middle" fontFamily="Figtree" fontWeight={700} fontSize={40} fill="#5A6478">de los accidentes al descolgar</text>
            <text y={R + 160} textAnchor="middle" fontFamily="Figtree" fontWeight={700} fontSize={34} fill="#5A6478">informes del Club Alpino Americano</text>
          </g>
        </g>}
        {sube > 0 && <g opacity={Math.min(1, sube * 1.5)} transform={`translate(${540 + (f >= fP && f < fP + 9 ? Math.sin((f - fP) * 2.6) * 12 : 0)} ${1230 - 60 * (1 - sube)})`}>
          <rect x={-420} y={-330} width={840} height={560} rx={40} fill="#fff" stroke={T} strokeWidth={8} opacity={0.9} />
          <clipPath id="dato-clip"><rect x={-420} y={-330} width={840} height={560} rx={40} /></clipPath>
          <g clipPath="url(#dato-clip)"><g transform="translate(0 -70) scale(0.85)"><GrigriCabo cabo={cabo} corre={f * 36} /></g></g>
          {f >= fP - 2 && <g transform={`translate(250 -200) scale(${pop(f - fP + 2)})`}><circle r={62} fill={ROJO} stroke={T} strokeWidth={7} /><text y={24} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={70} fill="#fff">✗</text></g>}
        </g>}
      </Svg>
    </>
  );
};
