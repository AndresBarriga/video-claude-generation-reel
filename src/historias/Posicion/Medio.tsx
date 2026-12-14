// Pegado del todo (vista cenital) · antes de la 1.ª chapa se para · dato DAV · cuando va alto, bajo la 1.ª chapa.
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { sistemaCaida, Soga, Persona, Partida, POSE, REPARTO } from "../../piezas/kit";
import { VIA, MURO, CERCA, LEJOS, AG, Plano, Aseg, Ella, Etiqueta, clamp, conMano, type P } from "./comun";

// 4 · «¿Y pegado del todo? Tampoco: te cae encima. Un paso al lado.» Vista de arriba: pared, punto de caída, asegurador.
export const PPegado: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), { fps } = useVideoConfig(), fE = pal("encima.") ?? Math.round(d * 0.45), fL = pal("lado.") ?? Math.round(d * 0.8);
  const lado = interpolate(f, [fL - 8, fL + 4], [0, 1], clamp), s = spring({ frame: f, fps, config: { damping: 12 } });
  const bx = 540 + lado * 330, cae = interpolate(f, [fE - 14, fE], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: "#26323F" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ transform: `scale(${s})` }}>
        <rect x={0} y={560} width={1080} height={100} fill="#8C7A6A" stroke="#050B14" strokeWidth={8} />
        <text x={540} y={626} textAnchor="middle" fontFamily="Figtree" fontWeight={800} fontSize={56} fill="#fff">PARED</text>
        {/* línea de caída: justo bajo la vía */}
        <circle cx={540} cy={860} r={170} fill="#E5483B" opacity={0.25 + 0.15 * cae} stroke="#E5483B" strokeWidth={6} strokeDasharray="18 12" />
        <text x={540} y={1090} textAnchor="middle" fontFamily="Figtree" fontWeight={800} fontSize={54} fill="#FF8E7E">AQUÍ CAE</text>
        {/* asegurador visto desde arriba: cabeza + hombros */}
        <g transform={`translate(${bx} 880)`}><ellipse cx={0} cy={0} rx={130} ry={80} fill={REPARTO.el.chaqueta} stroke="#050B14" strokeWidth={8} /><circle cx={0} cy={0} r={58} fill={REPARTO.el.gorro} stroke="#050B14" strokeWidth={8} /></g>
        {lado > 0.5 && <path d="M560 760 q150 -110 300 -10" stroke="#8FE0AE" strokeWidth={16} fill="none" strokeLinecap="round" />}
      </svg>
      <Etiqueta texto="VISTA DE ARRIBA" top={330} tam={70} desde={0} />
      {f >= fE && lado < 0.5 && <Etiqueta texto="TE CAE ENCIMA ✗" top={1250} tam={90} desde={fE} />}
      {lado >= 0.5 && <Etiqueta texto="UN PASO AL LADO ✓" top={1250} tam={90} desde={fL} />}
    </AbsoluteFill>
  );
};

// 5 · «Antes de la primera chapa no se asegura: se para. Manos a la cadera y a la espalda, para que caiga de pie.»
export const PPara: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fM = pal("manos") ?? Math.round(d * 0.45);
  const p = VIA.cadera(VIA.suelo - 1.0 * 170), b = { x: p.x - 70, y: VIA.pie };
  const sube = interpolate(f, [fM - 6, fM + 6], [0, 1], clamp);
  const base = { ...POSE.pie, torso: -10, cabeza: -26 };
  const ang = sube > 0 ? conMano({ ...base, brazoB: [60 + 50 * sube, 90 + 60 * sube] }, (p.x - 10 - b.x) * sube + 30 * (1 - sube), (p.y - 40 - b.y) * sube + 40 * (1 - sube)) : base;
  return (
    <AbsoluteFill>
      <Plano cx={p.x - 40} cy={p.y + 20} z={1.9}>
        <Persona p={b} ang={ang} aspecto={REPARTO.el} cara="serio" />
        <Ella p={p} ang={AG} cara="esfuerzo" />
      </Plano>
      <Etiqueta texto="SIN CHAPA: SE PARA" top={330} tam={92} desde={0} />
      {f >= fM && <Etiqueta texto="CADERA Y ESPALDA" top={1700} tam={70} desde={fM} />}
    </AbsoluteFill>
  );
};

// 6 · «En los rocódromos alemanes, casi la mitad de los accidentes con cuerda acabaron en el suelo.» (DAV 2022, n = 39)
export const PDav: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame(), n = Math.round(interpolate(f, [4, d * 0.55], [0, 49], clamp));
  return (
    <AbsoluteFill style={{ background: "#1B2430" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <circle cx={540} cy={1010} r={280} fill="none" stroke="#3A4656" strokeWidth={90} />
        <circle cx={540} cy={1010} r={280} fill="none" stroke="#E5483B" strokeWidth={90} strokeDasharray={`${(n / 100) * 1759} 1759`} transform="rotate(-90 540 1010)" />
        <text x={540} y={1065} textAnchor="middle" fontFamily="Bricolage Grotesque" fontWeight={800} fontSize={160} fill="#fff">{n} %</text>
      </svg>
      <Etiqueta texto="CASI LA MITAD" top={330} tam={100} desde={0} />
      <div style={{ position: "absolute", top: 450, width: 1080, textAlign: "center", fontFamily: "Figtree", fontWeight: 700, fontSize: 44, color: "#C9D2DE" }}>DAV · rocódromos de Alemania · 2022<br />39 accidentes con cuerda</div>
    </AbsoluteFill>
  );
};

// 7 · «Cuando ya va alto, ponte bajo la primera chapa: la caída te sube, no te estampa.» Partida: lejos ✗ / bajo la 1.ª ✓.
const PA = VIA.cadera(VIA.mos(3).y - 100);
const Alto: React.FC<{ x: number; k: number }> = ({ x, k }) => {
  const c = sistemaCaida(VIA, k, PA, AG, { i: 3, xAseg: x, comba: 0.2, dina: 0.6 });
  const tiraX = x < CERCA - 100 ? interpolate(k, [10, 24], [0, 260], clamp) : 0;
  return (
    <Plano cx={420} cy={1900} z={0.62} sh={c.sh}>
      <Aseg {...c.aseg} x={x + tiraX} cuerda={false} />
      <Soga pts={c.pts} />
      <Ella p={c.p} ang={c.ang} rot={c.rot} cara={c.cara} />
      {k > 8 && (x < CERCA - 100
        ? <path d={`M${x + 40} ${VIA.pie - 60} L${MURO - 70} ${VIA.pie - 160}`} stroke="#E5483B" strokeWidth={26} strokeLinecap="round" markerEnd="" />
        : <path d={`M${x + 20} ${VIA.pie - 40} L${x + 20} ${VIA.pie - 340}`} stroke="#3FA76A" strokeWidth={26} strokeLinecap="round" />)}
    </Plano>
  );
};
export const PArriba: React.FC<P> = () => {
  const f = useCurrentFrame(), corte = interpolate(f, [0, 8], [0, 1], clamp);
  return <Partida corte={corte} rotulos={["LEJOS", "BAJO LA 1.ª"]} top={260} izq={<Alto x={LEJOS} k={f - 10} />} der={<Alto x={MURO - 150} k={f - 10} />} />;
};
