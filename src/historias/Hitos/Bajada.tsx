// E104 v4 «La bajada». Mundo propio, vista de lado:
//  - meseta de la cima (x 0…1500) con el PRECIPICIO en x=1500 (cae al valle, a la derecha, contra el atardecer);
//  - la bajada buena va hacia la izquierda por una pedrera en pendiente, marcada con hitos (HITOS_B);
//  - a media bajada, un espolón (ESPOLON) por encima de la senda: ahí el gnomo hace su torre de selfi; detrás, un corte.
//  La luz va cayendo durante todo el vídeo (luz 1 → 0).
import React from "react";
import { AbsoluteFill, interpolate, random, spring, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { Escalador } from "../../piezas/Escalador";
import type { Aspecto } from "../../piezas/Rasgos";
import { Chip } from "../../piezas/kit";
import { Hito, Gnomo, IKER, NEREA, VERDE, AMA, ROJO, T, F, cl, lerp, ease, type P } from "./comun";
import { Pegatina } from "./piezas";

// ── terreno ────────────────────────────────────────────────────────────────────────────────────────────────
export const BORDE = 1500, ESPOLON = -1450;
/** Altura del suelo en x (la senda). */
export const G = (x: number) => {
  if (x >= 0) return 820 + Math.sin(x / 210) * 10;
  const b = 820 + -x * 0.36 + Math.sin(x / 180) * 12;
  return b;
};
export const HITOS_B = [-180, -560, -940, -1880, -2260, -2640];
const ESP_TOP = (x: number) => G(x) - 260 + Math.abs(x - ESPOLON) * 0.9; // techo del espolón (roca encima de la senda)

/** Cielo de atardecer que se apaga (luz 1 → 0) y sol que baja tras el valle. */
const Cielo: React.FC<{ luz: number; cx: number }> = ({ luz, cx }) => {
  const a = luz, top = mix("#141B3A", "#6E5FA4", a), mid = mix("#2A2350", "#F0875A", a), bot = mix("#3A2E4E", "#FFD27A", a);
  const sol = 1080 + (1 - a) * 900;
  return (
    <g>
      <defs><linearGradient id="b-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="0.55" stopColor={mid} /><stop offset="0.85" stopColor={bot} /></linearGradient>
        <radialGradient id="b-sol"><stop offset="0" stopColor="#FFF1B8" /><stop offset="0.4" stopColor="#FFC56B" stopOpacity={0.9} /><stop offset="1" stopColor="#FF8A4C" stopOpacity={0} /></radialGradient></defs>
      <rect x={-5000} y={-1000} width={10000} height={5000} fill="url(#b-cielo)" />
      <circle cx={cx + 420} cy={sol} r={560} fill="url(#b-sol)" opacity={0.9 * a + 0.1} />
      <circle cx={cx + 420} cy={sol} r={120} fill="#FFE6A0" opacity={a} />
      {a < 0.6 && Array.from({ length: 60 }, (_, i) => <circle key={i} cx={-4000 + random(`e${i}`) * 9000} cy={-800 + random(`f${i}`) * 1300} r={2 + random(`g${i}`) * 3} fill="#fff" opacity={(0.6 - a) * 1.4} />)}
      {/* cordilleras lejanas con paralaje */}
      <g transform={`translate(${cx * 0.55} 0)`}><path d="M-6000 1500 L-4800 700 L-4000 1100 L-3100 620 L-2200 1050 L-1300 560 L-300 1000 L700 640 L1700 1080 L2600 700 L3600 1120 L4600 760 L6000 1200 L6000 2600 L-6000 2600 Z" fill={mix("#1E2343", "#7A5E86", a)} /></g>
      <g transform={`translate(${cx * 0.3} 0)`}><path d="M-6000 1800 L-4300 1200 L-3300 1500 L-2000 1150 L-800 1550 L600 1250 L2000 1650 L3400 1300 L6000 1700 L6000 2800 L-6000 2800 Z" fill={mix("#171B33", "#5B4B6E", a)} /></g>
    </g>
  );
};
const mix = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, t)))).join(",")})`;
};

/** Terreno: meseta, precipicio (con pared iluminada por el sol), pedrera de bajada, senda y espolón. */
const Terreno: React.FC<{ luz: number }> = ({ luz }) => {
  const xs = Array.from({ length: 140 }, (_, i) => -3600 + i * 37).filter((x) => x <= BORDE);
  const roca = mix("#3B3A48", "#A8907A", luz), roca2 = mix("#2E2D3A", "#8A735F", luz), senda = mix("#4A4858", "#D8C8B0", luz);
  return (
    <g>
      {/* valle bajo el precipicio */}
      <path d={`M${BORDE} ${G(BORDE)} L${BORDE + 40} 2600 L6000 2600 L6000 2400 Z`} fill={mix("#141830", "#4E5E7A", luz)} opacity={0.6} />
      {/* masa de roca */}
      <path d={`M-3600 ${G(-3600)} ${xs.map((x) => `L${x} ${G(x)}`).join(" ")} L${BORDE} ${G(BORDE)} L${BORDE + 30} ${G(BORDE) + 260} L${BORDE - 20} ${G(BORDE) + 640} L${BORDE + 60} ${G(BORDE) + 1100} L${BORDE + 20} 3200 L-3600 3200 Z`} fill={roca} stroke={T} strokeWidth={8} />
      {/* cara del precipicio, iluminada de lado por el sol */}
      <path d={`M${BORDE} ${G(BORDE)} L${BORDE + 30} ${G(BORDE) + 260} L${BORDE - 20} ${G(BORDE) + 640} L${BORDE + 60} ${G(BORDE) + 1100} L${BORDE + 20} 3200 L${BORDE - 160} 3200 L${BORDE - 140} ${G(BORDE) + 400} Z`} fill={mix("#4B3F55", "#E39A6A", luz)} opacity={0.9} />
      {/* piedras de la pedrera */}
      {Array.from({ length: 170 }, (_, i) => { const x = -3500 + random(`px${i}`) * 4900, y = G(x) + 26 + random(`py${i}`) * 420, r = 12 + random(`pr${i}`) * 30; return x < BORDE - 30 && <ellipse key={i} cx={x} cy={y} rx={r * 1.4} ry={r} fill={i % 3 ? roca2 : mix("#4A4858", "#BBA894", luz)} stroke={mix("#20202A", "#5E5046", luz)} strokeWidth={4} />; })}
      {/* senda: clara arriba, se pierde entre las piedras a mitad de bajada */}
      <path d={`M${BORDE - 80} ${G(BORDE - 80) + 22} ${xs.filter((x) => x > -3500).reverse().map((x) => `L${x} ${G(x) + 22}`).join(" ")}`} stroke={senda} strokeWidth={36} fill="none" strokeLinecap="round" strokeDasharray="220 90 140 160 60 260" opacity={0.9} />
      {/* espolón por encima de la senda */}
      <path d={`M${ESPOLON - 260} ${G(ESPOLON - 260)} Q${ESPOLON - 120} ${ESP_TOP(ESPOLON - 60)} ${ESPOLON} ${ESP_TOP(ESPOLON)} Q${ESPOLON + 90} ${ESP_TOP(ESPOLON) - 10} ${ESPOLON + 150} ${ESP_TOP(ESPOLON) + 40} L${ESPOLON + 160} ${G(ESPOLON + 160)} Z`} fill={mix("#353442", "#9C846E", luz)} stroke={T} strokeWidth={8} />
    </g>
  );
};

/** Persona andando por el terreno G. */
const Anda: React.FC<{ x: number; a: Aspecto; quien: "joe" | "simon"; paso: number; mira?: 1 | -1; cara?: any; quieto?: boolean; croquis?: boolean; frontal?: boolean; brazoAtras?: boolean; yOff?: number; s?: number }> = ({ x, a, quien, paso, mira = 1, cara = "normal", quieto, croquis, frontal, brazoAtras, yOff = 0, s = 1.25 }) => {
  const sp = quieto ? 0 : Math.sin(paso), hip = G(x) + yOff - 128 * s - Math.abs(sp) * 4;
  const brA: [number, number] = croquis ? [70, 60] : brazoAtras ? [95, 10] : [12 - 26 * sp, -4], brB: [number, number] = croquis ? [60, 70] : [-10 + 26 * sp, -6];
  return (
    <g>
      <Escalador x={x} y={hip} s={s} quien={quien} aspecto={a} mira={mira} cara={cara} mochila="#3A4656" frontal={frontal}
        angulos={{ torso: 8, cabeza: croquis ? 22 : 0, brazoA: brA, brazoB: brB, piernaA: [10 + 26 * sp, -14 * Math.max(0, -sp)], piernaB: [-10 - 26 * sp, -14 * Math.max(0, sp)] }} />
      {croquis && <g transform={`translate(${x + 62 * s * mira} ${hip - 70 * s}) rotate(${-10 * mira})`}><rect x={-30} y={-40} width={60} height={80} rx={4} fill="#F7F4EE" stroke={T} strokeWidth={4} /><path d="M-18 24 L-4 4 L6 10 L18 -26" stroke={ROJO} strokeWidth={4} fill="none" /></g>}
    </g>
  );
};
/** Hito del mundo G (con brillo opcional = «VAS BIEN» o luz del frontal). */
const HitoG: React.FC<{ x: number; brillo?: number; s?: number; torre?: boolean; y?: number; caida?: number }> = ({ x, brillo = 0, s = 1.3, torre, y, caida = 0 }) => (
  <g>
    {brillo > 0 && <><circle cx={x} cy={(y ?? G(x)) - 70 * s} r={140 * s} fill="#FFE9A8" opacity={0.28 * brillo} /><circle cx={x} cy={(y ?? G(x)) - 70 * s} r={80 * s} fill="#FFF6D8" opacity={0.3 * brillo} /></>}
    <Hito x={x} y={(y ?? G(x)) + 6} s={s} torre={torre} caida={caida} />
  </g>
);
/** Cámara. */
const Cam: React.FC<{ cx: number; cy: number; z: number; children: React.ReactNode; rot?: number }> = ({ cx, cy, z, children, rot = 0 }) => (
  <AbsoluteFill><svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><g transform={`translate(540 960) rotate(${rot}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g></svg></AbsoluteFill>
);
/** Escenario completo. `gnomo` dibuja al gnomo con su torre en el espolón; `torre` 0–1 (desmontada con 0). */
const Escena: React.FC<{ luz: number; cx: number; children?: React.ReactNode; brillos?: Record<number, number>; torre?: number; gnomo?: React.ReactNode; caidaTorre?: number }> = ({ luz, cx, children, brillos = {}, torre = 1, gnomo, caidaTorre = 0 }) => (
  <>
    <Cielo luz={luz} cx={cx} />
    <Terreno luz={luz} />
    {HITOS_B.map((x) => <HitoG key={x} x={x} brillo={brillos[x] ?? 0} />)}
    {torre > 0 && <HitoG x={ESPOLON + 10} y={ESP_TOP(ESPOLON + 10)} torre s={1.5} caida={caidaTorre} />}
    {gnomo}
    {children}
  </>
);
const Rot: React.FC<{ t: string; k: number; c?: string; top?: number; tam?: number }> = ({ t, k, c = "#fff", top = 1440, tam = 110 }) => k < 0 ? null : (
  <div style={{ position: "absolute", top, width: 1080, textAlign: "center", fontFamily: F, fontWeight: 900, fontSize: tam, lineHeight: 1.05, color: c, WebkitTextStroke: `10px ${T}`, paintOrder: "stroke", transform: `scale(${interpolate(k, [0, 4], [0.7, 1], cl)})` }}>{t}</div>
);

/** Luz que queda (barra fija arriba, con un sol). */
const LuzBarra: React.FC<{ v: number; k: number; fps: number }> = ({ v, k, fps }) => {
  if (k < 0) return null;
  const s = spring({ frame: k, fps, config: { damping: 12 } });
  return (
    <div style={{ position: "absolute", top: 430, left: 140, right: 140, height: 64, transform: `scale(${s})`, display: "flex", alignItems: "center", gap: 18 }}>
      <div style={{ width: 64, height: 64, borderRadius: 32, background: "#FFC56B", border: `6px solid ${T}` }} />
      <div style={{ flex: 1, height: 40, borderRadius: 20, border: `6px solid ${T}`, background: "rgba(20,20,40,.55)", overflow: "hidden" }}>
        <div style={{ width: `${Math.max(4, v * 100)}%`, height: "100%", background: v > 0.35 ? "#FFC56B" : "#FF7A4C" }} />
      </div>
    </div>
  );
};
/** Tres casillas de las reglas (fijas abajo de la barra de luz). */
const Reglas: React.FC<{ m: number[]; k: number; fps: number }> = ({ m, k, fps }) => {
  if (k < 0) return null;
  const txt = ["BUSCA EL SIGUIENTE", "MIRA ATRÁS", "¿CUADRA CON EL CROQUIS?"];
  return (
    <div style={{ position: "absolute", top: 520, left: 60, display: "flex", flexDirection: "column", gap: 12, transform: `scale(${spring({ frame: k, fps, config: { damping: 12 } })})`, transformOrigin: "left top" }}>
      {txt.map((t, i) => {
        const on = m[i] >= 0, sm = on ? spring({ frame: m[i], fps, config: { damping: 8, stiffness: 200 } }) : 0;
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, background: "rgba(255,255,255,.93)", border: `5px solid ${T}`, borderRadius: 16, padding: "6px 16px 6px 8px", opacity: on || i === 0 || m[i - 1] >= 0 ? 1 : 0.45 }}>
            <div style={{ width: 44, height: 44, borderRadius: 10, border: `5px solid ${T}`, background: on ? VERDE : "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>{on && <span style={{ fontFamily: F, fontWeight: 900, fontSize: 36, color: "#fff", transform: `scale(${sm})` }}>✓</span>}</div>
            <span style={{ fontFamily: F, fontWeight: 900, fontSize: 32, color: T }}>{i + 1}. {t}</span>
          </div>
        );
      })}
    </div>
  );
};
/** Croquis (pantalla). */
const Croquis: React.FC<{ k: number; x?: number; y?: number; s?: number; rot?: number; marca?: number; cruz?: number }> = ({ k, x = 540, y = 760, s = 1, rot = -4, marca = 0, cruz = 0 }) => k <= 0 ? null : (
  <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${Math.min(1, k) * s})`, width: 420, height: 300, background: "#F7F4EE", border: `9px solid ${T}`, borderRadius: 18, boxShadow: `6px 8px 0 ${T}` }}>
    <svg viewBox="0 0 420 300" width={402} height={282}>
      <text x={20} y={46} fontFamily={F} fontWeight={900} fontSize={30} fill={T}>DESCENSO:</text>
      <text x={20} y={84} fontFamily={F} fontWeight={900} fontSize={30} fill={ROJO}>SEGUIR HITOS</text>
      <path d="M360 110 Q300 150 250 170 T120 250 T30 280" stroke="#9A8A72" strokeWidth={8} fill="none" strokeDasharray="12 8" />
      {[[300, 145], [220, 190], [140, 240]].map(([a, b], i) => <g key={i} transform={`translate(${a} ${b})`}><ellipse rx={12} ry={6} fill="#9C948A" stroke={T} strokeWidth={3} /><ellipse cy={-9} rx={8} ry={5} fill="#B5ADA2" stroke={T} strokeWidth={3} /></g>)}
      {marca > 0 && <circle cx={220} cy={186} r={34} fill="none" stroke={VERDE} strokeWidth={8} />}
      {cruz > 0 && <path d="M330 220 l40 40 M370 220 l-40 40" stroke={ROJO} strokeWidth={10} strokeLinecap="round" />}
    </svg>
  </div>
);
const piedrecitas = (f: number, x: number, y: number, f0: number) => f < f0 ? null : Array.from({ length: 6 }, (_, i) => {
  const t = (f - f0) / 30, px = x + 20 + i * 14 + t * 40, py = y + 20 + t * t * 900 * (0.8 + i * 0.08);
  return <ellipse key={i} cx={px} cy={py} rx={7 + (i % 3) * 3} ry={5 + (i % 2) * 2} fill="#9C948A" stroke={T} strokeWidth={3} />;
});

type PB = P & { ini?: number };
// ═══ ESCENAS ═══════════════════════════════════════════════════════════════════════════════════════════════
const luzDe = (t: number) => Math.max(0, 1 - t / 44); // la luz cae a lo largo de ~44 s

// 1 · «Acabáis la vía, se va el sol… y el croquis dice: bajada por hitos.»  Fotograma 0: Iker a un paso del precipicio, piedras
//     cayendo al vacío contra el sol; Nerea le agarra de la mochila; croquis en primer plano.
export const BGancho: React.FC<PB> = ({ d, pal }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), luz = luzDe(f / fps);
  const fC = pal("croquis") ?? Math.round(d * 0.55);
  const xI = interpolate(f, [0, 10, d], [BORDE - 38, BORDE - 38, BORDE - 110], cl), atras = interpolate(f, [8, 18], [0, 1], cl);
  const z = interpolate(f, [0, d], [1.12, 1.02], cl);
  return (
    <AbsoluteFill>
      <Cam cx={BORDE - 60} cy={G(BORDE) + 40} z={z}>
        <Escena luz={luz} cx={BORDE}>
          {piedrecitas(f + 20, BORDE - 10, G(BORDE) - 10, 0)}
          <Anda x={xI - 30 * atras} a={IKER} quien="joe" paso={0} quieto mira={1} cara="miedo" yOff={0} />
          <Anda x={BORDE - 200} a={NEREA} quien="simon" paso={0} quieto mira={1} cara="miedo" brazoAtras />
        </Escena>
      </Cam>
      <Croquis k={interpolate(f, [fC - 8, fC], [0, 1], { ...cl, easing: Easing.out(Easing.back(1.6)) })} x={330} y={1180} s={0.85} rot={-6} />
      <Rot t="¿Y AHORA" k={f + 6} top={1420} tam={120} />
      <Rot t="POR DÓNDE?" k={f + 6} top={1550} c={AMA} tam={130} />
      {void fps}
    </AbsoluteFill>
  );
};

// 2 · «¿Y eso cómo se sigue?»: se dan la vuelta; la cámara barre a la izquierda y se ve, al empezar la pedrera, un hito.
export const BVuelta: React.FC<PB> = ({ d, ini = 0 }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), luz = luzDe(ini + f / fps), u = ease(f / d);
  const xI = lerp(BORDE - 150, 260, u), cx = xI - 80;
  return (
    <AbsoluteFill>
      <Cam cx={cx} cy={G(cx) - 170} z={1.3}>
        <Escena luz={luz} cx={cx} brillos={{ [HITOS_B[0]]: interpolate(f, [d * 0.6, d], [0, 1], cl) }}>
          <Anda x={xI} a={IKER} quien="joe" paso={f * 0.5} mira={-1} />
          <Anda x={xI + 130} a={NEREA} quien="simon" paso={f * 0.5 + 1.4} mira={-1} croquis />
        </Escena>
      </Cam>
      <Pegatina t="¿?" x={830} y={1000} k={f - 4} fps={fps} fondo="#fff" tam={90} />
    </AbsoluteFill>
  );
};

// 3 · «Si sabes leerlos, llegas abajo antes de que sea de noche.»: aparece la barra de luz; plano general de la bajada al sol.
export const BPromesa: React.FC<PB> = ({ d, ini = 0 }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), luz = luzDe(ini + f / fps);
  return (
    <AbsoluteFill>
      <Cam cx={-900} cy={G(-900) - 260} z={interpolate(f, [0, d], [0.62, 0.68], cl)}>
        <Escena luz={luz} cx={-900}>
          <Anda x={220} a={IKER} quien="joe" paso={f * 0.4} mira={-1} />
          <Anda x={330} a={NEREA} quien="simon" paso={f * 0.4 + 1.4} mira={-1} />
        </Escena>
      </Cam>
      <LuzBarra v={luz} k={f} fps={fps} />
      <Rot t="ANTES DE QUE" k={f - Math.round(d * 0.35)} top={1380} tam={90} />
      <Rot t="SEA DE NOCHE" k={f - Math.round(d * 0.45)} top={1480} c={AMA} tam={100} />
    </AbsoluteFill>
  );
};

// 4 · «Un hito es un montón de piedras que marca un camino que casi no se ve. Cuando dudas, lo ves… y sabes que vas bien.»
//     La senda se borra entre las piedras; dudan; aparece el hito: «VAS BIEN ✓».
export const BQue: React.FC<PB> = ({ d, pal, ini = 0 }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), luz = luzDe(ini + f / fps), fB = pal("bien.") ?? Math.round(d * 0.85);
  const u = interpolate(f, [0, d * 0.55], [0, 1], cl), xI = lerp(-30, -400, ease(u)), duda = f > d * 0.4 && f < fB - 6;
  const ve = interpolate(f, [fB - 14, fB - 4], [0, 1], cl);
  return (
    <AbsoluteFill>
      <Cam cx={xI - 140} cy={G(xI - 140) - 170} z={1.5}>
        <Escena luz={luz} cx={xI} brillos={{ [HITOS_B[1]]: ve }}>
          <Anda x={xI} a={IKER} quien="joe" paso={f * 0.4} mira={-1} quieto={u >= 1} cara={duda ? "serio" : "normal"} />
          <Anda x={xI + 120} a={NEREA} quien="simon" paso={f * 0.4 + 1.4} mira={-1} quieto={u >= 1} />
        </Escena>
      </Cam>
      <LuzBarra v={luz} k={99} fps={fps} />
      {duda && <Pegatina t="¿POR AQUÍ?" x={300} y={900} k={f - Math.round(d * 0.4)} fps={fps} fondo="#fff" tam={64} rot={-6} />}
      <Pegatina t="VAS BIEN ✓" x={540} y={1460} k={f - fB + 4} fps={fps} fondo={VERDE} c="#fff" tam={96} rot={-3} />
    </AbsoluteFill>
  );
};

// 5 · Regla 1 «Al llegar a uno, no sigas a ciegas: busca el siguiente antes de dar un paso. Uno bien puesto deja ver el siguiente.»
//     Iker se para en el hito; su mirada (frontal) barre la pedrera hasta el siguiente; ✓ 1.
export const BRegla1: React.FC<PB> = ({ d, ini = 0 }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), luz = luzDe(ini + f / fps);
  const xI = HITOS_B[1] + 60, barre = interpolate(f, [d * 0.25, d * 0.6], [0, 1], { ...cl, easing: Easing.inOut(Easing.cubic) });
  const ang = lerp(-0.4, 0.62, barre), tx = xI - Math.cos(ang) * 520, ty = G(xI) - 230 + Math.sin(ang) * 520;
  const llega = barre >= 1;
  return (
    <AbsoluteFill>
      <Cam cx={xI - 220} cy={G(xI - 220) - 150} z={1.35}>
        <Escena luz={luz} cx={xI} brillos={{ [HITOS_B[1]]: 1, [HITOS_B[2]]: llega ? 1 : 0 }}>
          <path d={`M${xI - 40} ${G(xI) - 230} L${tx} ${ty - 120} L${tx} ${ty + 120} Z`} fill="#FFF3C4" opacity={0.28} />
          <Anda x={xI} a={IKER} quien="joe" paso={0} quieto mira={-1} frontal />
          <Anda x={xI + 130} a={NEREA} quien="simon" paso={0} quieto mira={-1} />
          {llega && <circle cx={HITOS_B[2]} cy={G(HITOS_B[2]) - 80} r={150} fill="none" stroke={VERDE} strokeWidth={12} />}
        </Escena>
      </Cam>
      <LuzBarra v={luz} k={99} fps={fps} />
      <Reglas m={[f - Math.round(d * 0.62), -1, -1]} k={f} fps={fps} />
      <Rot t="BUSCA EL SIGUIENTE" k={f - Math.round(d * 0.3)} c={VERDE} tam={90} />
    </AbsoluteFill>
  );
};

// 6 · Re-gancho «¿Y si el que ves no es un hito?»: arriba en el espolón, el gnomo se hace un selfi con su torre; Iker la ve y va.
export const BTrampa: React.FC<PB> = ({ d, ini = 0 }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), luz = luzDe(ini + f / fps), flash = f > d * 0.35 && f < d * 0.35 + 3;
  const yT = ESP_TOP(ESPOLON + 10);
  return (
    <AbsoluteFill>
      <Cam cx={ESPOLON + 40} cy={yT - 80} z={interpolate(f, [0, d], [2.6, 2.2], cl)}>
        <Escena luz={luz} cx={ESPOLON} gnomo={<Gnomo x={ESPOLON - 80} y={ESP_TOP(ESPOLON - 80) + 4} pose="selfi" t={f} s={1.1} />} />
      </Cam>
      {flash && <AbsoluteFill style={{ background: "#fff", opacity: 0.8 }} />}
      <LuzBarra v={luz} k={99} fps={fps} />
      <Pegatina t="¿Y SI NO ES UN HITO?" x={540} y={1460} k={f - 2} fps={fps} fondo={ROJO} c="#fff" tam={66} rot={-3} />
    </AbsoluteFill>
  );
};

// 7 · Regla 2 «Mira atrás de vez en cuando. Si ya no ves el anterior, te has salido.»: Iker sube al espolón hacia la torre;
//     detrás hay un corte. Nerea se gira: el hito anterior ya no se ve (tapado por el espolón); ✓ 2.
export const BRegla2: React.FC<PB> = ({ d, ini = 0 }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), luz = luzDe(ini + f / fps), u = ease(interpolate(f, [0, d * 0.5], [0, 1], cl));
  const xI = lerp(HITOS_B[2] - 120, ESPOLON + 80, u), yOffI = lerp(0, ESP_TOP(ESPOLON + 80) - G(ESPOLON + 80), u);
  const mira = f > d * 0.45, perdido = f > d * 0.6;
  return (
    <AbsoluteFill>
      <Cam cx={lerp(HITOS_B[2] - 150, (ESPOLON + HITOS_B[2]) / 2, u)} cy={G(ESPOLON + 250) - 260} z={1.0}>
        <Escena luz={luz} cx={xI} gnomo={<Gnomo x={ESPOLON - 80} y={ESP_TOP(ESPOLON - 80) + 4} pose="pie" s={1.1} />}>
          <Anda x={xI} a={IKER} quien="joe" paso={f * 0.4} mira={-1} quieto={u >= 1} yOff={yOffI} cara={u >= 1 ? "miedo" : "normal"} />
          <Anda x={HITOS_B[2] - 20} a={NEREA} quien="simon" paso={0} quieto mira={mira ? 1 : -1} cara={perdido ? "serio" : "normal"} />
          {perdido && <text x={HITOS_B[2] + 40} y={G(HITOS_B[2]) - 400} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={140} fill={ROJO} stroke={T} strokeWidth={6}>?</text>}
        </Escena>
      </Cam>
      <LuzBarra v={luz} k={99} fps={fps} />
      <Reglas m={[99, f - Math.round(d * 0.7), -1]} k={99} fps={fps} />
      <Rot t="MIRA ATRÁS" k={f - Math.round(d * 0.45)} c={AMA} tam={100} />
    </AbsoluteFill>
  );
};

// 8 · Regla 3 «Y si no cuadra con el croquis, para y replantéatelo antes de seguir.»: croquis (✗ por el espolón, ✓ por la senda);
//     Iker baja del espolón y siguen por los hitos; ✓ 3.
export const BRegla3: React.FC<PB> = ({ d, ini = 0 }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), luz = luzDe(ini + f / fps), u = ease(interpolate(f, [d * 0.55, d], [0, 1], cl));
  const xI = lerp(ESPOLON + 80, HITOS_B[3] + 80, u), yOffI = lerp(ESP_TOP(ESPOLON + 80) - G(ESPOLON + 80), 0, Math.min(1, u * 2.5));
  return (
    <AbsoluteFill>
      <Cam cx={lerp(ESPOLON + 100, HITOS_B[3] + 120, u)} cy={G(ESPOLON) - 220} z={1.2}>
        <Escena luz={luz} cx={xI} brillos={{ [HITOS_B[3]]: u }} gnomo={<Gnomo x={ESPOLON - 80} y={ESP_TOP(ESPOLON - 80) + 4} pose="pie" s={1.1} />}>
          <Anda x={xI} a={IKER} quien="joe" paso={f * 0.4} mira={-1} quieto={u <= 0} yOff={yOffI} />
          <Anda x={lerp(HITOS_B[2] - 20, HITOS_B[3] + 200, u)} a={NEREA} quien="simon" paso={f * 0.4 + 1.4} mira={-1} quieto={u <= 0} croquis={u <= 0} />
        </Escena>
      </Cam>
      <LuzBarra v={luz} k={99} fps={fps} />
      <Reglas m={[99, 99, f - Math.round(d * 0.5)]} k={99} fps={fps} />
      <Croquis k={interpolate(f, [2, 10, d * 0.5, d * 0.6], [0, 1, 1, 0], cl)} y={1120} s={0.95} marca={f > 10 ? 1 : 0} cruz={f > 16 ? 1 : 0} />
      <Rot t="PARA Y REPLANTÉATELO" k={f - Math.round(d * 0.3)} c="#fff" tam={78} top={1500} />
    </AbsoluteFill>
  );
};

// 9 · «Por eso no se hacen torres por diversión: al siguiente le cambias el camino.»: el gnomo, pillado, desmonta su torre.
export const BTorres: React.FC<PB> = ({ d, ini = 0 }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), luz = luzDe(ini + f / fps), caida = interpolate(f, [d * 0.4, d * 0.8], [0, 1], cl);
  const yT = ESP_TOP(ESPOLON + 10);
  return (
    <AbsoluteFill>
      <Cam cx={ESPOLON + 20} cy={yT - 80} z={2.5}>
        <Escena luz={luz} cx={ESPOLON} caidaTorre={caida} gnomo={<Gnomo x={ESPOLON - 80} y={ESP_TOP(ESPOLON - 80) + 4} pose={caida > 0 ? "pena" : "brazos"} s={1.1} />} />
      </Cam>
      <LuzBarra v={luz} k={99} fps={fps} />
      <Rot t="NO HAGAS TORRES" k={f - 2} c={ROJO} tam={100} />
      <Pegatina t="AL SIGUIENTE LE CAMBIAS EL CAMINO" x={540} y={1600} k={f - Math.round(d * 0.45)} fps={fps} fondo="#fff" tam={42} rot={2} />
    </AbsoluteFill>
  );
};

// 10 · Cierre «Mándaselo a tu compañero de cordada.»: ya casi de noche, bajan tranquilos de hito en hito con frontales.
export const BCierre: React.FC<PB> = ({ d, ini = 0 }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), luz = Math.min(0.12, luzDe(ini + f / fps)), u = interpolate(f, [0, d], [0, 1], cl);
  const xI = lerp(HITOS_B[3] - 80, HITOS_B[5] - 120, u);
  const br: Record<number, number> = {}; HITOS_B.forEach((x) => { br[x] = Math.max(0, 1 - Math.abs(x - (xI - 260)) / 420); });
  return (
    <AbsoluteFill>
      <Cam cx={xI - 60} cy={G(xI - 60) - 190} z={1.35}>
        <Escena luz={luz} cx={xI} torre={0} brillos={br}>
          <Anda x={xI} a={IKER} quien="joe" paso={f * 0.4} mira={-1} frontal />
          <Anda x={xI + 130} a={NEREA} quien="simon" paso={f * 0.4 + 1.4} mira={-1} frontal />
        </Escena>
      </Cam>
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 58%, rgba(0,0,0,0) 30%, rgba(0,0,12,.55) 85%)" }} />
      <Reglas m={[99, 99, 99]} k={99} fps={fps} />
      <Chip texto="Mándaselo a tu compañero de cordada" tam={52} k={interpolate(f, [2, 10], [0, 1], cl)} top={1500} />
    </AbsoluteFill>
  );
};
void spring;
