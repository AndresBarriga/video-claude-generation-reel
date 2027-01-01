// E149 · gancho (cae → quien asegura → el grigri), por dentro, y la cuerda que pasa.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { anillo } from "../Sexta/Muneco";
import { ASE, NUDO, X0, Y, chapando, vuela } from "../Sexta/poses";
import { AM, Aparato, Cartel, CERCA, Estela, LEJOS, MACRO, MEDIO, MU, Nombre, Partido, type P, T, Titulo, Trazo, VE, cam, cl, en, entre, golpeA, mix, pop, px, sv, tr } from "./comun";
import { EJE, F_LEVA, F_MUELLE, camino, mundo } from "./grigri3d";
import { Escena } from "./mundo";
/** Altura del nudo en el gancho: cae y el tiempo se frena. */
export const mG = (f: number) => 7.95 - 1.45 * (1 - Math.exp(-f / 15)) - 0.004 * f;
export const Gancho: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), fY = pal("Y") ?? 32, fp = pal("parar") ?? 62, fe = (pal("esto") ?? 74) - 1, fc = pal("Cómo") ?? 86;
  if (f < fe) {
    const m = mG(f), an = anillo("ella", ASE), va = en(400, m + 0.05, 1.18 + 0.0022 * f), vb = en(362, 1.2, 1.72), k1 = sv(tr(f, fY - 5, fp - 5)), k2 = tr(f, fp - 1, fe), v0 = entre(va, vb, k1), v = k2 > 0 ? entre(v0, { x: an.x + 12, y: an.y - 4, z: 9.4 }, k2 * k2 * k2) : v0;
    return <AbsoluteFill><Escena v={v} f={f} p={vuela(m, f * (0.35 + 0.65 * Math.exp(-f / 14)) + 4)} g="miedo" ge="miedo" c={0.5} w={9 * Math.max(0.55, Math.min(1, 1.6 / v.z))} detras={<Estela x={X0 - 280} y={Y(m)} v={Math.exp(-f / 16)} z={v.z} />} />
      {f < fY - 1 ? <Titulo l={[{ t: "SE HA", k: 1 }, { t: "CAÍDO", k: 1, c: AM }]} y={250} tam={132} /> : <Titulo l={[{ t: "Y LO TIENE", k: pop(f, fY + 5, 7) }, { t: "QUE PARAR", k: pop(f, (pal("que") ?? 54) - 2, 7) }]} y={250} tam={112} />}</AbsoluteFill>;
  }
  const g = f - fe, c = cam(cam(LEJOS, MEDIO, sv(tr(f, fe, fe + 11))), CERCA, 0.16 * tr(f, fc, fc + 40));
  return <AbsoluteFill><Aparato a={{ cam: c, velo: 1, freno: 1, ap: 1.4 * Math.sin(g / 4.5) * Math.exp(-g / 24) }} f={f} s={10 * golpeA(f, fe, 8)} />
    {f < fc - 2 ? <Titulo l={[{ t: "ESTO", k: pop(f, fe, 6), c: AM }]} y={250} tam={150} /> : <Titulo l={[{ t: "¿CÓMO", k: pop(f, fc - 1, 7) }, { t: "LO HACE?", k: pop(f, (pal("lo") ?? 98) > fc ? pal("lo")! : fc + 10, 7), c: AM }]} y={250} tam={122} />}</AbsoluteFill>;
};
export const DentroE: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), fd = pal("dentro") ?? 8, fp = pal("pieza") ?? 66, fg = pal("gira") ?? 86, fl = pal("leva") ?? 104, ab = sv(tr(f, fd - 4, fd + 16)), c = cam(cam(MEDIO, CERCA, 0.16), CERCA, 0.4 * tr(f, fd, fp - 8) + 0.6 * sv(tr(f, fp - 14, fp + 14))), gi = 0.62 * Math.sin(Math.PI * tr(f, fg - 3, fl + 2)) ** 2, e = px(mundo(0)(EJE[0] - 0.02, EJE[1] + 0.02, 0.12), c);
  return <AbsoluteFill><Aparato a={{ cam: c, velo: 1 - ab, sale: 1.1 * ab, freno: 1, giro: gi, foco: F_LEVA, fk: sv(tr(f, fp - 6, fp + 6)) }} f={f}><Nombre de={e} a={[430, 1405]} t="LA LEVA" k={pop(f, fl - 3, 8)} /></Aparato></AbsoluteFill>;
};
/** La cuerda la rodea (recorrido) → el muelle la mantiene abierta → él saca cuerda para chapar y pasa. */
export const Lento: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), fr = pal("rodea") ?? 26, fm = pal("muelle") ?? 46, fa = pal("abierta") ?? 84, fs = pal("sin") ?? 102, fp = pal("pasa") ?? 148;
  const k = sv(tr(f, fs - 12, fs + 3)), c = cam(cam(CERCA, MACRO, sv(tr(f, fm - 12, fm + 8))), MEDIO, sv(tr(f, fs - 14, fs + 6)));
  // el muelle devuelve la leva a su sitio cada vez que se la empuja
  const gm = 0.55 * (tr(f, fm + 2, fm + 12) - sv(tr(f, fa - 11, fa + 1))), corre = tr(f, fs + 2, fp + 10), gi = Math.max(0, gm) + (corre > 0 && corre < 1 ? 0.05 + 0.04 * Math.sin(f * 0.9) : 0), r = 0.95 * sv(corre), R = mundo(0);
  const e = px(R(EJE[0] - 0.1, EJE[1] + 0.09, 0.19), c), flecha = [0, 1, 2, 3, 4, 5].map((i) => { const a = (12 + i * 13) / 57.3; return px(R(EJE[0] + Math.cos(a) * 0.4, EJE[1] + Math.sin(a) * 0.4, 0.2), c); });
  return <AbsoluteFill><Partido k={k} arriba={<Escena v={en(440, 7.95, 0.6)} f={f} p={chapando(r)} g="esfuerzo" mano c={0.4} w={10} />}>
    <Aparato a={{ cam: c, giro: gi, freno: mix(1, 0.85, tr(f, fs - 4, fs + 6)), fase: 3.2 * sv(corre), foco: F_MUELLE, fk: sv(tr(f, fm - 8, fm + 2)) * (1 - tr(f, fs - 16, fs - 8)) }} dy={300 * k} f={f}>
      <Trazo p={camino().map((q) => px([q[0], q[1], 0.09], c))} k={sv(tr(f, 0, fr + 8))} o={1 - tr(f, fm - 10, fm - 3)} />
      <Nombre de={e} a={[360, 1430]} t="MUELLE" k={pop(f, fm - 2, 8) * (1 - tr(f, fs - 18, fs - 12))} c={MU} />
      <Trazo p={flecha} k={sv(tr(f, fa - 13, fa - 1))} c={MU} w={16} o={1 - tr(f, fs - 16, fs - 9)} /></Aparato></Partido>
    <Cartel t="PASA" k={pop(f, fp - 2, 8)} c={VE} icono="si" /></AbsoluteFill>;
};
void cl; void NUDO; void T;
