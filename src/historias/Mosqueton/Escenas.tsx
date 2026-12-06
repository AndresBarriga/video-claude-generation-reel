// E94 escenas: los tres mosquetones lado a lado (mismo pórtico), uno a uno con su peso, la nariz en la chapa con doblado
// y rotura a cámara lenta, el gesto de asentarlo y el final con los tres a la vez.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";
import type { P } from "../Kalymnos/comun";
import { Agarre } from "../../piezas/kit";
import { Mosqueton, Taller, Coche, Moto, Reloj, Diana, Rotulo, T, AMA, F, cl, pop } from "./Banco";

const VERDE = "#3FA66B", ROJO = "#E5483B";
const XS = [210, 540, 870], YM = 780; // tres mosquetones en el pórtico

/** Vaca plana de perfil (≈ 700 kg). */
export const Vaca: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M0 -40 L-150 70 M0 -40 L150 70" stroke={T} strokeWidth={12} /><path d="M0 -40 L-150 70 M0 -40 L150 70" stroke="#6B7686" strokeWidth={6} />
    {[-120, -70, 80, 130].map((lx) => <rect key={lx} x={lx - 14} y={150} width={28} height={90} rx={10} fill="#F4F1EA" stroke={T} strokeWidth={7} />)}
    <rect x={-170} y={60} width={330} height={130} rx={60} fill="#F4F1EA" stroke={T} strokeWidth={9} />
    <path d="M-110 70 q40 20 30 70 q-50 10 -70 -30 Z M40 80 q50 -10 70 30 q-20 40 -70 20 Z" fill="#2B2F36" />
    <g transform="translate(180 70)"><rect x={-10} y={-10} width={90} height={80} rx={30} fill="#F4F1EA" stroke={T} strokeWidth={8} /><rect x={40} y={30} width={44} height={40} rx={16} fill="#F2B5B5" stroke={T} strokeWidth={6} /><circle cx={30} cy={16} r={8} fill={T} /><path d="M-6 -6 l-24 -20 M40 -10 l10 -26" stroke={T} strokeWidth={8} strokeLinecap="round" /></g>
  </g>
);

/** Cámara sobre el pórtico de los tres: `foco` = índice (0,1,2) o -1 para plano general. */
const Portico: React.FC<{ f: number; foco: number; z?: number; cargas: React.ReactNode[]; mos: React.ReactNode[] }> = ({ f, foco, z = 1, cargas, mos }) => {
  const cx = foco < 0 ? 540 : XS[foco], cy = foco < 0 ? 1000 : 1000;
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <g transform={`translate(540 960) scale(${z}) translate(${-cx} ${-cy})`}>
        <Taller luz={0.5 + 0.5 * Math.sin(f / 6)} />
        {XS.map((x, i) => <g key={i}>
          <path d={`M${x} 550 L${x} ${YM - 170}`} stroke={T} strokeWidth={20} /><path d={`M${x} 550 L${x} ${YM - 170}`} stroke="#9AA3AE" strokeWidth={10} />
          {mos[i]}
          {cargas[i]}
        </g>)}
      </g>
    </svg>
  );
};
const Num: React.FC<{ i: number; k: number; z?: number; foco?: number }> = ({ i, k, z = 1, foco = -1 }) => {
  if (k <= 0) return null;
  const cx = foco < 0 ? 540 : XS[foco], x = 540 + (XS[i] - cx) * z, y = 960 + (560 - 1000) * z;
  return <div style={{ position: "absolute", left: x - 40, top: y - 40, width: 80, height: 80, borderRadius: 40, background: AMA, border: `7px solid ${T}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F, fontWeight: 900, fontSize: 46, color: T, transform: `scale(${pop(k)})` }}>{i + 1}</div>;
};

/** 2 · «Mismo mosquetón, tres formas»: plano general con los tres iguales y 1·2·3. */
export const MTres: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fT = pal("Tres") ?? Math.round(d * 0.6);
  return (
    <AbsoluteFill>
      <Portico f={f} foco={-1} cargas={[null, null, null]} mos={XS.map((x, i) => <Mosqueton key={i} x={x} y={YM} s={0.55} />)} />
      {XS.map((_, i) => <Num key={i} i={i} k={f - fT + 4 - i * 4} />)}
      <Rotulo t="MISMO MOSQUETÓN" top={1240} k={f + 4} tam={70} />
      {f >= fT - 2 && <Rotulo t="3 FORMAS DE PONERLO" top={1360} k={f - fT + 2} color={AMA} tam={62} />}
    </AbsoluteFill>
  );
};

/** 3 · Uno: cerrado, a lo largo, por el lomo → coche, 2.000 kg ✓. */
export const MUno: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fK = pal("kilos.") ?? Math.round(d * 0.6), fC = pal("coche.") ?? Math.round(d * 0.85);
  const z = interpolate(f, [0, 12], [1, 1.7], { ...cl, easing: Easing.inOut(Easing.cubic) });
  const sube = interpolate(f, [4, 26], [300, 0], { ...cl, easing: Easing.out(Easing.back(1.3)) }), kg = interpolate(f, [6, fK], [0, 2040], cl);
  return (
    <AbsoluteFill>
      <Portico f={f} foco={0} z={z} cargas={[<g key="c"><path d={`M${XS[0]} ${YM + 90} L${XS[0]} ${YM + 250 + sube - 22}`} stroke={T} strokeWidth={14} /><Coche x={XS[0]} y={YM + 250 + sube} s={0.55} /></g>, null, null]}
        mos={[<Mosqueton key={0} x={XS[0]} y={YM} s={0.55} />, <Mosqueton key={1} x={XS[1]} y={YM} s={0.55} />, <Mosqueton key={2} x={XS[2]} y={YM} s={0.55} />]} />
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><Diana x={540 + (XS[0] - 52 - XS[0]) * z} y={960 + (YM - 1000) * z} f={f} /><g transform="translate(870 1530) scale(0.8)"><Reloj x={0} y={0} kg={kg} max={2400} /></g></svg>
      <Rotulo t="1 · A LO LARGO, POR EL LOMO" top={440} k={f + 4} tam={50} />
      {f >= fC - 4 && <Rotulo t="UN COCHE ✓" top={1330} k={f - fC + 4} color={VERDE} tam={92} />}
    </AbsoluteFill>
  );
};

/** 4 · Dos: de través o con el gatillo abierto → vaca, ~700 kg. */
export const MDos: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fA = pal("abierto.") ?? Math.round(d * 0.45), fV = pal("setecientos.") ?? Math.round(d * 0.75);
  const z = interpolate(f, [0, 12], [1.7, 1.7], cl), abre = f >= fA - 4 ? interpolate(f, [fA - 4, fA + 6], [0, 1], cl) : 0;
  const sube = interpolate(f, [fV - 30, fV - 8], [300, 0], { ...cl, easing: Easing.out(Easing.back(1.3)) }), kg = interpolate(f, [fV - 26, fV], [0, 714], cl);
  const rot = abre > 0 ? 0 : 90; // primero de través, luego derecho con el gatillo abierto
  return (
    <AbsoluteFill>
      <Portico f={f} foco={1} z={z} cargas={[null, <g key="v"><path d={`M${XS[1]} ${YM + 90} L${XS[1]} ${YM + 250 + sube - 24}`} stroke={T} strokeWidth={14} /><Vaca x={XS[1]} y={YM + 250 + sube} s={0.6} /></g>, null]}
        mos={[<Mosqueton key={0} x={XS[0]} y={YM} s={0.55} />, <Mosqueton key={1} x={XS[1]} y={YM} s={0.55} rot={rot} abre={abre} />, <Mosqueton key={2} x={XS[2]} y={YM} s={0.55} />]} />
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><g transform="translate(870 1530) scale(0.8)"><Reloj x={0} y={0} kg={kg} max={2400} /></g></svg>
      <Rotulo t={abre > 0 ? "2 · GATILLO ABIERTO" : "2 · DE TRAVÉS"} top={440} k={f + 4} tam={52} />
      {f >= fV - 4 && <Rotulo t="UNA VACA" top={1330} k={f - fV + 4} color={AMA} tam={92} />}
    </AbsoluteFill>
  );
};

/** Chapa en primer plano sobre roca: agujero del tornillo arriba, agujero de chapar abajo (centro en hx, hy). */
const Chapa: React.FC<{ hx: number; hy: number }> = ({ hx, hy }) => (
  <g>
    <rect x={hx - 330} y={hy - 420} width={660} height={640} rx={60} fill="#B7A68C" stroke={T} strokeWidth={10} />
    {[[hx - 200, hy - 300], [hx + 220, hy + 120], [hx - 230, hy + 140]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={26} ry={16} fill="#8A7860" />)}
    <path d={`M${hx - 70} ${hy - 330} L${hx + 70} ${hy - 330} Q${hx + 130} ${hy - 330} ${hx + 130} ${hy - 270} L${hx + 130} ${hy + 20} Q${hx + 130} ${hy + 110} ${hx + 40} ${hy + 110} L${hx - 40} ${hy + 110} Q${hx - 130} ${hy + 110} ${hx - 130} ${hy + 20} L${hx - 130} ${hy - 270} Q${hx - 130} ${hy - 330} ${hx - 70} ${hy - 330} Z`} fill="#C9D1D8" stroke={T} strokeWidth={10} />
    <circle cx={hx} cy={hy - 230} r={42} fill="#8A96A3" stroke={T} strokeWidth={8} /><path d={`M${hx - 24} ${hy - 230} L${hx + 24} ${hy - 230}`} stroke={T} strokeWidth={8} />
    <ellipse cx={hx} cy={hy} rx={56} ry={50} fill="#4A4F58" stroke={T} strokeWidth={8} />
  </g>
);

/** 5 · Tres: macro de la chapa; la NARIZ metida en el agujero; la moto tira; el metal se dobla y se parte (cámara lenta). */
export const MNariz: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fN = pal("nariz") ?? Math.round(d * 0.25), fM = pal("moto.") ?? Math.round(d * 0.55), fR = pal("romper") ?? Math.round(d * 0.8);
  const hx = 540, hy = 760, rotM = -42, s = 1.1;
  // la punta de la nariz (local ≈ 62,-128) cae en el agujero de chapar
  const t = (rotM * Math.PI) / 180, nx = 62 * s, ny = -128 * s, px = hx - (nx * Math.cos(t) - ny * Math.sin(t)), py = hy - (nx * Math.sin(t) + ny * Math.cos(t));
  const tira = interpolate(f, [fM - 20, fR], [0, 1], cl);
  const k = Math.max(0, (f - fR) * 0.45); // cámara lenta tras romper
  const roto = f >= fR ? Math.min(1, k / 3) : 0, dobla = f < fR ? tira : 1;
  const cae = f >= fR ? 3.2 * k * k : 0, sh = f >= fR && f < fR + 10 ? Math.sin(f * 3) * 12 : 0;
  const kg = f >= fR ? 204 : interpolate(f, [fM - 20, fR], [0, 204], cl);
  const zz = interpolate(f, [0, fN], [1.25, 1], cl);
  return (
    <AbsoluteFill style={{ background: "#3A3F48" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <g transform={`translate(${540 + sh} 960) scale(${zz}) translate(-540 -960)`}>
          <Chapa hx={hx} hy={hy} />
          <g transform={`translate(0 ${cae})`}>
            <g transform={`rotate(${dobla * 6} ${hx} ${hy})`}><Mosqueton x={px} y={py} s={s} rot={rotM} abre={0.35 + dobla * 0.15} roto={roto} marcas={false} /></g>
            <path d={`M${px - 20} ${py + 160} L${px - 10} ${py + 400}`} stroke={T} strokeWidth={22} /><path d={`M${px - 20} ${py + 160} L${px - 10} ${py + 400}`} stroke="#E2561A" strokeWidth={12} />
            <Moto x={px - 10} y={py + 470} s={0.8} rot={f >= fR ? k * 3 : Math.sin(f / 7) * 2} />
          </g>
          {f >= fR && f < fR + 14 && <g transform={`translate(${hx} ${hy})`}>{Array.from({ length: 12 }).map((_, i) => { const a = (i / 12) * Math.PI * 2, r = 30 + (f - fR) * 14; return <path key={i} d={`M${Math.cos(a) * r * 0.5} ${Math.sin(a) * r * 0.5} L${Math.cos(a) * r} ${Math.sin(a) * r}`} stroke="#FFE08A" strokeWidth={9} strokeLinecap="round" />; })}</g>}
        </g>
        {f >= fN - 4 && f < fR && <><Diana x={hx} y={hy} f={f} color={ROJO} /><path d={`M${hx + 70} ${hy - 30} L${hx + 230} ${hy - 150}`} stroke="#fff" strokeWidth={6} /><text x={hx + 240} y={hy - 160} fontFamily={F} fontWeight={900} fontSize={54} fill="#fff" stroke={T} strokeWidth={8} paintOrder="stroke">NARIZ</text></>}
        <g transform="translate(870 1560) scale(0.8)"><Reloj x={0} y={0} kg={kg} max={2400} rojo={f >= fR} /></g>
      </svg>
      <Rotulo t="3 · POR LA NARIZ, EN LA CHAPA" top={440} k={f + 4} color="#FF8A7A" tam={48} />
      {f >= fM - 4 && f < fR && <Rotulo t="UNA MOTO" top={1690} k={f - fM + 4} color={AMA} tam={92} />}
      {f >= fR && <Rotulo t="SE PARTE ✕" top={1690} k={f - fR} color={ROJO} tam={100} />}
    </AbsoluteFill>
  );
};

/** 6 · El gesto: la mano gira el mosquetón de la nariz y lo asienta por el lomo ✓. */
export const MGesto: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fL = pal("lomo,") ?? Math.round(d * 0.55);
  const hx = 540, hy = 760, s = 1.1;
  const g = interpolate(f, [fL - 24, fL], [0, 1], { ...cl, easing: Easing.inOut(Easing.cubic) });
  const rotM = -42 + 42 * g;
  const tip = { x: 62 * s, y: -128 * s }, top = { x: -18 * s, y: -150 * s }, ancla = { x: tip.x + (top.x - tip.x) * g, y: tip.y + (top.y - tip.y) * g };
  const t = (rotM * Math.PI) / 180, px = hx - (ancla.x * Math.cos(t) - ancla.y * Math.sin(t)), py = hy - (ancla.x * Math.sin(t) + ancla.y * Math.cos(t)) + 20 * g;
  return (
    <AbsoluteFill style={{ background: "#3A3F48" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <Chapa hx={hx} hy={hy} />
        <Mosqueton x={px} y={py} s={s} rot={rotM} abre={0.35 * (1 - g)} marcas={false} />
        <path d={`M${px} ${py + 170} L${px} ${py + 520}`} stroke={T} strokeWidth={22} /><path d={`M${px} ${py + 170} L${px} ${py + 520}`} stroke="#E2561A" strokeWidth={12} />
        {(() => { const sa = interpolate(f, [fL + 4, fL + 18], [0, 1], { ...cl, easing: Easing.in(Easing.cubic) }); return sa < 1 && <g opacity={1 - sa} transform={`translate(${sa * 260} ${sa * 320})`}><Agarre x={px + 90} y={py + 60} s={1.2} rot={-20 + 30 * g} cierra={0.6} /></g>; })()}
        {g >= 1 && <Diana x={px - 100} y={py} f={f} color={VERDE} />}
      </svg>
      <Rotulo t="APOYADO POR EL LOMO" top={440} k={f + 4} color={VERDE} tam={60} />
      {g >= 1 && <Rotulo t="✓" top={1300} k={f - fL} color={VERDE} tam={160} />}
    </AbsoluteFill>
  );
};

/** 7 · Final: los tres a la vez con su peso (coche ✓ · vaca · moto ✕) y la frase para compartir. */
export const MFinal: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fC = pal("cuelga.") ?? Math.round(d * 0.4), fM = pal("Mándaselo") ?? Math.round(d * 0.6);
  return (
    <AbsoluteFill>
      <Portico f={f} foco={-1} cargas={[<Coche key={0} x={XS[0]} y={YM + 240} s={0.4} />, <Vaca key={1} x={XS[1]} y={YM + 230} s={0.42} />, <g key={2} transform={`translate(0 ${Math.min(600, (Math.max(0, f - 8)) ** 2 * 0.6)})`}><Moto x={XS[2]} y={YM + 230} s={0.45} /></g>]}
        mos={[<Mosqueton key={0} x={XS[0]} y={YM} s={0.5} />, <Mosqueton key={1} x={XS[1]} y={YM} s={0.5} abre={1} />, <Mosqueton key={2} x={XS[2]} y={YM} s={0.5} rot={-42} roto={1} marcas={false} />]} />
      {[["2.000 KG ✓", VERDE], ["700 KG", AMA], ["200 KG ✕", ROJO]].map(([t, c], i) => <div key={i} style={{ position: "absolute", left: XS[i] - 150, width: 300, top: 1120, textAlign: "center", fontFamily: F, fontWeight: 900, fontSize: 46, color: c as string, WebkitTextStroke: `7px ${T}`, paintOrder: "stroke", transform: `scale(${pop(f + 4 - i * 4)})` }}>{t}</div>)}
      <Rotulo t="NO ES EL PESO." top={1280} k={f + 2} tam={84} />
      {f >= fC - 6 && <Rotulo t="ES CÓMO CUELGA." top={1390} k={f - fC + 6} color={AMA} tam={84} />}
      {f >= fM - 2 && <div style={{ position: "absolute", top: 1580, left: 0, right: 0, display: "flex", justifyContent: "center" }}><div style={{ fontFamily: "Figtree", fontWeight: 700, fontSize: 44, color: "#fff", background: "rgba(5,11,20,.86)", borderRadius: 40, padding: "14px 34px", transform: `scale(${pop(f - fM + 2)})` }}>Mándaselo a quien chapa sin mirar</div></div>}
    </AbsoluteFill>
  );
};
