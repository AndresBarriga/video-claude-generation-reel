// E155 · dos maillones en el arnés (4 €) → el maillón solo en la pared → vuelve a la mano en la exprés (bucle).
import React from "react";
import { useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { rebote, sv, Titular, tr } from "../Friend/comun";
import { cam } from "../Tornillo/escena3d";
import { T } from "../Tornillo/comun";
import { Tira } from "./Gancho";
import { Letrero, Maillon2, Precio } from "./maniobra";
import { Valle } from "./piezas";
import { General } from "./Seguro";
/** Cadera con el arnés, muy cerca: portamaterial con la exprés (20 €) y dos maillones (4 €). */
const Arnes: React.FC<{ f: number; k1: number; k2: number; pr: number; pe: number; ho: number }> = ({ f, k1, k2, pr, pe, ho }) => { const b = (i: number) => 4 * Math.sin(f / 9 + i * 1.3), M = 330;
  return <><Valle d={-80} /><svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><g transform={`translate(540 960) scale(${1 + 0.05 * sv(f / 130)}) translate(-540 ${-960 + 8 * Math.sin(f / 16)})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M96 880 C40 1250 80 1650 60 2100 H560 C600 1750 600 1450 640 1330 C680 1500 760 1800 780 2100 H1120 C1090 1600 1050 1150 984 880 Z" fill="#2F4A4F" stroke={T} strokeWidth={14} /><path d="M96 880 C40 1250 80 1650 60 2100 H230 C230 1700 220 1250 290 900 Z" fill="#20363A" opacity={0.65} /><path d="M640 1330 C640 1200 700 1090 780 1010" stroke={T} strokeWidth={12} fill="none" />
    <path d="M170 -40 Q215 420 120 850 Q540 930 968 850 Q880 420 930 -40 Z" fill="#6C55B8" stroke={T} strokeWidth={14} /><path d="M170 -40 Q215 420 120 850 Q220 880 320 888 Q370 420 340 -40 Z" fill="#493886" opacity={0.55} /><path d="M690 620 Q790 660 900 620 M660 720 Q800 770 920 712" stroke="#493886" strokeWidth={14} fill="none" />
    <path d="M58 1330 Q330 1430 622 1372" stroke={T} strokeWidth={104} fill="none" /><path d="M58 1330 Q330 1430 622 1372" stroke="#2D9CDB" strokeWidth={78} fill="none" /><path d="M58 1330 Q330 1430 622 1372" stroke="#8FD0F2" strokeWidth={10} fill="none" />
    <path d="M100 800 Q540 885 986 800 V925 Q540 1010 100 925 Z" fill="#2D9CDB" stroke={T} strokeWidth={14} /><path d="M100 864 Q540 946 986 864" stroke="#8FD0F2" strokeWidth={12} fill="none" />
    <path d="M190 948 C220 1120 860 1130 890 940" stroke={T} strokeWidth={40} fill="none" /><path d="M190 948 C220 1120 860 1130 890 940" stroke="#F2C230" strokeWidth={22} fill="none" />
    <g transform={`translate(330 1046) rotate(${b(0)})`}><Expres3 m={M} /></g>
    {[[590, 1062, k1], [770, 1046, k2]].map(([x, y, k], i) => k > 0 && <Maillon2 key={i} x={x} y={y - 260 * (1 - rebote(k))} m={M * 1.05} cierra={1} rot={b(i + 1)} />)}<Precio x={395} y={1250} t="20 €" k={pe} f={40} s={0.72} /><Precio x={840} y={1250} t="4 €" k={pr} f={40} col="#3FD07F" s={0.85} /></g><Letrero y={640} t="QUE PONGA EN 12275" col="#FFC83D" tam={70} k={ho} /></svg></>; };
/** La exprés del gancho, colgada en vertical (px). */
const Expres3: React.FC<{ m: number }> = ({ m }) => { const mos = (y: number, v = 1) => <g transform={`translate(0 ${y}) scale(1 ${v})`}><rect x={-0.19} y={0} width={0.38} height={0.95} rx={0.19} stroke={T} strokeWidth={0.135} /><rect x={-0.19} y={0} width={0.38} height={0.95} rx={0.19} stroke="#E3E8EE" strokeWidth={0.088} /></g>; return <g transform={`scale(${m})`} fill="none">{mos(-0.04)}{mos(2.74, -1)}<path d="M0 0.9 V1.8" stroke={T} strokeWidth={0.235} strokeLinecap="butt" /><path d="M0 0.86 V1.84" stroke="#12A594" strokeWidth={0.17} strokeLinecap="butt" />{[0.84, 1.68].map((y) => <rect key={y} x={-0.105} y={y} width={0.21} height={0.18} rx={0.03} fill="#0B7F72" stroke={T} strokeWidth={0.03} />)}</g>; };
export const Cierre: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, pa = w("par", 26), cu = w("cuatro", 78), ca = w("cada", 56), ho = w("homologados,", 44), pr = w("para", 116) - 2, gu = w("Guárdalo", 104) - 3, fin = d - 7;
  if (f < gu) return <Arnes f={f} k1={tr(f, pa - 16, pa - 7)} k2={tr(f, pa - 5, pa + 4)} pr={tr(f, cu - 4, cu + 3)} pe={tr(f, ca - 2, ca + 5)} ho={f < cu + 8 ? tr(f, ho, ho + 7) : 0} />;
  if (f >= fin) return <><Tira f={f - d + 3} /><Titular l={["NO LLEGAS", "ARRIBA"]} tam={120} /></>;
  const t = tr(f, gu, fin);
  return <><General c={cam(20, 46 + 4 * t, [-5.8, -14, 0])} y={-21 - 11 * sv(t)} cara="chulo" mira={[-0.3, -60]} dos /><Titular l={f < pr ? ["GUÁRDALO"] : ["PARA EL DÍA", "QUE NO LLEGUES"]} tam={f < pr ? 128 : 108} k={f < pr ? tr(f, gu, gu + 5) : tr(f, pr, pr + 5)} /></>;
};
