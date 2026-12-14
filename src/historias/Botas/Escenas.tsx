// E110 «Botas que caducan sin usarlas» (colaboración con @sistemacima). Dominguer es su personaje: se usa su propio
// dibujo recortado (public/colab), de frente y quieto como en sus vídeos; el movimiento lo ponen los elementos.
import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { BotaPerfilDominguer } from "../../piezas/Dominguer";
import { Roca } from "../Hitos/rocas";
import { T, F, ROJO, AMA, cl } from "../Check/comun";

export type PB = { d: number; pal: (w: string) => number | undefined };

/** Cartel grande que se ajusta a su texto (HTML: nunca se sale del recuadro). */
export const Cartel: React.FC<{ t: string; k: number; top: number; fondo?: string; c?: string; tam?: number; rot?: number }> = ({ t, k, top, fondo = "#fff", c = T, tam = 104, rot = -3 }) => {
  const { fps } = useVideoConfig();
  if (k < 0) return null;
  const s = spring({ frame: k, fps, config: { damping: 11, stiffness: 170 } });
  return <div style={{ position: "absolute", top, width: 1080, display: "flex", justifyContent: "center" }}>
    <div style={{ fontFamily: F, fontWeight: 900, fontSize: tam, lineHeight: 1, color: c, background: fondo, border: `10px solid ${T}`, borderRadius: 30, padding: "18px 38px 22px", boxShadow: `10px 12px 0 ${T}`, transform: `rotate(${rot}deg) scale(${0.6 + 0.4 * s})`, whiteSpace: "nowrap" }}>{t}</div>
  </div>;
};

const Sendero: React.FC = () => (
  <AbsoluteFill><svg viewBox="0 0 1080 1920" width={1080} height={1920}>
    <defs><linearGradient id="bc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7FB3E0" /><stop offset="1" stopColor="#CFE3F2" /></linearGradient></defs>
    <rect width={1080} height={1920} fill="url(#bc)" />
    <path d="M-50 1300 L200 900 L420 1150 L700 820 L1130 1300 Z" fill="#8FA2B8" />
    <path d="M700 820 L760 900 L640 900 Z M200 900 L250 960 L150 960 Z" fill="#EEF3F8" />
    <rect y={1380} width={1080} height={540} fill="#C9B99C" />
    <path d="M-40 1560 Q540 1480 1120 1540 L1120 1700 Q540 1620 -40 1720 Z" fill="#E3D8C2" />
    {[[110, 1600, 60], [980, 1740, 46], [640, 1800, 52], [180, 1820, 70], [880, 1590, 40]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y})`}><Roca rx={r} ry={r * 0.55} seed={`b${i}`} tono="caliza" /></g>)}
    {/* la piedra donde pisa */}
    <g transform="translate(560 1640)"><Roca rx={300} ry={70} seed="pisa" tono="gris" trazo={6} /></g>
  </svg></AbsoluteFill>
);

// 1 · Gancho. Fotograma 0: primer plano de la bota pisando la piedra, «ESTABAN NUEVAS». Levanta el pie y la suela se
//     queda pegada a la piedra, abierta como una boca; caen migas de entresuela.
export const BGancho: React.FC<PB> = ({ d }) => {
  const f = useCurrentFrame();
  // paso: la bota sube y avanza; la suela, ya suelta, aletea colgando del talón
  const u = f / 30, x = 230 + u * 60, y = 1560 - 70 * Math.abs(Math.sin(u * 2.2)) - 20;
  const abre = 16 + 14 * Math.sin(u * 7) + interpolate(f, [0, 10], [6, 0], cl);
  const z = interpolate(f, [0, d], [1, 1.08], cl);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: "50% 80%" }}>
        <Sendero />
        <AbsoluteFill><svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <g transform={`translate(${x} ${y}) scale(2.3) rotate(${-4 - 4 * Math.sin(u * 2.2)})`}><BotaPerfilDominguer abre={abre} t={f} /></g>
        </svg></AbsoluteFill>
      </AbsoluteFill>
      <Cartel t="ESTABAN NUEVAS" k={f + 6} top={420} />
      <Cartel t="0 USOS" k={f - 2} top={620} fondo={ROJO} c="#fff" tam={72} rot={6} />
      {f > 18 && <Cartel t="¿¡LA SUELA!?" k={f - 18} top={1720} fondo={AMA} tam={76} rot={-2} />}
    </AbsoluteFill>
  );
};

// 2 · Dominguer de frente (su dibujo), con la suela en el suelo delante; cambia a la cara de susto.
export const BDominguer: React.FC<PB> = ({ d, pal }) => {
  const f = useCurrentFrame(), fS = pal("deshacen") ?? Math.round(d * 0.45);
  const susto = f >= fS;
  const k = interpolate(f, [fS - 2, fS + 4], [1.06, 1], cl);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(#0B1220, #1F2B44)" }}>
      <AbsoluteFill><svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        {Array.from({ length: 60 }, (_, i) => <circle key={i} cx={(i * 137) % 1080} cy={(i * 241) % 1100} r={i % 4 ? 2 : 3} fill="#fff" opacity={0.5} />)}
        <path d="M-50 1500 L260 1080 L480 1330 L760 1000 L1130 1500 Z" fill="#26324A" />
        <path d="M260 1080 L310 1150 L210 1150 Z M760 1000 L820 1080 L700 1080 Z" fill="#DDE6F0" />
        <rect y={1640} width={1080} height={280} fill="#C9B99C" />
      </svg></AbsoluteFill>
      <Img src={staticFile(`colab/dominguer-${susto ? "susto" : "normal"}.png`)} style={{ position: "absolute", left: 540 - 240 * k, top: 1700 - 1188 * k, width: 480 * k }} />
      <Cartel t={susto ? "…Y SE DESHACEN" : "COMO NUEVAS"} k={susto ? f - fS : f} top={360} fondo={susto ? ROJO : "#fff"} c={susto ? "#fff" : T} />
    </AbsoluteFill>
  );
};
