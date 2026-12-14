// E110 «Botas que caducan sin usarlas» (colaboración con @sistemacima). Dominguer es su personaje: se usa su propio
// dibujo recortado (public/colab), de frente y quieto como en sus vídeos; el movimiento lo ponen los elementos.
import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { BotaPerfilDominguer } from "../../piezas/Dominguer";
import { Roca } from "../Hitos/rocas";
import { T, F, ROJO, AMA, VERDE, cl } from "../Check/comun";
import { Escalador } from "../../piezas/Escalador";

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

// 0 · Apertura (≈1 s): Dominguer de frente y grande, «ESTABAN NUEVAS» y «0 USOS»; empuja la cámara hacia sus botas.
export const BAbre: React.FC<PB> = ({ d }) => {
  const f = useCurrentFrame();
  const z = interpolate(f, [d - 10, d], [1, 2.6], { ...cl, easing: Easing.in(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: "linear-gradient(#0B1220, #1F2B44)" }}>
      <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: "50% 92%" }}>
        <AbsoluteFill><svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          {Array.from({ length: 60 }, (_, i) => <circle key={i} cx={(i * 137) % 1080} cy={(i * 241) % 1100} r={i % 4 ? 2 : 3} fill="#fff" opacity={0.5} />)}
          <path d="M-50 1500 L260 1080 L480 1330 L760 1000 L1130 1500 Z" fill="#26324A" />
          <rect y={1700} width={1080} height={220} fill="#C9B99C" />
        </svg></AbsoluteFill>
        <Img src={staticFile("colab/dominguer-normal.png")} style={{ position: "absolute", left: 540 - 270, top: 1740 - 1323, width: 540 }} />
      </AbsoluteFill>
      <Cartel t="ESTABAN NUEVAS" k={f + 6} top={330} />
      <Cartel t="0 USOS" k={f + 2} top={1180} fondo={ROJO} c="#fff" tam={72} rot={8} />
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

// ───────────────────────── resto del vídeo ─────────────────────────

const IKER = { chaqueta: "#E8B828", chaquetaSombra: "#B48A16", pantalon: "#33404F", casco: null, pelo: "#2A1C14", peinado: "corto", barba: "#2A1C14", piel: "#B97E55", pielSombra: "#955F3B", manos: "piel" } as any;
const NEREA = { chaqueta: "#2FA39A", chaquetaSombra: "#1F7A72", pantalon: "#2B2F3A", casco: null, pelo: "#1B1210", peinado: "coleta", piel: "#E6B58F", pielSombra: "#C48F69", manos: "piel" } as any;

const Fondo: React.FC<{ c?: [string, string]; children?: React.ReactNode }> = ({ c = ["#18233A", "#2B3B5C"], children }) => (
  <AbsoluteFill style={{ background: `linear-gradient(${c[0]}, ${c[1]})` }}>{children}</AbsoluteFill>
);
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <AbsoluteFill><svg viewBox="0 0 1080 1920" width={1080} height={1920}>{children}</svg></AbsoluteFill>;
const pop = (f: number, k: number, fps = 30) => (k < 0 ? 0 : spring({ frame: f - k, fps, config: { damping: 11, stiffness: 170 } }));

/** Reloj de la prueba (bucle abierto): aparece con la promesa y se queda arriba a la derecha hasta la prueba. */
export const Reloj: React.FC<{ k: number; seg?: number }> = ({ k, seg = 10 }) => {
  if (k < 0) return null;
  const s = spring({ frame: k, fps: 30, config: { damping: 10 } }), late = 1 + 0.06 * Math.sin(k / 4);
  return <div style={{ position: "absolute", right: 40, top: 1540, transform: `scale(${s * late}) rotate(6deg)`, fontFamily: F, fontWeight: 900, fontSize: 52, background: AMA, color: T, border: `8px solid ${T}`, borderRadius: 24, padding: "8px 22px", boxShadow: `6px 8px 0 ${T}` }}>🔑 {Math.max(0, Math.ceil(seg))} s</div>;
};

/** Bota en corte: caña, entresuela (PU) y suela, con etiquetas. `dano` 0–1 agrieta la entresuela por dentro. */
const Corte: React.FC<{ x: number; y: number; s: number; f: number; dano: number; marca: number; gotas: number }> = ({ x, y, s, f, dano, marca, gotas }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-10 -230 L94 -236 L98 -120 L-10 -112 Z" fill="#9A6A3E" stroke={T} strokeWidth={6} />
    <rect x={-14} y={-252} width={114} height={26} rx={6} fill="#D9502F" stroke={T} strokeWidth={6} />
    <path d="M-10 -120 L100 -126 Q150 -100 196 -80 Q236 -66 240 -48 L240 -40 L-14 -40 Q-24 -70 -10 -120 Z" fill="#8A5A33" stroke={T} strokeWidth={6} strokeLinejoin="round" />
    {/* entresuela: el corte se ve por dentro */}
    <rect x={-16} y={-40} width={258} height={30} fill={dano > 0.5 ? "#E2D3AE" : "#F3EBD6"} stroke={T} strokeWidth={6} />
    {marca > 0 && <rect x={-22} y={-46} width={270} height={42} rx={10} fill="none" stroke={AMA} strokeWidth={8} opacity={0.6 + 0.4 * Math.sin(f / 3)} />}
    {Array.from({ length: 16 }, (_, i) => <circle key={i} cx={-4 + i * 16} cy={-25 + ((i * 7) % 3 - 1) * 6} r={3} fill="#D8C9A4" />)}
    {Array.from({ length: Math.round(dano * 9) }, (_, i) => <path key={i} d={`M${6 + i * 27} -40 l8 9 l-7 8 l6 9`} stroke="#6B5A3A" strokeWidth={3} fill="none" />)}
    {Array.from({ length: 6 }, (_, i) => { const c = ((f * 1.2 + i * 17) % 40) / 40; return gotas > 0 ? <path key={i} d={`M${10 + i * 42} ${-90 + c * 70} q-8 12 0 18 q8 -6 0 -18 Z`} fill="#7EC3F2" stroke="#3F7FB8" strokeWidth={2} opacity={gotas * (1 - c)} /> : null; })}
    <rect x={-16} y={-10} width={258} height={8} fill="#F2C23A" stroke={T} strokeWidth={5} />
    <path d={`M-16 -2 L242 -2 L240 14 ${Array.from({ length: 11 }, (_, i) => `L${226 - i * 22} 14 L${222 - i * 22} 22 L${212 - i * 22} 22 L${208 - i * 22} 14`).join(" ")} L-14 14 Z`} fill="#1E1E22" stroke={T} strokeWidth={6} strokeLinejoin="round" />
  </g>
);

// 3 · «Ni un solo uso, y la suela se despega a mitad de subida.» Cuenta de usos a 0 + barra de subida que se para a la mitad.
export const BUso: React.FC<PB> = ({ d, pal }) => {
  const f = useCurrentFrame(), fM = pal("mitad") ?? Math.round(d * 0.6);
  const sube = interpolate(f, [fM - 14, fM + 4], [0, 0.5], { ...cl, easing: Easing.out(Easing.quad) });
  return (
    <Fondo>
      <div style={{ position: "absolute", top: 420, width: 1080, textAlign: "center", fontFamily: F, fontWeight: 900, color: "#fff" }}>
        <div style={{ fontSize: 60, opacity: 0.8 }}>USOS</div>
        <div style={{ fontSize: 300, lineHeight: 1, color: AMA, transform: `scale(${0.7 + 0.3 * pop(f, 0)})`, WebkitTextStroke: `10px ${T}`, paintOrder: "stroke" }}>0</div>
      </div>
      {/* barra de subida: refugio → cima */}
      {f > fM - 16 && <div style={{ position: "absolute", left: 140, top: 1120, width: 800, transform: `scale(${pop(f, fM - 16)})` }}>
        <div style={{ height: 60, background: "#3A4A6A", border: `8px solid ${T}`, borderRadius: 30, overflow: "hidden" }}><div style={{ width: `${sube * 100}%`, height: "100%", background: VERDE }} /></div>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: F, fontWeight: 900, fontSize: 44, color: "#fff", marginTop: 14 }}><span>PARKING</span><span>⛰️ CIMA</span></div>
        {f >= fM + 2 && <div style={{ position: "absolute", left: `${sube * 100}%`, top: -110, transform: `translateX(-50%) scale(${pop(f, fM + 2)})`, fontSize: 90 }}>💥</div>}
      </div>}
      {f >= fM + 2 && <Cartel t="SUELA FUERA" k={f - fM - 2} top={1400} fondo={ROJO} c="#fff" tam={84} />}
    </Fondo>
  );
};

// 4 · «¿Cómo se rompe algo que nunca has usado?» La bota nueva en su caja, girando, con un «?» enorme.
export const BPregunta: React.FC<PB> = () => {
  const f = useCurrentFrame();
  return (
    <Fondo c={["#2A1E3A", "#3F2B55"]}>
      <Svg>
        <g transform={`translate(540 1250) rotate(${Math.sin(f / 6) * 6})`}>
          <rect x={-330} y={-60} width={660} height={200} fill="#C9935A" stroke={T} strokeWidth={8} />
          <path d="M-330 -60 L-280 -140 L380 -140 L330 -60 Z" fill="#DDAA70" stroke={T} strokeWidth={8} />
          <g transform="translate(-260 -20) scale(2.1)"><Corte x={0} y={0} s={1} f={f} dano={0} marca={0} gotas={0} /></g>
          <g transform="translate(250 -160) rotate(14)"><rect x={-90} y={-36} width={180} height={72} rx={10} fill="#FFF7E6" stroke={T} strokeWidth={6} /><text x={0} y={16} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={42} fill={ROJO}>NUEVAS</text></g>
        </g>
      </Svg>
      <div style={{ position: "absolute", top: 400, width: 1080, textAlign: "center", fontFamily: F, fontWeight: 900, fontSize: 420, color: AMA, WebkitTextStroke: `12px ${T}`, paintOrder: "stroke", transform: `scale(${0.6 + 0.4 * pop(f, 0)}) rotate(${Math.sin(f / 5) * 5}deg)` }}>?</div>
    </Fondo>
  );
};

// 5 · «Te lo explico, y te digo cómo comprobar las tuyas en diez segundos.» Aparece el reloj de 10 s (se queda).
export const BPromesa: React.FC<PB> = ({ pal, d }) => {
  const f = useCurrentFrame(), fD = pal("diez") ?? Math.round(d * 0.7);
  return (
    <Fondo c={["#2A1E3A", "#3F2B55"]}>
      <div style={{ position: "absolute", top: 700, width: 1080, display: "flex", justifyContent: "center", gap: 30 }}>
        {[["👢", "TUS BOTAS"], ["🔑", "UNA LLAVE"], ["⏱️", "10 s"]].map(([e, t], i) => <div key={i} style={{ transform: `scale(${pop(f, i * 6)})`, textAlign: "center", fontFamily: F, fontWeight: 900, color: "#fff" }}><div style={{ fontSize: 230 }}>{e}</div><div style={{ fontSize: 52 }}>{t}</div></div>)}
      </div>
      <Reloj k={f - fD} />
    </Fondo>
  );
};

// 6 · «La entresuela de muchas botas es de poliuretano, y envejece aunque no las uses.» Corte con capas; luego armario
//      con un calendario que pasa años.
export const BCorte: React.FC<PB> = ({ d, pal }) => {
  const f = useCurrentFrame(), fA = pal("envejece") ?? Math.round(d * 0.55);
  const anio = Math.floor(interpolate(f, [fA, d], [2019, 2026], cl));
  return (
    <Fondo>
      <Svg>
        {f < fA ? <g>
          <Corte x={170} y={1300} s={3} f={f} dano={0} marca={f > 10 ? 1 : 0} gotas={0} />
          {f > 10 && <path d={`M540 ${1440 - 10 * Math.sin(f / 3)} L540 1300`} stroke={AMA} strokeWidth={14} strokeLinecap="round" />}
        </g> : <g>
          {/* armario abierto con la caja de botas y el calendario */}
          <rect x={190} y={700} width={700} height={900} fill="#6B4A32" stroke={T} strokeWidth={10} />
          <rect x={220} y={730} width={640} height={840} fill="#3B2A1E" />
          <rect x={220} y={1200} width={640} height={16} fill="#8A6648" />
          <g transform="translate(300 1140)"><rect width={300} height={70} fill="#C9935A" stroke={T} strokeWidth={6} /><text x={150} y={48} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={34} fill={T}>BOTAS</text></g>
          {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={260 + ((i * 97) % 560)} cy={780 + ((i * 53) % 380)} r={2} fill="#9A8A7A" opacity={0.6} />)}
          <g transform={`translate(700 1000) rotate(-4)`}><rect x={-110} y={-120} width={220} height={240} rx={14} fill="#F6F1E7" stroke={T} strokeWidth={8} /><rect x={-110} y={-120} width={220} height={60} rx={14} fill={ROJO} stroke={T} strokeWidth={8} /><text x={0} y={60} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={84} fill={T}>{anio}</text></g>
        </g>}
      </Svg>
      {f < fA && f > 10 && <Cartel t="ENTRESUELA = PU" k={f - 10} top={1460} fondo={AMA} tam={80} />}
      {f >= fA && <Cartel t="SIN USARLAS" k={f - fA} top={1680} fondo={AMA} tam={80} />}
      <Reloj k={50} />
    </Fondo>
  );
};

// 7 · «La humedad la va deshaciendo por dentro, y un día la suela se suelta. Por fuera, parecen nuevas.»
export const BHumedad: React.FC<PB> = ({ d, pal }) => {
  const f = useCurrentFrame(), fS = pal("suelta.") ?? Math.round(d * 0.55), fF = pal("fuera,") ?? Math.round(d * 0.75);
  const dano = interpolate(f, [4, fS], [0, 1], cl);
  return (
    <Fondo>
      <Svg>
        {f < fF ? <g>
          <Corte x={170} y={1300} s={3} f={f} dano={dano} marca={0} gotas={1} />
          {f >= fS && <g transform={`translate(120 ${1300 + 30 + Math.min(120, (f - fS) * 10)}) rotate(${Math.min(14, (f - fS) * 1.5)})`}><rect x={0} y={0} width={760} height={50} fill="#1E1E22" stroke={T} strokeWidth={8} /></g>}
        </g> : <g>
          <g transform="translate(80 1300) scale(1.85)"><Corte x={0} y={0} s={1} f={f} dano={0} marca={0} gotas={0} /></g>
          <g transform="translate(570 1300) scale(1.85)"><Corte x={0} y={0} s={1} f={f} dano={1} marca={0} gotas={0} /></g>
        </g>}
      </Svg>
      {f < fF ? <Cartel t="POR DENTRO" k={f} top={420} fondo="#fff" tam={84} />
        : <><Cartel t="POR FUERA: NUEVAS ✓" k={f - fF} top={420} fondo={VERDE} c="#fff" tam={64} rot={-2} /><Cartel t="POR DENTRO ✗" k={f - fF - 6} top={1500} fondo={ROJO} c="#fff" tam={64} rot={2} /></>}
      <Reloj k={50} />
    </Fondo>
  );
};

// 8 · «Según Hanwag, los primeros signos pueden aparecer hacia los seis o siete años desde que se fabricaron.»
export const BAnios: React.FC<PB> = ({ d, pal }) => {
  const f = useCurrentFrame(), fS = pal("seis") ?? Math.round(d * 0.5);
  const n = interpolate(f, [2, fS + 10], [0, 7], cl);
  return (
    <Fondo>
      <div style={{ position: "absolute", top: 520, width: 1080, textAlign: "center", fontFamily: F, fontWeight: 900, color: "#fff" }}>
        <div style={{ fontSize: 56, opacity: 0.85 }}>AÑOS DESDE QUE SE FABRICARON</div>
        <div style={{ fontSize: 340, lineHeight: 1, color: n >= 6 ? ROJO : "#fff", WebkitTextStroke: `10px ${T}`, paintOrder: "stroke" }}>{Math.floor(n)}</div>
      </div>
      <div style={{ position: "absolute", left: 120, top: 1080, width: 840, display: "flex", gap: 10 }}>
        {Array.from({ length: 8 }, (_, i) => <div key={i} style={{ flex: 1, height: 90, borderRadius: 14, border: `6px solid ${T}`, background: i < n ? (i >= 6 ? ROJO : i >= 5 ? AMA : VERDE) : "#3A4A6A" }} />)}
      </div>
      {f >= fS && <Cartel t="6–7 AÑOS · HANWAG" k={f - fS} top={1300} fondo={AMA} tam={74} />}
      <Reloj k={50} />
    </Fondo>
  );
};

// 9 · La prueba de la llave: ✓ cede y se cierra / ✗ dura o se desmorona. El reloj corre de 10 a 0.
export const BLlave: React.FC<PB> = ({ d, pal }) => {
  const f = useCurrentFrame(), fB = pal("cede") ?? Math.round(d * 0.4), fM = pal("dura") ?? Math.round(d * 0.7);
  const malo = f >= fM - 4;
  const ciclo = ((f - (malo ? fM - 4 : 0)) % 40) / 40, aprieta = Math.sin(Math.min(1, ciclo * 2) * Math.PI);
  return (
    <Fondo c={malo ? ["#3A1820", "#5A2230"] : ["#14301F", "#1F4A30"]}>
      <Svg>
        <g transform="translate(60 1250) scale(3.6)"><Corte x={0} y={0} s={1} f={f} dano={malo ? 1 : 0} marca={0} gotas={0} /></g>
        {/* llave apretando la entresuela */}
        <g transform={`translate(560 ${1130 + aprieta * 40}) rotate(-20)`}>
          <circle cx={0} cy={-170} r={70} fill="#D8B54A" stroke={T} strokeWidth={8} /><circle cx={0} cy={-170} r={24} fill="#18233A" stroke={T} strokeWidth={6} />
          <rect x={-16} y={-110} width={32} height={130} fill="#D8B54A" stroke={T} strokeWidth={8} />
          <path d="M16 -40 l26 0 l0 16 l-14 0 l0 14 l-12 0" fill="#D8B54A" stroke={T} strokeWidth={6} />
        </g>
        {/* marca: buena se cierra; mala se queda y se desmorona */}
        {!malo && aprieta > 0.2 && <ellipse cx={580} cy={1180} rx={30 * aprieta} ry={10 * aprieta} fill="#C9B98F" />}
        {malo && <g>{Array.from({ length: 8 }, (_, i) => { const c = ((f + i * 9) % 30) / 30; return <rect key={i} x={540 + i * 14} y={1190 + c * 160} width={14} height={10} fill="#E9DEC2" stroke={T} strokeWidth={2} transform={`rotate(${i * 40 + f * 7} ${547 + i * 14} ${1195 + c * 160})`} />; })}<path d="M520 1150 l30 20 l-20 14 l40 10" stroke={T} strokeWidth={5} fill="none" /></g>}
      </Svg>
      {!malo ? <Cartel t={f >= fB ? "CEDE Y SE CIERRA ✓" : "APRIETA CON UNA LLAVE"} k={f >= fB ? f - fB : f} top={420} fondo={f >= fB ? VERDE : "#fff"} c={f >= fB ? "#fff" : T} tam={66} />
        : <Cartel t="DURA O SE DESHACE ✗" k={f - fM + 4} top={420} fondo={ROJO} c="#fff" tam={66} />}
      <Reloj k={50} seg={10 - (f / d) * 10} />
    </Fondo>
  );
};

/** Arnés colgando de la mano por el cinturón (vista de frente): cinturón acolchado con hebilla, portamateriales,
 *  anillo de aseguramiento rojo y dos perneras acolchadas. Origen = donde lo sujeta la mano (centro del cinturón). */
const Arnes: React.FC<{ x: number; y: number; s?: number; etiqueta?: boolean; t?: number }> = ({ x, y, s = 1, etiqueta, t = 0 }) => {
  const acol = (d: string, w: number) => <><path d={d} fill="none" stroke={T} strokeWidth={w + 8} strokeLinecap="round" /><path d={d} fill="none" stroke="#3A4656" strokeWidth={w} strokeLinecap="round" /><path d={d} fill="none" stroke="#F07A2E" strokeWidth={w * 0.22} strokeLinecap="round" /></>;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t / 10) * 3})`}>
      {/* portamateriales */}
      {[-70, -40, 40, 70].map((gx) => <path key={gx} d={`M${gx - 10} 18 q10 22 20 0`} stroke="#8A93A3" strokeWidth={5} fill="none" />)}
      {/* cinturón (curva de frente, más ancho delante) */}
      {acol("M-92 0 Q0 40 92 0", 26)}
      <path d="M-92 0 Q0 -26 92 0" stroke={T} strokeWidth={10} fill="none" opacity={0.8} />
      <rect x={-18} y={4} width={36} height={22} rx={5} fill="#C9CED6" stroke={T} strokeWidth={4} />
      {/* anillo ventral */}
      <path d="M0 28 L0 74" stroke={T} strokeWidth={16} strokeLinecap="round" /><path d="M0 28 L0 74" stroke="#E5483B" strokeWidth={9} strokeLinecap="round" />
      {/* perneras */}
      <g transform="translate(-44 98) rotate(10)">{acol("M-38 0 a38 24 0 1 0 76 0 a38 24 0 1 0 -76 0", 18)}</g>
      <g transform="translate(44 98) rotate(-10)">{acol("M-38 0 a38 24 0 1 0 76 0 a38 24 0 1 0 -76 0", 18)}</g>
      <path d="M-10 74 L-24 84 M10 74 L24 84" stroke={T} strokeWidth={8} strokeLinecap="round" />
      {etiqueta && <g transform="translate(86 20) rotate(14)"><path d="M0 0 L40 10" stroke={T} strokeWidth={3} /><rect x={38} y={-8} width={84} height={44} rx={6} fill="#FFF7E6" stroke={T} strokeWidth={4} /><text x={80} y={21} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={20} fill={ROJO}>NUEVO</text></g>}
    </g>
  );
};

// 10 · Arnés: Iker saca su arnés sin estrenar del armario; etiqueta «03/2012»; contador hasta 2026; «14 AÑOS» vs «MÁX. 10».
const SC = 2.6, HIP = 1720 - 128 * SC;
const ManoArnes = (x: number) => [x + 101 * SC, HIP - 83 * SC];
export const BArnes: React.FC<PB> = ({ d, pal }) => {
  const f = useCurrentFrame(), fP = pal("petzl") ?? Math.round(d * 0.35), fE = pal("etiqueta,") ?? Math.round(d * 0.75), fS = pal("estrenar.") ?? Math.round(d * 0.6);
  const fC = pal("cuerda,") ?? Math.round(d * 0.2), fG = pal("guardalo") ?? Math.round(d * 0.85);
  const cuerda = interpolate(f, [fC - 6, fC + 6], [0, 1], cl);
  const anio = Math.floor(interpolate(f, [fP - 4, fP + 30], [2012, 2026], cl));
  const susto = f >= fP + 30;
  const sube = interpolate(f, [0, 12], [80, 0], { ...cl, easing: Easing.out(Easing.back(1.6)) });
  const [mx, my] = ManoArnes(250);
  return (
    <Fondo c={["#1F2B44", "#33466B"]}>
      <Svg>
        <rect y={1720} width={1080} height={200} fill="#5A4A3E" />
        <rect x={700} y={760} width={360} height={960} fill="#6B4A32" stroke={T} strokeWidth={10} /><rect x={725} y={785} width={310} height={910} fill="#3B2A1E" />
        <Escalador x={860} y={HIP} s={SC} quien="simon" aspecto={NEREA} mira={-1} cara={susto ? "risa" : "normal"} />
        <Escalador x={250} y={HIP} s={SC} quien="joe" aspecto={IKER} cara={susto ? "miedo" : "normal"} angulos={{ torso: 0, cabeza: 14, brazoA: [80, 95], brazoB: [-10, -4], piernaA: [6, 0], piernaB: [-6, 0] }} />
        <g transform={`translate(0 ${sube})`}>
          {/* cuerda atada al arnés (nudo de ocho en el anillo), sube y sale de cuadro: nunca suelta */}
          {cuerda > 0 && <g opacity={cuerda}>
            <path d={`M${mx + 30} ${my + 10 + 60 * 1.9} C${mx + 120} ${my - 200} ${mx + 40} ${my - 500} ${mx + 90} -40`} stroke={T} strokeWidth={26} fill="none" strokeDasharray={`${cuerda * 1600} 2000`} />
            <path d={`M${mx + 30} ${my + 10 + 60 * 1.9} C${mx + 120} ${my - 200} ${mx + 40} ${my - 500} ${mx + 90} -40`} stroke="#F07A2E" strokeWidth={16} fill="none" strokeDasharray={`${cuerda * 1600} 2000`} />
            <ellipse cx={mx + 30} cy={my + 10 + 60 * 1.9} rx={26} ry={34} fill="#F07A2E" stroke={T} strokeWidth={6} />
            <path d={`M${mx + 18} ${my - 8 + 60 * 1.9} q12 18 24 0 M${mx + 18} ${my + 26 + 60 * 1.9} q12 -18 24 0`} stroke={T} strokeWidth={4} fill="none" />
          </g>}
          <Arnes x={mx + 30} y={my + 10} s={1.9} etiqueta t={f} />
        </g>
      </Svg>
      {f >= fC && f < fP - 2 && <Cartel t="TE UNE A LA CUERDA" k={f - fC} top={420} fondo={AMA} tam={72} />}
      {f >= fP - 2 && f < fP + 34 && <div style={{ position: "absolute", left: 300, top: 400, width: 480, transform: `rotate(-4deg) scale(${pop(f, fP - 2)})`, background: "#F7F4EE", border: `10px solid ${T}`, borderRadius: 24, padding: "20px 26px", boxShadow: `8px 10px 0 ${T}`, fontFamily: F, color: T, textAlign: "center" }}>
        <div style={{ fontWeight: 900, fontSize: 34, letterSpacing: 2, color: "#8A8274" }}>ETIQUETA · FABRICADO</div>
        <div style={{ fontWeight: 900, fontSize: 120, lineHeight: 1.05 }}>{f < fP - 4 ? "03/2012" : anio}</div>
      </div>}
      {susto && <><Cartel t="14 AÑOS" k={f - fP - 30} top={400} fondo={ROJO} c="#fff" tam={110} /><Cartel t="MÁX. 10 · PETZL" k={f - fP - 36} top={580} fondo={AMA} tam={64} rot={3} /></>}
      {f >= fS && f < fE && <Cartel t="AUNQUE ESTÉ SIN ESTRENAR" k={f - fS} top={1760} fondo="#fff" tam={52} />}
      {f >= fE && f < fG && <Cartel t="MIRA LA ETIQUETA 🔎" k={f - fE} top={1760} fondo="#fff" tam={60} />}
      {f >= fG && <div style={{ position: "absolute", top: 1730, width: 1080, display: "flex", justifyContent: "center", gap: 26 }}>
        {[["☀️", "SIN SOL"], ["💧", "SECO"]].map(([e, t], i) => <div key={i} style={{ transform: `scale(${pop(f, fG + i * 6)}) rotate(${i ? 3 : -3}deg)`, background: "#fff", border: `8px solid ${T}`, borderRadius: 22, padding: "6px 22px", boxShadow: `6px 7px 0 ${T}`, fontFamily: F, fontWeight: 900, fontSize: 66, color: T, display: "flex", alignItems: "center", gap: 12 }}><span style={{ position: "relative" }}>{e}<span style={{ position: "absolute", left: -6, top: -8, fontSize: 70, color: ROJO }}>✕</span></span>{t}</div>)}
      </div>}
    </Fondo>
  );
};

// 11 · CTA: Iker con el arnés y Nerea; las dos cuentas.
export const BCta: React.FC<PB> = () => {
  const f = useCurrentFrame(), [mx, my] = ManoArnes(250);
  return (
    <Fondo c={["#1F2B44", "#33466B"]}>
      <Svg>
        <rect y={1720} width={1080} height={200} fill="#5A4A3E" />
        <Escalador x={860} y={HIP} s={SC} quien="simon" aspecto={NEREA} mira={-1} cara="risa" />
        <Escalador x={250} y={HIP} s={SC} quien="joe" aspecto={IKER} angulos={{ torso: 0, cabeza: 6, brazoA: [80, 95], brazoB: [-10, -4], piernaA: [6, 0], piernaB: [-6, 0] }} />
        <Arnes x={mx + 30} y={my + 10} s={1.9} t={f} />
      </Svg>
      <Cartel t="MÁNDASELO A QUIEN" k={f} top={400} tam={72} />
      <Cartel t="LO GUARDA TODO 📦" k={f - 5} top={540} fondo={AMA} tam={72} rot={3} />
      <div style={{ position: "absolute", top: 1770, width: 1080, textAlign: "center", fontFamily: F, fontWeight: 900, fontSize: 46, color: "#fff", opacity: Math.min(1, f / 10) }}>@sistemacima × @ultimo.pegue</div>
    </Fondo>
  );
};
