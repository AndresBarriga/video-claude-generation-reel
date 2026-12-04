// E91 v4 · escenas en la pared de Kalymnos (caliza gris-naranja junto al mar): el gancho con los tres seguros que saltan,
// «bajaba como todos», la reunión que por fuera parece normal, «1 de cada 4» y el cierre.
import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { crearVia, PERFILES, Plano, aparato, Reunion, Persona, Asegurador, Soga, Expres, Destello, Polvo, Lupa, caeCuerda, caeSuelo, distCaida, nudo, POSE, mix, REPARTO, type Via } from "../../piezas/kit";
import { Chip, Pill, T, ROJO, VERDE, F, pop, type P } from "./comun";

const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const VIA: Via = crearVia({ perfil: PERFILES.desplome, metros: [3, 6, 9, 12] });
export const XA = VIA.xF(VIA.pie) - 520;
export const AP = aparato(VIA, XA);
export const ANCLA = { x: VIA.xF(VIA.aM(14)) - 8, y: VIA.aM(14) };
const P0 = { x: VIA.hipX(ANCLA.y + 190), y: ANCLA.y + 190 };
/** El escalador del accidente: hombre de unos 60, piel clara, pelo y barba canosos, casco. */
export const ESCALADOR = { ...REPARTO.el, piel: "#EBC6A4", pielSombra: "#C89D7A", pelo: "#B5B5B5", barba: "#B5B5B5", gorro: undefined, casco: "#E9E4D8", chaqueta: "#3E6FB0", chaquetaSombra: "#2C5288", pantalon: "#2F3540" } as typeof REPARTO.el;
const ASEG = { ...REPARTO.tu, piel: "#E3B48E", pielSombra: "#C08F69", pelo: "#5A3A22" } as typeof REPARTO.tu;
const FILTRO = "saturate(1.05) brightness(1.03)";

/** Fondo de Kalymnos: cielo pálido, el Egeo azul intenso y Telendos (la isla-montaña en punta) al fondo. */
export const FondoMar: React.FC<{ cx: number; cy: number; z: number }> = ({ cx, cy, z }) => {
  const px = (cx - 600) * 0.2, py = (cy - 2000) * 0.1, s = 1 + (z - 1) * 0.2;
  return (
    <g>
      <defs>
        <linearGradient id="e91-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9CC9E6" /><stop offset="1" stopColor="#EEF3F2" /></linearGradient>
        <linearGradient id="e91-mar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5E9CC4" /><stop offset="1" stopColor="#1F5F8E" /></linearGradient>
      </defs>
      <rect x={-800} y={-600} width={2800} height={3400} fill="url(#e91-cielo)" />
      <g transform={`translate(540 960) scale(${s}) translate(${-540 - px} ${-960 - py})`}>
        <path d="M-300 1140 Q-120 1100 40 1020 Q170 900 300 720 Q350 690 400 740 Q520 900 700 1040 Q820 1110 1000 1140 Z" fill="#8E8A82" />
        <path d="M300 720 Q350 690 400 740 Q460 840 520 900 Q420 860 360 800 Z" fill="#A8A39A" />
        <path d="M-700 1140 L1700 1140 L1700 2600 L-700 2600 Z" fill="url(#e91-mar)" />
        {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${-600 + random(`ox${i}`) * 2200} ${1180 + random(`oy${i}`) * 420} q30 -8 60 0`} stroke="#A9D3EC" strokeWidth={5} fill="none" opacity={0.55} />)}
        <g transform="translate(-60 1240)"><path d="M-70 0 L70 0 L50 26 L-52 26 Z" fill="#F4F1EA" stroke="#3A4150" strokeWidth={5} /><rect x={-28} y={-30} width={46} height={30} rx={4} fill="#F4F1EA" stroke="#3A4150" strokeWidth={5} /><rect x={-20} y={-24} width={30} height={12} fill="#7FB3D6" /><path d="M-90 34 q40 -10 90 0 t90 0" stroke="#D9EEF8" strokeWidth={5} fill="none" /></g>
        <path d="M-700 1600 Q-200 1560 200 1620 L200 2600 L-700 2600 Z" fill="#E9E4DA" opacity={0.6} />
      </g>
    </g>
  );
};
/** Roca de Kalymnos: caliza naranja-dorada desplomada, con tufas (columnas colgantes) y estalactitas en el techo. */
export const RocaKaly: React.FC<{ xF: (y: number) => number; suelo: number }> = ({ xF, suelo }) => {
  const ys = Array.from({ length: 80 }, (_, i) => -1300 + i * 52), cara = ys.map((y) => `${xF(y)} ${y}`).join(" L");
  return (
    <g>
      <defs><linearGradient id="e91-roca" x1="0" y1="0" x2="1" y2="0.2"><stop offset="0" stopColor="#F0B46A" /><stop offset="0.25" stopColor="#D88F45" /><stop offset="0.7" stopColor="#B86F33" /><stop offset="1" stopColor="#8F5426" /></linearGradient></defs>
      <path d={`M${cara} L2400 ${suelo + 400} L2400 -1300 Z`} fill="url(#e91-roca)" />
      {/* tufas: columnas onduladas que cuelgan pegadas a la cara */}
      {Array.from({ length: 7 }).map((_, i) => { const y0 = -200 + i * 360 + random(`ty${i}`) * 120, x0 = xF(y0) + 20 + random(`tx${i}`) * 260, l = 380 + random(`tl${i}`) * 360, w = 34 + random(`tw${i}`) * 30;
        return <g key={i}><path d={`M${x0} ${y0} q${-16} ${l * 0.35} ${-8} ${l * 0.6} q8 ${l * 0.25} ${-14} ${l * 0.4}`} stroke="#7A4520" strokeWidth={w + 10} fill="none" strokeLinecap="round" opacity={0.35} /><path d={`M${x0} ${y0} q${-16} ${l * 0.35} ${-8} ${l * 0.6} q8 ${l * 0.25} ${-14} ${l * 0.4}`} stroke="#F2BF7C" strokeWidth={w} fill="none" strokeLinecap="round" opacity={0.85} /><path d={`M${x0 - 8} ${y0 + 20} q${-14} ${l * 0.33} ${-6} ${l * 0.55}`} stroke="#FBE0B3" strokeWidth={w * 0.25} fill="none" strokeLinecap="round" opacity={0.7} /></g>; })}
      {/* estalactitas colgando del borde */}
      {Array.from({ length: 16 }).map((_, i) => { const y = -260 + i * 170 + random(`sy${i}`) * 60, x = xF(y), h = 50 + random(`sh${i}`) * 110; return <path key={i} d={`M${x - 4} ${y - 18} L${x - 22 - random(`sx${i}`) * 14} ${y + h} L${x + 10} ${y + 10} Z`} fill="#C98446" stroke="#6E3E1C" strokeWidth={4} />; })}
      {Array.from({ length: 36 }).map((_, i) => { const y = random(`ay${i}`) * 2700, x = xF(y) + 70 + random(`ax${i}`) * 760, r = 8 + random(`ar${i}`) * 14; return <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.65} fill="#6E3E1C" opacity={0.6} />; })}
      <path d={`M${cara}`} stroke="#FFE2B0" strokeWidth={10} fill="none" opacity={0.6} />
      <path d={`M${cara}`} stroke="#3A2010" strokeWidth={4} fill="none" opacity={0.6} />
      <path d={`M-400 ${suelo + 14} Q300 ${suelo - 12} 900 ${suelo} L1600 ${suelo} L1600 3200 L-400 3200 Z`} fill="#A9927A" />
      {[[-140, 40, 90], [240, 30, 56], [980, 20, 120]].map(([x, dy, r], i) => <ellipse key={i} cx={x} cy={suelo + dy} rx={r} ry={r * 0.45} fill="#C2B39C" stroke="#6B5D4B" strokeWidth={5} />)}
    </g>
  );
};
export const Muro: React.FC<{ cx: number; cy: number; z: number; sh?: number; children?: React.ReactNode }> = ({ cx, cy, z, sh, children }) => (
  <AbsoluteFill style={{ filter: FILTRO }}>
    <Plano via={VIA} cx={cx} cy={cy} z={z} sh={sh} decorado="roca" cintas={false} fondo={<FondoMar cx={cx} cy={cy} z={z} />} mundo={<RocaKaly xF={VIA.xF} suelo={VIA.suelo} />}>{children}</Plano>
  </AbsoluteFill>
);
const Seg: React.FC<{ i: number }> = ({ i }) => <g><circle cx={VIA.xF(VIA.chapas[i]) + 4} cy={VIA.chapas[i]} r={11} fill="#B8C0C8" stroke={T} strokeWidth={4} /></g>;
const Ase: React.FC<{ alza?: number; cara?: any }> = ({ alza = 0.8, cara = "normal" }) => <Asegurador via={VIA} x={XA} aspecto={ASEG} cuerda={false} cara={cara} alza={alza} comba={0.1} />;

/** Contador de seguros rotos (1·2 = la reunión, 3 = el siguiente). */
const Rotos: React.FC<{ n: number; k: number }> = ({ n, k }) => k <= 0 ? null : (
  <div style={{ position: "absolute", top: 440, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `scale(${pop(k)})` }}>
    <div style={{ display: "flex", alignItems: "center", gap: 14, background: "rgba(5,11,20,.86)", borderRadius: 40, padding: "10px 28px" }}>
      <div style={{ fontFamily: F, fontWeight: 900, fontSize: 44, color: "#fff", marginRight: 6 }}>SEGUROS ROTOS</div>
      {[1, 2, 3].map((i) => <div key={i} style={{ width: 50, height: 50, borderRadius: 12, border: "5px solid #fff", background: i <= n ? ROJO : "transparent", color: "#fff", fontFamily: F, fontWeight: 900, fontSize: 30, display: "flex", alignItems: "center", justifyContent: "center" }}>{i <= n ? "✕" : ""}</div>)}
    </div>
  </div>
);

/** GANCHO: bajando desde la reunión → salta la reunión → cae → salta el siguiente seguro → cae hasta la repisa. */
export const KCae: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fR = pal("rompieron") ?? 10, fS = pal("siguiente,") ?? pal("siguiente") ?? Math.round(d * 0.45), fM = pal("murió.") ?? Math.round(d * 0.8);
  const baja = interpolate(f, [0, fR], [0, 60], cl), pA = { x: P0.x, y: P0.y + baja };
  // 1.ª caída hasta que tensa en el seguro de 9 m, a cámara ajustada para que tense justo antes de «el siguiente»
  const dC = distCaida(VIA, pA, 2, 0.3), kT = Math.sqrt(dC / 1.3), esc = Math.min(1, kT / Math.max(1, fS - fR - 14));
  const k1 = (f - fR) * esc, c1 = caeCuerda(Math.max(0, k1), pA, POSE.colgado, { d: dC, ancla: VIA.mos(2) });
  const cS = caeCuerda(Math.max(0, (fS - fR) * esc), pA, POSE.colgado, { d: dC, ancla: VIA.mos(2) });
  const yS = Math.min(cS.y, VIA.pie - 200);
  const k2 = f - fS, c2 = caeSuelo(VIA, Math.max(0, k2), { x: cS.x, y: yS }, cS.ang, Math.max(cS.x + 120, XA + 260));
  const fase = f < fR ? 0 : f < fS ? 1 : 2;
  const p = fase === 0 ? pA : fase === 1 ? c1 : c2, ang = fase === 0 ? POSE.colgado : fase === 1 ? c1.ang : c2.ang, rot = fase === 2 ? c2.rot : 0;
  const posado = fase === 2 && c2.j >= 0;
  const cuerda = fase === 0 ? [AP, VIA.mos(0), VIA.mos(1), VIA.mos(2), ANCLA, { ...nudo(p), sag: 8 }] : fase === 1 ? [AP, VIA.mos(0), VIA.mos(1), VIA.mos(2), { ...nudo(p), sag: 30 }] : [AP, VIA.mos(0), VIA.mos(1), { ...nudo(p), sag: 120 }];
  const cy = fase === 0 ? ANCLA.y + 330 : interpolate(p.y, [ANCLA.y, VIA.pie], [ANCLA.y + 330, VIA.pie - 420], cl);
  const sh = (f >= fR && f < fR + 8) || (f >= fS && f < fS + 8) ? Math.sin(f * 2.7) * 12 : posado && c2.j < 8 ? Math.sin(c2.j * 2.4) * 10 : 0;
  const placa = (k: number, dx: number) => k < 0 ? null : <rect x={ANCLA.x + dx + k * dx * 0.12} y={ANCLA.y - 120 + 1.6 * k * k} width={26} height={40} rx={6} fill="#B8C0C8" stroke={T} strokeWidth={4} transform={`rotate(${k * 18} ${ANCLA.x + dx} ${ANCLA.y - 100 + 1.6 * k * k})`} />;
  const m1 = VIA.mos(2);
  return (
    <>
      <Muro cx={p.x - 120} cy={cy} z={0.85} sh={sh}>
        {[0, 1, 2, 3].map((i) => <Seg key={i} i={i} />)}
        <Expres x={VIA.xF(VIA.chapas[0])} y={VIA.chapas[0]} /><Expres x={VIA.xF(VIA.chapas[1])} y={VIA.chapas[1]} />
        {fase < 2 ? <Expres x={VIA.xF(VIA.chapas[2])} y={VIA.chapas[2]} /> : <g transform={`translate(${-k2 * 2} ${1.6 * k2 * k2}) rotate(${k2 * 14} ${m1.x} ${m1.y})`}><Expres x={VIA.xF(VIA.chapas[2])} y={VIA.chapas[2]} /></g>}
        {fase === 0 ? <Reunion x={ANCLA.x} y={ANCLA.y} /> : <>{placa(k1, -20)}{placa(k1 - 2, 30)}<circle cx={ANCLA.x - 6} cy={ANCLA.y - 150} r={7} fill={T} /><circle cx={ANCLA.x + 44} cy={ANCLA.y - 96} r={7} fill={T} /></>}
        <Destello x={ANCLA.x} y={ANCLA.y - 110} k={f - fR} r={90} />
        <Destello x={m1.x} y={m1.y} k={f - fS} r={80} />
        <Ase alza={fase === 1 && c1.j >= 0 ? 1.4 : 0.8} cara={fase > 0 ? "miedo" : "normal"} />
        <Soga pts={cuerda} />
        <g opacity={posado ? Math.max(0.25, 1 - c2.j / 10) : 1}><Persona p={p} ang={ang} rot={rot} aspecto={ESCALADOR} cara={fase > 0 ? "miedo" : "normal"} /></g>
        <Polvo x={p.x} k={posado ? c2.j : -1} suelo={VIA.suelo} />
      </Muro>
      <Rotos n={f < fR ? 0 : f < fS ? 2 : 3} k={f - fR + 4} />
      {f < fR && <Pill t="BAJANDO DESDE LA REUNIÓN" top={1560} k={f + 8} neutro tam={52} />}
      {f >= fM - 2 && <Pill t="UN ESCALADOR MURIÓ" top={1560} k={f - fM + 2} tam={60} />}
    </>
  );
};

/** «Kalymnos, marzo de 2026. Bajaba como hacemos todos»: rebobina un instante y le vemos bajar, normal. */
export const KKaly: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fB = pal("Bajaba") ?? Math.round(d * 0.45);
  const baja = interpolate(f, [8, d], [0, 160], cl), p = { x: VIA.hipX(P0.y + baja), y: P0.y + baja };
  return (
    <>
      <Muro cx={XA + 330} cy={ANCLA.y + 520} z={0.7}>
        {[0, 1, 2, 3].map((i) => <Seg key={i} i={i} />)}
        {[0, 1, 2].map((i) => <Expres key={i} x={VIA.xF(VIA.chapas[i])} y={VIA.chapas[i]} />)}
        <Reunion x={ANCLA.x} y={ANCLA.y} />
        <Ase />
        <Soga pts={[AP, VIA.mos(0), VIA.mos(1), VIA.mos(2), ANCLA, { ...nudo(p), sag: 8 }]} />
        <Persona p={p} ang={mix(POSE.colgado, POSE.reposo, 0.3)} aspecto={ESCALADOR} cara="normal" />
      </Muro>
      {f < 8 && <AbsoluteFill style={{ background: "rgba(255,255,255,0.35)" }}><div style={{ position: "absolute", top: 900, width: 1080, textAlign: "center", fontFamily: F, fontWeight: 900, fontSize: 120, color: T }}>◀◀</div></AbsoluteFill>}
      <Chip t="KALYMNOS · MARZO 2026 · VÍA DE 2002" k={f - 4} top={470} tam={46} />
      {f >= fB - 2 && <Pill t="BAJANDO, COMO TODOS" top={1560} k={f - fB + 2} neutro tam={56} />}
    </>
  );
};

/** «Nada avisaba desde fuera»: primer plano de la reunión, limpia, con lupa ✓. */
export const KNada: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fN = pal("nada") ?? Math.round(d * 0.5);
  const z = interpolate(f, [0, d], [2.2, 2.5], cl);
  return (
    <>
      <Muro cx={ANCLA.x - 60} cy={ANCLA.y + 40} z={z}>
        <Reunion x={ANCLA.x} y={ANCLA.y} />
        <Soga pts={[{ x: ANCLA.x, y: ANCLA.y + 10 }, { x: ANCLA.x - 30, y: ANCLA.y + 900, sag: 20 }]} />
      </Muro>
      {f >= fN - 4 && <Pill t="POR FUERA, NORMAL" top={1560} k={f - fN + 4} ok tam={60} />}
    </>
  );
};

/** «Casi una de cada cuatro»: cuatro vías dibujadas EN la roca (chapas unidas por la línea de la vía y reunión arriba);
 *  una, de antes de 2005 sin reequipar, se vuelve roja con ✕. */
const RUTAS = [140, 360, 580, 800];
export const Ruta: React.FC<{ dx: number; color: string; linea?: string; r?: number }> = ({ dx, color, linea = "#F7E2BF", r = 16 }) => {
  const ms = [2, 5, 8, 11, 14], pts = ms.map((m) => ({ x: VIA.xF(VIA.aM(m)) + dx, y: VIA.aM(m) }));
  return (
    <g>
      <path d={pts.map((q, i) => `${i ? "L" : "M"}${q.x} ${q.y}`).join(" ")} stroke={linea} strokeWidth={10} strokeDasharray="22 16" fill="none" opacity={0.8} />
      {pts.slice(0, -1).map((q, i) => <circle key={i} cx={q.x} cy={q.y} r={r} fill={color} stroke={T} strokeWidth={5} />)}
      {[-26, 26].map((o) => <circle key={o} cx={pts[4].x + o} cy={pts[4].y} r={r + 2} fill={color} stroke={T} strokeWidth={5} />)}
      <path d={`M${pts[4].x - 26} ${pts[4].y} Q${pts[4].x} ${pts[4].y + 40} ${pts[4].x + 26} ${pts[4].y}`} stroke={T} strokeWidth={6} fill="none" />
    </g>
  );
};
export const KIsla: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fA = pal("antes") ?? Math.round(d * 0.35), fC = pal("cuatro.") ?? Math.round(d * 0.85);
  return (
    <>
      <Muro cx={VIA.xF(VIA.aM(8)) + 300} cy={VIA.aM(8)} z={0.55}>
        {RUTAS.map((dx, i) => { const roja = i === 2 && f >= fA; return <Ruta key={i} dx={dx} color={roja ? ROJO : "#C9D1D8"} linea={roja ? ROJO : "#F7E2BF"} r={roja ? 22 : 16} />; })}
        <Persona p={{ x: VIA.xF(VIA.aM(6)) + RUTAS[0] - 70, y: VIA.aM(6) }} ang={POSE.agarre} aspecto={REPARTO.tu} cara="esfuerzo" />
      </Muro>
      <Chip t="REBOLT KALYMNOS RECOMIENDA" k={f + 6} top={470} tam={48} />
      {f >= fA && <Pill t="ANTES DE 2005 SIN REEQUIPAR: NO ✕" top={1260} k={f - fA + 2} tam={50} />}
      {f >= fC - 6 && <div style={{ position: "absolute", top: 1380, width: 1080, textAlign: "center", transform: `scale(${pop(f - fC + 6)})`, fontFamily: F, fontWeight: 900, fontSize: 130, color: "#fff", WebkitTextStroke: `11px ${T}`, paintOrder: "stroke" }}>1 DE CADA 4</div>}
    </>
  );
};

/** «Sus voluntarios ya han reequipado casi cuatrocientas, con donaciones»: en la misma pared, un voluntario con el taladro
 *  y las vías pasando a verde (titanio) mientras sube el contador; corazón de donaciones. */
export const KRebolt: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fC = pal("cuatrocientas,") ?? Math.round(d * 0.5), fD = pal("donaciones.") ?? Math.round(d * 0.8);
  const n = Math.round(interpolate(f, [0, fC], [0, 383], cl)), verdes = Math.min(4, Math.floor(interpolate(f, [0, fC], [0, 4.99], cl)));
  const vol = { x: VIA.xF(VIA.aM(9)) + RUTAS[2] - 70, y: VIA.aM(9) };
  return (
    <>
      <Muro cx={VIA.xF(VIA.aM(8)) + 300} cy={VIA.aM(8)} z={0.55}>
        {RUTAS.map((dx, i) => <Ruta key={i} dx={dx} color={i < verdes ? VERDE : "#C9D1D8"} linea={i < verdes ? "#B8F0CC" : "#F7E2BF"} />)}
        <Soga pts={[{ x: VIA.xF(VIA.aM(14)) + RUTAS[2], y: VIA.aM(14) }, { x: vol.x + 18, y: vol.y - 6 }]} />
        <Persona p={vol} ang={mix(POSE.colgado, POSE.agarre, 0.5)} aspecto={REPARTO.el} cara="esfuerzo" />
        <g transform={`translate(${vol.x + 70} ${vol.y - 40}) rotate(${Math.sin(f) * 3})`}><rect x={0} y={-16} width={70} height={36} rx={8} fill="#E2A33A" stroke={T} strokeWidth={5} /><rect x={70} y={-4} width={44} height={10} fill="#9AA3AE" stroke={T} strokeWidth={3} /><rect x={10} y={18} width={20} height={36} rx={6} fill="#3A4150" stroke={T} strokeWidth={5} /></g>
      </Muro>
      <Chip t="REBOLT KALYMNOS · VOLUNTARIOS" k={f + 6} top={470} tam={46} />
      <div style={{ position: "absolute", top: 1180, width: 1080, textAlign: "center", fontFamily: F, fontWeight: 900, fontSize: 170, color: "#fff", WebkitTextStroke: `12px ${T}`, paintOrder: "stroke" }}>{n}</div>
      <div style={{ position: "absolute", top: 1380, width: 1080, textAlign: "center", fontFamily: F, fontWeight: 900, fontSize: 58, color: "#fff", WebkitTextStroke: `8px ${T}`, paintOrder: "stroke" }}>VÍAS CON TITANIO</div>
      {f >= fD - 6 && <Pill t="❤ CON DONACIONES" top={1560} k={f - fD + 6} tam={56} />}
    </>
  );
};

export const KFin: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), fM = pal("Mándaselo") ?? 2;
  return (
    <>
      <Muro cx={ANCLA.x - 60} cy={ANCLA.y + 20} z={2.3}>
        <Reunion x={ANCLA.x} y={ANCLA.y} />
      </Muro>
      <Chip t="¿VAS A KALYMNOS?" k={f + 6} top={470} tam={64} />
      <div style={{ position: "absolute", top: 1560, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: Math.min(1, (f - fM + 2) / 6) }}><div style={{ fontFamily: "Figtree", fontWeight: 700, fontSize: 46, color: "#fff", background: "rgba(5,11,20,.86)", borderRadius: 40, padding: "14px 36px" }}>Mándaselo a quien vaya</div></div>
    </>
  );
};
void VERDE; void Lupa;

/** 1 · no te fíes del aspecto: la reunión brillante de la pared con la lupa de rayos X (grieta) · junto al mar, más ojo. */
export const KT1: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fT = pal("Tres") ?? 4, fU = pal("Una:") ?? Math.round(d * 0.35), fG = pal("grieta.") ?? Math.round(d * 0.85);
  const z = interpolate(f, [0, d], [2.0, 2.3], cl);
  return (
    <>
      <Muro cx={ANCLA.x - 60} cy={ANCLA.y + 60} z={z}>
        <Reunion x={ANCLA.x} y={ANCLA.y} />
        <Soga pts={[{ x: ANCLA.x, y: ANCLA.y + 10 }, { x: ANCLA.x - 30, y: ANCLA.y + 900, sag: 20 }]} />
      </Muro>
      {f < fU - 2 && <div style={{ position: "absolute", top: 780, width: 1080, textAlign: "center", transform: `scale(${pop(f - fT + 4)})`, fontFamily: F, fontWeight: 900, fontSize: 120, color: "#fff", WebkitTextStroke: `11px ${T}`, paintOrder: "stroke" }}>3 COSAS</div>}
      {f >= fU - 2 && <Pill t="NO TE FÍES DEL ASPECTO" top={1420} k={f - fU + 2} tam={56} />}
      {f >= fG - 10 && <Lupa x={760} y={1080} r={190} fondo="#EADFC8" k={(f - fG + 10) / 6}><g transform="scale(0.5) translate(-220 0)"><rect x={-60} y={-250} width={560} height={500} fill="#D8CFB8" /><rect x={-20} y={-20} width={380} height={40} rx={8} fill="#C9D1D8" stroke={T} strokeWidth={8} /><path d="M60 -20 L46 -8 L68 2 L50 12 L62 20" stroke={ROJO} strokeWidth={9} fill="none" /></g></Lupa>}
      {f >= fU && <div style={{ position: "absolute", top: 1560, width: 1080, textAlign: "center", fontFamily: F, fontWeight: 800, fontSize: 40, color: "#fff", opacity: Math.min(1, (f - fU) / 8) }}><span style={{ background: "rgba(5,11,20,.7)", borderRadius: 30, padding: "8px 24px" }}>Junto al mar, más ojo</span></div>}
      <Pips3 n={1} k={f - fU + 6} />
    </>
  );
};
/** 3 · si dudas, otra vía, y avisa: al pie, se va a la vía de al lado. */
export const KT3: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fD = pal("dudas,") ?? Math.round(d * 0.3), fA = pal("avisa") ?? Math.round(d * 0.65);
  const x0 = VIA.xF(VIA.pie) - 170, mueve = interpolate(f, [fD, fD + 24], [0, 1], cl), hip = { x: x0 + 300 * mueve, y: VIA.pie };
  return (
    <>
      <Muro cx={x0 + 160} cy={VIA.pie - 560} z={0.9}>
        <Ruta dx={20} color={f >= fD ? ROJO : "#C9D1D8"} linea={f >= fD ? ROJO : "#F7E2BF"} />
        <Ruta dx={300} color={f >= fD ? VERDE : "#C9D1D8"} linea={f >= fD ? "#B8F0CC" : "#F7E2BF"} />
        <Persona p={hip} ang={POSE.pie} aspecto={ESCALADOR} cara="normal" />
      </Muro>
      {f >= fD - 2 && <Pill t="¿DUDAS? OTRA VÍA" top={1420} k={f - fD + 2} ok tam={58} />}
      {f >= fA - 2 && <Pill t="Y AVISA AL EQUIPADOR" top={1560} k={f - fA + 2} neutro tam={54} />}
      <Pips3 n={3} k={f + 6} />
    </>
  );
};
const Pips3: React.FC<{ n: number; k: number }> = ({ n, k }) => k <= 0 ? null : (
  <div style={{ position: "absolute", top: 440, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `scale(${pop(k)})` }}>
    <div style={{ display: "flex", gap: 12, background: "#F7F1E1", border: `7px solid ${T}`, borderRadius: 40, padding: "10px 24px" }}>
      {[1, 2, 3].map((i) => <div key={i} style={{ width: 54, height: 54, borderRadius: 27, border: `5px solid ${T}`, background: i < n ? VERDE : i === n ? "#F2C14E" : "#fff", color: i < n ? "#fff" : T, fontFamily: F, fontWeight: 900, fontSize: 32, display: "flex", alignItems: "center", justifyContent: "center" }}>{i}</div>)}
    </div>
  </div>
);
