// E117 · cierre con un mapa de verdad (proyección equirectangular, coordenadas aproximadas): la península Ibérica con
// Portugal, el sur de Francia y el norte de África; el Atlántico; Estados Unidos con Canadá y México. El Firé sale
// disparado, la cámara lo sigue y viaja de Villena (38,6 N 0,9 O) a Yosemite (37,7 N 119,6 O) en arco y aterriza con bote.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Svg, Cartel, B, cl, c01, type P } from "./comun";
import { Zapato } from "./Zapato";

const K = 30, LON0 = -60, LAT0 = 40, CX = Math.cos((LAT0 * Math.PI) / 180);
export const pr = (lon: number, lat: number) => ({ x: (lon - LON0) * K * CX, y: -(lat - LAT0) * K });
const poli = (pts: number[][]) => pts.map(([lo, la], i) => { const p = pr(lo, la); return `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`; }).join(" ") + " Z";
const IBERIA = [[-9.3, 43.1], [-8.2, 43.7], [-6.3, 43.6], [-4.4, 43.4], [-2.9, 43.4], [-1.8, 43.4], [-1.4, 43.1], [0.7, 42.8], [3.2, 42.4], [3.2, 41.9], [2.1, 41.3], [0.9, 41.0], [0.5, 40.5], [-0.3, 39.5], [0.2, 38.8], [-0.5, 38.3], [-0.7, 37.6], [-1.6, 37.0], [-2.1, 36.7], [-4.4, 36.7], [-5.6, 36.0], [-6.3, 36.8], [-7.4, 37.2], [-8.9, 37.0], [-8.8, 38.5], [-9.5, 38.8], [-8.9, 40.0], [-8.7, 41.9]];
const PORTUGAL = [[-8.9, 42.0], [-8.2, 42.1], [-6.6, 41.9], [-6.9, 41.0], [-6.9, 40.3], [-7.0, 39.6], [-7.5, 39.0], [-7.0, 38.2], [-7.5, 37.2]];
const FRANCIA = [[-1.8, 43.4], [-1.2, 46.0], [-2.2, 47.2], [-4.6, 47.9], [-4.5, 48.6], [-1.6, 48.7], [0.2, 49.6], [1.6, 50.9], [4.0, 51.3], [4.5, 53], [8.6, 53.6], [8.5, 57], [10.5, 59], [5, 62], [12, 70], [40, 70], [40, 40], [28, 41], [19, 40.5], [16, 38], [12.4, 37.8], [15.6, 40], [12.2, 42], [10, 44], [7.5, 43.8], [4.5, 43.4], [3.2, 42.4], [0.7, 42.8], [-1.4, 43.1]];
const AFRICA = [[-5.9, 35.8], [-6.9, 34.0], [-9.6, 32.4], [-9.8, 29.9], [-13.2, 27.7], [-16, 24], [-17.1, 21], [-16.5, 15], [-17.5, 14.7], [-15, 10], [-8, 4.5], [10, 3], [40, 0], [40, 31], [32, 31.2], [25, 32], [20, 30.5], [19.5, 32.5], [15, 32.3], [10.2, 33.5], [11, 37], [8, 37], [3, 36.8], [-1.5, 35.2]];
const EEUU = [[-124.7, 48.4], [-124.0, 46.2], [-124.1, 43.0], [-124.2, 40.3], [-123.0, 38.0], [-122.4, 37.2], [-120.6, 34.6], [-118.3, 33.8], [-117.1, 32.5], [-114.7, 32.7], [-111, 31.3], [-108.2, 31.3], [-106.5, 31.8], [-104.5, 29.6], [-103, 29], [-101.4, 29.8], [-99.5, 27.5], [-97.4, 26.0], [-97.2, 27.8], [-95, 29.3], [-93.8, 29.7], [-90, 29.1], [-89.4, 30.2], [-87.5, 30.3], [-85, 29.7], [-83.1, 29], [-82.7, 27.5], [-81.7, 25.2], [-80.4, 25.2], [-80.0, 26.8], [-81.2, 29.7], [-81.4, 31.4], [-79.2, 33.2], [-76.5, 34.7], [-75.6, 35.6], [-76.0, 37.0], [-75.0, 38.5], [-74.0, 40.6], [-71.8, 41.3], [-70.0, 41.7], [-70.6, 42.6], [-70.2, 43.7], [-67.0, 44.8], [-67.8, 47.1], [-69.2, 47.4], [-71.5, 45.0], [-74.9, 45.0], [-76.5, 44.2], [-79.0, 43.3], [-79.0, 42.8], [-82.5, 41.7], [-83.1, 42.3], [-82.4, 43.0], [-82.5, 45.3], [-84.6, 46.5], [-88.0, 48.0], [-89.6, 48.0], [-95.2, 49.0], [-123.0, 49.0]];
const CANADA = [[-130, 49], [-140, 60], [-140, 75], [-60, 75], [-62, 60], [-55, 53], [-52, 47.5], [-59.5, 46], [-64, 44.5], [-67.0, 44.8], [-67.8, 47.1], [-69.2, 47.4], [-71.5, 45.0], [-74.9, 45.0], [-76.5, 44.2], [-79.0, 43.3], [-82.5, 45.3], [-84.6, 46.5], [-88.0, 48.0], [-89.6, 48.0], [-95.2, 49.0], [-123.0, 49.0], [-124.7, 48.4]];
const MEXICO_ = [[-117.1, 32.5], [-114.7, 32.7], [-111, 31.3], [-108.2, 31.3], [-106.5, 31.8], [-104.5, 29.6], [-103, 29], [-101.4, 29.8], [-99.5, 27.5], [-97.4, 26.0], [-97.6, 21.5], [-96, 19], [-94, 18.2], [-91, 18.6], [-90.4, 21], [-87, 21.5], [-88, 16], [-92, 14.6], [-97, 15.8], [-105.5, 20], [-105.6, 22.8], [-109.4, 23.2], [-112.3, 26.6], [-114.6, 30.5], [-113.5, 31.3], [-112, 29], [-110.5, 27], [-109.2, 24.3], [-110.3, 24.2], [-112.1, 27.3], [-114.4, 30.2], [-115.8, 30.4]];
export const VILLENA = pr(-0.87, 38.63), YOSEMITE = pr(-119.6, 37.75);
const SIERRA = [[-121, 40.5], [-119.6, 38], [-118.2, 36], [-117.8, 35.4]];
const MEXICO = [...MEXICO_.slice(0, 15), [-88, 16], [-83.5, 15], [-83.5, 10], [-77.5, 8], [-80, 7.3], [-86, 10], [-92, 14.6], ...MEXICO_.slice(17)];
const Tierra: React.FC<{ d: string; c: string }> = ({ d, c }) => <g><path d={d} fill="none" stroke="#7FB2D6" strokeWidth={46} strokeLinejoin="round" opacity={0.7} /><path d={d} fill={c} stroke={B.tinta} strokeWidth={5} strokeLinejoin="round" /><path d={d} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={4} strokeLinejoin="round" transform="translate(-3 -3)" /></g>;
export const Mapa: React.FC<{ t: number }> = ({ t }) => {
  const C = { x: (VILLENA.x + YOSEMITE.x) / 2, y: VILLENA.y - 900 };
  return (
    <g>
      <rect x={-6000} y={-3000} width={12000} height={6000} fill="#2F6E9E" />
      {Array.from({ length: 60 }).map((_, i) => { const x = -4200 + (i % 12) * 400, y = -900 + Math.floor(i / 12) * 380; return <path key={i} d={`M${x} ${y} q40 -14 80 0 t80 0`} stroke="#fff" strokeOpacity={0.18} strokeWidth={6} fill="none" />; })}
      <Tierra d={poli(CANADA)} c="#C9CFA0" /><Tierra d={poli(MEXICO)} c="#D9C38E" /><Tierra d={poli(EEUU)} c="#B9C58A" />
      <Tierra d={poli(FRANCIA)} c="#C9CFA0" /><Tierra d={poli(AFRICA)} c="#E2CC92" /><Tierra d={poli(IBERIA)} c="#E8D08A" />
      <path d={PORTUGAL.map(([lo, la], i) => { const p = pr(lo, la); return `${i ? "L" : "M"}${p.x} ${p.y}`; }).join(" ")} stroke={B.tinta} strokeWidth={4} strokeDasharray="12 9" fill="none" />
      <path d={SIERRA.map(([lo, la], i) => { const p = pr(lo, la); return `${i ? "L" : "M"}${p.x} ${p.y}`; }).join(" ")} stroke="#7E8F55" strokeWidth={26} strokeLinecap="round" fill="none" opacity={0.8} />
      {[[0.5, 42.6], [-0.8, 42.8], [1.7, 42.5], [-3.3, 37.1], [-4.0, 40.5]].map(([lo, la], i) => { const p = pr(lo, la); return <path key={"e" + i} d={`M${p.x - 18} ${p.y + 10} l18 -26 l18 26 Z`} fill="#C9A75E" stroke={B.tinta} strokeWidth={3} strokeLinejoin="round" />; })}
      {[0, 1, 2].map((i) => { const p = pr(-120.4 + i * 0.9, 38.6 - i * 1.1); return <path key={i} d={`M${p.x - 22} ${p.y + 12} l22 -32 l22 32 Z`} fill="#8C9A62" stroke={B.tinta} strokeWidth={4} strokeLinejoin="round" />; })}
      <path d={`M${VILLENA.x} ${VILLENA.y} Q${C.x} ${C.y} ${YOSEMITE.x} ${YOSEMITE.y}`} pathLength={1} stroke="#fff" strokeWidth={12} strokeDasharray={`${t} 1`} fill="none" strokeLinecap="round" />
      {[VILLENA, YOSEMITE].map((c, i) => <g key={i}><circle cx={c.x} cy={c.y} r={22} fill={i ? B.ambar : B.verde} stroke={B.tinta} strokeWidth={7} /><circle cx={c.x} cy={c.y} r={7} fill={B.tinta} /></g>)}
    </g>
  );
};
export const arco = (u: number) => { const C = { x: (VILLENA.x + YOSEMITE.x) / 2, y: VILLENA.y - 900 }; return { x: (1 - u) * (1 - u) * VILLENA.x + 2 * u * (1 - u) * C.x + u * u * YOSEMITE.x, y: (1 - u) * (1 - u) * VILLENA.y + 2 * u * (1 - u) * C.y + u * u * YOSEMITE.y }; };

export const Cta: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fM = pal("Mándaselo") ?? 4, fA = pal("ahí.") ?? 60;
  const sube = c01(f / 12), mapa = c01((f - 8) / 8), fin = d * 0.7;
  const t = interpolate(f, [12, fin], [0, 1], { ...cl, easing: (u) => u * u * (3 - 2 * u) });
  const p = arco(t), dt = 0.01, p2 = arco(Math.min(1, t + dt)), ang = (Math.atan2(p2.y - p.y, p2.x - p.x) * 180) / Math.PI;
  // cámara: sigue al gato; se aleja a mitad del viaje (z baja) y se acerca al aterrizar
  const z = interpolate(t, [0, 0.5, 1], [1.4, 0.22, 1.1], cl), cam = t > 0 ? p : VILLENA;
  const bote = f > fin ? Math.abs(Math.sin((f - fin) * 0.4)) * 40 * Math.exp(-(f - fin) / 10) : 0;
  return (
    <>
      <Svg>
        {mapa > 0 && <g opacity={mapa} transform={`translate(540 980) scale(${z}) translate(${-cam.x} ${-cam.y})`}>
          <Mapa t={t} />
          {f >= 12 && <g transform={`translate(${p.x} ${p.y - 46 / Math.max(0.4, z) * 0.6 - bote}) rotate(${t < 1 ? ang + 180 : 0}) scale(${0.5 / Math.max(0.35, z) * 0.7})`}><g transform={t < 1 ? "scale(-1 1)" : ""}><Zapato viejo={false} pierna={false} /></g></g>}
        </g>}
        {f < 14 && <g opacity={1 - mapa}><rect width={1080} height={1920} fill="#141A24" /><g transform={`translate(700 ${1100 - sube * sube * 1500}) rotate(${-10 - sube * 30}) scale(1.3)`}><Zapato viejo={false} pierna={false} /></g></g>}
      </Svg>
      {t > 0.05 && t < 0.4 && <Cartel t="VILLENA" x={540} y={1400} k={f - 14} fondo={B.verde} color="#fff" tam={52} />}
      {t >= 0.97 && <Cartel t="YOSEMITE" x={540} y={1400} k={f - fin + 4} fondo={B.ambar} tam={52} />}
      <Cartel t="MÁNDASELO ➤" x={540} y={560} k={f - fM + 2} fondo={B.papel} tam={76} />
      {f >= fA - 10 && <Cartel t={"SUS PIES DE GATO\nTAMBIÉN VIENEN DE AHÍ"} x={540} y={1560} k={f - fA + 10} fondo={B.papel} tam={46} />}
    </>
  );
};
