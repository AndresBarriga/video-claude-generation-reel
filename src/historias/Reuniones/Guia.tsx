// Guía PDF «¿Qué reunión tengo arriba?»: dibujos estáticos (1080×1300) con las mismas piezas de E93.
import React from "react";
import { MosquetonGrande } from "../../piezas/kit";
import { SurcoCerca } from "./Surco";
import { Reunion2, Anilla, Cuerno, Hilo, Calavera, Cinta, Tick, Cuchillo, T, ROJO, VERDE, ACERO, ACERO_S, F, mezcla, CUERDA } from "./comun";

const Fondo: React.FC<{ tono?: string }> = ({ tono = "#E9E2D0" }) => (
  <g><rect width={1080} height={1300} fill={tono} />
    {Array.from({ length: 12 }).map((_, i) => <ellipse key={i} cx={(i * 197) % 1080} cy={(i * 331) % 1300} rx={150 + (i % 4) * 40} ry={90 + (i % 3) * 30} fill="#D8CFB8" opacity={0.55} />)}</g>
);
const Et: React.FC<{ x: number; y: number; t: string; c?: string; s?: number }> = ({ x, y, t, c = T, s = 46 }) => {
  const w = t.length * s * 0.6 + 56;
  return <g><rect x={x - w / 2} y={y - s * 0.95} width={w} height={s * 1.5} rx={s * 0.4} fill="#fff" stroke={c} strokeWidth={6} /><text x={x} y={y + s * 0.12} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={s} fill={c}>{t}</text></g>;
};
const Yo: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x} ${y})`}><circle r={56} fill="#fff" stroke={T} strokeWidth={8} /><text y={16} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={44} fill={T}>TÚ</text></g>;
const Flecha: React.FC<{ d: string; c?: string }> = ({ d, c = ROJO }) => {
  const n = d.match(/-?\d+/g)!.map(Number), [x1, y1, x2, y2] = [n[n.length - 4], n[n.length - 3], n[n.length - 2], n[n.length - 1]], a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
  return <g><path d={d} stroke={T} strokeWidth={26} fill="none" strokeLinecap="round" /><path d={d} stroke={c} strokeWidth={14} fill="none" strokeLinecap="round" />
    <g transform={`translate(${x2} ${y2}) rotate(${a})`}><path d="M18 0 L-22 -26 L-22 26 Z" fill={c} stroke={T} strokeWidth={8} strokeLinejoin="round" /></g></g>;
};

const Abierta = () => (<>
  <Cuerno x={300} y={300} s={1.5} />
  <Et x={300} y={880} t="CUERNO" s={50} />
  <circle cx={790} cy={300} r={34} fill="none" stroke={T} strokeWidth={30} /><circle cx={790} cy={300} r={34} fill="none" stroke={ACERO} strokeWidth={16} />
  <MosquetonGrande x={790} y={540} s={1.7} rosca={1} />
  <Et x={790} y={1000} t="FIJO, CON CIERRE" s={44} />
  <Et x={540} y={1180} t="NO ES UNA EXPRÉS" c={ROJO} s={50} />
</>);

const Nunca = () => (<>
  <Cuerno x={470} y={320} s={1.6} />
  <Hilo d="M200 1200 Q230 900 330 760 Q360 740 330 690 Q250 640 220 520 Q210 300 360 170 Q480 90 560 200" />
  <Flecha d="M300 600 L215 560" />
  <Calavera x={830} y={880} s={2.3} k={1} />
  <Et x={540} y={1190} t="ENCIMA = SE SALE" c={ROJO} s={56} />
</>);

const Cerrada = () => {
  const cy = 290, ent = `M600 1330 Q700 830 780 400 L820 ${cy + 8}`, sal = `M820 ${cy + 8} Q 910 ${cy - 30} 1005 ${cy + 120} L1005 1330`;
  return (<>
    <Hilo d={sal} /><Reunion2 cx={540} cy={cy} sep={560} r={130} />
    <Cinta x1={460} y1={1180 - 580} x2={460} y2={1180} /><Cinta x1={290} y1={610} x2={460} y2={1180 - 580} />
    <MosquetonGrande x={262} y={585} s={0.5} rosca={1} /><Yo x={460} y={1230} />
    <Hilo d={ent} />
    <Et x={250} y={900} t="1 · TE ANCLAS" c={VERDE} s={40} /><Et x={840} y={1100} t="2 · CUERDA" c={VERDE} s={40} />
  </>);
};

const Estado = () => (<>
  <g transform="translate(540 320) scale(1.7)"><Anilla x={0} y={0} r={120} mal={1} chapa={false} /></g>
  <circle cx={540} cy={657} r={80} fill="none" stroke={ROJO} strokeWidth={10} strokeDasharray="18 12" />
  <path d="M540 735 L540 680" stroke={ROJO} strokeWidth={8} strokeDasharray="14 10" />
  <clipPath id="lupa"><circle cx={540} cy={930} r={250} /></clipPath>
  <circle cx={540} cy={930} r={250} fill="#F3EFD9" />
  <g clipPath="url(#lupa)"><g transform="translate(540 930) scale(2.6) translate(-540 -1044)"><SurcoCerca f={40} rope sierra fall={0.9} w={56}>{null}</SurcoCerca></g></g>
  <circle cx={540} cy={930} r={250} fill="none" stroke={T} strokeWidth={14} />
  <Et x={540} y={1220} t="SURCO = FILO" c={ROJO} s={48} />
</>);

const Dos = () => (<>
  <g transform="translate(0 -20)"><Reunion2 cx={540} cy={250} sep={560} r={100} /><Hilo d="M270 800 L270 300 Q270 290 330 290 L750 290 Q810 290 810 300 L810 800" w={26} /></g>
  <Tick x={950} y={300} ok k={1} /><Et x={540} y={620} t="BIEN · LOS DOS" c={VERDE} s={44} />
  <g transform="translate(0 600)">
    <ellipse cx={540} cy={280} rx={70} ry={34} fill={ACERO_S} stroke={T} strokeWidth={8} /><circle cx={540} cy={280} r={11} fill="#5B6672" stroke={T} strokeWidth={4} />
    <Hilo d="M400 560 L400 380 Q400 250 540 245 Q680 250 680 380 L680 560" w={30} />
    <Tick x={950} y={300} ok={false} k={1} /><Et x={540} y={610} t="MAL · POR UNA CHAPA SUELTA" c={ROJO} s={38} />
  </g>
</>);

const Mosq = () => (<>
  <MosquetonGrande x={300} y={440} s={1.9} rosca={1} />
  <Flecha d="M300 90 L300 190" c={VERDE} /><Flecha d="M300 830 L300 930" c={VERDE} />
  <Et x={300} y={1100} t="EJE MAYOR · 100 %" c={VERDE} s={36} />
  <MosquetonGrande x={810} y={440} s={1.9} rosca={1} rot={90} />
  <Flecha d="M500 450 L600 450" /><Flecha d="M1060 450 L1000 450" />
  <Et x={810} y={1100} t="EJE MENOR · ≈ 35 %" c={ROJO} s={36} />
  <Et x={540} y={1230} t="CERRADO Y BLOQUEADO" s={44} />
</>);

const Expres = () => (<>
  <g transform="translate(0 -20)">
    <circle cx={270} cy={150} r={40} fill="none" stroke={T} strokeWidth={28} /><circle cx={270} cy={150} r={40} fill="none" stroke={ACERO} strokeWidth={14} />
    <Cinta x1={270} y1={190} x2={270} y2={760} /><Yo x={270} y={850} />
    <Tick x={270} y={1010} ok={false} k={1} /><Et x={270} y={1120} t="CINTA EXPRÉS" c={ROJO} s={36} />
    <circle cx={810} cy={150} r={40} fill="none" stroke={T} strokeWidth={28} /><circle cx={810} cy={150} r={40} fill="none" stroke={ACERO} strokeWidth={14} />
    <MosquetonGrande x={810} y={290} s={0.8} rosca={1} /><Hilo d="M810 400 Q840 560 810 760" w={34} /><Yo x={810} y={850} />
    <Tick x={810} y={1010} ok k={1} /><Et x={810} y={1120} t="CUERDA CORTA" c={VERDE} s={36} />
  </g>
  <Et x={270} y={1225} t="2.ª CAÍDA: >27 kN" c={ROJO} s={32} /><Et x={810} y={1225} t="+ MOSQUETÓN DE ROSCA" c={VERDE} s={32} />
</>);

const Altura = () => (<>
  <Anilla x={460} y={250} r={90} w={34} />
  <g transform="translate(0 0)">{[0, 1, 2].map((i) => <g key={i} transform={`translate(${500 + i * 18} ${420 + i * 70}) rotate(${i % 2 ? -50 : 60})`}><ellipse rx={30} ry={15} fill="none" stroke={T} strokeWidth={20} /><ellipse rx={30} ry={15} fill="none" stroke={ACERO} strokeWidth={8} /></g>)}</g>
  <Anilla x={560} y={760} r={70} w={30} />
  <Hilo d="M200 1240 L200 560 Q200 190 420 190 L520 190" w={28} />
  <Et x={820} y={250} t="CARGA" c={VERDE} s={44} /><Et x={830} y={760} t="RESPALDO" s={44} />
  <MosquetonGrande x={560} y={1010} s={0.9} rosca={0} /><Tick x={800} y={1030} ok={false} k={1} />
  <Et x={640} y={1230} t="¿ABIERTO? CLIPA LAS DOS" c={ROJO} s={40} />
</>);

const Maillon = () => (<>
  <ellipse cx={540} cy={150} rx={56} ry={30} fill={ACERO_S} stroke={T} strokeWidth={8} /><circle cx={540} cy={150} r={10} fill="#5B6672" stroke={T} strokeWidth={4} />
  <ellipse cx={540} cy={330} rx={90} ry={150} fill="none" stroke={T} strokeWidth={60} /><ellipse cx={540} cy={330} rx={90} ry={150} fill="none" stroke="#B8C0C8" strokeWidth={42} />
  <rect x={603} y={290} width={52} height={96} rx={14} fill="#8A96A3" stroke={T} strokeWidth={8} />
  <Hilo d="M360 1180 Q360 700 470 520 L540 510 Q640 600 700 1180" w={32} />
  <Et x={540} y={900} t="MAILLON DE ACERO" c={VERDE} s={50} /><Tick x={900} y={330} ok k={1} />
  <Et x={540} y={1250} t="NO ALUMINIO · MEJOR EN DOS" s={40} />
</>);

const Top = () => {
  const lx = 260, rx = 820, ry = 270, bx = 540, by = 840;
  return (<>
    <Reunion2 cx={540} cy={ry} sep={560} r={110} />
    {[lx, rx].map((x) => <g key={x}><Cinta x1={x} y1={ry + 160} x2={bx} y2={by - 40} /><MosquetonGrande x={x} y={ry + 150} s={0.5} rosca={1} /></g>)}
    <MosquetonGrande x={bx} y={by} s={0.8} rosca={1} />
    <Hilo d={`M470 1300 Q480 1030 ${bx - 20} ${by - 10} Q${bx} ${by - 40} ${bx + 20} ${by - 10} Q600 1030 610 1300`} />
    <Et x={540} y={1180} t="LA REUNIÓN NO TOCA LA CUERDA" c={VERDE} s={34} />
    <Et x={250} y={670} t="TUS CINTAS" s={40} />
  </>);
};


const Mar = () => (<>
  <path d="M0 1010 Q135 960 270 1010 T540 1010 T810 1010 T1080 1010 L1080 1300 L0 1300Z" fill="#9CC7D9" /><path d="M0 1090 Q135 1040 270 1090 T540 1090 T810 1090 T1080 1090 L1080 1300 L0 1300Z" fill="#7DB4CB" />
  <g transform="translate(540 430) scale(1.9)"><Anilla x={0} y={0} r={120} mal={1} /></g>
  <g stroke={T} strokeWidth={8} strokeLinecap="round" fill="none"><path d="M470 660 l20 40 l-14 26 l22 36" /><path d="M640 640 l-16 34 l18 22" /></g>
  <Et x={540} y={920} t="ACERO CERCA DEL MAR" c={ROJO} s={46} /><Et x={540} y={1190} t="PUEDE FALLAR CON POCA CARGA" c={T} s={38} />
</>);

const Antes = () => (<>
  <MosquetonGrande x={540} y={200} s={1.2} rosca={1} />
  <Hilo d="M470 300 Q400 700 440 960 Q470 1040 540 1040" w={32} /><Hilo d="M610 300 Q680 600 660 800" w={32} />
  <g transform="translate(540 1030)"><circle r={58} fill={CUERDA} stroke={T} strokeWidth={10} /><circle r={30} fill="none" stroke={T} strokeWidth={10} /><path d="M-56 0 A56 56 0 0 1 0 -56" stroke="#fff" strokeWidth={8} fill="none" opacity={0.6} /></g>
  <Et x={540} y={1180} t="NUDO EN EL EXTREMO" c={VERDE} s={48} />
  <g transform="translate(850 520)"><rect x={-150} y={-70} width={300} height={140} rx={40} fill="#fff" stroke={T} strokeWidth={8} /><text textAnchor="middle" y={22} fontFamily={F} fontWeight={900} fontSize={60} fill={T}>¡TOMO!</text></g>
  <g transform="translate(240 760)"><rect x={-170} y={-70} width={340} height={140} rx={40} fill="#fff" stroke={T} strokeWidth={8} /><text textAnchor="middle" y={22} fontFamily={F} fontWeight={900} fontSize={52} fill={T}>¡BAJA YA!</text></g>
</>);

const Portada = () => (<>
  <Hilo d="M200 1180 L200 360 Q200 190 330 170 L760 170 Q900 190 900 360 L900 1180" w={36} />
  <Reunion2 cx={540} cy={330} sep={620} r={140} />
  <g transform="translate(0 700)">
    {[[200, 0], [540, 1], [880, 2]].map(([x, i]) => <g key={i}><circle cx={x} cy={250} r={170} fill="#fff" stroke={T} strokeWidth={8} opacity={0.9} />
      {i === 0 && <Cuerno x={x + 30} y={130} s={0.55} />}
      {i === 1 && <MosquetonGrande x={x} y={240} s={0.75} rosca={1} />}
      {i === 2 && <g transform={`translate(${x} 260) scale(0.8)`}><Anilla x={0} y={0} r={110} mal={1} chapa={false} /></g>}</g>)}
    <Tick x={200} y={470} ok k={1} s={0.9} /><Tick x={540} y={470} ok k={1} s={0.9} /><Tick x={880} y={470} ok={false} k={1} s={0.9} />
  </g>
</>);

const D: Record<string, React.FC> = { abierta: Abierta, nunca: Nunca, cerrada: Cerrada, estado: Estado, dos: Dos, mosq: Mosq, expres: Expres, mar: Mar, antes: Antes, portada: Portada, altura: Altura, maillon: Maillon, top: Top };
export const GuiaDib: React.FC<{ id: string }> = ({ id }) => {
  const C = D[id] ?? Abierta;
  return <svg viewBox="0 0 1080 1300" width={1080} height={1300}><Fondo tono={id === "expres" || id === "nunca" ? "#F6DAD4" : id === "mar" ? "#DCEAF0" : "#E9E2D0"} /><C /></svg>;
};
