// E104 v5 «Si ves esto, no lo toques». Formato divulgativo para todo el público con estructura viral; nuestro sello solo en
// guiños (Iker y Nerea en la aproximación, el gnomo apilando). Mundo de comun (SUELO), de día salvo la bajada nocturna.
// Final en bucle: el último plano es el primero (la bota acercándose al hito).
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, Easing, spring } from "remotion";
import { Chip } from "../../piezas/kit";
import { Paisaje, Hito, Gnomo, Lagartija, Andando, SUELO, IKER, NEREA, VERDE, AMA, ROJO, T, F, cl, lerp, ease, type P } from "./comun";
import { HitoR } from "./rocas";
import { Pegatina, Caracol, Escarabajo, Mirada, ParedSector, SECTOR } from "./piezas";

const HX = 1200; // el hito protagonista
const Cam: React.FC<{ cx: number; cy: number; z: number; children: React.ReactNode }> = ({ cx, cy, z, children }) => (
  <AbsoluteFill><svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><g transform={`translate(540 960) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g></svg></AbsoluteFill>
);
const Senda: React.FC<{ x0: number; x1: number; borra?: [number, number] }> = ({ x0, x1, borra }) => {
  const n = 30, pts = Array.from({ length: n }, (_, i) => x0 + (x1 - x0) * i / (n - 1));
  return <g>{pts.slice(1).map((x, i) => { const xa = pts[i], fade = borra ? Math.max(0, Math.min(1, (x - borra[0]) / (borra[1] - borra[0]))) : 0; return <path key={i} d={`M${xa} ${SUELO(xa) + 30} L${x} ${SUELO(x) + 30}`} stroke="#DDD4C4" strokeWidth={50} strokeLinecap="round" opacity={1 - 0.9 * fade} />; })}</g>;
};
/** Bota de montaña (para el gancho y el bucle). `k` 0 = atrás, 1 = a punto de tocar el hito. */
const Bota: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => (
  <g transform={`translate(${x - 260 + 150 * k} ${y - 40 - 30 * Math.sin(k * Math.PI)}) rotate(${-20 + 25 * k})`}>
    <rect x={-40} y={-200} width={80} height={170} rx={20} fill="#3A4656" stroke={T} strokeWidth={8} />
    <path d="M-50 -40 Q-50 10 -10 14 L110 14 Q130 14 128 -10 Q120 -40 60 -44 L40 -60 L-46 -60 Z" fill="#7A4A2A" stroke={T} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-50 14 L128 14 L124 30 L-46 30 Z" fill="#2B2B2B" stroke={T} strokeWidth={6} />
    {[0, 1, 2].map((i) => <path key={i} d={`M${-10 + i * 22} -58 l14 -10`} stroke="#E8C27A" strokeWidth={6} strokeLinecap="round" />)}
  </g>
);
const Stamp: React.FC<{ t: string; k: number; fps: number; top?: number; c?: string }> = ({ t, k, fps, top = 1430, c = ROJO }) => {
  if (k < 0) return null;
  const s = spring({ frame: k, fps, config: { damping: 10, stiffness: 160 } });
  return <div style={{ position: "absolute", top, width: 1080, textAlign: "center", transform: `scale(${1.6 - 0.6 * s}) rotate(-4deg)`, opacity: Math.min(1, k / 2) }}>
    <span style={{ fontFamily: F, fontWeight: 900, fontSize: 120, color: "#fff", background: c, border: `10px solid ${T}`, borderRadius: 26, padding: "4px 34px", boxShadow: `8px 10px 0 ${T}` }}>{t}</span>
  </div>;
};
const Rot: React.FC<{ t: string; k: number; c?: string; top?: number; tam?: number }> = ({ t, k, c = "#fff", top = 1440, tam = 100 }) => k < 0 ? null : (
  <div style={{ position: "absolute", top, width: 1080, textAlign: "center", fontFamily: F, fontWeight: 900, fontSize: tam, lineHeight: 1.05, color: c, WebkitTextStroke: `10px ${T}`, paintOrder: "stroke", transform: `scale(${interpolate(k, [0, 4], [0.7, 1], cl)})` }}>{t}</div>
);
/** Tarjeta explicativa (fondo crema) con un icono grande. */
const Tarjeta: React.FC<{ k: number; fps: number; children: React.ReactNode; y?: number; w?: number; h?: number }> = ({ k, fps, children, y = 900, w = 900, h = 760 }) => {
  if (k < 0) return null;
  const s = spring({ frame: k, fps, config: { damping: 12 } });
  return <div style={{ position: "absolute", left: 540 - w / 2, top: y - h / 2, width: w, height: h, background: "#F6F1E7", border: `10px solid ${T}`, borderRadius: 40, boxShadow: `10px 12px 0 ${T}`, transform: `scale(${s})`, overflow: "hidden" }}>
    <svg viewBox={`0 0 ${w} ${h}`} width={w - 20} height={h - 20}>{children}</svg>
  </div>;
};

/** Gancho y bucle: el hito en el sendero y la bota que va a por él. */
const PlanoBota: React.FC<{ f: number; d: number; kBota: number }> = ({ f, d, kBota }) => (
  <Cam cx={HX - 60} cy={SUELO(HX) - 110} z={interpolate(f, [0, d], [2.7, 2.85], cl)}>
    <Paisaje cx={HX} />
    <Senda x0={HX - 900} x1={HX + 900} />
    <Hito x={HX} s={1.6} />
    <Bota x={HX} y={SUELO(HX) - 10} k={kBota} />
  </Cam>
);

// 1 · «Si ves esto en la montaña, no lo toques.»
export const DGancho: React.FC<P> = ({ d }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), kB = interpolate(f, [0, d * 0.55], [0.55, 0.92], { ...cl, easing: Easing.out(Easing.quad) });
  return (
    <AbsoluteFill>
      <PlanoBota f={f} d={d} kBota={kB} />
      <Stamp t="NO LO TOQUES" k={f + 8} fps={fps} />
    </AbsoluteFill>
  );
};

// 2 · «Es un hito. Alguien lo dejó ahí para que tú no te pierdas.»: la bota se aparta; rótulo HITO; una mano (fantasma) pone la
//     última piedra; flecha hacia el camino.
export const DEs: React.FC<P> = ({ d, pal }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), fA = pal("alguien") ?? Math.round(d * 0.35);
  const kB = interpolate(f, [0, 8], [0.92, 0], { ...cl, easing: Easing.in(Easing.quad) }), mano = interpolate(f, [fA - 2, fA + 12], [0, 1], cl);
  return (
    <AbsoluteFill>
      <Cam cx={HX + 100} cy={SUELO(HX) - 150} z={interpolate(f, [0, d], [2.6, 2.0], cl)}>
        <Paisaje cx={HX} />
        <Senda x0={HX - 900} x1={HX + 1200} />
        <Hito x={HX} s={1.6} />
        {kB > 0 && <Bota x={HX} y={SUELO(HX) - 10} k={kB} />}
        {mano > 0 && mano < 1 && <g opacity={Math.sin(mano * Math.PI)}><ellipse cx={HX + 4} cy={SUELO(HX) - 175 - 60 * (1 - mano)} rx={22} ry={11} fill="#7E776D" stroke={T} strokeWidth={4} /><circle cx={HX + 40} cy={SUELO(HX) - 210 - 60 * (1 - mano)} r={30} fill="#E6B58F" stroke={T} strokeWidth={5} opacity={0.8} /></g>}
        <path d={`M${HX + 120} ${SUELO(HX) - 60} L${HX + 420} ${SUELO(HX + 420) - 40}`} stroke={VERDE} strokeWidth={22} strokeLinecap="round" opacity={interpolate(f, [d * 0.6, d * 0.75], [0, 1], cl)} />
        <path d={`M${HX + 390} ${SUELO(HX + 420) - 80} L${HX + 440} ${SUELO(HX + 420) - 38} L${HX + 380} ${SUELO(HX + 420) - 4}`} stroke={VERDE} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={interpolate(f, [d * 0.6, d * 0.75], [0, 1], cl)} />
      </Cam>
      <Pegatina t="HITO" x={540} y={620} k={f - 2} fps={fps} tam={110} />
      <Rot t="PARA QUE NO TE PIERDAS" k={f - Math.round(d * 0.6)} c={AMA} tam={84} />
    </AbsoluteFill>
  );
};

// 3 · «Marcan caminos que casi no se ven: cuando dudas, ves uno… y sabes que vas bien.»: la senda se borra; un excursionista
//     duda; aparece un hito más allá; «VAS BIEN ✓».
export const DVasBien: React.FC<P> = ({ d, pal }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), fB = pal("bien.") ?? Math.round(d * 0.85), fD = pal("dudas,") ?? Math.round(d * 0.45);
  const u = ease(interpolate(f, [0, fD], [0, 1], cl)), x = lerp(500, 1000, u), ve = interpolate(f, [fB - 16, fB - 6], [0, 1], cl);
  return (
    <AbsoluteFill>
      <Cam cx={1150} cy={SUELO(1150) - 200} z={1.25}>
        <Paisaje cx={1100} />
        <Senda x0={0} x1={2000} borra={[800, 1050]} />
        <g opacity={ve} transform={`translate(1500 ${SUELO(1500)}) scale(${0.6 + 0.4 * ve}) translate(-1500 ${-SUELO(1500)})`}>
          <circle cx={1500} cy={SUELO(1500) - 80} r={170} fill="#FFE9A8" opacity={0.35} /><Hito x={1500} s={1.5} />
        </g>
        <Andando x={x} aspecto={NEREA} quien="simon" paso={f * 0.42} quieto={u >= 1} cara={u >= 1 && ve < 1 ? "serio" : "normal"} mochila="#5B6B3A" />
      </Cam>
      <Rot t="CASI NO SE VE" k={f - 4} tam={86} top={520} />
      {f > fD && ve < 1 && <Pegatina t="¿POR AQUÍ?" x={330} y={860} k={f - fD} fps={fps} fondo="#fff" tam={64} rot={-6} />}
      <Pegatina t="VAS BIEN ✓" x={540} y={1460} k={f - fB + 4} fps={fps} fondo={VERDE} c="#fff" tam={100} rot={-3} />
    </AbsoluteFill>
  );
};

// 4 · «Y se leen así: al llegar a uno, busca el siguiente antes de avanzar. Y de vez en cuando, mira atrás: si ya no ves el
//     anterior, te has salido.»: tarjeta con dos reglas e iconos que se marcan.
export const DSeLeen: React.FC<P> = ({ d, pal }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), f1 = pal("busca") ?? Math.round(d * 0.25), f2 = pal("dejas") ?? Math.round(d * 0.6), f3 = pal("salido") ?? Math.round(d * 0.85);
  const v1 = interpolate(f, [f1, f1 + 14], [0, 1], cl), v2 = interpolate(f, [f2, f2 + 14], [0, 1], cl);
  const H = (x: number, y: number, s = 1, o = 1) => <g opacity={o}><HitoR x={x} y={y + 16} s={0.62 * s} seed={`sl${x}`} /></g>;
  return (
    <AbsoluteFill style={{ background: "#2E3A48" }}>
      <Rot t="SE LEEN ASÍ" k={f + 4} top={330} tam={96} c={AMA} />
      <Tarjeta k={f - 2} fps={fps} y={760} h={430}>
        <text x={40} y={70} fontFamily={F} fontWeight={900} fontSize={46} fill={T}>1 · BUSCA EL SIGUIENTE</text>
        {H(160, 330)}{H(700, 300, 0.85)}
        <Mirada a={[200, 240]} b={[690, 250]} k={v1} />
        {v1 >= 1 && <text x={760} y={120} fontFamily={F} fontWeight={900} fontSize={90} fill={VERDE}>✓</text>}
      </Tarjeta>
      <Tarjeta k={f - f2 + 4} fps={fps} y={1290} h={430}>
        <text x={40} y={70} fontFamily={F} fontWeight={900} fontSize={46} fill={T}>2 · ¿YA NO ENCUENTRAS MÁS?</text>
        {H(160, 330)}
        <Mirada a={[200, 240]} b={[690, 250]} k={v2} c={ROJO} />
        {v2 > 0.6 && <text x={700} y={300} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={130} fill="#B9B1A3" transform={`rotate(${Math.sin(f / 4) * 8} 700 260)`}>?</text>}
        {f > f3 - 4 && <text x={450} y={392} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={38} fill={ROJO}>¿NO LO VES? PUEDE QUE TE HAYAS SALIDO</text>}
      </Tarjeta>
    </AbsoluteFill>
  );
};

// 5 · «En escalada te los encuentras en la aproximación: sales del parking, el camino se difumina… y un hito te dice que vas
//     bien hacia el sector.»: Iker y Nerea salen del coche con las mochilas; la senda se difumina; hito ✓; al fondo la pared.
export const DAprox: React.FC<P> = ({ d, pal }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), fH = pal("hito") ?? Math.round(d * 0.75);
  const u = interpolate(f, [0, d], [0, 1], cl), xI = lerp(1500, 450, u), cx = xI - 150;
  return (
    <AbsoluteFill>
      <Cam cx={cx} cy={SUELO(cx) - 220} z={1.15}>
        <Paisaje cx={cx} />
        <ParedSector />
        <Senda x0={SECTOR} x1={1900} borra={[900, 600]} />
        {/* coche en el parking */}
        <g transform={`translate(1750 ${SUELO(1750) - 10})`}><rect x={-150} y={-110} width={300} height={80} rx={26} fill="#C8402E" stroke={T} strokeWidth={8} /><path d="M-100 -110 L-60 -170 L70 -170 L110 -110 Z" fill="#9FD3FF" stroke={T} strokeWidth={8} /><circle cx={-90} cy={-26} r={30} fill="#2B2B2B" stroke={T} strokeWidth={6} /><circle cx={90} cy={-26} r={30} fill="#2B2B2B" stroke={T} strokeWidth={6} /><rect x={-40} y={-270} width={80} height={60} rx={8} fill="#3A7BD5" stroke={T} strokeWidth={6} /><text x={0} y={-226} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={44} fill="#fff">P</text><path d="M0 -210 V-110" stroke={T} strokeWidth={8} /></g>
        <g opacity={interpolate(f, [fH - 12, fH - 2], [0, 1], cl)}><circle cx={560} cy={SUELO(560) - 80} r={150} fill="#FFE9A8" opacity={0.35} /><Hito x={560} s={1.4} /></g>
        <Andando x={xI} aspecto={IKER} quien="joe" paso={f * 0.42} mira={-1} />
        <Andando x={xI + 130} aspecto={NEREA} quien="simon" paso={f * 0.42 + 1.4} mira={-1} />
      </Cam>
      <Pegatina t="APROXIMACIÓN" x={540} y={560} k={f - 2} fps={fps} tam={70} />
      <Guia k={f - 10} fps={fps} marca={interpolate(f, [fH - 10, fH + 4], [0, 1], cl)} />
      <Pegatina t="VAS BIEN AL SECTOR ✓" x={700} y={1420} k={f - fH + 2} fps={fps} fondo={VERDE} c="#fff" tam={66} rot={-3} />
    </AbsoluteFill>
  );
};

/** Página de guía de escalada (genérica, inventada): croquis del sector y la aproximación con «sigue los hitos» subrayado. */
const Guia: React.FC<{ k: number; fps: number; marca: number }> = ({ k, fps, marca }) => {
  if (k < 0) return null;
  const s = spring({ frame: k, fps, config: { damping: 12 } });
  return <div style={{ position: "absolute", left: 70, top: 1560, width: 440, background: "#F7F4EE", border: `8px solid ${T}`, borderRadius: 18, padding: "14px 18px", boxShadow: `7px 8px 0 ${T}`, fontFamily: F, color: T, transform: `rotate(-3deg) scale(${s})`, transformOrigin: "bottom left" }}>
    <div style={{ fontWeight: 900, fontSize: 26, letterSpacing: 1.5, color: "#8A8274" }}>GUÍA · SECTOR</div>
    <svg viewBox="0 0 400 150" width={400} height={150}>
      <rect x={0} y={0} width={400} height={150} fill="#ECE6DA" rx={8} />
      <path d="M20 135 Q80 120 120 100 T220 70 T330 30" stroke={T} strokeWidth={4} strokeDasharray="10 8" fill="none" />
      {[[120, 100], [220, 70]].map(([x, y], i) => <path key={i} d={`M${x - 10} ${y} L${x} ${y - 18} L${x + 10} ${y} Z`} fill="#8A8274" stroke={T} strokeWidth={3} />)}
      <rect x={20} y={124} width={26} height={18} fill="#3A7BD5" stroke={T} strokeWidth={3} /><text x={33} y={139} textAnchor="middle" fontSize={14} fontWeight={900} fill="#fff" fontFamily={F}>P</text>
      <path d="M320 10 L390 10 L390 60 L330 60 Z" fill="#C9B79A" stroke={T} strokeWidth={3} />
    </svg>
    <div style={{ fontWeight: 700, fontSize: 28, marginTop: 6, lineHeight: 1.25 }}>Aprox. 20 min. Cuando se pierda el sendero, <span style={{ background: `linear-gradient(transparent 55%, ${AMA} 55%)`, backgroundSize: `${marca * 100}% 100%`, backgroundRepeat: "no-repeat", fontWeight: 900 }}>sigue los hitos</span>.</div>
  </div>;
};

// 6 · «Y muchas guías los usan de referencia para la bajada, cuando ya no ves nada.»: página de reseña con la referencia
//     subrayada y, detrás, la bajada de noche con frontal de hito en hito.
export const DBajada: React.FC<P> = ({ d }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), u = interpolate(f, [0, d], [0, 1], cl), xI = lerp(2300, 1500, u);
  const sub = interpolate(f, [8, 22], [0, 1], cl), fuera = interpolate(f, [d * 0.45, d * 0.55], [1, 0], cl);
  return (
    <AbsoluteFill>
      <Cam cx={xI - 100} cy={SUELO(xI - 100) - 190} z={1.5}>
        <Paisaje cx={xI} noche={1} />
        <Senda x0={1000} x1={2800} />
        {[1300, 1650, 2000, 2350].map((x) => { const k = Math.max(0, 1 - Math.abs(x - (xI - 260)) / 420); return <g key={x}>{k > 0 && <circle cx={x} cy={SUELO(x) - 60} r={120} fill="#FFF3C4" opacity={0.35 * k} />}<Hito x={x} s={1.2} /></g>; })}
        <Andando x={xI} aspecto={IKER} quien="joe" paso={f * 0.4} mira={-1} frontal />
        <Andando x={xI + 130} aspecto={NEREA} quien="simon" paso={f * 0.4 + 1.4} mira={-1} frontal />
      </Cam>
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 58%, rgba(0,0,0,0) 30%, rgba(0,0,12,.55) 85%)" }} />
      {fuera > 0 && <div style={{ position: "absolute", left: 120, top: 380, width: 840, opacity: fuera, transform: `rotate(-3deg) scale(${spring({ frame: f, fps, config: { damping: 12 } })})`, background: "#F7F4EE", border: `10px solid ${T}`, borderRadius: 22, padding: "26px 34px", boxShadow: `8px 10px 0 ${T}`, fontFamily: F, color: T }}>
        <div style={{ fontWeight: 900, fontSize: 40, letterSpacing: 2 }}>GUÍA · RESEÑA DE LA VÍA</div>
        <div style={{ fontWeight: 700, fontSize: 36, marginTop: 14, lineHeight: 1.3 }}>Descenso: desde la cima, hacia el sur por la canal, <span style={{ background: `linear-gradient(transparent 55%, ${AMA} 55%)`, backgroundSize: `${sub * 100}% 100%`, backgroundRepeat: "no-repeat", fontWeight: 900 }}>siguiendo los hitos</span> hasta la base.</div>
      </div>}
      <Rot t="Y PARA BAJAR" k={f - Math.round(d * 0.5)} c={AMA} tam={96} />
    </AbsoluteFill>
  );
};

// 7 · Re-gancho «Por eso hay algo que no deberías hacer.»
export const DPero: React.FC<P> = ({ d }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Cam cx={1650} cy={SUELO(1650) - 160} z={interpolate(f, [0, d], [2.0, 2.3], cl)}>
        <Paisaje cx={1650} />
        <Hito x={1650} torre s={2.0} />
      </Cam>
      <AbsoluteFill style={{ background: "rgba(10,14,24,.35)" }} />
      <Pegatina t="PERO…" x={540} y={760} k={f - 2} fps={fps} fondo={ROJO} c="#fff" tam={150} rot={-6} />
    </AbsoluteFill>
  );
};

// 8 · «Apilar piedras por diversión. Parece arte zen, pero el siguiente que pase puede pensar que es un hito… y seguirlo.»
//     El gnomo apila su torre (guiño); pegatina «¿ARTE ZEN?»; luego un excursionista la sigue y acaba ante un «?».
export const DApilar: React.FC<P> = ({ d, pal }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), fS = pal("siguiente") ?? Math.round(d * 0.55);
  const pila = interpolate(f, [2, fS - 8], [0, 1], cl), u = ease(interpolate(f, [fS, d - 4], [0, 1], cl));
  const parte2 = f >= fS - 4, cx = parte2 ? lerp(1650, 2050, u) : 1650;
  return (
    <AbsoluteFill>
      <Cam cx={cx} cy={SUELO(cx) - (parte2 ? 200 : 130)} z={parte2 ? 1.4 : 2.4}>
        <Paisaje cx={cx} />
        <Hito x={1650} torre s={2.0} extra={pila < 1 ? pila : 0} />
        {!parte2 && <Gnomo x={1560} pose="carga" s={1.15} />}
        {parte2 && <><Andando x={lerp(1350, 2150, u)} aspecto={NEREA} quien="simon" paso={f * 0.42} quieto={u >= 1} cara={u >= 1 ? "miedo" : "normal"} mochila="#5B6B3A" /><path d={`M2300 ${SUELO(2300)} L2340 2600 L3200 2600 L3200 ${SUELO(2300)} Z`} fill="#8FA7B8" /></>}
        {parte2 && u >= 1 && <text x={2200} y={SUELO(2200) - 420} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={160} fill={ROJO} stroke={T} strokeWidth={6}>?</text>}
      </Cam>
      {!parte2 && <Pegatina t="¿ARTE ZEN?" x={760} y={620} k={f - Math.round(d * 0.25)} fps={fps} fondo="#fff" tam={72} rot={6} />}
      <Rot t={parte2 ? "PARECE UN HITO…" : "POR DIVERSIÓN"} k={parte2 ? f - fS : f - 2} c={parte2 ? AMA : "#fff"} tam={92} />
    </AbsoluteFill>
  );
};

// 9 · «Y debajo de las piedras sueltas viven insectos, caracoles y lagartijas.»
export const DBichos: React.FC<P> = ({ d, pal }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), X = 1400, y = SUELO(X);
  const fI = pal("insectos,") ?? Math.round(d * 0.45), fC = pal("caracoles") ?? fI + 10, fL = pal("lagartijas.") ?? fI + 20;
  const alza = interpolate(f, [2, 12], [0, 1], { ...cl, easing: Easing.out(Easing.cubic) });
  const v = (t: number) => interpolate(f, [t - 2, t + 4], [0, 1], { ...cl, easing: Easing.out(Easing.back(2)) });
  return (
    <AbsoluteFill>
      <Cam cx={X + 40} cy={y - 120} z={3.0}>
        <Paisaje cx={X} />
        <ellipse cx={X + 40} cy={y + 2} rx={100} ry={16} fill="#6E5F4C" opacity={0.6} />
        <g transform={`translate(${X - 30} ${y - 6}) scale(${v(fI)})`}><Escarabajo x={0} y={0} s={0.8} f={f} /></g>
        <g transform={`translate(${X + 40} ${y - 4}) scale(${v(fC)})`}><Caracol x={0} y={0} s={0.8} /></g>
        <g transform={`translate(${X + 120} ${y - 4}) scale(${v(fL)})`}><Lagartija x={0} y={0} s={0.7} t={f} mira={-1} enfado={f > fL + 6} /></g>
        {/* la piedra, levantada por una mano (no flota: la mano la sujeta) */}
        <g transform={`translate(0 ${-alza * 420})`}><ellipse cx={X + 40} cy={y - 26} rx={96} ry={40} fill="#9C948A" stroke={T} strokeWidth={6} /><path d={`M${X + 120} ${y - 40} q40 -20 70 -90`} stroke="#E6B58F" strokeWidth={34} strokeLinecap="round" fill="none" /><circle cx={X + 122} cy={y - 40} r={24} fill="#E6B58F" stroke={T} strokeWidth={5} /></g>
      </Cam>
      <Pegatina t="INSECTOS" x={230} y={1480} k={f - fI} fps={fps} tam={50} rot={-8} />
      <Pegatina t="CARACOLES" x={540} y={1600} k={f - fC} fps={fps} tam={50} rot={4} fondo="#fff" />
      <Pegatina t="LAGARTIJAS" x={850} y={1480} k={f - fL} fps={fps} tam={50} rot={-3} />
      <Rot t="SU CASA" k={f - fL - 6} c={AMA} tam={110} top={560} />
    </AbsoluteFill>
  );
};

// 10 · «Los hitos, respétalos. Y los tuyos, mejor no.»: pantalla partida hito ✓ / torre ✗.
export const DFinal: React.FC<P> = ({ d, pal }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), fT = pal("tuyos,") ?? Math.round(d * 0.55);
  const lado = (torre: boolean) => (
    <div style={{ position: "absolute", top: 0, bottom: 0, left: torre ? 540 : 0, width: 540, overflow: "hidden", borderLeft: torre ? `8px solid ${T}` : undefined }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: -270 }}>
        <g transform={`translate(540 960) scale(2.4) translate(${-(torre ? 1650 : 1200)} ${-(SUELO(torre ? 1650 : 1200) - 110)})`}><Paisaje cx={1400} /><Hito x={torre ? 1650 : 1200} torre={torre} s={1.6} /></g>
      </svg>
    </div>
  );
  return (
    <AbsoluteFill>
      {lado(false)}{lado(true)}
      <Pegatina t="RESPÉTALOS ✓" x={270} y={1380} k={f - 2} fps={fps} fondo={VERDE} c="#fff" tam={52} rot={-4} />
      <Pegatina t="TUS TORRES ✗" x={810} y={1380} k={f - fT} fps={fps} fondo={ROJO} c="#fff" tam={52} rot={4} />
    </AbsoluteFill>
  );
};

// 11 · «Mándaselo a tu compañero de monte. Y ya sabes: si ves esto en la montaña…»: CTA y vuelta al primer plano (bucle).
export const DCta: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fY = pal("sabes:") ?? Math.round(d * 0.5), bucle = f >= fY - 2;
  const kB = interpolate(f, [fY - 2, d], [0.3, 0.55], cl);
  return (
    <AbsoluteFill>
      {bucle ? <PlanoBota f={0} d={d} kBota={kB} /> : (
        <Cam cx={1300} cy={SUELO(1300) - 200} z={1.3}><Paisaje cx={1300} /><Senda x0={300} x1={2300} /><Hito x={1200} s={1.5} /><Gnomo x={1080} pose="saluda" t={f} s={1.1} /></Cam>
      )}
      {!bucle && <Chip texto="Mándaselo a tu compañero de monte" tam={56} k={interpolate(f, [2, 10], [0, 1], cl)} top={1460} />}
    </AbsoluteFill>
  );
};
void lerp; void Lagartija;
