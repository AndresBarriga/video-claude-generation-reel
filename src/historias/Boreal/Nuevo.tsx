// E117 v3 (18-dic, con Andrés): gancho con riesgo (pie que resbala + sello «AGOTADAS EN 2 H») y luego el vuelo
// Villena → Yosemite; el zapato aterriza en la placa; dura / goma con el ZAPATO ENTERO y una lupa en la puntera;
// Mediterráneo (hermanos Gallego) en El Capitán; Bachar en 4 s (Camp 4 + rótulo Midnight Lightning); tienda de 1983.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Svg, Cartel, Sello, Anio, B, cl, c01, type P } from "./comun";
import { Placa, Vacio, ARISTA, ROT, V } from "./Gancho";
import { Zapato } from "./Zapato";
import { Roca, Suela } from "./Suela";
import { Mapa, arco, VILLENA } from "./Mapa";
import { ElCapCapas } from "./Capitan";
import { Camp4 } from "./Giro";
import { Bachar } from "./TiendaB";

const ease = (t: number) => t * t * (3 - 2 * t);
/** Placa + zapato en la arista (con resbalón opcional), igual encuadre en todas las escenas de pie. */
const PieEnPlaca: React.FC<{ viejo: boolean; dist?: number; ap?: number; halo?: number; marcas?: number; z?: number; cy?: number; f: number; cae?: number }> = ({ viejo, dist = 0, ap = 0, halo = 0, marcas = 0, z = 1.05, cy = 0, f, cae = 0 }) => {
  const toe = { x: ARISTA.x + V.x * dist, y: ARISTA.y + V.y * dist };
  return (
    <g>
      <g transform={`translate(540 960) scale(${1 + (z - 1) * 0.3}) translate(-540 ${-960 - dist * 0.12})`}><Vacio /></g>
      <g transform={`translate(540 960) scale(${z}) translate(-540 ${-960 - dist * 0.5 + cy})`}>
        <Placa marcas={marcas} hasta={dist} />
        <g transform={`translate(${toe.x} ${toe.y - cae}) rotate(${ROT + 14 * (dist / 560) ** 2}) scale(1.2)`}><Zapato viejo={viejo} aplasta={ap} halo={halo} /></g>
      </g>
    </g>
  );
};
export const Gancho3: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fA = (pal("Alicante") ?? 45) + 4, tS = c01((f - 6) / Math.max(1, fA - 6));
  const dist = 560 * tS * tS, vuela = c01((f - fA) / Math.max(1, d - fA));
  if (f < fA) return (
    <>
      <Svg><PieEnPlaca viejo dist={dist} marcas={c01(tS * 3)} f={f} z={1.05 + 0.04 * tS} /></Svg>
      <Anio t="YOSEMITE" k={12} />
      <Sello t={"AGOTADAS\nEN 2 H"} x={720} y={1330} k={12} tam={96} />
    </>
  );
  const t = ease(vuela), p = arco(t), p2 = arco(Math.min(1, t + 0.01)), ang = (Math.atan2(p2.y - p.y, p2.x - p.x) * 180) / Math.PI;
  const z = interpolate(t, [0, 0.5, 1], [1.2, 0.24, 1], cl);
  return (
    <>
      <Svg><g transform={`translate(540 980) scale(${z}) translate(${-p.x} ${-p.y})`}><Mapa t={t} />
        <g transform={`translate(${p.x} ${p.y - 30 / Math.max(0.4, z)}) rotate(${ang + 180}) scale(${0.32 / Math.max(0.3, z)})`}><g transform="scale(-1 1)"><Zapato viejo={false} pierna={false} /></g></g></g></Svg>
      <Cartel t={t < 0.5 ? "VILLENA (ALICANTE)" : "YOSEMITE (EE. UU.)"} x={540} y={1420} k={12} fondo={t < 0.5 ? B.verde : B.ambar} color={t < 0.5 ? "#fff" : B.tinta} tam={52} />
      <Sello t={"AGOTADAS\nEN 2 H"} x={760} y={560} k={12} tam={60} />
    </>
  );
};
export const Pregunta: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), fA = pal("Algo") ?? 30, caida = c01(f / 10), bote = f > 10 ? Math.abs(Math.sin((f - 10) * 0.5)) * 30 * Math.exp(-(f - 10) / 8) : 0;
  return (
    <>
      <Svg><PieEnPlaca viejo={false} cae={(1 - ease(caida)) * 700 + bote} ap={f > 10 ? c01((f - 10) / 6) * 0.6 : 0} halo={c01((f - fA + 4) / 8)} f={f} /></Svg>
      <Cartel t="¿QUÉ TENÍAN?" x={540} y={600} k={f + 4} fondo={B.papel} tam={76} />
      {f >= fA - 2 && <Cartel t="LO LLEVAS TÚ HOY 👟" x={540} y={1420} k={f - fA + 2} fondo={B.verde} color="#fff" tam={56} />}
    </>
  );
};
/** Lupa: el corte de la suela dentro de un círculo, unido a la puntera. */
const Lupa: React.FC<{ vieja: boolean; baja: number; f: number; dx?: number; k: number }> = ({ vieja, baja, f, dx = 0, k }) => {
  const R = 230, cx = 770, cy = 1330, e = ease(c01(k));
  if (e <= 0) return null;
  return (
    <g>
      <path d={`M${ARISTA.x - 30} ${ARISTA.y + 10} L${cx - R * 0.9} ${cy - R * 0.45} M${ARISTA.x + 30} ${ARISTA.y + 4} L${cx + R * 0.1} ${cy - R}`} stroke="#fff" strokeWidth={6} strokeDasharray="14 10" opacity={e} />
      <defs><clipPath id="bo-lupa"><circle cx={cx} cy={cy} r={R * e} /></clipPath></defs>
      <g clipPath="url(#bo-lupa)"><rect x={cx - R} y={cy - R} width={2 * R} height={2 * R} fill={vieja ? "#EFE6D6" : "#E2ECF0"} />
        <g transform={`translate(${cx} ${cy}) scale(0.5) translate(-540 -1110)`}><Roca /><g transform={`translate(${dx} 0)`}><Suela vieja={vieja} baja={baja} dx={dx} f={f} /></g></g></g>
      <circle cx={cx} cy={cy} r={R * e} fill="none" stroke={B.tinta} strokeWidth={16} /><circle cx={cx} cy={cy} r={R * e} fill="none" stroke="#fff" strokeWidth={6} />
    </g>
  );
};
export const Dura3: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), fP = pal("placa,") ?? 50, fI = pal("iba.") ?? 80, tS = c01((f - fI + 10) / 20), dist = 300 * tS * tS;
  return (
    <>
      <Svg><PieEnPlaca viejo dist={dist} marcas={tS} f={f} /><Lupa vieja baja={0} f={f} dx={-60 * tS} k={(f - 4) / 10} /></Svg>
      <Anio t="AÑOS 70 · SUELA DURA" k={f + 4} />
      {f >= fP - 4 && <Cartel t={f >= fI ? "SOLO TOCA LAS PUNTAS ✗" : "POCO CONTACTO"} x={540} y={660} k={f - fP + 4} fondo={B.rojo} color="#fff" tam={50} />}
    </>
  );
};
export const Goma3: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), fB = pal("blanda") ?? 30, fAp = pal("aplasta") ?? 70, fAg = pal("agarra.") ?? 100, barr = c01(f / 12);
  const baja = interpolate(f, [fAp - 6, fAg + 4], [0, 120], cl);
  return (
    <>
      <Svg><PieEnPlaca viejo={false} ap={c01(baja / 120)} halo={c01((f - fAg + 2) / 6)} f={f} /><Lupa vieja={false} baja={baja} f={f} k={(f - 2) / 10} /></Svg>
      <Anio t="VILLENA · GOMA BLANDA" k={f + 4} color={B.verde} />
      {f >= fAp - 4 && <Cartel t={f >= fAg ? "SE APLASTA Y AGARRA ✓" : "SE APLASTA…"} x={540} y={660} k={f - fAp + 4} fondo={B.verde} color="#fff" tam={50} />}
      {barr < 1 && <div style={{ position: "absolute", inset: 0, background: "#fff", opacity: 0.6 * (1 - barr) }} />}
    </>
  );
};
export const Medi: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fV = pal("vía") ?? 40, fM = pal("Mediterráneo.") ?? 70;
  const z = interpolate(f, [0, d], [1, 1.9], { ...cl, easing: ease }), cx = interpolate(f, [0, d], [540, 500], cl), cy = interpolate(f, [0, d], [980, 1020], cl);
  return (
    <>
      <Svg><ElCapCapas z={z} cx={cx} cy={cy} medi={c01((f - fV + 6) / 26)} minis={c01((f - fV) / 10)} f={f} /></Svg>
      <Anio t="EL CAPITÁN · YOSEMITE" k={f + 4} color={B.ambar} />
      <Cartel t="HERMANOS GALLEGO" x={540} y={1420} k={f + 2} fondo={B.papel} tam={56} />
      {f >= fM - 4 && <Cartel t="VÍA «MEDITERRÁNEO»" x={540} y={680} k={f - fM + 4} fondo={B.ambar} tam={58} />}
    </>
  );
};
export const Bachar4: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fJ = pal("John") ?? 12, luz = c01((f - fJ + 4) / 8), z = interpolate(f, [0, d], [1.1, 1.8], { ...cl, easing: ease });
  return (
    <>
      <Svg><Camp4 f={f} luz={luz} z={z} cx={interpolate(f, [0, d], [540, 590], cl)} brillo={c01((f - fJ) / 6)} /></Svg>
      <Anio t="CAMP 4 · YOSEMITE" k={f + 4} color={B.ambar} />
      {f >= fJ - 2 && <Cartel t={"JOHN BACHAR\nLEYENDA DEL BÚLDER"} x={540} y={1400} k={f - fJ + 2} fondo={B.papel} tam={56} />}
      {f >= fJ + 10 && <Cartel t="⚡ MIDNIGHT LIGHTNING" x={540} y={680} k={f - fJ - 10} fondo={B.ambar} tam={46} />}
    </>
  );
};
/** La tienda sin el tramo de Camp 4 (la escena empieza ya en la puerta). */
export const Tienda3: React.FC<P> = (props) => <Bachar {...props} pal={(w: string) => (w === "Llegaron" ? -20 : props.pal(w))} />;
export { VILLENA };
