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
  const p = VIA.cadera(VIA.suelo - 1.65 * 170), b = { x: p.x - 60, y: VIA.pie };
  const sube = interpolate(f, [fM - 6, fM + 6], [0, 1], clamp);
  const base = { ...POSE.pie, torso: -6, cabeza: -34 };
  const ang = conMano({ ...base, brazoB: [100 + 60 * sube, 140 + 30 * sube] }, (p.x - 14 - b.x) * sube + 40 * (1 - sube), (p.y - 30 - b.y) * sube - 60 * (1 - sube));
  return (
    <AbsoluteFill>
      <Plano cx={p.x - 40} cy={p.y + 60} z={1.6}>
        <Persona p={b} ang={ang} aspecto={REPARTO.el} cara="serio" />
        <Ella p={p} ang={AG} cara="esfuerzo" />
      </Plano>
      <Etiqueta texto="SIN CHAPA: SE PORTEA" top={340} tam={84} desde={0} />
      {f >= fM && <Etiqueta texto="MANOS HACIA SU CADERA" top={1700} tam={66} desde={fM} />}
    </AbsoluteFill>
  );
};

// 6 · «Y lo que más accidentes causa en los rocódromos alemanes no es el aparato: es la cuerda de más.»
//      DAV (161 accidentes, 31 rocódromos, 2012-2013): entre los fallos de asegurador que no dependen del aparato, el que
//      más accidentes provoca es demasiada cuerda floja. Aparato tachado → Nº 1: la comba brillando.
export const PDav: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), { fps } = useVideoConfig(), fA = pal("aparato:") ?? Math.round(d * 0.45), fC = pal("cuerda") ?? Math.round(d * 0.7);
  const tacha = interpolate(f, [fA, fA + 6], [0, 1], clamp), n1 = spring({ frame: f - fC, fps, config: { damping: 10 } });
  return (
    <AbsoluteFill style={{ background: "#1B2430" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        {/* aparato (grigri esquemático) */}
        <g transform="translate(300 900)" opacity={f < fC ? 1 : 0.35}>
          <rect x={-90} y={-130} width={180} height={260} rx={70} fill="#8C96A6" stroke="#050B14" strokeWidth={10} /><circle cx={0} cy={-30} r={34} fill="#5A6474" stroke="#050B14" strokeWidth={8} /><rect x={-20} y={40} width={40} height={90} rx={12} fill="#2B3340" stroke="#050B14" strokeWidth={8} />
          {tacha > 0 && <path d={`M-120 -150 L${-120 + 240 * tacha} ${-150 + 300 * tacha}`} stroke="#E5483B" strokeWidth={26} strokeLinecap="round" />}
        </g>
        {/* comba que brilla */}
        <g transform="translate(760 900)">
          {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={0} cy={60 - i * 26} rx={130 - i * 6} ry={34} fill="none" stroke={f >= fC ? "#FF9A3C" : "#C46A2A"} strokeWidth={22} opacity={f >= fC ? 0.8 + 0.2 * Math.sin(f / 3) : 0.7} />)}
          {f >= fC && <circle cx={0} cy={0} r={200} fill="#FF9A3C" opacity={0.12 + 0.06 * Math.sin(f / 3)} />}
        </g>
      </svg>
      <Etiqueta texto="LO QUE MÁS ACCIDENTES CAUSA" top={340} tam={64} desde={0} />
      {f >= fA && <div style={{ position: "absolute", left: 120, top: 1110, fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 54, color: "#FF8E7E" }}>NO ES EL APARATO</div>}
      {f >= fC && <div style={{ position: "absolute", left: 520, top: 1110, transform: `scale(${n1}) rotate(6deg)`, background: "#FFE16A", border: "10px solid #050B14", borderRadius: 26, padding: "8px 26px", fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 70, color: "#050B14", boxShadow: "8px 10px 0 #050B14" }}>Nº 1: CUERDA DE MÁS</div>}
      <div style={{ position: "absolute", top: 560, width: 1080, textAlign: "center", fontFamily: "Figtree", fontWeight: 700, fontSize: 38, color: "#C9D2DE" }}>DAV · 161 accidentes en 31 rocódromos (2012–2013)<br />fallos de asegurador que no dependen del aparato</div>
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
  return <Partida corte={corte} rotulos={["LEJOS", "CERCA, A UN LADO"]} top={260} izq={<Alto x={LEJOS} k={f - 10} />} der={<Alto x={MURO - 150} k={f - 10} />} />;
};
