// Pegado del todo (vista cenital) · antes de la 1.ª chapa se para · dato DAV · cuando va alto, bajo la 1.ª chapa.
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { sistemaCaida, Soga, Persona, Partida, POSE, REPARTO, aparato } from "../../piezas/kit";
import { VIA, MURO, CERCA, LEJOS, AG, Plano, Aseg, Ella, Etiqueta, clamp, conMano, type P } from "./comun";

// 4 · «¿Y pegado del todo? Tampoco: te cae encima. Un paso al lado.» Vista cenital bien dibujada: pared con presas y
//      cintas, línea de caída (sombra), asegurador visto desde arriba con su cuerda; huellas del paso al lado.
const Aseg0: React.FC<{ x: number; y: number; giro?: number }> = ({ x, y, giro = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${giro})`}>
    <ellipse cx={6} cy={12} rx={118} ry={70} fill="#000" opacity={0.18} />
    {/* brazos hacia la cuerda (delante = arriba, hacia la pared) */}
    <path d="M-70 -10 Q-80 -70 -30 -96" stroke="#050B14" strokeWidth={42} fill="none" strokeLinecap="round" /><path d="M-70 -10 Q-80 -70 -30 -96" stroke={REPARTO.el.chaqueta} strokeWidth={30} fill="none" strokeLinecap="round" />
    <path d="M70 -10 Q76 -60 30 -96" stroke="#050B14" strokeWidth={42} fill="none" strokeLinecap="round" /><path d="M70 -10 Q76 -60 30 -96" stroke={REPARTO.el.chaqueta} strokeWidth={30} fill="none" strokeLinecap="round" />
    <circle cx={-26} cy={-100} r={17} fill={REPARTO.el.piel} stroke="#050B14" strokeWidth={5} /><circle cx={26} cy={-100} r={17} fill={REPARTO.el.piel} stroke="#050B14" strokeWidth={5} />
    <ellipse cx={0} cy={0} rx={108} ry={62} fill={REPARTO.el.chaqueta} stroke="#050B14" strokeWidth={8} />
    <path d="M-60 -6 Q0 -40 60 -6" stroke={REPARTO.el.chaquetaSombra} strokeWidth={10} fill="none" />
    <circle cx={0} cy={-6} r={50} fill={REPARTO.el.gorro} stroke="#050B14" strokeWidth={8} /><path d="M-30 -20 Q0 -44 30 -20" stroke="#8A3E2A" strokeWidth={8} fill="none" />
  </g>
);
const Huellas: React.FC<{ x: number; y: number; o: number }> = ({ x, y, o }) => (
  <g opacity={o}>{[[-26, 0], [26, 18]].map(([dx, dy], i) => <path key={i} d={`M${x + dx} ${y + dy - 34} q16 0 16 22 q0 26 -16 30 q-16 -4 -16 -30 q0 -22 16 -22 Z`} fill="#050B14" opacity={0.35} />)}</g>
);
export const PPegado: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fE = pal("encima.") ?? Math.round(d * 0.45), fL = pal("lado.") ?? Math.round(d * 0.8);
  const lado = interpolate(f, [fL - 10, fL + 4], [0, 1], { ...clamp, easing: (u: number) => u * u * (3 - 2 * u) }), cae = interpolate(f, [fE - 16, fE], [0, 1], clamp);
  const bx = 540 + lado * 300, by = 1150, LX = 540;
  return (
    <AbsoluteFill style={{ background: "#3B4C5E" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        {/* colchoneta */}
        {Array.from({ length: 8 }, (_, i) => <rect key={i} x={0} y={640 + i * 170} width={1080} height={168} fill={i % 2 ? "#41546A" : "#3B4C5E"} />)}
        {/* pared vista desde arriba (franja con presas) */}
        <rect x={0} y={420} width={1080} height={230} fill="#C9B79A" />
        {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={30 + ((i * 97) % 1040)} cy={450 + ((i * 53) % 170)} r={10 + (i % 3) * 5} fill={["#E5483B", "#3E6FB0", "#3FA76A", "#E8B828"][i % 4]} stroke="#050B14" strokeWidth={4} />)}
        <rect x={0} y={640} width={1080} height={14} fill="#050B14" opacity={0.35} />
        {/* línea de caída: franja difuminada bajo la vía */}
        <defs><radialGradient id="caeZ" cx="0.5" cy="0.2" r="0.7"><stop offset="0" stopColor="#E5483B" stopOpacity={0.55} /><stop offset="1" stopColor="#E5483B" stopOpacity={0} /></radialGradient></defs>
        <ellipse cx={LX} cy={900} rx={190} ry={380} fill="url(#caeZ)" opacity={0.6 + 0.4 * cae} />
        <path d={`M${LX} 660 V1380`} stroke="#E5483B" strokeWidth={8} strokeDasharray="26 18" opacity={0.9} />
        {/* cuerda: de la pared (1.ª cinta) al aparato */}
        <path d={`M${LX} 560 Q${(LX + bx) / 2} ${(560 + by) / 2 - 40} ${bx} ${by - 100}`} stroke="#050B14" strokeWidth={16} fill="none" /><path d={`M${LX} 560 Q${(LX + bx) / 2} ${(560 + by) / 2 - 40} ${bx} ${by - 100}`} stroke="#F07A2E" strokeWidth={9} fill="none" />
        <rect x={LX - 14} y={540} width={28} height={40} rx={8} fill="#C9CED6" stroke="#050B14" strokeWidth={5} />
        <Huellas x={540} y={by + 120} o={lado > 0.05 ? 1 - lado * 0.4 : 0} />
        {lado > 0.3 && <path d={`M600 ${by + 170} q150 50 260 0`} stroke="#8FE0AE" strokeWidth={14} fill="none" strokeLinecap="round" />}
        {lado > 0.3 && <path d={`M840 ${by + 150} l26 20 l-32 14`} stroke="#8FE0AE" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
        <Aseg0 x={bx} y={by} giro={-lado * 18} />
        {/* espiral de cuerda en el suelo */}
        {[0, 1, 2].map((i) => <ellipse key={i} cx={bx + 170} cy={by + 120 - i * 8} rx={60 - i * 8} ry={26} fill="none" stroke="#F07A2E" strokeWidth={10} />)}
        <text x={150} y={400} textAnchor="middle" fontFamily="Figtree" fontWeight={800} fontSize={44} fill="#fff" opacity={0.9}>PARED ↓</text>
        <text x={LX - 40} y={740} textAnchor="end" fontFamily="Figtree" fontWeight={800} fontSize={42} fill="#FF8E7E">SU LÍNEA DE CAÍDA</text>
      </svg>
      <Etiqueta texto="VISTO DESDE ARRIBA" top={300} tam={66} desde={0} />
      {f >= fE && lado < 0.5 && <Etiqueta texto="✗ TE CAE ENCIMA" top={1660} tam={86} desde={fE} />}
      {lado >= 0.5 && <Etiqueta texto="✓ UN PASO AL LADO" top={1660} tam={86} desde={fL} />}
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

// 6 · Estudio DAV (161 accidentes, 31 rocódromos, 2012-2013): 58 % de las caídas al suelo, por asegurar mal; fallos que
//      más salen (sin %): cuerda floja de más, lejos de la pared, diferencia de peso, falta de atención.
export const PDav: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fL = pal("fallos") ?? Math.round(d * 0.5), fC = pal("más…") ?? Math.round(d * 0.65), fP = pal("lejos") ?? Math.round(d * 0.85);
  const n = Math.round(interpolate(f, [6, Math.min(fL - 6, d * 0.4)], [0, 58], clamp));
  const lista = f >= fL - 4;
  const fila = (t: string, on: boolean, i: number) => <div key={i} style={{ display: "flex", alignItems: "center", gap: 22, padding: "14px 26px", marginBottom: 16, borderRadius: 20, background: on ? "#FFE16A" : "rgba(255,255,255,.06)", border: `6px solid ${on ? "#050B14" : "rgba(255,255,255,.15)"}`, color: on ? "#050B14" : "#8E99A8", fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 60, transform: `translateX(${interpolate(f, [fL - 4 + i * 3, fL + 4 + i * 3], [80, 0], clamp)}px)`, opacity: interpolate(f, [fL - 4 + i * 3, fL + 2 + i * 3], [0, 1], clamp) }}><span style={{ fontSize: 50 }}>{on ? "▶" : "·"}</span>{t}</div>;
  return (
    <AbsoluteFill style={{ background: "#1B2430" }}>
      <div style={{ position: "absolute", top: 300, width: 1080, textAlign: "center", fontFamily: "Figtree", fontWeight: 700, fontSize: 34, color: "#C9D2DE" }}>ESTUDIO DAV · 161 accidentes · 31 rocódromos (2012–2013)</div>
      {!lista ? <>
        <div style={{ position: "absolute", top: 380, width: 1080, textAlign: "center", fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 64, color: "#fff" }}>De cada 100 caídas al suelo…</div>
        <div style={{ position: "absolute", left: 170, top: 480, width: 740, display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: 12 }}>
          {Array.from({ length: 100 }, (_, i) => <div key={i} style={{ height: 56, borderRadius: 28, background: i < n ? "#E5483B" : "#3A4656", border: "4px solid #050B14", transform: `scale(${i < n ? 1 : 0.85})` }} />)}
        </div>
        <div style={{ position: "absolute", top: 1150, width: 1080, textAlign: "center", fontFamily: "Bricolage Grotesque", fontWeight: 800, color: "#fff" }}><span style={{ fontSize: 130, color: "#FF6B5B" }}>{n}</span><span style={{ fontSize: 60 }}> por asegurar mal</span></div>
      </> : <>
        <div style={{ position: "absolute", top: 400, width: 1080, textAlign: "center", fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 64, color: "#fff" }}>Fallos que más salen</div>
        <div style={{ position: "absolute", left: 110, right: 110, top: 540 }}>
          {fila("cuerda floja de más", f >= fC, 0)}{fila("lejos de la pared", f >= fP, 1)}{fila("diferencia de peso", false, 2)}{fila("falta de atención", false, 3)}
        </div>
        <div style={{ position: "absolute", top: 1200, width: 1080, textAlign: "center", fontFamily: "Figtree", fontWeight: 700, fontSize: 36, color: "#8E99A8" }}>(fallos que no dependen del aparato; el estudio no da %)</div>
      </>}
    </AbsoluteFill>
  );
};

// 7 · «Cuando ya va alto, ponte bajo la primera chapa: la caída te sube, no te estampa.» Partida: lejos ✗ / bajo la 1.ª ✓.
const PA = VIA.cadera(VIA.mos(3).y - 100);
const Alto: React.FC<{ x: number; k: number }> = ({ x, k }) => {
  const lejos = x < CERCA - 100, o = { i: 3, comba: 0.2, dina: 0.6 };
  const c0 = sistemaCaida(VIA, k, PA, AG, { ...o, xAseg: x });
  // lejos: la cuerda le arrastra hasta la pared (y le levanta); cerca y a un lado: le sube un poco en el sitio
  const t = lejos ? interpolate(c0.j, [0, 12], [0, 1], clamp) : 0, xb = x + (MURO - 130 - x) * t * t;
  const c1 = lejos ? sistemaCaida(VIA, k, PA, AG, { ...o, xAseg: xb }) : c0, dy = lejos ? -140 * Math.sin(Math.min(1, t) * Math.PI * 0.8) : c0.aseg.dy;
  const pts = [aparato(VIA, xb, dy), ...c1.pts.slice(1)], choque = lejos && c0.j >= 12 ? c0.j - 12 : -1;
  return (
    <Plano cx={420} cy={1900} z={0.62} sh={c0.sh + (choque >= 0 && choque < 9 ? Math.sin(choque * 2.6) * 18 * (1 - choque / 9) : 0)}>
      <Aseg x={xb} dy={dy} vuelo={lejos ? t : c0.aseg.vuelo} cara={c0.j >= 0 ? (lejos ? "miedo" : "esfuerzo") : "normal"} cuerda={false} />
      <Soga pts={pts} />
      <Ella p={c1.p} ang={c1.ang} rot={c1.rot} cara={c1.cara} />
      {choque >= 0 && choque < 14 && <path d={Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2, r = i % 2 ? 50 : 120; return `${i ? "L" : "M"}${MURO - 50 + Math.cos(a) * r} ${VIA.pie - 140 + dy + Math.sin(a) * r}`; }).join(" ") + " Z"} fill="#FFE16A" stroke="#050B14" strokeWidth={8} opacity={1 - choque / 14} />}
      {!lejos && c0.j >= 4 && <path d={`M${xb - 90} ${VIA.pie - 20} V${VIA.pie - 330}`} stroke="#3FA76A" strokeWidth={30} strokeLinecap="round" />}
      {!lejos && c0.j >= 4 && <path d={`M${xb - 130} ${VIA.pie - 280} L${xb - 90} ${VIA.pie - 340} L${xb - 50} ${VIA.pie - 280}`} stroke="#3FA76A" strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" fill="none" />}
    </Plano>
  );
};
export const PArriba: React.FC<P> = () => {
  const f = useCurrentFrame(), corte = interpolate(f, [0, 8], [0, 1], clamp);
  return <Partida corte={corte} rotulos={["LEJOS", "CERCA"]} top={260} izq={<Alto x={LEJOS} k={f - 10} />} der={<Alto x={MURO - 160} k={f - 10} />} />;
};
