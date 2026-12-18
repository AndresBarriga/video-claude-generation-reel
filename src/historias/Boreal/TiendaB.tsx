// E117 · payoff: la tienda de Yosemite, primavera de 1983. La cámara entra por la puerta (el marco pasa por delante),
// estantería al fondo con 45 cajas (= 265 pares), mostrador delante y reloj de pared. Las cajas se van una a una,
// cada vez más rápido, mientras el contador baja y el reloj corre hasta 2 h; la última se la lleva una mano. Sello AGOTADO.
import React from "react";
import { interpolate, random, useCurrentFrame } from "remotion";
import { Svg, Cartel, Sello, Anio, B, F, cl, c01, pop, type P } from "./comun";
import { Camp4 } from "./Giro";

const FILAS = 5, COLS = 9, TOTAL = FILAS * COLS, SX = 104, SY = 140, X0 = 72, Y0 = 660;
const ORDEN = Array.from({ length: TOTAL }, (_, i) => i).sort((a, b) => random(`o${a}`) - random(`o${b}`));
const ULTIMA = ORDEN[TOTAL - 1];
const Caja: React.FC<{ x: number; y: number; c: string }> = ({ x, y, c }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M0 0 L88 0 L96 -10 L8 -10 Z" fill="#E3B77E" stroke={B.tinta} strokeWidth={3} />
    <rect x={0} y={0} width={88} height={64} fill="#D39A5A" stroke={B.tinta} strokeWidth={4} />
    <path d="M88 0 L96 -10 L96 54 L88 64 Z" fill="#B37B42" stroke={B.tinta} strokeWidth={3} />
    <rect x={0} y={0} width={88} height={14} fill={c} />
    <path d="M18 50 L60 50 Q74 49 72 42 Q68 34 56 33 L38 22 Q28 19 20 24 Q14 34 15 46 Z" fill="#fff" opacity={0.85} />
  </g>
);
const COL = ["#2C9C8F", "#E5484D", "#3B6FB6", "#F2B33D", "#7A5AB8"];
const MANGAS = ["#3B6FB6", "#C24B3A", "#3F8F63", "#E2A33A"], PIELES = ["#E3B089", "#B9825A", "#8A5A3C"];
const Interior: React.FC<{ quitadas: number; mano: number; f: number }> = ({ quitadas, mano, f }) => {
  const fuera = new Set(ORDEN.slice(0, Math.floor(quitadas)));
  const ult = ORDEN.indexOf(ULTIMA) < Math.floor(quitadas);
  return (
    <g>
      <rect width={1080} height={1920} fill="#3A2E28" />
      {Array.from({ length: 26 }).map((_, i) => <rect key={i} x={i * 44} y={0} width={40} height={1500} fill={i % 2 ? "#4A3A31" : "#45362D"} />)}
      <rect x={40} y={540} width={1000} height={800} fill="#2A201B" stroke={B.tinta} strokeWidth={8} />
      {Array.from({ length: FILAS }).map((_, r) => <g key={r}>
        <rect x={50} y={Y0 + r * SY + 66} width={980} height={18} fill="#8A6440" stroke={B.tinta} strokeWidth={4} />
        {Array.from({ length: COLS }).map((_, c) => {
          const i = r * COLS + c, x = X0 + c * SX, y = Y0 + r * SY, idx = ORDEN.indexOf(i), sale = quitadas - idx;
          if (i === ULTIMA && ult) return null;
          if (fuera.has(i) && sale > 1.4) return null;
          if (fuera.has(i)) { const t = c01(sale / 1.4), conMano = idx % 3 === 0, mx = x + 44 + t * 120 * (idx % 2 ? 1 : -1), my = y + 30 + t * 700;
            return <g key={c}>{conMano && <g><path d={`M${idx % 2 ? 1180 : -100} 1800 L${mx} ${my + 30}`} stroke={MANGAS[idx % 4]} strokeWidth={54} strokeLinecap="round" /><circle cx={mx} cy={my + 14} r={30} fill={PIELES[idx % 3]} stroke={B.tinta} strokeWidth={4} /></g>}
              <g opacity={conMano ? 1 : 1 - t} transform={conMano ? `translate(${mx - x - 44} ${my - y - 30})` : `translate(${x + 44} ${y + 32}) scale(${1 + t * 0.8}) translate(${-x - 44 + t * 40} ${-y - 32 + t * 80})`}><Caja x={x} y={y} c={COL[i % 5]} /></g></g>; }
          return <Caja key={c} x={x} y={y} c={COL[i % 5]} />;
        })}
      </g>)}
      {/* reloj de pared */}
      <g transform="translate(860 400)"><circle r={86} fill="#F7F1E3" stroke={B.tinta} strokeWidth={10} />{Array.from({ length: 12 }).map((_, i) => <path key={i} d="M0 -70 V-58" stroke={B.tinta} strokeWidth={6} transform={`rotate(${i * 30})`} />)}</g>
      {/* mano que se lleva la última caja */}
      {mano > 0 && (() => { const r = Math.floor(ULTIMA / COLS), c = ULTIMA % COLS, x = X0 + c * SX + 44, y = Y0 + r * SY + 30, hx = 1180 + (x - 1180) * Math.min(1, mano * 2), hy = 1500 + (y - 1500) * Math.min(1, mano * 2), back = Math.max(0, mano * 2 - 1);
        const px = hx + (1250 - hx) * back, py = hy + (1700 - hy) * back;
        return <g><path d={`M1250 1800 L${px + 30} ${py + 40}`} stroke="#3B6FB6" strokeWidth={64} strokeLinecap="round" /><circle cx={px} cy={py + 10} r={36} fill="#E3B089" stroke={B.tinta} strokeWidth={5} />{back > 0 && <g transform={`translate(${px - 50} ${py - 30})`}><Caja x={0} y={0} c={COL[ULTIMA % 5]} /></g>}</g>; })()}
      {/* mostrador delante */}
      <path d="M-20 1380 H1100 V1920 H-20 Z" fill="#6B4A31" stroke={B.tinta} strokeWidth={8} />
      <rect x={-20} y={1370} width={1120} height={34} fill="#8C6644" stroke={B.tinta} strokeWidth={6} />
      <g transform="translate(140 1300)"><rect width={180} height={80} rx={8} fill="#5B6678" stroke={B.tinta} strokeWidth={6} /><rect x={20} y={14} width={140} height={30} fill="#9BE3B5" /></g>
    </g>
  );
};
export const Bachar: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fL = (pal("Llegaron") ?? 60) - 2, fD = pal("doscientos") ?? 70, fT = pal("tienda…") ?? 100, fH = pal("horas.") ?? 140;
  const g = f - fL; // tiempo dentro de la tienda
  if (g < 0) {
    // Camp 4 iluminado: la luz cae sobre él y la cámara baja a sus pies de gato
    const luz = c01(f / 10), z = interpolate(f, [0, fL], [1.35, 2.6], { ...cl, easing: (t) => t * t * (3 - 2 * t) }), cy = interpolate(f, [0, fL], [1100, 1120], cl);
    return (<><Svg><Camp4 f={f} luz={luz} z={z} cx={interpolate(f, [0, fL], [540, 600], cl)} cy={cy} brillo={c01((f - fL * 0.5) / 6)} /></Svg>
      <Cartel t="JOHN BACHAR" x={540} y={1440} k={f - 2} fondo={B.papel} tam={80} /><Anio t="CAMP 4 · YOSEMITE" k={12} color={B.ambar} /></>);
  }
  const entra = c01(g / 20), t = c01((f - fT + 4) / Math.max(1, fH - fT - 6)), quitadas = (TOTAL - 1) * t * t + (f > fH - 6 ? 1 : 0);
  const pares = Math.max(0, Math.round(265 * (1 - Math.min(TOTAL, quitadas) / TOTAL))), horas = 2 * t;
  const mano = c01((f - (fH - 12)) / 16), hold = f >= fH + 4, z = hold ? interpolate(f, [fH + 4, d], [1.02, 1.1], cl) : interpolate(g, [0, 20], [1.9, 1], { ...cl, easing: (u) => 1 - Math.pow(1 - u, 3) });
  return (
    <>
      <Svg>
        <g transform={`translate(540 960) scale(${z}) translate(-540 -960) translate(${t > 0.5 && t < 1 ? Math.sin(f * 1.9) * 4 : 0} 0)`}><Interior quitadas={quitadas} mano={mano} f={f} />
          <g transform="translate(860 400)">
            <path d="M0 0 V-58" stroke={B.tinta} strokeWidth={10} strokeLinecap="round" transform={`rotate(${horas * 30})`} />
            <path d="M0 0 V-74" stroke={B.rojo} strokeWidth={8} strokeLinecap="round" transform={`rotate(${horas * 360})`} /><circle r={10} fill={B.tinta} />
          </g>
        </g>
        {entra < 1 && <g transform={`translate(540 960) scale(${1 + entra * 3.2}) translate(-540 -960)`} opacity={1 - c01((entra - 0.75) / 0.25)}>
          <path d="M-400 -400 H1480 V2400 H-400 Z M300 560 V1600 H780 V560 Z" fill="#20303F" fillRule="evenodd" />
          <rect x={300} y={560} width={480} height={1040} fill="none" stroke="#6E4A2E" strokeWidth={40} />
          <rect x={380} y={900} width={150} height={60} rx={8} fill="#E5484D" /><text x={455} y={944} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={34} fill="#fff">OPEN</text>
          <text x={540} y={470} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={54} fill="#F2B33D">MOUNTAIN SHOP</text>
        </g>}
      </Svg>
      <Anio t="YOSEMITE · 1983" k={g + 4} />
      {f >= fD - 4 && <div style={{ position: "absolute", left: 60, top: 1430, transform: `scale(${pop(f - fD + 4)})`, transformOrigin: "left center", fontFamily: F, fontWeight: 900, fontSize: 120, lineHeight: 1, color: pares === 0 ? B.rojo : B.tinta, background: B.papel, border: `8px solid ${B.tinta}`, borderRadius: 18, padding: "8px 28px 14px", fontVariantNumeric: "tabular-nums", boxShadow: `7px 7px 0 ${B.tinta}` }}>{pares} <span style={{ fontSize: 50 }}>PARES</span></div>}
      {f >= fT && <Cartel t={`⏱ ${horas.toFixed(1).replace(".", ",")} h`} x={860} y={1500} k={f - fT + 2} fondo={B.ambar} tam={56} />}
      {f >= fH + 16 && <Sello t="AGOTADO" x={540} y={960} k={f - fH - 16} tam={130} />}
    </>
  );
};
