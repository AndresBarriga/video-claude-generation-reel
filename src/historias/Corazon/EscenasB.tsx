// E118 · bisagra («se entrena»), tres trucos (candados que se abren), cierre = F0.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { type P, Pantalla, Ecg, Rotulo, Numero, Candado, useRitmo, useT, tramo, sv, cl01, ROJO, VERDE, AMBAR, PICTO, CUERDA } from "./comun";
import { PlanoF0 } from "./EscenasA";
import { ExpresGrande, Agarre, CuerdaGrande } from "../../piezas/kit";

export const PBisagra: React.FC<P> = ({ d, pal, capa, ini }) => {
  const r = useRitmo(), f = useCurrentFrame(), t = useT(ini), fAv = pal("avanzados,") ?? 10, fAp = pal("aparece.") ?? Math.round(d * 0.6), fE = pal("entrena.") ?? Math.round(d * 0.85);
  const igual = sv(tramo(f, fAv, fAp + 6));
  const yR = 1230 - 300 * igual;
  if (capa === "texto") return (
    <AbsoluteFill>
      <Rotulo texto="AVANZADOS: IGUAL" top={470} k={tramo(f, fAv - 2, fAv + 8)} color={VERDE} tam={66} />
      <div style={{ position: "absolute", left: 100, top: 715, fontFamily: "Figtree", fontWeight: 800, fontSize: 38, color: VERDE }}>TOP ROPE</div>
      <div style={{ position: "absolute", left: 100, top: yR - 190, fontFamily: "Figtree", fontWeight: 800, fontSize: 38, color: igual > 0.6 ? VERDE : ROJO, opacity: 1 - sv(tramo(f, fAp - 4, fAp + 6)) }}>DE PRIMERO</div>
      <Numero texto="SE ENTRENA" top={1330} k={tramo(f, fE - 2, fE + 8)} color={VERDE} tam={130} sub="LA CABEZA · POCO A POCO" />
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill><Pantalla>
      <rect x={60} y={690} width={880} height={620} rx={30} fill="#0F1A2C" stroke="#22324D" strokeWidth={4} />
      <Ecg y={900} x0={100} x1={900} amp={90} t={t} tension={0.15} latidos={r.calma} grosor={9} />
      <Ecg y={yR} x0={100} x1={900} amp={90 + 80 * (1 - igual)} t={t} tension={0.95 - 0.8 * igual} grosor={9} />
    </Pantalla></AbsoluteFill>
  );
};

/** Croquis de la vía con las chapas numeradas. */
const Croquis: React.FC<{ k: number; marca: number }> = ({ k, marca }) => {
  const ch = [[600, 1330], [470, 1180], [610, 1030], [500, 880], [620, 740]];
  return (
    <g opacity={cl01(k * 3)}>
      <rect x={330} y={660} width={420} height={780} rx={30} fill="#1A2638" stroke="#2C3D57" strokeWidth={5} />
      <path d={`M540 1440 ${ch.map(([x, y]) => `L${x} ${y}`).join(" ")} L560 680`} stroke="#AEB8C6" strokeWidth={6} strokeDasharray="16 12" fill="none" strokeDashoffset={-200 * sv(k)} />
      {ch.map(([x, y], i) => { const on = marca > i / ch.length; return <g key={i}><circle cx={x} cy={y} r={34} fill={on ? AMBAR : "#3A4A63"} stroke="#050B14" strokeWidth={6} /><text x={x} y={y + 13} textAnchor="middle" fontFamily="Figtree" fontWeight={800} fontSize={36} fill="#050B14">{i + 1}</text></g>; })}
    </g>
  );
};
/** Truco 3: técnica de chapar, repetida y alternando mano y lado del gatillo. Cinta exprés y mano del kit. */
const Chapaje: React.FC<{ k: number; f: number; per?: number }> = ({ k, f, per = 60 }) => {
  const u = (f % per) / per, n = Math.floor(f / per), izq = n % 2 === 0, lado = izq ? -1 : 1;
  const ap = sv(u / 0.55), abre = u < 0.42 ? 0 : u < 0.72 ? Math.sin(((u - 0.42) / 0.3) * Math.PI) : 0, dentro = u >= 0.62;
  const EX = 540, EY = 1250, S = 0.9, gx = EX + lado * 44 * S, gy = EY - 10;
  const dx = -lado, dy = -0.3, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L; // hacia el gatillo
  const tx = gx - ux * (170 * (1 - ap) + 10), ty = gy - uy * (170 * (1 - ap) + 10), hx = tx - ux * 120, hy = ty - uy * 120;
  const rot = (Math.atan2(uy, ux) * 180) / Math.PI + 90, px = -uy * 13, py = ux * 13;
  const cab = `M${-ux * 420 + px} ${-uy * 420 + py} L${ux * 120 + px} ${uy * 120 + py} Q${ux * 172} ${uy * 172} ${ux * 120 - px} ${uy * 120 - py} L${-ux * 420 - px} ${-uy * 420 - py}`;
  return (
    <g opacity={cl01(k * 3)}>
      <rect x={60} y={660} width={880} height={780} rx={30} fill="#0F1A2C" stroke="#22324D" strokeWidth={4} />
      <ExpresGrande x={EX} y={EY} s={S} abre={dentro ? 0 : abre} gatillo={izq ? "izq" : "der"} cuerda={dentro} />
      {!dentro && <Agarre x={hx} y={hy} s={0.9} rot={rot} espejo={!izq} cierra={1} piel="#C98E66" pielS="#9E6A47" manga="#3B5B8C"><CuerdaGrande d={cab} w={30} /></Agarre>}
      {u > 0.62 && u < 0.85 && <circle cx={gx} cy={gy} r={40 + 160 * (u - 0.62)} fill="none" stroke="#fff" strokeWidth={6} opacity={1 - (u - 0.62) / 0.23} />}
      <text x={880} y={740} textAnchor="end" fontFamily="Bricolage Grotesque" fontWeight={800} fontSize={60} fill={VERDE}>×{n + 1}</text>
      <text x={120} y={740} fontFamily="Figtree" fontWeight={800} fontSize={36} fill={izq ? PICTO : AMBAR}>{izq ? "MANO IZQ." : "MANO DCHA."}</text>
    </g>
  );
};

export const PTrucos: React.FC<P> = ({ d, pal, capa, ini }) => {
  const f = useCurrentFrame(), t = useT(ini);
  const f1 = 0, fG = pal("grados") ?? 30, f2 = pal("dos:") ?? Math.round(d * 0.33), fAn = pal("antes") ?? Math.round(d * 0.45), fCh = pal("chapar.") ?? Math.round(d * 0.55), f3 = pal("tres,") ?? Math.round(d * 0.62), fN = pal("nadie") ?? Math.round(d * 0.72), fS = pal("suelo,") ?? Math.round(d * 0.85);
  const n = f < f2 ? 1 : f < f3 ? 2 : 3, ini2 = n === 1 ? f1 : n === 2 ? f2 : f3;
  if (capa === "texto") return (
    <AbsoluteFill>
      <Rotulo texto={`TRUCO ${n}/3`} top={470} k={tramo(f, ini2, ini2 + 6)} color={AMBAR} tam={56} />
      {n === 1 && <Numero texto="6b → 6a" top={820} k={tramo(f, 4, 12)} color={VERDE} tam={200} sub="TUS PRIMERAS DE PRIMERO" />}
      {n === 1 && <Rotulo texto="UN PAR DE GRADOS POR DEBAJO" top={1160} k={tramo(f, fG - 2, fG + 8)} tam={46} />}
      {n === 1 && <div style={{ position: "absolute", top: 1270, left: 90, right: 150, textAlign: "center", fontFamily: "Figtree", fontWeight: 700, fontSize: 42, lineHeight: 1.25, color: "#D5DCE6", opacity: tramo(f, 14, 24) }}>Si la vía no te exige, la cabeza solo tiene que aprender lo nuevo: chapar, confiar y caer.</div>}
      {n === 2 && <Rotulo texto="ANTES, EN TOP ROPE" top={1470} k={tramo(f, fAn - 2, fAn + 8)} color={VERDE} tam={50} />}
      {n === 3 && <Rotulo texto="EL QUE CASI NADIE HACE" top={1470} k={tramo(f, fN - 2, fN + 8) * (f < fS - 2 ? 1 : 0)} color={AMBAR} tam={46} />}
      {n === 3 && <Rotulo texto="EN EL SUELO · CON LAS DOS MANOS" top={1470} k={tramo(f, fS - 2, fS + 8)} color={VERDE} tam={46} />}
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill><Pantalla>
      {[0, 1, 2].map((i) => <Candado key={i} x={420 + i * 120} y={600} s={0.55} abierto={tramo(f, [f1, f2, f3][i] + 2, [f1, f2, f3][i] + 10)} />)}
      {n === 2 && <Croquis k={tramo(f, f2, f2 + 10)} marca={sv(tramo(f, fCh - 6, fCh + 14))} />}
      {n === 3 && <Chapaje k={tramo(f, f3, f3 + 10)} f={Math.max(0, f - f3 + 20)} />}
    </Pantalla></AbsoluteFill>
  );
};

/** Cierre: vuelve al F0; el envío ocupa el sitio del titular y al final vuelve el titular (bucle). */
export const PCierre: React.FC<P> = ({ d, capa, ini }) => {
  const f = useCurrentFrame(), t = useT(ini), fin = d - 1, fT = fin - 14;
  if (capa === "dibujo") return <AbsoluteFill><PlanoF0 t={t} capa="dibujo" op={tramo(f, 0, 6)} /></AbsoluteFill>;
  const kE = tramo(f, 2, 10) * (1 - tramo(f, fT - 8, fT));
  return (
    <AbsoluteFill>
      <PlanoF0 t={t} capa="texto" titulo={tramo(f, fT, fT + 10)} op={tramo(f, 0, 6)} />
      {kE > 0 && <div style={{ position: "absolute", top: 450, left: 60, right: 60, textAlign: "center", opacity: kE, fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 64, lineHeight: 1.1, color: "#fff", WebkitTextStroke: "6px #050B14", paintOrder: "stroke fill" }}>Mándaselo a quien de primero<br /><span style={{ color: ROJO }}>se queda tieso</span></div>}
    </AbsoluteFill>
  );
};
