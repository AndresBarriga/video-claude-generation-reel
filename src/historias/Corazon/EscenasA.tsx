// E118 · problema: gancho (F0), promesa, estudio (46 % / 9 %), «con miedo escalas peor».
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { type P, Pantalla, Ecg, Corazon, Titular, Rotulo, Numero, Candado, Persona, Escalador, useT, tramo, sv, cl01, ROJO, VERDE, AMBAR, PICTO } from "./comun";

/** Composición del F0 (también el cierre): corazón, escalador chapando, línea de pulso. */
export const PlanoF0: React.FC<{ t: number; capa: P["capa"]; titulo?: number; op?: number }> = ({ t, capa, titulo = 1, op = 1 }) => capa === "dibujo" ? (
  <Pantalla op={op}>
    <Ecg y={1560} amp={130} t={t} grosor={9} tension={0.9} />
    <Escalador x={560} y={1290} s={0.9} />
    <Corazon x={390} y={830} s={0.82} t={t} />
  </Pantalla>
) : <Titular a="MISMA VÍA." b="OTRO CORAZÓN." top={440} tam={104} k={titulo * op} />;

const Grafica: React.FC<{ y: number; picos: boolean; k: number; color: string }> = ({ y, picos, k, color }) => {
  const pts: string[] = [];
  for (let i = 0; i <= 120; i++) {
    const x = 120 + i * 7.5, u = i / 120;
    const base = y + 60 - 90 * u;
    const pico = picos ? [0.2, 0.42, 0.64, 0.86].reduce((v, c) => v + 170 * Math.exp(-(((u - c) / 0.018) ** 2)), 0) : 8 * Math.sin(u * 30);
    pts.push(`${i ? "L" : "M"}${x} ${base - pico}`);
  }
  const L = 1600;
  return (
    <g>
      <rect x={90} y={y - 230} width={900} height={330} rx={26} fill="#0F1A2C" stroke="#22324D" strokeWidth={4} opacity={cl01(k * 3)} />
      <path d={pts.join(" ")} stroke={color} strokeWidth={10} fill="none" strokeLinejoin="round" strokeDasharray={L} strokeDashoffset={L * (1 - sv(k))} />
      {picos && [0.2, 0.42, 0.64, 0.86].map((c, i) => k > c && <g key={i} transform={`translate(${120 + c * 900} ${y + 60 - 90 * c - 200})`}><ellipse rx={11} ry={20} fill="none" stroke={AMBAR} strokeWidth={6} /><rect x={-5} y={18} width={10} height={20} fill="#4A90E2" /><ellipse cy={54} rx={11} ry={20} fill="none" stroke={AMBAR} strokeWidth={6} /></g>)}
    </g>
  );
};

export const PGancho: React.FC<P> = ({ d, pal, capa, ini }) => {
  const f = useCurrentFrame(), t = useT(ini);
  const fSu = pal("subes") ?? 12, fPr = pal("primero,") ?? Math.round(d * 0.45);
  const sale = tramo(f, fSu - 2, fSu + 5), kTR = tramo(f, fSu, fSu + 24), kDP = tramo(f, fPr, fPr + 26);
  if (capa === "texto") return (
    <AbsoluteFill>
      <Titular a="MISMA VÍA." b="OTRO CORAZÓN." top={440} tam={104} />
      <Rotulo texto="TOP ROPE" top={740} k={kTR} color={VERDE} tam={56} />
      <Rotulo texto="DE PRIMERO" top={1130} k={kDP} color={ROJO} tam={56} />
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill>
      {sale < 1 && <PlanoF0 t={t} capa="dibujo" op={1 - sale} />}
      <Pantalla>
        {kTR > 0 && <g><Grafica y={1020} picos={false} k={kTR} color={VERDE} /><Corazon x={170} y={850} s={0.32} t={t} color={VERDE} /></g>}
        {kDP > 0 && <g><Grafica y={1440} picos k={kDP} color={ROJO} /><Corazon x={170} y={1250} s={0.42 + 0.06 * kDP} t={t} /></g>}
      </Pantalla>
    </AbsoluteFill>
  );
};

export const PPromesa: React.FC<P> = ({ d, pal, capa }) => {
  const f = useCurrentFrame(), fT = pal("tres") ?? Math.round(d * 0.3);
  if (capa === "texto") return <AbsoluteFill><Numero texto="0/3" top={560} k={tramo(f, 0, 6)} color={AMBAR} tam={200} sub="TRUCOS" /></AbsoluteFill>;
  return <AbsoluteFill><Pantalla>{[0, 1, 2].map((i) => { const k = tramo(f, fT + i * 4, fT + i * 4 + 8); return k > 0 && <g key={i} opacity={cl01(k * 3)}><Candado x={240 + i * 300} y={1120} s={1.6 * (0.6 + 0.4 * sv(k * 1.4))} /></g>; })}</Pantalla></AbsoluteFill>;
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
      {orden.map((idx, n) => { const r = Math.floor(idx / 10), c = idx % 10, k = tramo(f, fE - 4 + (r + c) * 0.8, fE + 4 + (r + c) * 0.8); const rojo = n < rojos; return k > 0 && <Persona key={idx} x={135 + c * 90} y={810 + r * 70} s={1.3 * (0.7 + 0.3 * sv(k))} color={rojo ? (f < fTR ? ROJO : AMBAR) : "#4B5A70"} />; })}
    </Pantalla></AbsoluteFill>
  );
};

/** Tarjeta de la escena «peor»: icono a la izquierda, texto a la derecha. */
const Tarjeta: React.FC<{ y: number; k: number; children: React.ReactNode }> = ({ y, k, children }) => k <= 0 ? null : (
  <g transform={`translate(${-200 * (1 - sv(k * 1.5))} 0)`} opacity={cl01(k * 3)}><rect x={90} y={y} width={900} height={220} rx={28} fill="#121D31" stroke={ROJO} strokeWidth={4} />{children}</g>
);
export const PPeor: React.FC<P> = ({ d, pal, capa, ini }) => {
  const t = useT(ini), f = useCurrentFrame(), fP = pal("peor:") ?? 4, fX = pal("experimentos,") ?? 30, fA = pal("alto,") ?? 60, fPr = pal("presas") ?? 90, fL = pal("lenta.") ?? 120;
  const kA = tramo(f, fA - 4, fA + 8), kP = tramo(f, fPr - 4, fPr + 8), kL = tramo(f, fL - 4, fL + 8);
  const ys = [620, 870, 1120];
  if (capa === "texto") return (
    <AbsoluteFill>
      <Rotulo texto="CON MIEDO" top={470} k={tramo(f, fP - 3, fP + 6)} color={ROJO} tam={70} />
      {[["MENOS ALTO", kA], ["MÁS PRESAS", kP], ["MÁS LENTA", kL]].map(([s, k], i) => (k as number) > 0 && <div key={i} style={{ position: "absolute", left: 380, top: ys[i] + 72, fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 56, color: "#fff", opacity: cl01((k as number) * 3) }}>{s as string}</div>)}
      <div style={{ position: "absolute", top: 1380, left: 0, right: 0, textAlign: "center", fontFamily: "Figtree", fontWeight: 700, fontSize: 32, color: "#AEB8C6", opacity: tramo(f, fX, fX + 8) }}>en experimentos de escalada a distinta altura</div>
    </AbsoluteFill>
  );
  const giro = (f - fL) * 0.5, kC = 1 - tramo(f, fA - 6, fA + 2);
  return (
    <AbsoluteFill><Pantalla>
      {kC > 0 && <g opacity={kC * tramo(f, 0, 6)}><Corazon x={540} y={1000} s={1.5} t={t} /></g>}
      <Tarjeta y={ys[0]} k={kA}>
        <ellipse cx={230} cy={ys[0] + 50} rx={30} ry={18} fill="#7D8899" />
        <path d={`M200 ${ys[0] + 210} L230 ${ys[0] + 120 + 30 * (1 - sv(kA))}`} stroke={PICTO} strokeWidth={26} strokeLinecap="round" /><circle cx={230} cy={ys[0] + 112 + 30 * (1 - sv(kA))} r={20} fill={PICTO} />
        <path d={`M290 ${ys[0] + 60} V${ys[0] + 110}`} stroke={ROJO} strokeWidth={6} strokeDasharray="8 7" /><path d={`M278 ${ys[0] + 100} l12 14 l12 -14`} stroke={ROJO} strokeWidth={6} fill="none" />
      </Tarjeta>
      <Tarjeta y={ys[1]} k={kP}>
        <rect x={150} y={ys[1] + 25} width={170} height={170} rx={14} fill="#1E2B42" />
        {Array.from({ length: 10 }, (_, i) => i < 3 + Math.floor(7 * sv(tramo(f, fPr, fPr + 24))) && <ellipse key={i} cx={175 + ((i * 53) % 130)} cy={ys[1] + 45 + ((i * 37) % 130)} rx={14} ry={10} fill={i < 3 ? "#7D8899" : ROJO} />)}
      </Tarjeta>
      <Tarjeta y={ys[2]} k={kL}>
        <circle cx={235} cy={ys[2] + 118} r={74} fill="#1E2B42" stroke={PICTO} strokeWidth={12} /><rect x={222} y={ys[2] + 18} width={26} height={18} rx={4} fill={PICTO} />
        <path d={`M235 ${ys[2] + 118} L${235 + 55 * Math.sin(giro)} ${ys[2] + 118 - 55 * Math.cos(giro)}`} stroke={ROJO} strokeWidth={10} strokeLinecap="round" />
      </Tarjeta>
    </Pantalla></AbsoluteFill>
  );
};
