// 4 · «Uno: pie de canto exterior. Dos: gira el pie, y la rodilla cae sola. (diagonal mano–pie contrario en el 3) Tres: empuja con el otro pie, y la
//     cadera se pega a la pared.» Contador 1/3–3/3; el cuerpo pasa de colgado a drop knee; la línea DE LADO se encoge.
// 5 · «Misma presa, mismo Fermín: ahora llega, sin tirar tanto.» La mano coge la amarilla; los brazos pierden el rojo.
import React from "react";
import { useCurrentFrame } from "remotion";
import { Fermin } from "../../piezas/Fermin";
import { Anillo, Cam, COL, Contador, Empuje, FD, FI, MI, Lateral, OBJ, Objetivo, Pared, PRESAS, Svg, cuerpo, mezcla, pop, sale, type P } from "./comun";

const pasoEn = (f: number, t1: number, t2: number, t3: number) => sale((f - t1) / 18) + sale((f - t2) / 22) + sale((f - t3) / 22);

export const Pasos: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame();
  const t1 = pal("Uno:") ?? 0, t2 = pal("Dos:") ?? Math.round(d * 0.33), t3 = pal("Tres:") ?? Math.round(d * 0.66);
  const tCae = pal("cae") ?? t2 + 30; // «gira el pie, y la rodilla CAE sola»: primero gira el pie, luego cae la rodilla
  const paso = pasoEn(f, t1 + 6, tCae - 4, t3 + 8);
  const giro = sale((f - t2 - 4) / 16); // la flecha del pie
  const c = cuerpo(paso, 0, paso < 0.5 ? Math.sin(f * 1.7) * 5 : 0);
  const n = f < t2 ? 1 : f < t3 ? 2 : 3, txt = n === 1 ? "PIE DE CANTO" : n === 2 ? "GIRA EL PIE" : "EMPUJA Y PEGA LA CADERA";
  const kn = f - (n === 1 ? t1 : n === 2 ? t2 : t3);
  const rojo = paso < 2.5 ? COL.rojo : mezcla(COL.rojo, "#E9B990", sale((paso - 2.5) * 2));
  return (
    <>
      <Svg>
        <Cam z={1.08 + 0.32 * sale((f - t2 + 4) / 16) * (1 - sale((f - t3 - 6) / 16))} cx={c.h.x + 70 * sale((f - t2) / 16)} cy={c.h.y - 160 + 260 * sale((f - t2) / 16) * (1 - sale((f - t3 - 6) / 16))}>
          <Pared presas={PRESAS} />
          <Objetivo f={f} />
          <Fermin x={c.h.x} y={c.h.y} s={1.15} pose={c.pose} cara="esfuerzo" mira={0} tinteBrazos={paso < 2.9 ? rojo : undefined} cuerdaX={c.h.x + 10} sombra />
          <Anillo p={FD} k={f - t1 - 4} col={COL.amarillo} />
          {n === 2 && giro > 0 && <g transform={`translate(${FD.x} ${FD.y + 20})`}>
            <path d={`M -70 30 A 75 55 0 1 1 ${-70 + 140 * giro} ${30 - 60 * Math.sin(Math.PI * giro)}`} stroke={COL.amarillo} strokeWidth={14} fill="none" strokeLinecap="round" />
            <text x={-40} y={-95} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={46} fill="#fff" stroke="#141B26" strokeWidth={10} paintOrder="stroke">EL PIE GIRA</text>
          </g>}
          {n === 2 && f > tCae - 2 && <Anillo p={c.rodilla} k={f - tCae + 2} col={COL.amarillo} />}
          {n === 3 && <path d={`M${MI.x} ${MI.y} L${FD.x} ${FD.y}`} stroke="#fff" strokeWidth={10} strokeDasharray="22 16" strokeLinecap="round" opacity={0.9 * sale((kn - 10) / 12)} />}
          {n === 3 && <><Empuje a={FI} b={{ x: FI.x - 150, y: FI.y + 40 }} k={(kn - 4) / 14} /><Empuje a={FD} b={{ x: FD.x + 130, y: FD.y + 20 }} k={(kn - 4) / 14} /></>}
        </Cam>
        <Lateral x={50} y={1120} s={0.95} cerca={c.cerca} />
        {c.corte > 0 && <rect width={1080} height={1920} fill="#fff" opacity={0.85 * c.corte} />}
      </Svg>
      <Contador n={n} txt={txt} k={kn + 2} />
    </>
  );
};

export const Llega: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), tL = pal("llega,") ?? 30;
  const coge = sale((f - tL + 6) / 10), c = cuerpo(3, coge);
  const des = pop(f - tL - 4);
  return (
    <Svg>
      <Cam z={1.08 + 0.1 * sale((f - tL) / 40)} cx={OBJ.x + 120} cy={c.h.y - 220}>
        <Pared presas={PRESAS} />
        <Objetivo f={f} brillo={1 - coge} />
        <Fermin x={c.h.x} y={c.h.y} s={1.15} pose={c.pose} cara={coge > 0.5 ? "alivio" : "esfuerzo"} mira={coge > 0.8 ? 1 : 0} cuerdaX={c.h.x + 10} sombra />
        {des > 0 && f < tL + 26 && <g transform={`translate(${OBJ.x} ${OBJ.y}) scale(${des})`} opacity={1 - Math.max(0, f - tL - 14) / 12}>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d="M0 -60 L0 -100" stroke="#F2C230" strokeWidth={10} strokeLinecap="round" transform={`rotate(${i * 45})`} />)}
        </g>}
      </Cam>
      <Lateral x={50} y={1120} s={0.95} cerca={1} />
    </Svg>
  );
};
