// E118 · problema: gancho (F0), promesa, estudio (46 % / 9 %), «con miedo escalas peor».
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { golpe } from "../../piezas/kit";
import { ParedEstudio, Columna, Ruta } from "./Piezas";
import { type P, Pantalla, Ecg, Corazon, Titular, Rotulo, Numero, Candado, Persona, Escalador, useRitmo, useT, tramo, sv, cl01, ROJO, VERDE, AMBAR, PICTO } from "./comun";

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

/** Plano del F0 anterior: escalador chapando grande, corazón encima, línea roja que salta en la chapa. */
export const PlanoChapa: React.FC<{ t: number; k: number }> = ({ t, k }) => (
  <Pantalla op={cl01(k * 3)}>
    <Ecg y={1530} x0={60} x1={900} amp={140} t={t} grosor={10} tension={0.95} />
    <Escalador x={560} y={1250} s={0.95 * (0.9 + 0.1 * sv(k))} />
    <Corazon x={380} y={820} s={0.9} t={t} />
  </Pantalla>
);

export const PGancho: React.FC<P> = ({ d, pal, capa, ini }) => {
  const f = useCurrentFrame(), t = useT(ini);
  const fTr = pal("tranquilo.") ?? 30, fPr = pal("primero,") ?? Math.round(d * 0.45), fCh = pal("chapa.") ?? Math.round(d * 0.9);
  const luzV = tramo(f, fTr - 6, fTr + 2), dos = tramo(f, fPr - 3, fPr + 3);
  if (capa === "texto") return <AbsoluteFill><PlanoF0 t={t} capa="texto" op={1 - dos} /><AbsoluteFill style={{ opacity: dos }}><Titular a="MISMA VÍA." b="OTRO CORAZÓN." top={440} tam={104} /></AbsoluteFill></AbsoluteFill>;
  return (
    <AbsoluteFill style={{ transform: `translate(${golpe(f, fCh, 9)}px, 0)` }}>
      {dos < 1 && <PlanoF0 t={t} capa="dibujo" luzV={luzV} op={1 - dos} />}
      {dos > 0 && <PlanoChapa t={t} k={dos} />}
    </AbsoluteFill>
  );
};

export const PPromesa: React.FC<P> = ({ d, pal, capa }) => {
  const f = useCurrentFrame(), fT = pal("tres") ?? Math.round(d * 0.3);
  if (capa === "texto") return <AbsoluteFill><Numero texto="0/3" top={560} k={tramo(f, 0, 6)} color={AMBAR} tam={200} sub="TRUCOS" /></AbsoluteFill>;
  return <AbsoluteFill><Pantalla>{[0, 1, 2].map((i) => { const k = tramo(f, fT + i * 4, fT + i * 4 + 8); return k > 0 && <g key={i} opacity={cl01(k * 3)}><Candado x={230 + i * 280} y={1150} s={2.0 * (0.6 + 0.4 * sv(k * 1.4))} /></g>; })}</Pantalla></AbsoluteFill>;
};

export const PEstudio: React.FC<P> = ({ d, pal, capa, ini }) => {
  const f = useCurrentFrame(), t = useT(ini), fE = pal("estudio") ?? 3, fM = pal("mitad,") ?? Math.round(d * 0.4), fTR = pal("top") ?? Math.round(d * 0.7);
  const kP = tramo(f, fE, fE + 14), rP = Math.round(5 * sv(tramo(f, fM, fM + 10))), rT = f < fTR ? 0 : 1;
  if (capa === "texto") return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 470, left: 60, right: 140, textAlign: "center", fontFamily: "Figtree", fontWeight: 800, fontSize: 36, letterSpacing: 2, color: "#D5DCE6", opacity: tramo(f, fE, fE + 8) }}>100 ESCALADORES · TEST DE ANSIEDAD</div>
      <div style={{ position: "absolute", top: 560, left: 60, width: 420, textAlign: "center", fontFamily: "Figtree", fontWeight: 800, fontSize: 40, color: VERDE, opacity: kP }}>TOP ROPE</div>
      <div style={{ position: "absolute", top: 560, left: 520, width: 420, textAlign: "center", fontFamily: "Figtree", fontWeight: 800, fontSize: 40, color: ROJO, opacity: kP }}>DE PRIMERO</div>
      <Numero texto="46 %" top={1250} cx={730} k={tramo(f, fM, fM + 8)} tam={150} />
      <Numero texto="9 %" top={1250} cx={270} k={tramo(f, fTR + 2, fTR + 10)} color={AMBAR} tam={150} />
      <div style={{ position: "absolute", top: 1450, left: 60, right: 140, textAlign: "center", fontFamily: "Figtree", fontWeight: 700, fontSize: 30, color: "#AEB8C6", opacity: tramo(f, fE, fE + 8) }}>con ansiedad alta, en cada situación</div>
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill><Pantalla>
      <ParedEstudio x={60} y={620} modo="top" rojos={rT} k={kP} t={t} color={VERDE} />
      <ParedEstudio x={520} y={620} modo="primero" rojos={rP} k={kP} t={t} color={ROJO} />
    </Pantalla></AbsoluteFill>
  );
};

export const PPeor: React.FC<P> = ({ d, pal, capa, ini }) => {
  const f = useCurrentFrame(), t = useT(ini), fP = pal("peor:") ?? 4, fX = pal("experimentos,") ?? 30, fA = pal("alto,") ?? 60, fPr = pal("presas") ?? 90, fL = pal("lenta.") ?? 120;
  const marca = f < fA - 4 ? 0 : f < fPr - 4 ? 1 : f < fL - 4 ? 2 : 3, p = tramo(f, fP, d - 4);
  if (capa === "texto") return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 470, left: 60, width: 410, textAlign: "center", fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 50, color: VERDE, opacity: tramo(f, fP - 3, fP + 6) }}>TRANQUILO</div>
      <div style={{ position: "absolute", top: 470, left: 530, width: 410, textAlign: "center", fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 50, color: ROJO, opacity: tramo(f, fP - 3, fP + 6) }}>CON MIEDO</div>
      <div style={{ position: "absolute", top: 560, left: 60, right: 140, textAlign: "center", fontFamily: "Figtree", fontWeight: 700, fontSize: 30, color: "#AEB8C6", opacity: tramo(f, fX, fX + 8) }}>en experimentos de escalada a distinta altura</div>
      {[["MENOS ALTO", fA], ["MÁS PRESAS", fPr], ["MÁS LENTA", fL]].map(([s2, w], i) => <Rotulo key={i} texto={s2 as string} top={1320 + i * 78} cx={500} k={tramo(f, (w as number) - 3, (w as number) + 7)} color={ROJO} tam={46} />)}
    </AbsoluteFill>
  );
  const kc = tramo(f, fP - 3, fP + 8);
  return (
    <AbsoluteFill><Pantalla>
      <Columna x={60} color={VERDE} k={kc}><Ruta x={60} miedo={false} p={p} marca={marca} t={t} /></Columna>
      <Columna x={530} color={ROJO} k={kc}><Ruta x={530} miedo p={p} marca={marca} t={t} /></Columna>
    </Pantalla></AbsoluteFill>
  );
};
