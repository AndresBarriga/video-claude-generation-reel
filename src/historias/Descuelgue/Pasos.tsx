// E85 · escenas 5-7. Los 3 pasos con contador 1/3 → 3/3:
// 1 sabe cuánto mide tu cuerda (prestada: pregunta; recortada: la etiqueta miente) · 2 la vía × 2 y la marca del centro · 3 nudo en el extremo.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Lupa, Persona, accEscalar, POSE } from "../../piezas/kit";
import { Svg, COL, F, pop, ROJO, NAR, T, GrigriCabo, Bajada, VL, IRENE, Grande, type P } from "./comun";
import { Madeja } from "./Causas";

const ci = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const PASOS = ["MIDE TU CUERDA", "MIDE LA VÍA", "NUDO EN EL EXTREMO"];
export const Contador3: React.FC<{ n: number; k: number }> = ({ n, k }) => {
  const e = pop(k);
  return e <= 0 ? null : (
    <div style={{ position: "absolute", top: 1450, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `scale(${e})` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, background: COL.crema, border: `7px solid ${T}`, borderRadius: 40, padding: "8px 26px" }}>
        {[1, 2, 3].map((i) => <div key={i} style={{ width: 34, height: 34, borderRadius: 17, border: `5px solid ${T}`, background: i < n ? COL.verde : i === n ? COL.amarillo : "#fff" }} />)}
        <div style={{ fontFamily: F, fontWeight: 900, fontSize: 52, color: T, marginLeft: 8, whiteSpace: "nowrap" }}>{n}/3 · {PASOS[n - 1]}</div>
      </div>
    </div>
  );
};
const Lamina: React.FC = () => <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 45%, #FFFFFF 0%, #DCE7F2 80%)" }} />;
const Bocadillo: React.FC<{ x: number; y: number; t: string; k: number; fondo?: string }> = ({ x, y, t, k, fondo = "#fff" }) => (
  <g transform={`translate(${x} ${y}) scale(${pop(k)})`}><rect x={-200} y={-60} width={400} height={110} rx={50} fill={fondo} stroke={T} strokeWidth={7} /><text y={18} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={50} fill={T}>{t}</text></g>
);

export const DUno: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fP = pal("pregunta.") ?? Math.round(d * 0.4), fC = pal("cortado,") ?? Math.round(d * 0.7);
  const cinta = f >= fC + 6, fL = pal("longitud") ?? 10, u = interpolate(f, [fL, fL + 30], [0, 1], ci), w = 620 * u;
  return (
    <>
      <Lamina />
      <Svg>
        <Madeja x={500} y={720} s={1.1} mueve={3 * Math.sin(f / 7)} tag="70 m" tachado={cinta} />
        {u > 0 && <g>
          <rect x={150} y={1290} width={w} height={56} fill={COL.amarillo} stroke={T} strokeWidth={6} />
          {Array.from({ length: Math.floor(w / 40) }).map((_, i) => <path key={i} d={`M${170 + i * 40} 1292 v${i % 5 ? 16 : 30}`} stroke={T} strokeWidth={4} />)}
          <rect x={90} y={1270} width={90} height={96} rx={18} fill="#2B3039" stroke={T} strokeWidth={6} />
          <g transform={`translate(${150 + w} 1318)`}><rect x={-6} y={-70} width={210} height={74} rx={18} fill={cinta ? COL.verde : "#fff"} stroke={T} strokeWidth={6} /><text x={99} y={-18} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={50} fill={cinta ? "#fff" : T}>{Math.round(64 * u)} m{cinta ? " ✓" : ""}</text></g>
        </g>}
        {f < fC + 4 && <Bocadillo x={290} y={1170} t="¿Cuánto mide?" k={f - fP + 2} />}
        {f < fC + 4 && <Bocadillo x={790} y={1170} t="Pues…" k={f - fP - 12} fondo={COL.amarillo} />}
      </Svg>
      <Contador3 n={1} k={f} />
    </>
  );
};

export const DDos: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fD = pal("doble.") ?? Math.round(d * 0.25), fM = pal("marca") ?? Math.round(d * 0.45), fL = pal("llega.") ?? Math.round(d * 0.85);
  const parte2 = f >= fM - 6;
  if (!parte2) {
    const v = interpolate(f, [fD - 8, fD + 8], [0, 1], ci);
    return (
      <>
        <Lamina />
        <Svg>
          <rect x={120} y={480} width={160} height={900} rx={20} fill="#B9AFA2" stroke={T} strokeWidth={8} />
          <path d="M200 1380 L200 500" stroke={ROJO} strokeWidth={10} strokeDasharray="22 14" />
          <text x={200} y={440} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={56} fill={T}>VÍA 32 m</text>
          {(() => { const L = 2 * 880 + 120, u = interpolate(f, [2, fD + 6], [0.05, 1], ci); return <g><path d="M300 1380 L300 520 Q300 470 350 470 Q400 470 400 520 L400 1380" stroke={T} strokeWidth={30} fill="none" strokeDasharray={`${u * L} ${L}`} strokeLinecap="round" /><path d="M300 1380 L300 520 Q300 470 350 470 Q400 470 400 520 L400 1380" stroke={NAR} strokeWidth={18} fill="none" strokeDasharray={`${u * L} ${L}`} strokeLinecap="round" /><circle cx={350} cy={470} r={22} fill="none" stroke={T} strokeWidth={10} /></g>; })()}
          <g transform={`translate(640 640) scale(${pop(f - 2)})`}><text textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={60} fill={T}>sube 32 · baja 32</text></g>
          <g transform={`translate(640 900) scale(${pop(f - fD + 6)})`}>
            <text textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={110} fill={T}>× 2</text>
            <text y={150} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={110} fill="#3D7BE0">= {Math.round(32 + 32 * v)} m</text>
            <text y={240} textAnchor="middle" fontFamily="Figtree" fontWeight={700} fontSize={44} fill="#5A6478">de cuerda para bajarte</text>
          </g>
        </Svg>
        <Contador3 n={2} k={f} />
      </>
    );
  }
  // marca del centro: Irene aún sube (13 m de 16) y la marca negra pasa por el grigri → NO LLEGA
  const k = f - (fM - 6), a = accEscalar(VL, VL.aM(13.2), VL.aM(13.8), (k % 40) / 40), marca = interpolate(k, [4, 24], [260, -260], ci);
  return (
    <>
      <Bajada cx={560} cy={VL.aM(13.5) + 200} z={1.15} p={a.p} ang={a.ang ?? POSE.agarre} cara="esfuerzo" escalando aseg={{ hacia: VL.mos(0) }} />
      <Lupa x={330} y={1180} r={230} fondo="#DDE7F1" k={k / 6}>
        <g transform="scale(0.6)"><GrigriCabo cabo={320} corre={k * 30} marca={marca} /></g>
      </Lupa>
      <Grande t="MARCA DEL CENTRO" top={890} k={k - 2} tam={40} fondo="#1B1F26" color="#fff" />
      <Grande t="NO LLEGA" top={1320} k={f - fL + 4} tam={78} fondo={ROJO} color="#fff" />
      <Contador3 n={2} k={20} />
      {void Persona}{void IRENE}
    </>
  );
};

export const DTres: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fN = pal("nudo") ?? 8, fA = (pal("así,") ?? Math.round(d * 0.45)) - 4;
  const cabo = interpolate(f, [fN, fN + 22], [380, 70], ci), para = f >= fN + 22;
  if (f < fA) return (
    <>
      <Lamina />
      <Svg><g transform={`translate(540 ${900 + (para && f < fN + 30 ? Math.sin((f - fN - 22) * 2.5) * 8 : 0)}) scale(1.15)`}><GrigriCabo cabo={cabo} corre={f * 30} nudoFin /></g></Svg>
      {para && <Grande t="EL NUDO TE PARA ✓" top={1220} k={f - fN - 22} tam={70} fondo={COL.verde} color="#fff" />}
      <Contador3 n={3} k={f} />
    </>
  );
  // así / sin nudo: los dos aparatos a la vez; el de la izquierda deja escapar el extremo, el de la derecha lo para
  const k = f - fA, c = 300 - ((k * 9) % 420);
  return (
    <>
      <Lamina />
      <Svg>
        <g transform="translate(290 860) scale(0.72)"><GrigriCabo cabo={c} corre={k * 30} /></g>
        <g transform="translate(790 860) scale(0.72)"><GrigriCabo cabo={Math.max(70, c)} corre={c > 70 ? k * 30 : 0} nudoFin /></g>
        <path d="M540 520 L540 1260" stroke={T} strokeWidth={6} strokeDasharray="18 14" opacity={0.4} />
      </Svg>
      <div style={{ position: "absolute", top: 1180, left: 0, width: 540 }}><Grande t="✗ SIN NUDO" top={0} k={k} tam={54} fondo={ROJO} color="#fff" /></div>
      <div style={{ position: "absolute", top: 1180, left: 540, right: 0 }}><Grande t="✓ CON NUDO" top={0} k={k - 3} tam={54} fondo={COL.verde} color="#fff" /></div>
      <Contador3 n={3} k={20} />
    </>
  );
};
