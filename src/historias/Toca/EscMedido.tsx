// E144 · 7) El estudio: 57 saltos, 18 salieron, y los 18 agarrando aún de subida (Fuss y Niegl, 2010).
import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { fuenteTitulo } from "../../tema";
import { Fuente } from "../Altos/piezas";
import { Quien3 } from "./Cero";
import { G, cae, sube } from "./salto";
import { META, Pared } from "./sala";
import { Cam, cl, pop, sv, tr, T, VE } from "./piezas";
/** 57 = 10 + 9 + 10 + 9 + 10 + 9. */
const SITIOS = [10, 9, 10, 9, 10, 9].flatMap((n, r) => Array.from({ length: n }, (_, i) => ({ x: 540 + (i - (n - 1) / 2) * 101, y: 626 + r * 152 })));
/** Los 18 que salieron, repartidos por la pared. */
const BIEN = new Set([2, 5, 9, 10, 16, 20, 23, 24, 28, 31, 35, 37, 40, 43, 46, 48, 51, 55]);
const E = 0.178, CUELGA = sube(540, 0, { en: true, ag: 0.3 }), ARRIBA = sube(540, -26, { en: true, ag: 1 }), CAE = cae(540, 90);
const Mini = React.memo<{ q: "el" | "ella"; m: "cuelga" | "cae" | "arriba" }>(({ q, m }) => <g transform={`scale(${E}) translate(-540 ${-META})`}><Quien3 q={q} p={m === "cuelga" ? CUELGA : m === "cae" ? CAE : ARRIBA} g={m === "arriba" ? "alivio" : m === "cae" ? "miedo" : "esfuerzo"} sombra={false} /></g>);
export const EscMedido: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), f57 = (pal("siete") ?? 32) + 4, fS = pal("salieron,") ?? 76, fT = pal("todos") ?? 96, fA = pal("así.") ?? 101;
  const n = Math.min(57, Math.max(1, Math.round(57 * Math.min(1, tr(f, -2, f57)) ** 1.25))), queda = f >= fS;
  const orden = SITIOS.map((_, i) => i).sort((a, b) => Number(BIEN.has(b)) - Number(BIEN.has(a)));
  return <AbsoluteFill><Cam x={540} y={1080} z={1.02 + 0.03 * tr(f, 0, d)}><Pared pico={false} /><rect x={-1600} y={-1400} width={4400} height={4400} fill="#0E1026" opacity={0.42} />
    {orden.map((i) => { const s = SITIOS[i], ok = BIEN.has(i), sale = f57 * ((i + 1) / 57) ** 0.8 - 2, k = pop(f, sale, 6); if (f < sale) return null;
      const t = Math.max(0, f - fS - 1 - 9 * random(`d${i}`)), cayendo = !ok && t > 0, y = cayendo ? G * t * t * 0.55 : 0, su = ok ? sv(tr(f, fT + 5 * random(`u${i}`), fT + 9 + 5 * random(`u${i}`))) : 0, verde = ok ? tr(f, fS, fS + 8) : 0;
      return <g key={i} transform={`translate(${s.x} ${s.y})`}><g transform={`scale(${0.5 + 0.5 * k})`} opacity={cl(k * 3)}>
        <path d="M-23 -4 Q-18 -9 0 -9 Q18 -9 23 -4 Q24 4 12 8 Q0 10 -12 8 Q-24 4 -23 -4 Z" fill={verde > 0.5 ? VE : "#FFC02E"} opacity={!ok && queda ? 0.45 : 1} />
        <g transform={cayendo ? `translate(0 ${y}) rotate(${(random(`r${i}`) - 0.5) * 3 * t})` : undefined} opacity={cayendo ? 1 - tr(s.y + y, 1390, 1500) : 1}><Mini q={i % 2 ? "ella" : "el"} m={cayendo ? "cae" : su > 0.5 ? "arriba" : "cuelga"} /></g>
        {su > 0 && [0, 1].map((j) => { const c = (f * 0.06 + j / 2 + random(`c${i}`)) % 1, yy = 74 - 56 * c; return <path key={j} d={`M-46 ${yy + 13} l13 -13 l13 13`} transform="translate(-4 0)" stroke={VE} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={su * Math.sin(c * Math.PI)} />; })}</g></g>; })}</Cam>
    <div style={{ position: "absolute", top: 372, width: 1080, display: "flex", justifyContent: "center", alignItems: "center", gap: 26, fontFamily: fuenteTitulo, fontWeight: 800, WebkitTextStroke: `22px ${T}`, paintOrder: "stroke fill", transform: `scale(${1 + 0.16 * (Math.exp(-Math.abs(f - f57) / 3) + (queda ? Math.exp(-(f - fS) / 4) : 0))})` }}>
      <span style={{ fontSize: 190, lineHeight: 1, color: queda ? VE : "#fff", fontVariantNumeric: "tabular-nums" }}>{queda ? 18 : n}</span>
      <span style={{ fontSize: 66, lineHeight: 1.08, color: "#fff" }}>{queda ? "salieron" : "saltos"}{queda && <div style={{ color: VE, height: f >= fT ? 72 : 0, overflow: "visible", opacity: cl(pop(f, fT, 7) * 2), transform: `scale(${0.8 + 0.2 * pop(f, fA - 2, 7)})`, transformOrigin: "0 50%" }}>{f >= fT ? "aún subiendo" : ""}</div>}</span></div>
    <Fuente t="Fuss y Niegl, 2010 · 9 escaladores" k={tr(f, 8, 16)} y={1536} /></AbsoluteFill>;
};
