// E117 · lugares: Yosemite con El Capitán (promesa y los García Gallego con las vías La Nariz y Salathé), los mallos de
// Riglos (Firé), la tienda de 1983 (265 pares → 0 en 2 horas) y el mapa Villena → Yosemite (cierre).
import React from "react";
import { interpolate, random, useCurrentFrame } from "remotion";
import { Cielo, Pino, PH } from "../Honnold/comun";
import { Tienda, SUELO_T } from "../Gatos/Tienda";
import { Persona, POSE } from "../../piezas/kit";
import { ElCapCapas } from "./Capitan";
import { Placa, ARISTA, ROT } from "./Gancho";
import { Zapato } from "./Zapato";
import { Svg, Cartel, Sello, Anio, B, F, cl, c01, pop, type P } from "./comun";

/** El Capitán desde el prado: proa (La Nariz) en el centro, cara suroeste iluminada a la izquierda (Salathé), cara
 * sureste en sombra a la derecha con la mancha oscura de diorita, cumbre redondeada, pinos y el río Merced. */
const ElCap: React.FC<{ vias?: number; nariz?: number; sala?: number }> = ({ vias = 0, nariz = 0, sala = 0 }) => {
  const prow = "M600 1480 Q585 1100 592 820 Q598 560 560 380";
  return (
    <g>
      <Cielo />
      {[[160, 300, 160], [860, 230, 190]].map(([x, y, w], i) => <g key={i} opacity={0.8}><ellipse cx={x} cy={y} rx={w} ry={30} fill="#fff" /><ellipse cx={x + w * 0.35} cy={y - 20} rx={w * 0.5} ry={28} fill="#fff" /></g>)}
      <path d="M-80 900 Q20 760 120 700 Q300 520 470 420 Q520 380 560 380 L600 1480 L-80 1480 Z" fill="#E9E4D8" />
      <path d="M560 380 Q640 360 720 400 Q900 480 1040 640 Q1120 740 1180 800 L1180 1480 L600 1480 Q585 1100 592 820 Q598 560 560 380 Z" fill="#B5AD9E" />
      <path d="M560 380 Q600 350 660 362 Q620 372 590 400 Z" fill="#F4F0E6" />
      <path d="M760 760 Q820 700 900 720 Q980 760 1000 860 Q960 980 880 1000 Q820 960 800 900 Q740 860 760 760 Z" fill="#4E4A44" opacity={0.75} />
      <path d="M840 800 Q880 790 920 820 Q900 880 860 870 Z" fill="#6B665D" opacity={0.8} />
      {Array.from({ length: 10 }).map((_, i) => { const x = 60 + i * 52 + random(`ec${i}`) * 20; return <path key={i} d={`M${x} ${600 + i * 18 + random(`ey${i}`) * 80} Q${x + 10 + random(`eq${i}`) * 30} 1050 ${x + 20} 1470`} stroke="#B8B1A2" strokeWidth={3 + random(`ew${i}`) * 3} fill="none" opacity={0.7} />; })}
      {Array.from({ length: 8 }).map((_, i) => { const x = 640 + i * 66 + random(`ed${i}`) * 20; return <path key={i} d={`M${x} ${440 + i * 30} Q${x - 10} 1000 ${x + 6} 1470`} stroke="#8F877A" strokeWidth={3 + random(`ex${i}`) * 3} fill="none" opacity={0.7} />; })}
      <path d={prow} stroke="#6F685C" strokeWidth={6} fill="none" opacity={0.8} />
      <path d="M300 900 q40 -10 70 10 q-20 30 -60 30 Z M420 700 q30 -10 60 6 q-10 24 -50 22 Z" fill="#CFC8B9" opacity={0.8} />
      {nariz > 0 && <path d="M604 1470 Q590 1100 596 820 Q602 560 566 392" stroke={B.ambar} strokeWidth={14} strokeDasharray="30 18" fill="none" strokeLinecap="round" opacity={vias} pathLength={1} strokeDashoffset={0} style={{ strokeDasharray: `${nariz} 1` } as any} />}
      {sala > 0 && <path d="M330 1470 Q360 1150 400 900 Q440 650 540 420" stroke={B.verde} strokeWidth={14} fill="none" strokeLinecap="round" opacity={vias} pathLength={1} style={{ strokeDasharray: `${sala} 1` } as any} />}
      {nariz > 0.5 && <g transform="translate(598 900) scale(0.22)" opacity={vias}><Persona p={{ x: 0, y: 0 }} ang={POSE.agarre} /></g>}
      {sala > 0.5 && <g transform="translate(402 880) scale(0.22)" opacity={vias}><Persona p={{ x: 0, y: 0 }} ang={POSE.agarreMira} /></g>}
      <rect x={-100} y={1470} width={1300} height={600} fill={PH.prado} />
      <path d="M-100 1610 Q300 1570 600 1630 T1200 1610 L1200 1700 Q700 1670 300 1730 T-100 1710 Z" fill="#6FA3C7" opacity={0.85} />
      {Array.from({ length: 34 }).map((_, i) => <Pino key={i} x={-40 + i * 36 + random(`pp${i}`) * 18} y={1490 + random(`pq${i}`) * 34} s={1.1 + random(`ps${i}`) * 0.6} />)}
    </g>
  );
};
export const Promesa: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fA = pal("agotaban") ?? 20, fD = pal("dos") ?? 30, z = interpolate(f, [0, d], [1, 1.12], cl);
  const h = interpolate(f, [fD - 4, fD + 22], [0, 2], cl);
  return (
    <>
      <Svg><ElCapCapas z={z * interpolate(f, [0, 14], [1.6, 1], { ...cl, easing: (t) => 1 - Math.pow(1 - t, 3) })} cx={540} cy={1000} f={f} />
        {f < 14 && <g opacity={1 - c01(f / 14)} transform={`translate(${ARISTA.x} ${ARISTA.y}) scale(${interpolate(f, [0, 14], [1, 0.12], cl)}) translate(${-ARISTA.x} ${-ARISTA.y})`}>
          <Placa /><g transform={`translate(${ARISTA.x} ${ARISTA.y}) rotate(${ROT}) scale(1.2)`}><Zapato viejo={false} aplasta={1} halo={1} /></g>
        </g>}
        {pop(f - fD + 6) > 0 && <g transform={`translate(800 1240) scale(${pop(f - fD + 6)})`}>
          <circle r={130} fill={B.papel} stroke={B.tinta} strokeWidth={12} />
          <path d={`M0 0 A110 110 0 ${h > 1 ? 1 : 0} 1 ${110 * Math.sin((h / 2) * 2 * Math.PI * 0.999)} ${-110 * Math.cos((h / 2) * 2 * Math.PI * 0.999)}`} fill="none" />
          <path d="M0 0 L0 -96" stroke={B.tinta} strokeWidth={12} strokeLinecap="round" transform={`rotate(${h * 30})`} />
          <path d="M0 0 L0 -64" stroke={B.rojo} strokeWidth={14} strokeLinecap="round" transform={`rotate(${h * 360})`} /><circle r={14} fill={B.tinta} />
        </g>}
      </Svg>
      <Anio t="YOSEMITE · AÑOS 80" k={f + 4} color={B.ambar} />
      <Sello t={"AGOTADAS\nEN 2 HORAS"} x={400} y={1240} k={f - fA + 2} tam={78} />
      {f >= fD && <div style={{ position: "absolute", left: 540, top: 760, transform: `translate(-50%,-50%) scale(${pop(f - fD + 2)})`, fontFamily: F, fontWeight: 900, fontSize: 190, color: "#fff", WebkitTextStroke: `16px ${B.tinta}`, paintOrder: "stroke fill" }}>2 HORAS</div>}
    </>
  );
};
export const Gallego: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fE = pal("españoles,") ?? 20, fN = pal("Nariz") ?? 70, fS = pal("Salathé.") ?? 100;
  const z = interpolate(f, [0, d], [1.08, 1.2], cl);
  return (
    <>
      <Svg><g transform={`translate(540 960) scale(${z}) translate(-540 -960)`}><ElCap vias={1} nariz={c01((f - fN + 6) / 24)} sala={c01((f - fS + 6) / 24)} /></g></Svg>
      <Cartel t={"ESCALADORES ESPAÑOLES\nHNOS. GARCÍA GALLEGO"} x={540} y={720} k={f - fE + 4} fondo={B.papel} tam={50} />
      {f >= fN - 4 && <Cartel t="LA NARIZ · 1978" x={760} y={1120} k={f - fN + 4} fondo={B.ambar} tam={46} />}
      {f >= fS - 4 && <Cartel t="SALATHÉ · 1979" x={300} y={1300} k={f - fS + 4} fondo={B.verde} color="#fff" tam={46} />}
      <Anio t="PROTOTIPOS EN EL CAPITÁN" k={f + 4} color={B.ambar} />
    </>
  );
};
/** Riglos: mallos de conglomerado rojizo con cumbres redondeadas, panzas y techos, cantos rodados incrustados y chorreras;
 * buitres planeando. El Firé (derecha) se resalta en ámbar. */
const Mallo: React.FC<{ x: number; top: number; w: number; sem: string; borde?: string; bw?: number }> = ({ x, top, w, sem, borde = "#6E3A22", bw = 4 }) => {
  const n = 14, izq = Array.from({ length: n + 1 }, (_, i) => { const y = top + 90 + (i / n) * (1600 - top - 90); return `${x + 18 + Math.sin(i * 1.3 + sem.length) * 14 + random(`${sem}l${i}`) * 10} ${y}`; });
  const der = Array.from({ length: n + 1 }, (_, i) => { const y = 1600 - (i / n) * (1600 - top - 110); return `${x + w - 16 + Math.sin(i * 1.7 + 2) * 16 + random(`${sem}r${i}`) * 10} ${y}`; });
  const d = `M${izq[0]} Q${x + 10} ${top + 10} ${x + w * 0.45} ${top - 12} Q${x + w - 10} ${top} ${der[n]} L${der.join(" L")} L${izq.slice().reverse().join(" L")} Z`;
  return (
    <g>
      <path d={d} fill="url(#bo-ml)" stroke={borde} strokeWidth={bw} strokeLinejoin="round" />
      <path d={`M${x + w * 0.62} ${top + 40} Q${x + w * 0.9} ${top + 400} ${x + w * 0.78} 1600`} stroke="#7A3F24" strokeWidth={w * 0.28} opacity={0.22} fill="none" />
      {Array.from({ length: 34 }).map((_, j) => { const cx = x + 30 + random(`${sem}g${j}`) * (w - 60), cy = top + 60 + random(`${sem}h${j}`) * (1560 - top), r = 5 + random(`${sem}k${j}`) * 13; return <g key={j}><ellipse cx={cx} cy={cy} rx={r} ry={r * 0.8} fill="#B86F45" stroke="#6E3A22" strokeWidth={2} opacity={0.75} /><ellipse cx={cx - r * 0.3} cy={cy - r * 0.3} rx={r * 0.35} ry={r * 0.25} fill="#E8B58C" opacity={0.6} /></g>; })}
      {Array.from({ length: 3 }).map((_, j) => <path key={j} d={`M${x + 20 + j * w * 0.3} ${top + 300 + j * 260} q${w * 0.2} -30 ${w * 0.4} 0`} stroke="#5A2E1A" strokeWidth={8} opacity={0.35} fill="none" strokeLinecap="round" />)}
      {Array.from({ length: 4 }).map((_, j) => <path key={j} d={`M${x + 50 + j * (w / 4.2)} ${top + 80} q${-8 + random(`${sem}c${j}`) * 16} 600 ${4} 1400`} stroke="#3E2416" strokeWidth={10} opacity={0.18} fill="none" />)}
    </g>
  );
};
const Buitre: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-60 0 Q-30 -22 0 -4 Q30 -22 60 0 Q30 -8 0 6 Q-30 -8 -60 0 Z" fill="#2A2420" /><circle cx={0} cy={-2} r={5} fill="#E9DCC6" /></g>;
const Riglos: React.FC<{ luz: number; f: number }> = ({ luz, f }) => (
  <g>
    <defs><linearGradient id="bo-rg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4F8FD0" /><stop offset="0.8" stopColor="#F1D6B0" /></linearGradient>
      <linearGradient id="bo-ml" x1="0" x2="1"><stop offset="0" stopColor="#E09A64" /><stop offset="0.55" stopColor="#C2733F" /><stop offset="1" stopColor="#8E4A2C" /></linearGradient></defs>
    <rect width={1080} height={1920} fill="url(#bo-rg)" />
    <path d="M-20 1100 Q200 1000 420 1060 T1100 1000 V1700 H-20 Z" fill="#B7A27E" opacity={0.6} />
    <Mallo x={-30} top={700} w={240} sem="a" />
    <Mallo x={200} top={520} w={300} sem="b" />
    <Mallo x={610} top={420} w={360} sem="c" borde={luz > 0 ? B.ambar : "#6E3A22"} bw={4 + 10 * luz} />
    <Mallo x={460} top={820} w={190} sem="d" />
    <path d="M-20 1560 Q300 1500 540 1560 T1100 1540 V1920 H-20 Z" fill="#7C8A4A" />
    {Array.from({ length: 20 }).map((_, i) => <ellipse key={i} cx={i * 58 + random(`ar${i}`) * 30} cy={1570 + random(`as${i}`) * 40} rx={30} ry={16} fill="#5F6E38" />)}
    <Buitre x={180 + Math.sin(f / 30) * 40} y={330} s={1.1} /><Buitre x={520 + Math.cos(f / 26) * 50} y={260} s={0.8} /><Buitre x={920 + Math.sin(f / 24) * 30} y={360} s={0.9} />
  </g>
);
export const Fire: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), fF = pal("Firé,") ?? 6, fR = pal("Riglos.") ?? 40, fN = pal("fire") ?? 80;
  return (
    <>
      <Svg><Riglos luz={c01((f - fR + 4) / 8)} f={f} /></Svg>
      <Cartel t="FIRÉ" x={540} y={620} k={f - fF + 4} fondo={B.papel} tam={130} />
      {f >= fR - 4 && <Cartel t="MALLO FIRÉ · RIGLOS (HUESCA)" x={760} y={1700} k={f - fR + 4} fondo={B.ambar} tam={40} />}
      {f >= fN - 6 && <div style={{ position: "absolute", left: 540, top: 860, transform: `translate(-50%,-50%) scale(${pop(f - fN + 6)})`, fontFamily: F, fontWeight: 900, fontSize: 110, color: B.rojo, textDecoration: "line-through", textDecorationThickness: 14, background: "rgba(255,255,255,.92)", border: `6px solid ${B.tinta}`, borderRadius: 14, padding: "0 30px 10px", whiteSpace: "nowrap" }}>«FIRE»</div>}
    </>
  );
};
export const Bachar: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fD = pal("doscientos") ?? 50, fT = pal("tienda…") ?? 90, fH = pal("horas.") ?? 130;
  const pares = Math.round(interpolate(f, [fT, fH], [265, 0], cl)), horas = interpolate(f, [fT, fH], [0, 2], cl), z = interpolate(f, [0, d], [0.92, 1.02], cl);
  return (
    <>
      <Svg><g transform={`translate(540 980) scale(${z}) translate(-540 -${SUELO_T - 600})`}><Tienda caja={false} /></g></Svg>
      <Cartel t="YOSEMITE · 1983" x={540} y={1440} k={f + 4} fondo={B.ambar} tam={52} />
      <Cartel t="JOHN BACHAR LAS PRUEBA" x={540} y={720} k={f + 2} fondo={B.papel} tam={50} />
      {f >= fD - 4 && <div style={{ position: "absolute", left: 540, top: 1000, transform: `translate(-50%,-50%) scale(${pop(f - fD + 4)})`, fontFamily: F, fontWeight: 900, fontSize: 150, lineHeight: 1, color: pares === 0 ? B.rojo : B.tinta, background: B.papel, border: `8px solid ${B.tinta}`, borderRadius: 18, padding: "10px 34px 20px", textAlign: "center", fontVariantNumeric: "tabular-nums" }}>{pares}<div style={{ fontSize: 46 }}>PARES</div></div>}
      {f >= fT && <Cartel t={`⏱ ${horas.toFixed(1).replace(".", ",")} h`} x={540} y={1260} k={f - fT + 2} fondo={B.ambar} tam={64} />}
      {f >= fH && <Sello t="AGOTADO" x={540} y={1000} k={f - fH + 2} tam={120} />}
    </>
  );
};
/** Cierre: el Firé en primer plano sobre fondo oscuro sale disparado hacia arriba; la cámara lo sigue y, al alejarse,
 * aparece el Atlántico: la línea se dibuja de Villena a Yosemite con el pie de gato viajando y aterriza (bote) en Yosemite. */
export const Cta: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fM = pal("Mándaselo") ?? 4, fA = pal("ahí.") ?? 60;
  const sube = c01(f / 12), mapa = c01((f - 8) / 10), t = interpolate(f, [12, d * 0.65], [0, 1], { ...cl, easing: (u) => u * u * (3 - 2 * u) });
  const V = { x: 860, y: 1080 }, Y = { x: 200, y: 1000 }, C = { x: 530, y: 600 }, q = (u: number) => ({ x: (1 - u) * (1 - u) * V.x + 2 * u * (1 - u) * C.x + u * u * Y.x, y: (1 - u) * (1 - u) * V.y + 2 * u * (1 - u) * C.y + u * u * Y.y });
  const p = q(t), bote = t >= 1 ? Math.abs(Math.sin((f - d * 0.65) * 0.35)) * 30 * Math.exp(-(f - d * 0.65) / 12) : 0;
  return (
    <>
      <Svg>
        <rect width={1080} height={1920} fill="#2F6E9E" opacity={mapa} />
        {mapa > 0 && <g opacity={mapa} transform={`translate(540 960) scale(${interpolate(mapa, [0, 1], [1.4, 1])}) translate(-540 -960)`}>
          {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-50 + (i % 4) * 300} ${720 + Math.floor(i / 4) * 300} q40 -14 80 0 t80 0`} stroke="#fff" strokeOpacity={0.2} strokeWidth={5} fill="none" />)}
          <path d="M790 960 L860 930 L960 940 L1050 958 L1066 1000 L1030 1040 L1004 1100 L962 1150 L900 1160 L840 1184 L800 1150 L792 1100 L770 1040 L796 992 Z" fill="#D9C38E" stroke={B.tinta} strokeWidth={6} strokeLinejoin="round" /><path d="M820 1060 l30 -40 l30 40 M900 1010 l24 -30 l24 30" stroke="#A88E5E" strokeWidth={6} fill="none" />
          <path d="M-20 800 L70 812 L120 860 L150 930 L196 996 L232 1060 L282 1130 L318 1210 L300 1320 L-20 1320 Z" fill="#B9C58A" stroke={B.tinta} strokeWidth={6} strokeLinejoin="round" />{[[150, 1060], [196, 1100], [110, 1000]].map(([x, y], i) => <path key={i} d={`M${x - 34} ${y} l34 -46 l34 46 Z`} fill="#8C9A62" stroke={B.tinta} strokeWidth={4} strokeLinejoin="round" />)}
          <path d={`M${V.x} ${V.y} Q${C.x} ${C.y} ${Y.x} ${Y.y}`} pathLength={1} stroke="#fff" strokeWidth={10} strokeDasharray={`${t} 1`} fill="none" strokeLinecap="round" />
          {[V, Y].map((c, i) => <g key={i}><circle cx={c.x} cy={c.y} r={24} fill={i ? B.ambar : B.verde} stroke={B.tinta} strokeWidth={6} /><circle cx={c.x} cy={c.y} r={8} fill={B.tinta} /></g>)}
          {f >= 12 && <g transform={`translate(${p.x} ${p.y - 40 - bote}) rotate(${-25 + t * 50}) scale(0.42)`}><Zapato viejo={false} pierna={false} /></g>}
        </g>}
        {f < 14 && <g transform={`translate(540 ${1100 - sube * sube * 1400}) rotate(${-10 - sube * 30}) scale(1.3)`}><rect x={-1000} y={-1400} width={2000} height={3000} fill="#141A24" opacity={1 - mapa} /><g transform="translate(280 0)"><Zapato viejo={false} pierna={false} /></g></g>}
      </Svg>
      {mapa >= 1 && <><Cartel t="VILLENA" x={880} y={1250} k={f - 14} fondo={B.verde} color="#fff" tam={44} /><Cartel t="YOSEMITE" x={210} y={1380} k={f - 18} fondo={B.ambar} tam={44} /></>}
      <Cartel t="MÁNDASELO ➤" x={540} y={560} k={f - fM + 2} fondo={B.papel} tam={76} />
      {f >= fA - 10 && <Cartel t={"SUS PIES DE GATO\nTAMBIÉN VIENEN DE AHÍ"} x={540} y={1560} k={f - fA + 10} fondo={B.papel} tam={46} />}
    </>
  );
};
