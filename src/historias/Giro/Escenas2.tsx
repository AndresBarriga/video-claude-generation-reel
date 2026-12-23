// E127 · bloque 2: gastón (con las puertas del ascensor), la regla y el cierre.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { Mano3D } from "../../piezas/mano3d/Mano3D";
import { fuenteTitulo } from "../../tema";
import { CAM_GIRO, Fila, Fuerza, Gira, L, Llave, Medidor, Muro, ORO, Roco, TINTA, V_BAJA, VERDE, acerca, golpe, mezclaP, mezclaV, rebote, sv, tornillo, tramo } from "./comun";
import { CAM_F0, tembl } from "./Escenas1";
import { Espalda, POSTURAS, type Postura } from "./Espalda";
import { PresaChica, PresaR } from "./Hoja";

const AZ3: [number, number][] = [[225, 911], [570, 1340], [176, 1220]];
const GAS_MAL: Postura = { ...POSTURAS.gaston, cadera: { x: 452, y: 1086 }, incl: 0, codoDP: { x: 560, y: 868 } };
/** Media pantalla con una mano 3D. */
const Media: React.FC<{ izq: boolean; k: number; t: string; children: React.ReactNode }> = ({ izq, k, t, children }) => (
  <div style={{ position: "absolute", left: izq ? 0 : 544, top: 0, width: 536, height: 1920, overflow: "hidden", transform: `translateX(${(izq ? -1 : 1) * 560 * (1 - k)}px)` }}>
    <div style={{ position: "absolute", left: -272, top: 0, width: 1080, height: 1920 }}>{children}</div>
    <div style={{ position: "absolute", top: 1390, width: "100%", textAlign: "center" }}><span style={{ fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 62, color: "#fff", background: "rgba(5,11,20,.86)", padding: "10px 30px", borderRadius: 24 }}>{t}</span></div>
  </div>);

/** Quien monta las vías, esperando dentro del ascensor con la llave. */
const Culpable: React.FC<{ f: number }> = ({ f }) => (
  <g transform={`translate(540 ${840 + 5 * Math.sin(f / 5)})`} strokeLinecap="round" strokeLinejoin="round">
    <path d="M-120 800 V150 Q-120 60 -40 56 H40 Q120 60 120 150 V800 Z" fill="#3E7C8C" /><path d="M60 58 Q120 70 120 150 V800 H70 Q92 260 60 58 Z" fill="#275463" /><rect x={-24} y={10} width={48} height={64} rx={20} fill="#B97A52" />
    <circle cy={-46} r={88} fill="#C98B62" /><path d="M44 30 A88 88 0 0 0 84 -20 Q60 14 14 24 Z" fill="#A76D48" opacity={0.7} />
    <path d="M-90 -58 Q-84 -146 0 -146 Q84 -146 90 -58 Z" fill="#F2C230" /><path d="M-90 -62 H128 Q132 -44 110 -44 H-90 Z" fill="#C99712" />
    <ellipse cx={-30} cy={-24} rx={9} ry={11} fill={TINTA} /><ellipse cx={34} cy={-24} rx={9} ry={11} fill={TINTA} /><path d="M-34 8 Q2 44 40 6 Q4 20 -34 8 Z" fill="#fff" stroke={TINTA} strokeWidth={5} /><path d="M-46 -48 l26 6 M52 -50 l-28 8" stroke={TINTA} strokeWidth={8} />
    <path d="M96 150 Q150 190 128 70" stroke="#3E7C8C" strokeWidth={56} fill="none" /><g transform={`translate(124 30) rotate(${10 * Math.sin(f / 4)})`}><path d="M0 0 V-120 H-46" stroke={TINTA} strokeWidth={34} fill="none" /><path d="M0 0 V-120 H-46" stroke="#C9D2DC" strokeWidth={20} fill="none" /><circle r={34} fill="#C98B62" /></g>
    <text y={250} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={54} fill="#fff">STAFF</text>
  </g>);
/** Ella, de espaldas, abriendo las puertas con el gesto del gastón. k 0–1: cuánto se abren. */
const Ascensor: React.FC<{ f: number; k: number }> = ({ f, k }) => {
  const a = 34 + 150 * k, p: Postura = { cadera: { x: 540, y: 1300 }, incl: 0, manoD: { x: 540 + a, y: 1050 }, manoI: { x: 540 - a, y: 1050 }, dirD: 180, dirI: 0, codoDP: { x: 540 + a + 116, y: 1118 }, codoI: -1, pieD: { x: 640, y: 1620 }, pieI: { x: 440, y: 1620 }, mira: 1 };
  const ei = { x: 540 - a - 116, y: 1118 };
  return <svg width={1080} height={1920} viewBox="40 40 1000 1778" style={{ position: "absolute", inset: 0 }}>
    <rect y={-60} width={1080} height={2000} fill="#6E7F95" />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${i * 216} -60 V1640`} stroke="#5E6E82" strokeWidth={6} />)}<rect y={1640} width={1080} height={400} fill="#3F4A5A" /><path d="M0 1640 H1080" stroke={TINTA} strokeWidth={8} />
    <rect x={196} y={600} width={688} height={1040} fill={TINTA} /><rect x={218} y={622} width={644} height={1018} fill="#FBE9BF" /><path d="M218 1560 H862 V1640 H218 Z" fill="#B98F4E" /><path d="M300 622 V1560 M780 622 V1560" stroke="#E6CC92" strokeWidth={6} />
    <clipPath id="hueco"><rect x={218} y={622} width={644} height={1018} /></clipPath>
    <g clipPath="url(#hueco)"><Culpable f={f} />
      {[-1, 1].map((s) => <g key={s} transform={`translate(${s * (a - 34)} 0)`}><rect x={s < 0 ? 210 : 540} y={616} width={330} height={1030} fill="#C3CCD6" stroke={TINTA} strokeWidth={8} /><rect x={s < 0 ? 500 : 546} y={620} width={34} height={1020} fill="#8993A1" /><path d={`M${s < 0 ? 280 : 640} 680 L${s < 0 ? 400 : 760} 1560`} stroke="#fff" strokeWidth={26} opacity={0.35} /></g>)}
    </g>
    <rect x={440} y={528} width={200} height={62} rx={14} fill={TINTA} /><text x={540} y={575} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={50} fill={ORO}>▲ 6b</text>
    <g><Espalda p={{ ...p, codoIP: ei }} gesto="esfuerzo" /></g>
    <Fuerza x={760} y={900} ang={0} k={tramo(f, 4, 12)} /><Fuerza x={320} y={900} ang={180} k={tramo(f, 4, 12)} />
  </svg>;
};

export const Gaston: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), w = (s: string, q: number) => pal(s) ?? Math.round(d * q);
  const fM = w("mano", 0.16), fP = w("pero", 0.33), fH = w("hacia", 0.42), fY = w("Ya", 0.5), fS = w("saca", 0.57), fE = w("empuja,", 0.68), fC = w("como", 0.72), fA = w("abrieras", 0.77), fL = w("gastón.", 0.96), fG = fL - 11;
  const fila = <Fila n={3} kn={tramo(f, fL - 2, fL + 5)} />;
  if (f < fM - 3) return <><Gira f={f} d={fM - 3} g0={-180} g1={-270} /><Fila n={f > (fM - 3) * 0.5 ? 3 : 2} /></>;
  if (f < fP - 1) { const k = sv(tramo(f, fM - 3, fM + 7)), z = CAM_GIRO; return <AbsoluteFill style={{ background: "#D8D2C4" }}>{f > fM + 5 && <div style={{ position: "absolute", left: 536, width: 8, height: 1920, background: TINTA }} />}<Media izq k={k} t="LATERAL"><Mano3D tipo="canto" de="lateral" giro={-90} cam={{ ...z, mira: [-0.42, 0.1, 0.5], pos: [0.8, 3.2, 13.4] }} /></Media><Media izq={false} k={k} t="¿Y ESTE?"><Mano3D tipo="canto" de="gaston" giro={90} cam={{ ...z, mira: [0.42, 0.1, 0.5], pos: [1.6, 3.2, 13.4] }} /></Media>{fila}</AbsoluteFill>; }
  if (f >= fC && f < fG - 1) return <><Ascensor f={f - fC} k={0.08 * tramo(f, fC, fA) + 0.92 * sv(tramo(f, fA - 2, fA + 20))} />{fila}</>;
  const tarde = f >= fG - 1, k = tarde ? 1 : sv(tramo(f, fS - 2, fE - 2)), p = mezclaP(GAS_MAL, POSTURAS.gaston, k);
  return <><Roco v={tarde ? { x: 40, y: 40, w: 880 } : mezclaV(V_BAJA, { x: 40, y: 40, w: 880 }, sv(tramo(f, fP, fE)))} p={p} gesto={k > 0.5 ? "esfuerzo" : "miedo"} giro={90} azules={AZ3} tiembla={0.9 * (1 - k)} brilla={tramo(f, fP, fP + 6) * (1 - tramo(f, fY - 4, fY))}>
    <Fuerza x={455} y={650} ang={180} c="#fff" k={tramo(f, fH - 2, fH + 8) * (1 - tramo(f, fY - 5, fY))} />
    {f >= fY - 1 && f < fS && <g><Fuerza x={735} y={690} ang={90} k={tramo(f, fY, fY + 6)} /><path d="M690 690 L780 840 M780 690 L690 840" stroke="#FF4D4F" strokeWidth={22} strokeLinecap="round" opacity={tramo(f, fY + 7, fY + 11)} /></g>}
    <Fuerza x={650} y={560} ang={0} k={tramo(f, fE - 2, fE + 7)} /><Fuerza x={330} y={1330} ang={180} c={VERDE} k={tramo(f, fE + 3, fE + 12)} />
  </Roco><Medidor v={0.3 - 0.12 * tramo(f, fP, fY) + 0.5 * k} />{fila}</>;
};

const CUATRO = [["agarra", 0, 90, 720, 640], ["lateral", -90, 180, 520, 570], ["invertido", 180, -90, 740, 830], ["gaston", 90, 0, 660, 540]] as const;
/** Las cuatro a la vez: mismo canto, cuatro direcciones. */
export const Regla: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fB = pal("busca") ?? Math.round(d * 0.75), fC = pal("canto.") ?? Math.round(d * 0.88), kB = tramo(f, fB - 2, fB + 6);
  return <AbsoluteFill style={{ background: TINTA }}>
    {CUATRO.map(([e, g, ang, x, y], i) => { const k = i === 0 ? rebote(0.35 + tramo(f, 0, 7)) : rebote(tramo(f, i * 5 - 2, i * 5 + 7)); return (
      <div key={e} style={{ position: "absolute", left: (i % 2) * 544, top: 540 + Math.floor(i / 2) * 612, width: 536, height: 604, overflow: "hidden", opacity: k > 0 ? 1 : 0, transform: `scale(${0.8 + 0.2 * k})` }}>
        <svg width={536} height={604} viewBox={`${L(e === "invertido" ? 130 : 160, 330, kB)} ${L(e === "invertido" ? 300 : 440, 463, kB)} ${L(760, 420, kB)} ${L(856, 473, kB)}`}>
          <Muro />{([[385, 806], [225, 911]] as const).slice(0, e === "agarra" ? 1 : 0).map(([a, b]) => <PresaR key={a} x={a} y={b} c="#2F7DE0" />)}
          <PresaChica x={540} y={700} giro={g} /><g opacity={1 - 0.75 * kB}><Espalda p={POSTURAS[e]} gesto={e === "agarra" ? "alivio" : "normal"} /></g>
          {kB > 0 && <g transform={`translate(540 700) rotate(${-g}) scale(1.12)`} opacity={kB}><path d="M-66 -12 H66" stroke="#fff" strokeWidth={24} strokeLinecap="round" opacity={0.65 + 0.35 * Math.sin((f - fC) / 2.5)} /><path d="M-58 -46 L-72 -72 M0 -50 V-80 M58 -46 L72 -72" stroke={ORO} strokeWidth={12} strokeLinecap="round" /></g>}
          {kB < 0.5 && <Fuerza x={x} y={y} ang={ang} k={tramo(f, 18 + i * 5, 26 + i * 5)} />}
        </svg></div>); })}
    <Fila n={4} />
  </AbsoluteFill>;
};

/** Cierre: la llave devuelve la presa al canto arriba y la mano vuelve a colgarse: mismo plano que el F0. Sin subtítulos: lo dice el rótulo. */
export const Cierre: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fin = d - 1, fT = pal("tira") ?? Math.round(d * 0.4), fA = pal("abajo.") ?? Math.round(d * 0.75), k = rebote(tramo(f, 2, 16)), g = 90 - 90 * k, h = sv(tramo(f, 12, 24)), cam = acerca(CAM_F0, 0.1 * (1 - sv(tramo(f, 0, fin)))), t = tornillo(g, cam), sale = 1 - tramo(f, fin - 6, fin);
  return <AbsoluteFill><AbsoluteFill style={{ transform: `translate(${golpe(f, 9, 6)}px,0)` }}><Mano3D tipo="canto" de="fuera" a="agarra" t={h} sin={f < 11} dy={-1.6 * (1 - h)} giro={g} giroMano={0} dx={f > 24 ? tembl(f - fin, 0.005).dx * tramo(f, 24, 30) : 0} cam={cam} /><Llave x={t.x} y={t.y} ang={-14 + 50 * (1 - k)} /></AbsoluteFill>
    <div style={{ position: "absolute", top: 232, left: 60, right: 60, textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800, lineHeight: 1.14, letterSpacing: "0.015em", wordSpacing: "0.08em", color: "#fff", WebkitTextStroke: `16px ${TINTA}`, paintOrder: "stroke fill", opacity: sale }}>
      {([["Mándaselo", 142, 0], ["a quien tira de todo", 88, fT - 12], ["hacia abajo", 104, fA - 12]] as const).map(([s, tam, ini]) => { const q = rebote(tramo(f, ini, ini + 9)); return <div key={s} style={{ fontSize: tam, opacity: Math.min(1, q * 2), transform: `scale(${0.8 + 0.2 * q})` }}>{s}</div>; })}
    </div></AbsoluteFill>;
};
