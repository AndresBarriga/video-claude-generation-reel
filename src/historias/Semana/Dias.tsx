// E123 v2 · los tres días (Eterna Climb): 1 movimiento · 2 límite (tablero tipo Moonboard) · 3 aguante (4×4 / dobles) · descanso · aviso.
// Cada día: bloque y vías. El escalador sube de verdad (Trepa): la cadera empuja, la mano llega en arco, los pies suben uno a uno.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Plano, Soga } from "../../piezas/kit";
import { Escalador } from "../../piezas/Escalador";
import { type P, WB, WV, Tira, Ficha, Pildora, Barra, Progreso, ASPECTO, ASPECTO_B, PIES, type Tipo, c01, suave, Trepa, posTrepa, presasSala, viaB, viaV, type Pt } from "./comun";
import { Casa } from "./Casa";

const SEM = (hasta: number): Tipo[] => (["mov", "", "lim", "", "", "agu", ""] as Tipo[]).map((t, i) => (i <= hasta ? t : ""));
const SB = 1300, SV = 1500; // suelos de bloque y vía
const PB = presasSala(WB, SB), PV = presasSala(WV, SV);
const VB = viaB(SB), VV = viaV(SV);

/** Media pantalla (0 izq · 1 der) con su propio plano. */
const Media: React.FC<{ lado: 0 | 1; o?: number; children: React.ReactNode }> = ({ lado, o = 1, children }) => (
  <div style={{ position: "absolute", left: lado * 540, top: 0, width: 540, height: 1920, overflow: "hidden", opacity: o }}>
    <div style={{ position: "absolute", left: -270, top: 0, width: 1080, height: 1920 }}>{children}</div>
  </div>
);
const Raya: React.FC = () => <div style={{ position: "absolute", left: 534, top: 0, width: 12, height: 1920, background: "#141B26" }} />;
/** Etiqueta grande de la mitad: BLOQUE / VÍAS. */
const Cabecera: React.FC<{ x: number; t: string; c: string; k?: number }> = ({ x, t, c, k = 99 }) => <Pildora x={x} y={800} t={t} c={c} s={50} k={k} />;

/** Un escalador subiendo en bloque (pared desplomada), con la cámara siguiéndole. */
const EnBloque: React.FC<{ p: number; esf: number; z?: number; cara?: string; dx?: number; Y?: number; hijos?: React.ReactNode }> = ({ p, esf, z = 1.45, cara, dx = 0, Y = 1130, hijos }) => {
  const s = posTrepa(WB, PB, p);
  return <Plano via={VB} cx={s.h.x + 40 + dx} cy={s.h.y - (Y - 960) / z} z={z} decorado="sala" cintas={false}>
    {hijos}
    <Trepa muro={WB} presas={PB} p={p} esf={esf} cara={cara} aspecto={ASPECTO_B} />
  </Plano>;
};
/** Un escalador en vía (pared vertical) con su cuerda. */
const EnVia: React.FC<{ p: number; esf: number; z?: number; cara?: string; dx?: number; Y?: number }> = ({ p, esf, z = 1.45, cara, dx = 0, Y = 1130 }) => {
  const s = posTrepa(WV, PV, p, 50);
  return <Plano via={VV} cx={s.h.x + 60 + dx} cy={s.h.y - (Y - 960) / z} z={z} decorado="sala" cintas={false}>
    <Soga pts={[{ x: WV(0) - 6, y: s.h.y - 900 }, { x: WV(0) - 10, y: s.h.y - 40 }, { x: s.h.x + 8, y: s.h.y + 4 }, { x: s.h.x - 30, y: s.h.y + 300 }, { x: s.h.x - 140, y: SV + 200 }]} w={7} />
    <Trepa muro={WV} presas={PV} p={p} esf={esf} cara={cara} sep={50} />
  </Plano>;
};

/** Día 1 · movimiento. Bloque: 10–14 bloques a la 1.ª o 2.ª · Vías: muchos metros fáciles. */
export const Dia1: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), kC = pal("catorce") ?? 30, kPr = pal("primera") ?? 60, kV = pal("metros") ?? Math.round(d * 0.75);
  const nb = 1 + Math.floor(13 * c01((f - kC) / Math.max(1, d - kC - 8)));
  const vOn = c01((f - kV + 14) / 10);
  return <AbsoluteFill style={{ background: "#2E3948" }}>
    <Media lado={0}><EnBloque p={2 + (f % 70) / 14} esf={0.1} cara="normal" /></Media>
    <Media lado={1} o={0.35 + 0.65 * vOn}><EnVia p={2 + f / 22} esf={0.1} cara="alivio" /></Media>
    <Raya />
    <Tira dias={SEM(0)} k={[f - 2]} />
    <Ficha dia="DÍA 1" t="MOVIMIENTO" c="#2FA8A0" k={f - 4} />
    <Cabecera x={270} t="BLOQUE" c="#fff" k={f - 6} />
    <Cabecera x={810} t="VÍAS" c="#fff" k={f - kV + 14} />
    <Pildora x={270} y={1420} t={`${nb} / 14 BLOQUES`} s={44} k={f - kC} />
    <Pildora x={270} y={1520} t="A LA 1.ª O 2.ª" c="#2FA8A0" s={38} k={f - kPr} />
    <Pildora x={810} y={1420} t="MUCHOS METROS" s={44} k={f - kV} />
    <Pildora x={810} y={1520} t="FÁCILES" c="#2FA8A0" s={38} k={f - kV - 6} />
  </AbsoluteFill>;
};

/** El tablero (tipo Moonboard, sin marca): rejilla de presas sobre la pared; las del bloque se encienden (verde salida, azul, rojo arriba). */
const Tablero: React.FC<{ on: number; presas: Pt[] }> = ({ on, presas }) => {
  const ys = Array.from({ length: 12 }, (_, i) => 1180 - i * 66);
  const quad = `M${WB(1210)} 1210 L${WB(1210) + 470} 1210 L${WB(380) + 470} 380 L${WB(380)} 380 Z`;
  return <g>
    <path d={quad} fill="#2B241D" stroke="#141B26" strokeWidth={8} />
    {ys.map((y, r) => Array.from({ length: 7 }, (_, c) => <g key={`${r}-${c}`}>
      <circle cx={WB(y) + 70 + c * 62} cy={y} r={5} fill="#0E1116" />
      <path d={`M${WB(y) + 58 + c * 62} ${y - 12} q 14 -10 26 2 q -2 14 -14 16 q -14 -2 -12 -18 Z`} fill={(r + c) % 3 ? "#D8C9A4" : "#1E1E22"} opacity={0.85} />
    </g>))}
    {presas.map((q, i) => {
      const e = c01((on - i * 2) / 6); if (e <= 0) return null;
      const col = i < 2 ? "#3BE07A" : i === presas.length - 1 ? "#FF4A4A" : "#3EA7FF";
      return <g key={i} opacity={e}>
        <circle cx={q.x + 6} cy={q.y} r={34} fill={col} opacity={0.28} />
        <circle cx={q.x + 6} cy={q.y} r={24} fill="none" stroke={col} strokeWidth={7} />
        <ellipse cx={q.x + 6} cy={q.y} rx={15} ry={10} fill="#D8C9A4" stroke="#141B26" strokeWidth={3} />
      </g>;
    })}
  </g>;
};
/** Día 2 · límite. Tablero que se enciende, tres intentos con caída y 2 min sentado; luego vías cerca del máximo. */
export const Dia2: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame();
  const kP = pal("presas") ?? 50, kM = pal("muerte.") ?? 80, kC = pal("Cinco") ?? 110, kMin = pal("minutos") ?? 150, kV = pal("vías,") ?? Math.round(d * 0.65), kX = pal("máximo,") ?? kV + 30, kD = pal("diez") ?? kV + 50;
  const PM = PB.slice(2, 9); // el bloque del tablero: 7 presas
  if (f < kV - 4) {
    // intento 1: arranca con «muerte», se cae en el 3.er movimiento; sentado 2 min; intento 2 arranca tras «minutos»
    const i1 = (f - (kM - 8)) / 16, i2 = (f - (kMin + 22)) / 16;
    const caeK = kM - 8 + 16 * 2.6, cae = f >= caeK && f < kMin + 22, enSuelo = f >= caeK + 9;
    const intento = f < kMin + 22 ? 1 : 2;
    const p = f < kM - 8 ? 0 : intento === 2 ? Math.min(4.2, Math.max(0, i2)) : Math.min(2.6, i1);
    const s = posTrepa(WB, PM, p);
    return <AbsoluteFill style={{ background: "#0F131A" }}>
      <Plano via={VB} cx={640} cy={enSuelo ? 1050 : 860} z={1.55} decorado="sala" cintas={false} sh={cae && !enSuelo ? Math.sin(f * 3) * 6 : 0}>
        <Tablero on={f - kP} presas={PM} />
        {!cae ? <Trepa muro={WB} presas={PM} p={p} esf={p > 0.5 ? 1 : 0.3} cara={p > 0.5 ? "esfuerzo" : "serio"} aspecto={ASPECTO_B} />
          : enSuelo ? <Escalador x={WB(1200) - 120} y={SB - 60} quien="joe" pose="sentadoSuelo" aspecto={ASPECTO_B} pies={PIES} mira={1} cara="dolor" />
            : <Escalador x={s.h.x - 20} y={s.h.y + (f - caeK) * 32} quien="joe" pose="cayendo" aspecto={ASPECTO_B} pies={PIES} mira={1} cara="miedo" />}
      </Plano>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 62% 44% at 58% 46%, rgba(0,0,0,0) 55%, rgba(6,9,14,0.88) 100%)" }} />
      <Tira dias={SEM(2)} k={[99, 99, f - 2]} />
      <Ficha dia="DÍA 2" t="LÍMITE" c="#E2533F" k={f - 4} donde="TABLERO TIPO MOONBOARD" />
      <Pildora x={540} y={820} t="O TUS BLOQUES MÁS DUROS" c="#C9D2DE" s={32} k={f - kP - 20} />
      {!(enSuelo && f < kMin + 22) && <Pildora x={540} y={1330} t="5 BLOQUES × 3 INTENTOS" s={46} k={f - kC} />}
      {f >= kM - 8 && !(enSuelo && f < kMin + 22) && <Pildora x={540} y={1440} t={`INTENTO ${intento}/3`} c="#E2533F" s={44} />}
      {enSuelo && f < kMin + 22 && <Pildora x={540} y={1530} t="2 MIN ENTRE INTENTOS" c="#2FA866" s={46} k={f - Math.max(caeK + 9, kMin - 20)} />}
    </AbsoluteFill>;
  }
  const g = f - kV;
  return <AbsoluteFill style={{ background: "#2E3948" }}>
    <EnVia p={6 + g / 30} esf={0.9} cara="esfuerzo" />
    <Tira dias={SEM(2)} />
    <Ficha dia="DÍA 2" t="LÍMITE" c="#E2533F" k={g} donde="EN VÍAS" />
    <Pildora x={540} y={1420} t="2–3 VÍAS CERCA DE TU MÁXIMO" s={44} k={f - kX + 10} />
    <Pildora x={540} y={1530} t="10 MIN ENTRE VÍAS" c="#2FA866" s={42} k={f - kD} />
  </AbsoluteFill>;
};

/** Día 3 · aguante. Bloque: 4×4 (sube el pump, acaba KO). Vías: dobles (la misma vía dos veces). */
export const Dia3: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), kA = pal("aguante:") ?? 10, kL = pal("llamas.") ?? Math.round(d * 0.5), kD = pal("dobles:") ?? Math.round(d * 0.6), kS = pal("seguidas.") ?? Math.round(d * 0.9);
  if (f < kD - 4) {
    // explicación del 4×4: cuatro bloques encadenados = una ronda → 3 min de descanso → cuatro rondas → KO
    const kE = pal("encadenas") ?? Math.round(d * 0.25), kR = pal("ronda.") ?? Math.round(d * 0.4), kMi = pal("minutos") ?? Math.round(d * 0.5), kRe = pal("repites") ?? Math.round(d * 0.55);
    const kEl = pal("Eliges") ?? Math.round(d * 0.12);
    const enRonda = f >= kEl && f < kMi - 4, sentado = f >= kMi - 4 && f < kRe + 6, final = f >= kRe + 6;
    const bloque = enRonda ? (f < kE - 4 ? 0 : Math.min(4, 1 + Math.floor((f - kE + 4) / Math.max(4, (kR - kE + 4) / 4)))) : 4;
    const ronda = final ? Math.min(4, 2 + Math.floor((f - kRe - 6) / Math.max(4, (kL - kRe - 6) / 3))) : 1;
    const ko = f >= kL - 4, r = final ? c01((f - kRe) / Math.max(1, kL - kRe)) : enRonda ? 0.1 + 0.25 * (bloque / 4) : 0.15;
    const COLS = ["#E0B63C", "#D4533F", "#4FA06F", "#4F7FD0"];
    return <AbsoluteFill style={{ background: "#2E3948" }}>
      {sentado ? <Plano via={VB} cx={WB(SB) - 120} cy={SB - 300} z={1.5} decorado="sala" cintas={false}>
          <Escalador x={WB(SB) - 120} y={SB - 60} quien="joe" pose="sentadoSuelo" aspecto={ASPECTO_B} pies={PIES} mira={1} cara="cerrados" />
        </Plano>
        : <EnBloque p={2 + ((f * 0.11) % 5)} esf={0.3 + 0.7 * r} cara={ko ? "ko" : undefined} />}
      <Tira dias={SEM(5)} k={[99, 99, 99, 99, 99, f - 2]} />
      <Ficha dia="DÍA 3" t="AGUANTE" c="#E3A33B" k={f - 4} donde="EN BLOQUE · 4×4" />
      <Pildora x={540} y={800} t="2–3 GRADOS POR DEBAJO DE TU LÍMITE" c="#C9D2DE" s={30} k={f - (pal("grados") ?? kE - 10)} />
      {f >= kEl && <div style={{ position: "absolute", top: 1360, width: "100%", display: "flex", justifyContent: "center", gap: 16 }}>
        {COLS.map((c, i) => <div key={i} style={{ width: 120, height: 92, borderRadius: 16, background: i < bloque || !enRonda ? c : "#2A3342", border: "5px solid #141B26", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Figtree", fontWeight: 900, fontSize: 46, color: "#141B26" }}>{i + 1}</div>)}
      </div>}
      {f >= kR - 2 && !final && <Pildora x={540} y={1510} t="= 1 RONDA" c="#E3A33B" s={46} k={f - kR + 2} />}
      {sentado && <Pildora x={540} y={980} t="DESCANSO 3 MIN" c="#2FA866" s={56} k={f - kMi + 4} />}
      {final && <Pildora x={540} y={1510} t={`RONDA ${ko ? 4 : ronda}/4`} c="#E3A33B" s={50} />}
      {final && <Barra v={0.2 + 0.8 * r} t="PUMP" c="#E2533F" top={1040} />}
      <Pildora x={540} y={1620} t="¿CÓMO ME LLAMABA?" c="#F2C230" s={46} k={f - kL + 2} />
    </AbsoluteFill>;
  }
  const g = f - kD, dos = f >= kS - 6;
  return <AbsoluteFill style={{ background: "#2E3948" }}>
    <EnVia p={dos ? 2 + (f - kS + 6) / 14 : 6 + g / 14} esf={dos ? 0.8 : 0.4} />
    <Tira dias={SEM(5)} />
    <Ficha dia="DÍA 3" t="AGUANTE" c="#E3A33B" k={g} donde="EN VÍAS · DOBLES" />
    <Pildora x={540} y={1420} t="LA MISMA VÍA, 2 VECES SEGUIDAS" s={42} k={g + 4} />
    <Pildora x={540} y={1530} t={`SUBIDA ${dos ? 2 : 1}/2`} c="#E3A33B" s={48} k={dos ? f - kS + 6 : g} />
  </AbsoluteFill>;
};

/** Descanso: sofá; recuperado y progreso suben. */
export const Descanso: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), r = suave(f / (d * 0.8)), kS = pal("sofá") ?? Math.round(d * 0.6);
  const dias: Tipo[] = ["mov", "desc", "lim", "desc", "desc", "agu", "desc"];
  return <AbsoluteFill>
    <Casa sofa>
      <Escalador x={420} y={1320} quien="joe" s={2.2} pose="sentado" aspecto={ASPECTO_B} pies={PIES} mira={1} cara="alivio" />
    </Casa>
    <Tira dias={dias} k={[99, f - 4, 99, f - 10, f - 14, 99, f - 20]} />
    <Ficha dia="ENTRE MEDIAS" t="DESCANSO" c="#2FA866" k={f - 4} />
    <Pildora x={330} y={830} t="EL SOFÁ TAMBIÉN CUENTA" c="#F2C230" s={42} k={f - kS} />
    <Barra v={0.15 + 0.85 * r} t="RECUPERADO" c="#2FA866" top={1440} />
    <Progreso x={560} y={1580} w={440} v={c01(0.2 + r)} c="#2FA866" />
  </AbsoluteFill>;
};

/** Aviso: menos de un año → solo el día 1 (Eterna: límite y 4×4 tras 6–12 meses). */
export const Aviso: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), kU = pal("uno.") ?? 40;
  const solo = f >= kU - 4;
  return <AbsoluteFill style={{ background: "#2E3948" }}>
    <EnBloque p={2 + f / 18} esf={0.05} cara="alivio" Y={1250} />
    <Tira dias={solo ? ["mov", "", "", "", "", "", ""] : ["mov", "desc", "lim", "desc", "desc", "agu", "desc"]} k={[solo ? f - kU + 4 : 99]} o={1} />
    <Pildora x={540} y={640} t="¿MENOS DE 1 AÑO ESCALANDO?" s={50} k={f - 2} />
    <Pildora x={540} y={760} t="SOLO EL DÍA 1" c="#2FA8A0" s={64} k={f - kU + 4} />
  </AbsoluteFill>;
};
