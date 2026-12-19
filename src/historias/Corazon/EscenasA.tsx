// E118 · problema: gancho (F0), promesa, estudio (46 % / 9 %), «con miedo escalas peor».
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { golpe } from "../../piezas/kit";
import { type P, Pantalla, Ecg, Corazon, Titular, Rotulo, Numero, Candado, Persona, useRitmo, useT, tramo, sv, cl01, ROJO, VERDE, AMBAR, PICTO } from "./comun";

const Etq: React.FC<{ texto: string; top: number; color: string; k?: number }> = ({ texto, top, color, k = 1 }) => <div style={{ position: "absolute", left: 250, top, fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 50, color, opacity: k }}>{texto}</div>;

/** F0 (y cierre): el gemelo vivo. Arriba TOP ROPE (verde, tranquilo); abajo DE PRIMERO (rojo, un pico con su cinta en cada chapa). */
export const PlanoF0: React.FC<{ t: number; capa: P["capa"]; titulo?: number; op?: number; luzV?: number; luzR?: number }> = ({ t, capa, titulo = 1, op = 1, luzV = 0, luzR = 0 }) => {
  const r = useRitmo();
  if (capa === "texto") return (
    <AbsoluteFill style={{ opacity: op }}>
      <Titular a="MISMA VÍA." b="OTRO CORAZÓN." top={440} tam={104} k={titulo} />
      <Etq texto="TOP ROPE" top={712} color={VERDE} /><Etq texto="DE PRIMERO" top={1042} color={ROJO} />
    </AbsoluteFill>
  );
  return (
    <Pantalla op={op}>
      <rect x={60} y={700} width={880} height={290} rx={30} fill="#0F1A2C" stroke={VERDE} strokeWidth={4 + 6 * luzV} strokeOpacity={0.35 + 0.65 * luzV} />
      <rect x={60} y={1030} width={880} height={470} rx={30} fill="#0F1A2C" stroke={ROJO} strokeWidth={4 + 6 * luzR} strokeOpacity={0.35 + 0.65 * luzR} />
      <Corazon x={150} y={850} s={0.42} t={t} color={VERDE} latidos={r.calma} />
      <Corazon x={150} y={1265} s={0.62} t={t} />
      <Ecg y={920} x0={250} x1={900} amp={60} t={t} tension={0.12} latidos={r.calma} grosor={9} />
      <Ecg y={1440} x0={250} x1={900} amp={200} t={t} tension={0.95} grosor={10} cintas />
    </Pantalla>
  );
};

export const PGancho: React.FC<P> = ({ d, pal, capa, ini }) => {
  const f = useCurrentFrame(), t = useT(ini);
  const fTr = pal("tranquilo.") ?? 30, fPr = pal("primero,") ?? Math.round(d * 0.45), fCh = pal("chapa.") ?? Math.round(d * 0.9);
  const luzV = tramo(f, fTr - 6, fTr + 2) * (1 - tramo(f, fPr - 4, fPr + 4)), luzR = tramo(f, fPr - 2, fPr + 6);
  return <AbsoluteFill style={{ transform: capa === "dibujo" ? `translate(${golpe(f, fCh, 8)}px, 0)` : undefined }}><PlanoF0 t={t} capa={capa} luzV={luzV} luzR={luzR} /></AbsoluteFill>;
};

export const PPromesa: React.FC<P> = ({ d, pal, capa }) => {
  const f = useCurrentFrame(), fT = pal("tres") ?? Math.round(d * 0.3);
  if (capa === "texto") return <AbsoluteFill><Numero texto="0/3" top={560} k={tramo(f, 0, 6)} color={AMBAR} tam={200} sub="TRUCOS" /></AbsoluteFill>;
  return <AbsoluteFill><Pantalla>{[0, 1, 2].map((i) => { const k = tramo(f, fT + i * 4, fT + i * 4 + 8); return k > 0 && <g key={i} opacity={cl01(k * 3)}><Candado x={230 + i * 280} y={1150} s={2.0 * (0.6 + 0.4 * sv(k * 1.4))} /></g>; })}</Pantalla></AbsoluteFill>;
};

const orden = Array.from({ length: 100 }, (_, i) => i).sort((a, b) => ((a * 7919) % 101) - ((b * 7919) % 101));
export const PEstudio: React.FC<P> = ({ d, pal, capa }) => {
  const f = useCurrentFrame(), fE = pal("estudio") ?? 3, fM = pal("mitad,") ?? Math.round(d * 0.4), fD = pal("diez.") ?? Math.round(d * 0.85), fTR = pal("top") ?? Math.round(d * 0.7);
  const rojos = f < fTR ? Math.round(46 * sv(tramo(f, fM, fM + 14))) : Math.round(46 - 37 * sv(tramo(f, fTR, fD + 4)));
  if (capa === "texto") return (
    <AbsoluteFill>
      {f < fTR + 2 ? <Numero texto="46 %" top={440} k={tramo(f, fM, fM + 8)} sub="DE PRIMERO" /> : <Numero texto="9 %" top={440} k={tramo(f, fTR + 2, fTR + 10)} color={AMBAR} sub="EN TOP ROPE" />}
      <div style={{ position: "absolute", top: 1500, left: 0, right: 0, textAlign: "center", fontFamily: "Figtree", fontWeight: 700, fontSize: 30, color: "#AEB8C6", opacity: tramo(f, fE, fE + 8) }}>test de ansiedad estándar · 100 escaladores de rocódromo</div>
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill><Pantalla>
      {orden.map((idx, n) => { const r = Math.floor(idx / 10), c = idx % 10, k = tramo(f, fE - 4 + (r + c) * 0.8, fE + 4 + (r + c) * 0.8); const rojo = n < rojos; return k > 0 && <Persona key={idx} x={110 + c * 84} y={810 + r * 70} s={1.25 * (0.7 + 0.3 * sv(k))} color={rojo ? (f < fTR ? ROJO : AMBAR) : "#4B5A70"} />; })}
    </Pantalla></AbsoluteFill>
  );
};

/** Tarjeta de la escena «peor»: icono a la izquierda, texto a la derecha. */
const Tarjeta: React.FC<{ y: number; k: number; children: React.ReactNode }> = ({ y, k, children }) => k <= 0 ? null : (
  <g transform={`translate(${-200 * (1 - sv(k * 1.5))} 0)`} opacity={cl01(k * 3)}><rect x={70} y={y} width={840} height={240} rx={28} fill="#121D31" stroke={ROJO} strokeWidth={4} />{children}</g>
);
export const PPeor: React.FC<P> = ({ d, pal, capa, ini }) => {
  const t = useT(ini), f = useCurrentFrame(), fP = pal("peor:") ?? 4, fX = pal("experimentos,") ?? 30, fA = pal("alto,") ?? 60, fPr = pal("presas") ?? 90, fL = pal("lenta.") ?? 120;
  const kA = tramo(f, fA - 4, fA + 8), kP = tramo(f, fPr - 4, fPr + 8), kL = tramo(f, fL - 4, fL + 8);
  const ys = [610, 880, 1150];
  if (capa === "texto") return (
    <AbsoluteFill>
      <Rotulo texto="CON MIEDO" top={470} k={tramo(f, fP - 3, fP + 6)} color={ROJO} tam={70} />
      {[["MENOS ALTO", kA], ["MÁS PRESAS", kP], ["MÁS LENTA", kL]].map(([s, k], i) => (k as number) > 0 && <div key={i} style={{ position: "absolute", left: 400, top: ys[i] + 78, fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 66, color: "#fff", opacity: cl01((k as number) * 3) }}>{s as string}</div>)}
      <div style={{ position: "absolute", top: 1420, left: 60, right: 140, textAlign: "center", fontFamily: "Figtree", fontWeight: 700, fontSize: 38, color: "#D5DCE6", opacity: tramo(f, fX, fX + 8) }}>en experimentos de escalada a distinta altura</div>
    </AbsoluteFill>
  );
  const giro = (f - fL) * 0.5, kC = 1 - tramo(f, fA - 6, fA + 2);
  return (
    <AbsoluteFill><Pantalla>
      {kC > 0 && <g opacity={kC * tramo(f, 0, 6)}><Corazon x={540} y={1000} s={1.5} t={t} /></g>}
      <Tarjeta y={ys[0]} k={kA}><g transform={`translate(240 ${ys[0] + 120}) scale(1.3) translate(-240 ${-ys[0] - 120})`}>
        <ellipse cx={230} cy={ys[0] + 50} rx={30} ry={18} fill="#7D8899" />
        <path d={`M200 ${ys[0] + 210} L230 ${ys[0] + 120 + 30 * (1 - sv(kA))}`} stroke={PICTO} strokeWidth={26} strokeLinecap="round" /><circle cx={230} cy={ys[0] + 112 + 30 * (1 - sv(kA))} r={20} fill={PICTO} />
        <path d={`M290 ${ys[0] + 60} V${ys[0] + 110}`} stroke={ROJO} strokeWidth={6} strokeDasharray="8 7" /><path d={`M278 ${ys[0] + 100} l12 14 l12 -14`} stroke={ROJO} strokeWidth={6} fill="none" />
      </g></Tarjeta>
      <Tarjeta y={ys[1]} k={kP}><g transform={`translate(240 ${ys[1] + 120}) scale(1.3) translate(-240 ${-ys[1] - 120})`}>
        <rect x={150} y={ys[1] + 25} width={170} height={170} rx={14} fill="#1E2B42" />
        {Array.from({ length: 10 }, (_, i) => i < 3 + Math.floor(7 * sv(tramo(f, fPr, fPr + 24))) && <ellipse key={i} cx={175 + ((i * 53) % 130)} cy={ys[1] + 45 + ((i * 37) % 130)} rx={14} ry={10} fill={i < 3 ? "#7D8899" : ROJO} />)}
      </g></Tarjeta>
      <Tarjeta y={ys[2]} k={kL}><g transform={`translate(240 ${ys[2] + 120}) scale(1.3) translate(-240 ${-ys[2] - 120})`}>
        <circle cx={235} cy={ys[2] + 118} r={74} fill="#1E2B42" stroke={PICTO} strokeWidth={12} /><rect x={222} y={ys[2] + 18} width={26} height={18} rx={4} fill={PICTO} />
        <path d={`M235 ${ys[2] + 118} L${235 + 55 * Math.sin(giro)} ${ys[2] + 118 - 55 * Math.cos(giro)}`} stroke={ROJO} strokeWidth={10} strokeLinecap="round" />
      </g></Tarjeta>
    </Pantalla></AbsoluteFill>
  );
};
