// E101 «El GriGri no frena solo». Escenario propio: rocódromo al atardecer con ventanales altos (luz naranja baja que entra
// en haces), muro desplomado de paneles y la vía de presas azules. Reparto nuevo: Nerea asegura (melena oscura, sudadera
// granate); Iker escala (barba, camiseta amarilla, sin casco). Hilo visual: la pantalla del móvil, y los pips 1·2·3.
import React from "react";
import { AbsoluteFill, interpolate, random, Easing } from "remotion";
import { crearVia, PERFILES, Plano, Sala, aparato, type Via } from "../../piezas/kit";
import { Escalador, type Cara } from "../../piezas/Escalador";
import type { Aspecto } from "../../piezas/Rasgos";
import { C, PC, type Pt } from "../../piezas/kit/base";
import { ikBrazo } from "../../piezas/kit/rig";
import { Soga } from "../../piezas/kit/Cuerda";
export { T, F, ROJO, VERDE, AMA, cl, Rotulo, Grigri, Cuerda, type P } from "../Check/comun";
import { T, F, AMA, VERDE, cl } from "../Check/comun";

export const NEREA: Aspecto = { chaqueta: "#8E2F3C", chaquetaSombra: "#651F2A", pantalon: "#2B2F3A", casco: null, pelo: "#1B1210", peinado: "melena", piel: "#E6B58F", pielSombra: "#C48F69", manos: "piel" } as Aspecto;
export const IKER: Aspecto = { chaqueta: "#E8B828", chaquetaSombra: "#B48A16", pantalon: "#33404F", casco: null, pelo: "#2A1C14", peinado: "corto", barba: "#2A1C14", piel: "#B97E55", pielSombra: "#955F3B", manos: "piel" } as Aspecto;

/** Vía de rocódromo: cintas cada ~1,2 m (la 5.ª a 7 m, la 6.ª a 8,2 m). */
export const VIA: Via = crearVia({ perfil: PERFILES.desplome, metros: [2.2, 3.4, 4.6, 5.8, 7, 8.2, 9.4, 10.6] });
export const XA = VIA.xF(VIA.pie) + 330; // a ~1,9 m de la pared
export const XC = VIA.xF(VIA.pie) + 170; // pegada a la pared (para chapar)
export const ap = (x: number, dy = 0) => aparato(VIA, x, dy);
export const pop = (k: number) => (k <= 0 ? 0 : interpolate(k, [0, 6], [0.4, 1], { ...cl, easing: Easing.out(Easing.back(2.2)) }));

/** Fondo: nave con ventanales altos y cielo de atardecer; haces de luz cálida. Paralaje suave. */
const FondoAtardecer: React.FC<{ cx: number; cy: number; z: number }> = ({ cx, cy, z }) => {
  const px = (cx - 600) * 0.22, py = (cy - 1500) * 0.15, s = 1 + (z - 1) * 0.22;
  return (
    <g>
      <rect x={-300} y={-300} width={1700} height={2600} fill="#3A2F38" />
      <g transform={`translate(540 960) scale(${s}) translate(${-540 - px} ${-960 - py})`}>
        <defs><linearGradient id="e98-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5D6FA3" /><stop offset="0.55" stopColor="#E9956A" /><stop offset="1" stopColor="#F7C978" /></linearGradient></defs>
        {[0, 1, 2, 3].map((i) => <g key={i}>
          <rect x={-260 + i * 330} y={260} width={250} height={820} fill="url(#e98-cielo)" />
          <circle cx={-90 + i * 330} cy={900} r={i === 1 ? 70 : 0} fill="#FFE0A0" />
          <path d={`M${-260 + i * 330} 900 Q${-160 + i * 330} 860 ${-10 + i * 330} 920 L${-10 + i * 330} 1080 L${-260 + i * 330} 1080 Z`} fill="#6B4A5A" opacity={0.8} />
          <path d={`M${-135 + i * 330} 260 v820 M${-260 + i * 330} 670 h250`} stroke="#2A2228" strokeWidth={14} />
          <rect x={-260 + i * 330} y={260} width={250} height={820} fill="none" stroke="#2A2228" strokeWidth={18} />
        </g>)}
        <path d="M-300 200 H1400" stroke="#221B21" strokeWidth={30} />
        <path d="M-300 1080 L1400 1080 L1400 2600 L-300 2600 Z" fill="#4A3E4A" />
        {Array.from({ length: 36 }).map((_, i) => <ellipse key={i} cx={-280 + random(`mx${i}`) * 1600} cy={1120 + random(`my${i}`) * 800} rx={10 + random(`mr${i}`) * 10} ry={7} fill={["#D9B44A", "#C2553F", "#5FA37A", "#B77FC4"][i % 4]} opacity={0.4} />)}
      </g>
    </g>
  );
};
/** Haces de luz de atardecer por encima de todo (cálidos, suaves). */
const Haces: React.FC = () => (
  <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0, mixBlendMode: "screen", pointerEvents: "none" }}>
    {[0, 1, 2].map((i) => <path key={i} d={`M${-200 + i * 420} 0 L${80 + i * 420} 0 L${560 + i * 420} 1920 L${180 + i * 420} 1920 Z`} fill="#FFB36B" opacity={0.08} />)}
  </svg>
);
/** Plano del rocódromo con la vía azul. `filtro` para el rebobinado. */
export const Gym: React.FC<{ cx: number; cy: number; z: number; sh?: number; filtro?: string; via?: Via; children?: React.ReactNode }> = ({ cx, cy, z, sh, filtro, via = VIA, children }) => (
  <AbsoluteFill style={{ filter: filtro }}>
    <Plano via={via} cx={cx} cy={cy} z={z} sh={sh} decorado="sala" fondo={<FondoAtardecer cx={cx} cy={cy} z={z} />} mundo={<Sala xF={via.xF} suelo={via.suelo} cintas={via.chapas} color={via === VIA ? 3 : 0} />}>{children}</Plano>
    <Haces />
  </AbsoluteFill>
);

const cu = (d: string, w = 9) => <><path d={d} stroke={C.cuerdaS} strokeWidth={w + 4} fill="none" strokeLinecap="round" /><path d={d} stroke={C.cuerda} strokeWidth={w} fill="none" strokeLinecap="round" /></>;
/** Nerea asegurando. `movil` 0–1: la mano guía sube a la cara con el móvil y la cabeza baja (la mano de freno SIGUE en la cuerda).
 *  `comba` 0–1 cuerda floja hacia la 1.ª cinta · `feed` dar cuerda · `alza` mirar arriba · `dy` flexión/salto. */
export const Nerea: React.FC<{ x: number; movil?: number; comba?: number; feed?: number; alza?: number; dy?: number; cara?: Cara; vuelo?: number; pantalla?: number; cuerda?: boolean; paso?: number }> = ({ x, paso = 0, movil = 0, comba = 0.1, feed = 0, alza = 1, dy = 0, cara = "normal", vuelo = 0, pantalla = 1, cuerda = true }) => {
  const TO = -6, sp = Math.sin(paso), hip = { x, y: VIA.pie + dy - Math.abs(sp) * 5 }, a = ap(x, dy - Math.abs(sp) * 5), hacia = VIA.mos(0);
  const ctrl = { x: (a.x + hacia.x) / 2, y: (a.y + hacia.y) / 2 + comba * 300 };
  const q = (t: number) => ({ x: (1 - t) ** 2 * a.x + 2 * (1 - t) * t * ctrl.x + t * t * hacia.x, y: (1 - t) ** 2 * a.y + 2 * (1 - t) * t * ctrl.y + t * t * hacia.y });
  const guiaR = q((62 + feed * 44) / Math.max(120, Math.hypot(hacia.x - a.x, hacia.y - a.y)));
  const tel = { x: hip.x + 46, y: hip.y - 122 }; // a la altura del pecho, delante de la cara
  const guia = { x: guiaR.x + (tel.x - guiaR.x) * movil, y: guiaR.y + (tel.y - guiaR.y) * movil }, freno = { x: a.x + 10, y: a.y + 14 };
  const brazoB = ikBrazo(TO, guia.x - hip.x, guia.y - hip.y, -1), brazoA = ikBrazo(TO, freno.x - hip.x, freno.y - hip.y, 1);
  const pl = { x: x + 120, y: VIA.suelo - 8 }, l = (u: number, v: number) => u + (v - u) * vuelo;
  const cab = -32 * alza * (1 - movil) + 22 * movil;
  return (
    <g>
      {Array.from({ length: 7 }, (_, i) => <ellipse key={i} cx={pl.x + (random(`rz${i}`) - 0.5) * 50} cy={pl.y - i * 5} rx={62 - i * 3 + random(`rw${i}`) * 10} ry={16} fill="none" stroke={C.cuerda} strokeWidth={9} />)}
      <Escalador x={hip.x} y={hip.y} quien="simon" angulos={{ torso: TO + 4 * movil, cabeza: cab, brazoA, brazoB, piernaA: [l(12 + 26 * sp, 16), l(-14 * Math.max(0, -sp), -22)], piernaB: [l(-10 - 26 * sp, -4), l(-14 * Math.max(0, sp), -26)] }} cara={cara} aspecto={NEREA} mira={1} sombra={VIA.suelo} />
      {cuerda && <Soga pts={[a, { ...hacia, sag: comba * 300 }]} />}
      {cu(`M${a.x} ${a.y} L${freno.x} ${freno.y}`)}
      {cu(`M${freno.x} ${freno.y} C${freno.x + 30} ${freno.y + 70} ${pl.x - 40} ${pl.y - 90} ${pl.x - 10} ${pl.y - 14}`)}
      <rect x={a.x - 12} y={a.y - 10} width={22} height={26} rx={6} fill="#B8C0C8" stroke={PC.tinta} strokeWidth={4} />
      <circle cx={freno.x} cy={freno.y} r={13} fill={NEREA.piel} stroke={PC.tinta} strokeWidth={4} />
      {movil > 0.05 && <g transform={`translate(${guia.x - 4} ${guia.y - 14}) rotate(15) scale(1.1)`} opacity={Math.min(1, movil * 2)}>
        <rect x={-15} y={-26} width={30} height={52} rx={6} fill="#141B26" stroke={PC.tinta} strokeWidth={3} />
        <rect x={-11} y={-21} width={22} height={42} rx={3} fill="#9FD3FF" opacity={0.5 + 0.5 * pantalla} />
      </g>}
      <circle cx={guia.x} cy={guia.y} r={12} fill={NEREA.piel} stroke={PC.tinta} strokeWidth={4} />
    </g>
  );
};
/** Pips 1·2·3 bajo los subtítulos. */
export const Pips: React.FC<{ n: number; k: number; activo?: number }> = ({ n, k, activo = -1 }) => k <= 0 ? null : (
  <div style={{ position: "absolute", top: 470, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 22, transform: `scale(${pop(k)})` }}>
    {[1, 2, 3].map((i) => { const hecho = i <= n, on = i === activo; return (
      <div key={i} style={{ width: 92, height: 92, borderRadius: 46, border: `7px solid ${on ? AMA : T}`, background: hecho ? VERDE : on ? "rgba(5,11,20,.9)" : "rgba(255,255,255,.85)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F, fontWeight: 900, fontSize: 54, color: hecho || on ? "#fff" : T }}>{hecho ? "✓" : i}</div>
    ); })}
  </div>
);
/** Pantalla de móvil grande (feed genérico que se desplaza, sin marcas). Coordenadas de pantalla. */
export const MovilGrande: React.FC<{ x: number; y: number; s?: number; rot?: number; scroll?: number; brillo?: number; apagado?: number }> = ({ x, y, s = 1, rot = 0, scroll = 0, brillo = 1, apagado = 0 }) => {
  const W = 520, H = 980, cards = Array.from({ length: 8 }, (_, i) => i);
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <defs><clipPath id="e98-tel"><rect x={-W / 2} y={-H / 2} width={W} height={H} rx={52} /></clipPath>
        <radialGradient id="e98-glow"><stop offset="0" stopColor="#BFE3FF" stopOpacity={0.35 * brillo} /><stop offset="1" stopColor="#BFE3FF" stopOpacity={0} /></radialGradient></defs>
      <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
        <ellipse cx={0} cy={0} rx={W} ry={H * 0.7} fill="url(#e98-glow)" opacity={1 - apagado} />
        <rect x={-W / 2 - 24} y={-H / 2 - 24} width={W + 48} height={H + 48} rx={72} fill="#10161F" stroke={T} strokeWidth={10} />
        <g clipPath="url(#e98-tel)">
          <rect x={-W / 2} y={-H / 2} width={W} height={H} fill="#1E2633" />
          <g transform={`translate(0 ${-((scroll % 380) + 380)})`}>
            {cards.map((i) => { const yy = -H / 2 + i * 380, c = ["#E57A5A", "#5FA3D9", "#7CC48C", "#D9B44A", "#B77FC4"][i % 5]; return (
              <g key={i}><rect x={-W / 2 + 26} y={yy + 20} width={W - 52} height={290} rx={26} fill={c} opacity={0.9} />
                <circle cx={-W / 2 + 60} cy={yy + 346} r={20} fill="#C9D1DC" /><rect x={-W / 2 + 96} y={yy + 334} width={220} height={22} rx={11} fill="#C9D1DC" />
                <path d={`M${-40} ${yy + 130} l70 40 l-70 40 Z`} fill="#fff" opacity={0.85} /></g>
            ); })}
          </g>
          <rect x={-W / 2} y={-H / 2} width={W} height={H} fill="#fff" opacity={0.06 * brillo} />
          <rect x={-W / 2} y={-H / 2} width={W} height={H} fill="#05080D" opacity={apagado} />
        </g>
        <rect x={-60} y={-H / 2 - 14} width={120} height={14} rx={7} fill="#05080D" />
      </g>
    </svg>
  );
};
export const Fondo: React.FC<{ c?: string; children?: React.ReactNode }> = ({ c = "linear-gradient(#4A3E4A, #2E2730)", children }) => <AbsoluteFill style={{ background: c }}>{children}</AbsoluteFill>;
export type { Pt };
