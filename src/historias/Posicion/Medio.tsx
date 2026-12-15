// Pegado del todo (vista cenital) · antes de la 1.ª chapa se para · dato DAV · cuando va alto, bajo la 1.ª chapa.
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { sistemaCaida, Soga, Persona, Partida, POSE, REPARTO, aparato } from "../../piezas/kit";
import { VIA, MURO, CERCA, LEJOS, AG, Plano, Aseg, Ella, Etiqueta, clamp, conMano, nudo, mix, type P } from "./comun";
import { Escena } from "./Gancho";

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

// 5 · «Y lo que casi nadie hace: antes de la primera chapa, no asegures. Pórtealo, manos a su cadera.»
//      La cuerda sigue atada a ella y pasa por el aparato (floja, en el suelo): no se asegura, se portea.
export const PPara: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fP = pal("guía") ?? Math.round(d * 0.6), fM = pal("cadera.") ?? Math.round(d * 0.8);
  const sube = interpolate(f, [fP - 6, fP + 2], [0, 1], clamp);
  // a mitad del plano resbala: cae guiada por las manos y aterriza de pie (el gesto se ve, no solo se dice)
  const cae = interpolate(f, [fP + 4, fP + 16], [0, 1], { ...clamp, easing: (v: number) => v * v });
  const p0 = VIA.cadera(VIA.suelo - 1.65 * 170), pS = { x: p0.x + 30, y: VIA.pie }; // aterriza de pie a su lado, en el mismo suelo que él
  const p = { x: p0.x + (pS.x - p0.x) * cae - 30 * Math.sin(cae * Math.PI), y: p0.y + (pS.y - p0.y) * cae }, b = { x: p0.x - 60, y: VIA.pie };
  const base = { ...POSE.pie, torso: -6, cabeza: -34 };
  const sm = sube; // las manos siguen en su cadera hasta que está de pie
  const ang = conMano({ ...base, brazoB: [100 + 60 * sm, 140 + 30 * sm] }, (p.x - 14 - b.x) * sm + 40 * (1 - sm), (p.y - 30 - b.y) * sm - 60 * (1 - sm));
  const k = nudo(p), ap = { x: b.x + 22, y: b.y + 6 };
  return (
    <AbsoluteFill>
      <Plano cx={p0.x - 40} cy={p0.y + 60 + (pS.y - p0.y) * 0.6 * cae} z={1.6}>
        <Soga pts={[ap, { x: ap.x - 40, y: VIA.suelo - 8 }, { x: (ap.x + k.x) / 2 + 30, y: VIA.suelo - 8 }, k]} />
        <Persona p={b} ang={ang} aspecto={REPARTO.el} cara="serio" />
        <Ella p={p} ang={mix(AG, POSE.pie, cae)} cara={cae > 0 && cae < 1 ? "miedo" : cae >= 1 ? "alivio" : "esfuerzo"} />
      </Plano>
      {f < fP ? <Etiqueta texto="LO QUE CASI NADIE HACE" top={340} tam={70} desde={0} /> : <Etiqueta texto="SIN CHAPA: SE GUÍA" top={340} tam={84} desde={fP} />}
      {f >= fM && <Etiqueta texto="MANOS A SU CADERA" top={1700} tam={66} desde={fM} />}
    </AbsoluteFill>
  );
};

// 6 · «Un estudio alemán: más de la mitad de las caídas al suelo en rocódromos, por asegurar mal.»
//      DAV 2012-2013 (161 accidentes, 31 rocódromos): 58 % de las caídas al suelo (sin descuelgues), por asegurar mal.
//      Cifra grande contándose + la caída al suelo (asegurador lejos) debajo.
export const PDav: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fM = pal("mal.") ?? Math.round(d * 0.85);
  const n = Math.round(interpolate(f, [4, Math.max(10, fM - 4)], [0, 58], clamp));
  return (
    <AbsoluteFill>
      <Escena k={f - 8} x={LEJOS} cx={440} cy={2050} z={0.95} />
      <AbsoluteFill style={{ background: "linear-gradient(rgba(5,11,20,.92) 0%, rgba(5,11,20,.75) 34%, rgba(5,11,20,0) 52%)" }} />
      <div style={{ position: "absolute", top: 300, width: 1080, textAlign: "center", fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 62, color: "#fff" }}>de las caídas al suelo</div>
      <div style={{ position: "absolute", top: 380, width: 1080, textAlign: "center", fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 250, lineHeight: 1, color: "#FF6B5B" }}>{n} %</div>
      <div style={{ position: "absolute", top: 640, width: 1080, textAlign: "center", fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 64, color: "#fff" }}>por asegurar mal</div>
      <div style={{ position: "absolute", top: 740, width: 1080, textAlign: "center", fontFamily: "Figtree", fontWeight: 700, fontSize: 36, color: "#C9D2DE" }}>DAV · 161 accidentes · 31 rocódromos · sin descuelgues</div>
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
/** En «arriba» el lado LEJOS se corta antes del choque: el golpe se guarda para la escena del golpe (bucle «aún falta lo peor»). */
const TOPE_LEJOS = 9;
export const PArriba: React.FC<P> = () => {
  const f = useCurrentFrame(), corte = interpolate(f, [0, 8], [0, 1], clamp);
  return <Partida corte={corte} rotulos={["LEJOS", "CERCA"]} top={260} izq={<Alto x={LEJOS} k={Math.min(f - 10, TOPE_LEJOS)} />} der={<Alto x={MURO - 160} k={f - 10} />} />;
};
