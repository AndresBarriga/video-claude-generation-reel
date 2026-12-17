// 3 · «En un desplome, tus pies cargan menos y tus manos más: lo midieron con presas con sensores. El drop knee pega la
//     cadera a la pared y le devuelve el peso a los pies.» Una imagen por frase (como «150 € para sufrir»):
//     desplome que se inclina → zoom a los pies (PIES baja) → zoom a las manos (MANOS sube, antebrazo rojo) →
//     la presa con sensor y su lectura → drop knee de lado (la línea se encoge) → PIES vuelve a subir.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { fuenteTexto, fuenteTitulo } from "../../tema";
import { Barras, COL, Etiqueta, Lateral, Svg, T, cl, pop, sale, type P } from "./comun";

const LX = 40, LY = 600, LS = 2.1;
const enPantalla = (q: { x: number; y: number }) => ({ x: LX + q.x * LS, y: LY + q.y * LS });
const PIE = enPantalla({ x: 237, y: 338 }), MANO = enPantalla({ x: 130, y: 110 });

const Zoom: React.FC<{ c: { x: number; y: number }; z: number; children: React.ReactNode }> = ({ c, z, children }) =>
  <g transform={`translate(${c.x} ${c.y}) scale(${z}) translate(${-c.x} ${-c.y})`}>{children}</g>;

/** Presa con sensor: tornillo, cable y pantalla con la lectura subiendo. */
const Sensor: React.FC<{ f: number }> = ({ f }) => {
  const e = pop(f + 2), kg = Math.round(interpolate(f, [4, 40], [0, 31], cl));
  return (
    <g transform={`translate(540 1010) scale(${e})`}>
      <path d="M-420 -380 L420 -300 L420 380 L-420 380 Z" fill="#CFC6B8" />
      <path d="M-420 -380 L420 -300" stroke={T} strokeWidth={10} />
      <ellipse cx={-120} cy={-40} rx={150} ry={95} fill={COL.verde} />
      <ellipse cx={-150} cy={-70} rx={70} ry={30} fill="#fff" opacity={0.25} />
      <circle cx={-120} cy={-40} r={22} fill="#2A3140" />
      <rect x={-175} y={70} width={110} height={50} rx={10} fill="#2A3140" />
      <path d="M-65 95 C60 95 80 160 150 170" stroke="#2A3140" strokeWidth={12} fill="none" strokeLinecap="round" />
      <rect x={140} y={100} width={250} height={150} rx={22} fill="#141B26" />
      <text x={265} y={205} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={900} fontSize={84} fill={COL.rojo}>{kg} kg</text>
      {[0, 1, 2].map((i) => <path key={i} d={`M${-120 + 180 + i * 34} ${-110 - i * 6} q20 -20 0 -40`} stroke={COL.amarillo} strokeWidth={8} fill="none" strokeLinecap="round" opacity={(Math.sin(f / 4 - i) + 1) / 2} />)}
    </g>
  );
};

export const Porque: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame();
  const tD = pal("desplome,") ?? 4, tP = pal("pies") ?? Math.round(d * 0.12), tM = pal("manos") ?? Math.round(d * 0.22);
  const tMi = pal("midieron") ?? Math.round(d * 0.35), tDr = pal("drop") ?? Math.round(d * 0.58), tPe = pal("peso") ?? Math.round(d * 0.82);
  const beat = f < tP - 3 ? 0 : f < tM - 3 ? 1 : f < tMi - 3 ? 2 : f < tDr - 3 ? 3 : f < tPe - 3 ? 4 : 5;
  const inclina = sale((f - tD) / 24);
  const dk = sale((f - tDr - 4) / 22);
  const vPies = beat === 0 ? 0.3 + 0.3 * inclina : beat < 5 ? 0.62 : 0.62 - 0.3 * sale((f - tPe + 2) / 14);
  const zoom = beat === 1 ? 1 + 0.45 * sale((f - tP + 3) / 10) : beat === 2 ? 1 + 0.45 * sale((f - tM + 3) / 10) : 1;
  const centro = beat === 1 ? PIE : MANO;
  const tiembla = beat === 2 ? Math.sin(f * 2.1) * 4 : 0;
  return (
    <>
      <Svg>
        <rect x={0} y={0} width={1080} height={1920} fill="#ECE6DC" />
        {beat === 3 ? <Sensor f={f - tMi + 3} /> : (
          <Zoom c={centro} z={zoom}>
            <g transform={`translate(${tiembla} 0)`}>
              <Lateral x={LX} y={LY} s={LS} cerca={beat >= 4 ? dk : 0} ang={beat === 0 ? interpolate(inclina, [0, 1], [0, 28], cl) : 28}
                titulo={beat === 1 || beat === 2 ? "" : beat === 0 && inclina < 0.5 ? "PARED VERTICAL" : beat >= 4 ? "CON DROP KNEE" : "DESPLOME"}
                foco={beat === 1 ? "pies" : beat === 2 ? "manos" : null} brazoRojo={beat === 2 || beat === 3 ? 1 : beat >= 4 ? 1 - dk : 0.3 * inclina} />
            </g>
          </Zoom>
        )}
        {beat !== 3 && <Barras x={850} y={1500} v={vPies} k={f - tD + 4} />}
        {beat === 1 && <text x={540} y={1720} textAnchor="middle" fontFamily={fuenteTexto} fontWeight={900} fontSize={64} fill={COL.verde} opacity={pop(f - tP + 6)}>PIES: MENOS PESO ↓</text>}
        {beat === 2 && <text x={540} y={1720} textAnchor="middle" fontFamily={fuenteTexto} fontWeight={900} fontSize={64} fill={COL.rojo} opacity={pop(f - tM + 6)}>MANOS: MÁS PESO ↑</text>}
        {beat === 5 && <text x={540} y={1720} textAnchor="middle" fontFamily={fuenteTexto} fontWeight={900} fontSize={58} fill={COL.verde} opacity={pop(f - tPe + 4)}>✓ EL PESO VUELVE A LOS PIES</text>}
      </Svg>
      {beat === 3 && <Etiqueta x={540} y={470} t="PRESAS CON SENSORES · NOÉ 2001" k={f - tMi + 6} c={T} tam={38} />}
    </>
  );
};
