// E97 escenas: gancho (plano general → primer plano del asegurador), R1 portamaterial, R2 seguro sin cerrar (tubo), R3 GriGri al revés.
import React from "react";
import { interpolate, useCurrentFrame, Easing } from "remotion";
import { Persona, Asegurador, Soga, POSE, nudo, aparato } from "../../piezas/kit";
import { Gym, VS, XA, DANI, IRENE, ArnesAseg, Seguro, Grigri, Cuerda, Cuenta, Rondas, Rotulo, Diana, Fondo, ANILLO, PORTA, ZOOM, z, ROJO, VERDE, AMA, T, cl, type P } from "./comun";

const P0 = VS.cadera(VS.pie - 170);
/** Plano general: Dani asegura, Irene despega. `cae` 0..1 = cae al suelo. */
const General: React.FC<{ f: number; cae?: number }> = ({ f, cae = 0 }) => {
  const sube = Math.min(1, f / 40) * 60, p = { x: P0.x, y: P0.y - sube + cae * (VS.pie - P0.y + sube + 10) };
  return (
    <Gym cx={(XA + P0.x) / 2 + 40} cy={VS.pie - 300} z={1.25}>
      <Asegurador via={VS} x={XA} aspecto={DANI} alza={1} feed={0.3} comba={0.1} cara={cae > 0 ? "miedo" : "serio"} />
      <Soga pts={[aparato(VS, XA), { ...nudo(p), sag: 60 }]} />
      <Persona p={p} ang={cae > 0.1 ? POSE.cae : POSE.agarreMira} aspecto={IRENE} cara={cae > 0 ? "miedo" : "esfuerzo"} />
    </Gym>
  );
};
/** Primer plano con el mosquetón colgado en `en` (anillo o portamaterial) y un GriGri o un tubo. */
export const Cerca: React.FC<{ en?: { x: number; y: number }; tubo?: boolean; abierto?: number; abre?: number; reves?: boolean; corre?: number; rompe?: number; vuela?: number; marca?: number; fuera?: number }> = ({ en = ANILLO, tubo = false, abierto = 0, abre = 0, reves = false, corre = 0, rompe = 0, vuela = 0, marca = 0, fuera = 0 }) => {
  const s = 0.7, cx = en.x + 12, cy = en.y + 105 - vuela, cb = cy + 112;
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}><g transform={ZOOM}>
      <ArnesAseg rompe={rompe} />
      {!tubo && <Grigri x={cx + 15} y={cb + 130 - vuela * 0.2} s={0.75} reves={reves} corre={corre} marca={marca} />}
      {tubo ? (
        <g transform={`translate(${fuera * 120} ${-fuera * 40})`}>
          <Cuerda d={`M${cx - 34} ${cb - 120} L${cx - 34} 0`} corre={corre} />
          <Cuerda d={`M${cx + 34} ${cb - 120} Q${cx + 60} ${cb + 260} ${cx + 40} 1920`} corre={-corre} />
          <Cuerda d={`M${cx - 34} ${cb - 60} Q${cx} ${cb + 70} ${cx + 34} ${cb - 60}`} />
          <path d={`M${cx - 80} ${cb - 230} L${cx + 80} ${cb - 230} L${cx + 70} ${cb - 70} L${cx - 70} ${cb - 70} Z`} fill="#2B2F36" stroke={T} strokeWidth={10} />
          <rect x={cx - 52} y={cb - 210} width={34} height={110} rx={14} fill="#111" /><rect x={cx + 18} y={cb - 210} width={34} height={110} rx={14} fill="#111" />
        </g>
      ) : null}
      <Seguro x={cx} y={cy} s={s} abierto={abierto} abre={abre} />
    </g></svg>
  );
};

export const CGancho: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fA = pal("asegurador?") ?? Math.round(d * 0.5);
  return (
    <Fondo>
      {f < fA - 4 ? <General f={f} /> : <Cerca en={PORTA} />}
      {f < fA - 4 && <Rotulo t="¿VES EL FALLO?" top={1690} k={f - 6} c={AMA} tam={80} />}
      {f >= fA - 4 && <Rondas n={1} />}
      <Cuenta f={f} f0={d - 45} dur={45} />
    </Fondo>
  );
};

export const CR1: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fN = pal("anillo.") ?? Math.round(d * 0.35), fR = pal("romperse.") ?? Math.round(d * 0.8);
  const rompe = interpolate(f, [fR - 4, fR + 2], [0, 1], cl), vuela = f > fR ? (f - fR) * 70 : 0, cae = interpolate(f, [fR + 10, fR + 22], [0, 1], { ...cl, easing: Easing.in(Easing.quad) });
  if (f > fR + 8) return <Fondo><General f={60} cae={cae} />{cae >= 1 && <Rotulo t="AL SUELO" top={1450} k={f - fR - 22} c={ROJO} tam={110} />}</Fondo>;
  return (
    <Fondo>
      <Cerca en={PORTA} rompe={rompe} vuela={vuela} />
      <Rondas n={1} />
      <Diana x={z(PORTA).x} y={z(PORTA).y} k={f - 2} />
      <Rotulo t="PORTAMATERIAL ✕" top={1690} k={f - 4} c={ROJO} />
      {f >= fN - 4 && <><Diana x={z(ANILLO).x} y={z(ANILLO).y - 30} c={VERDE} r={100} k={f - fN + 4} /><Rotulo t="VA AL ANILLO ✓" top={1780} k={f - fN + 4} c={VERDE} /></>}
    </Fondo>
  );
};

export const CR2q: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fQ = pal("asegurador?") ?? Math.round(d * 0.4);
  return (
    <Fondo>
      <Cerca tubo abierto={1} />
      <Rondas n={2} />
      <Rotulo t="TE MIRAN EL NUDO…" top={1690} k={f - 2} tam={58} />
      {f >= fQ - 4 && <Rotulo t="¿Y AL ASEGURADOR?" top={1410} k={f - fQ + 4} c={AMA} tam={70} />}
      <Cuenta f={f} f0={d - 60} dur={60} />
    </Fondo>
  );
};
export const CR2: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fT = pal("tirón,") ?? Math.round(d * 0.55);
  const abre = interpolate(f, [fT, fT + 6], [0, 1], cl), fuera = interpolate(f, [fT + 4, fT + 14], [0, 1], { ...cl, easing: Easing.in(Easing.quad) });
  return (
    <Fondo>
      <Cerca tubo abierto={1} abre={abre} fuera={fuera} corre={fuera * 200} />
      <Rondas n={2} />
      <Diana x={z({ x: ANILLO.x + 72, y: ANILLO.y + 30 }).x} y={z({ x: ANILLO.x + 72, y: ANILLO.y + 30 }).y} k={f - 2} r={90} />
      <Rotulo t="SIN CERRAR ✕" top={1690} k={f - 4} c={ROJO} />
      {f >= fT && <Rotulo t="LA CUERDA SE SALE" top={1780} k={f - fT} c={ROJO} tam={58} />}
    </Fondo>
  );
};

export const CR3q: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame();
  return (
    <Fondo>
      <Cerca reves />
      <Rondas n={3} />
      <Rotulo t="LA QUE MÁS SE ESCAPA" top={1690} k={f - 2} c={AMA} tam={60} />
      <Cuenta f={f} f0={d - 60} dur={60} />
    </Fondo>
  );
};
export const CR3: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fI = pal("igual.") ?? Math.round(d * 0.5), fF = pal("frena.") ?? Math.round(d * 0.85);
  const lado = interpolate(f, [fI - 10, fI + 4], [0, 1], { ...cl, easing: Easing.inOut(Easing.cubic) });
  return (
    <Fondo>
      {lado < 1 && <Cerca reves marca={interpolate(f, [2, 10], [0, 1], cl)} />}
      {lado > 0 && (
        <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: lado }}>
          <rect width={1080} height={1920} fill="#2B2F36" />
          <Grigri x={290} y={1000} s={0.85} marca={1} />
          <Grigri x={790} y={1000} s={0.85} reves marca={1} corre={f > fF - 4 ? (f - fF + 4) * 90 : 0} />
          <text x={290} y={640} textAnchor="middle" fontFamily="Bricolage Grotesque" fontWeight={900} fontSize={66} fill={VERDE} stroke={T} strokeWidth={9} paintOrder="stroke">BIEN ✓</text>
          <text x={790} y={640} textAnchor="middle" fontFamily="Bricolage Grotesque" fontWeight={900} fontSize={66} fill={ROJO} stroke={T} strokeWidth={9} paintOrder="stroke">AL REVÉS ✕</text>
        </svg>
      )}
      <Rondas n={3} />
      {lado < 1 && <Rotulo t="CUERDA AL REVÉS" top={1690} k={f - 4} c={ROJO} />}
      {f >= fF - 4 && <Rotulo t="NO FRENA" top={1660} k={f - fF + 4} c={ROJO} tam={96} />}
    </Fondo>
  );
};
