// E136 · la suma: 3 m (sacar cuerda) + 2 m (cuerda floja, con zoom) + 2 m (estira y sube) = 7 m. Luego, «quita una».
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { AM, AZU, Barras, Escena, RO, T, type Trozo } from "./mundo";
import { anillo } from "./Muneco";
import { ASE, CH, CHAPA, SUELO, TOCA, X0, XC, Y, aseSube, chapando, mezclaPos, quedaFloja, subeElla, vuela } from "./poses";
import { Cam, Columna, Estela, Flecha, Impacto, Pill, Polvo, Rot, TODO, TRES, XB, cae, conSuelo, en, entre, gr, mix, pop, sv, tr } from "./comun";
const FIN = 5.45; // donde se queda congelado el gancho
export const PSuma: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), P = (w: string, x: number) => pal(w) ?? x, fv = P("Vas", 17), fq = P("quinta", 44), fs = P("sacado", 68), fch = P("chapar:", 97), f3 = P("tres", 115), fsi = P("Si", 148), fcu = P("cuelga", 179), fh = P("hasta", 209), fsu = P("suelo:", 220), f2 = P("dos", 238), fl = P("Lo", 262), fe = P("estira", 270), fub = P("sube", 296), fo = P("otros", 333), fsi7 = P("Siete.", 359), fes = P("estás", 382);
  const CERCA = en(470, 8.25, 1.0), z0 = conSuelo(410, 1.36, 1440);
  // 1 · rebobina hasta la sexta y se enciende la cuerda que ha sacado
  if (f < f3 - 5) {
    const r = sv(tr(f, 3, fv + 1)), m = mix(FIN, 7.98, r), sub = sv(tr(f, fs - 4, fch - 4)), p = f < fv ? mezclaPos(vuela(m, -f), CHAPA, sv(tr(f, fv - 8, fv + 1))) : sub > 0 || f > fq + 8 ? mezclaPos(CHAPA, chapando(sub), sv(tr(f, fq + 6, fq + 14))) : CHAPA, v = entre(TODO, { ...CERCA, z: 1.0 + 0.0012 * f }, sv(tr(f, fv - 1, fv + 15)));
    const n = anillo("el", p), y5 = Y(CH[4]), ka = tr(f, fs - 2, fch + 2);
    return <AbsoluteFill><Cam v={v} f={f}><Escena p={p} g={f < fv ? "miedo" : "esfuerzo"} mano={f >= fv} w={gr(v.z)} sala={{ aro: pop(f, fq - 3, 8) * (1 - tr(f, fs + 4, fs + 14)), cual: 4 }} luzA={ka > 0 ? AZU : undefined} ka={ka} fondo={f < fv + 16 ? <Columna z={TODO.z} k={sv(tr(f, 2, fv - 2))} rot={pop(f, 5, 8)} /> : undefined} encima={<>
      {f > fv + 10 && f < fs + 8 && <g opacity={1 - tr(f, fs, fs + 8)}><Flecha a={[X0 - 330, y5]} b={[X0 - 330, n.y]} k={sv(tr(f, fv + 12, fv + 25))} z={v.z} c="#fff" /><path d={`M${X0 - 390} ${y5} H${XC}`} stroke="#fff" strokeWidth={5} strokeDasharray="16 14" opacity={tr(f, fv + 11, fv + 17)} /></g>}</>} /></Cam>
      <Pill t="5.ª" x={820} y={960 + (y5 - v.y) * v.z - 44} k={pop(f, fq - 3, 8)} c={T} f={AM} tam={62} /><Pill t="CUERDA SACADA" x={315} y={1180} k={pop(f, fs + 12, 8)} f={AZU} tam={56} /></AbsoluteFill>;
  }
  // 2 · cae los tres primeros metros
  if (f < fsi) {
    const m = cae(f, f3 - 2, f3 + 13, 7.98, 5.05), q = f < f3 - 2, p = mezclaPos(CHAPA, vuela(m, f), sv(tr(f, f3 - 4, f3 + 2))), v = entre(en(380, 7.0, 0.62), TODO, sv(tr(f, f3 - 4, f3 + 14))), b = tr(f, f3 - 2, f3 + 13);
    return <AbsoluteFill><Cam v={v} f={f}><Escena p={p} g="miedo" mano={q} w={gr(v.z)} luzA={AZU} ka={1 - 0.5 * tr(f, f3 + 16, fsi)} fondo={<><Columna z={TODO.z} /><Barras x={XB} z={TODO.z} t={[{ ...TRES[0], v: b * b, s: 1 + 0.1 * Math.max(0, pop(f, f3 + 13, 7) - 1) }]} /><Estela x={X0 - 290} y={Y(m)} v={b < 1 ? b : 0} z={v.z} /></>} /></Cam></AbsoluteFill>;
  }
  // 3 · zoom a la cuerda floja: baja uno, sube uno
  if (f < f2 + 9) {
    const v = entre(TODO, z0, sv(tr(f, fsi, fsi + 17))), z = v.z, lz = tr(f, fcu - 4, fcu + 5), xf = 545, ba = sv(tr(f, fh - 5, fh + 6)), su = sv(tr(f, fsu - 3, fsu + 9)), jun = sv(tr(f, f2 - 4, f2 + 2)), a = SUELO - 376;
    return <AbsoluteFill><Cam v={{ ...v, y: v.y - 0.25 * Math.max(0, f - fsi - 17) }} f={f}><Escena p={vuela(5.05, f * 0.3)} g="miedo" mano={false} w={gr(z)} luz={AM} kl={lz * (0.8 + 0.2 * Math.sin(f / 3))} fondo={f < fsi + 14 ? <><Columna z={TODO.z} /><Barras x={XB} z={TODO.z} t={[TRES[0]]} /></> : undefined} encima={<>
      {jun < 1 && <><Flecha a={[xf + 19, a]} b={[xf + 19, SUELO - 40]} k={ba} c={AM} z={z} w={12} /><Flecha a={[xf + 84, SUELO - 40]} b={[xf + 84, a]} k={su} c={AM} z={z} w={12} /></>}</>} /></Cam>
      <Pill t="1 m" x={mix(752, 740, jun)} y={1040} k={pop(f, fh + 3, 7) * (1 - jun)} c={T} f={AM} tam={54} /><Pill t="1 m" x={mix(840, 760, jun)} y={1225} k={pop(f, fsu + 6, 7) * (1 - jun)} c={T} f={AM} tam={54} /><Pill t="+2 m" x={760} y={1100} k={pop(f, f2 - 2, 7)} c={T} f={AM} tam={104} /></AbsoluteFill>;
  }
  // 4 · otros dos metros de caída y se tensa
  if (f < fl + 5) {
    const m = cae(f, f2 + 11, f2 + 23, 5.05, 3.05), b = tr(f, f2 + 11, f2 + 23), v = entre(z0, TODO, sv(tr(f, f2 + 8, f2 + 15)));
    return <AbsoluteFill><Cam v={v} f={f} s={f > f2 + 23 && f < f2 + 28 ? 5 : 0}><Escena p={vuela(m, f)} g="miedo" mano={false} w={gr(v.z)} c={quedaFloja(m)} luz={AM} kl={0.9 * (1 - b)} fondo={<><Columna z={TODO.z} /><Barras x={XB} z={TODO.z} t={[TRES[0], { ...TRES[1], v: b * b }]} /><Estela x={X0 - 440} y={Y(m)} v={b < 1 ? b : 0} z={v.z} /></>} /></Cam></AbsoluteFill>;
  }
  // 5 · la cuerda estira y ella sube
  if (f < fo - 3) {
    const t = tr(f, fl + 5, fo), m = mix(3.05, 1.95, 1 - (1 - t) ** 1.7), u = subeElla(m) * sv(tr(f, fub - 14, fub + 12)) + 0, v = conSuelo(215, 0.7 + 0.0006 * (f - fl), 1500), e = u > 1 ? aseSube(u) : ASE, vib = Math.sin(f * 2.4) * 3 * Math.exp(-(f - fl - 5) / 14), n = anillo("el", vuela(m, f * 0.5));
    return <AbsoluteFill><Cam v={v} f={f} s={f < fl + 12 ? 5 * (1 - (f - fl - 5) / 8) : 0}><Escena p={vuela(m, f * 0.5)} g="miedo" e={e} ge={f > fub - 12 ? "miedo" : "normal"} c={0} mano={false} w={gr(v.z)} luzA={RO} ka={1} encima={<><Flecha a={[n.x - 215 + vib, n.y - 130]} b={[n.x - 215 + vib, n.y + 260]} k={sv(tr(f, fe - 3, fe + 9))} c={RO} z={v.z} w={14} /><Flecha a={[X0 - 40, e.cad.y + 330]} b={[X0 - 40, e.cad.y - 60]} k={sv(tr(f, fub - 4, fub + 10))} c={RO} z={v.z} w={14} /></>} /></Cam>
      <Pill t="LA CUERDA ESTIRA" x={320} y={1140} k={pop(f, fe - 2, 8) * (f < fub - 8 ? 1 : 0)} f={RO} tam={54} /><Pill t="Y ELLA SUBE" x={262} y={1180} k={pop(f, fub - 5, 8)} f={RO} tam={62} /></AbsoluteFill>;
  }
  // 6 · llega, frenado. Siete.
  const fi = fsi7 - 4, t = tr(f, fo - 3, fi), m = mix(1.95, 1.12, t), toca = sv(tr(f, fi - 5, fi + 4)), p0 = mezclaPos(vuela(m, f * 0.6), TOCA, toca), g = f - fi, bote = g > 0 && g < 14 ? 16 * Math.sin(g / 2.2) * Math.exp(-g / 5) : 0, p = { ...p0, cad: { ...p0.cad, y: p0.cad.y + bote } }, u = subeElla(m), v = entre(conSuelo(62, 0.5), TODO, sv(tr(f, fi + 5, fi + 17)));
  const late = (i: number) => 1 + 0.07 * Math.max(0, Math.sin(Math.PI * tr(f, fsi7 + 14 + i * 4, fsi7 + 23 + i * 4))), b: Trozo[] = TRES.map((x, i) => ({ ...x, v: i === 2 ? sv(t) : 1, s: late(i) }));
  return <AbsoluteFill><Cam v={v} f={f} s={g > 0 && g < 10 ? 10 * Math.exp(-g / 4) : 0}><Escena p={p} g="miedo" e={aseSube(u + (g > 0 ? 6 * Math.sin(g / 5) * Math.exp(-g / 16) : 0))} ge="miedo" c={0} mano={false} w={gr(v.z)} fondo={<><Columna z={TODO.z} lleno={pop(f, fsi7 - 1, 8)} /><Barras x={XB} z={TODO.z} t={b} /></>} encima={<><Polvo x={X0 - 550} y={SUELO + 2} g={g} s={1.7} n={12} piso c="#DCE6EF" /><Impacto x={X0 - 550} y={SUELO - 30} g={g} r={120} z={v.z} /></>} /></Cam>
    <Pill t="PUEDES LLEGAR" x={496} y={890} k={pop(f, fes - 3, 8)} f={RO} tam={55} r={-3} />{void Rot}{void d}</AbsoluteFill>;
};
export const PQuita: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fu = pal("una.") ?? 27, fc = pal("Cuál") ?? 43, v = entre(conSuelo(-330, 0.277, 1490), TODO, sv(tr(f, 0, 11)));
  const ele = f >= fc - 2 ? Math.floor((f - fc + 2) / 5) % 3 : -1, NOM = ["CHAPAR", "CUERDA FLOJA", "ESTIRÓN"], zy = (a: number) => 960 + (Y(a) - TODO.y) * TODO.z;
  const t: Trozo[] = TRES.map((x, i) => ({ ...x, s: ele === i ? 1.09 : 1, dx: -330 * (1 - pop(f, 2 + i * 4, 9)) + 14 * sv(tr(f, 10 + i * 3, 18 + i * 3)), o: ele < 0 || ele === i ? 1 : 0.55 }));
  return <AbsoluteFill><Cam v={v} f={f}><Escena p={chapando(0.94 + 0.06 * Math.sin(f / 5))} g="esfuerzo" w={gr(v.z)} aro={0.8} fondo={<Barras x={XB} z={TODO.z} t={t} />} /></Cam>
    {NOM.map((n, i) => { const [a, b] = [TRES[i].a, TRES[i].b]; return <div key={n} style={{ position: "absolute", left: 290, top: zy((a + b) / 2) - 36, opacity: tr(f, 11 + i * 4, 16 + i * 4) * (ele < 0 || ele === i ? 1 : 0.5) }}><Pill t={n} x={i === 1 ? 175 : i === 0 ? 118 : 130} y={0} k={pop(f, 11 + i * 4, 7)} c={i === 1 ? T : "#fff"} f={[AZU, AM, RO][i]} tam={38} /></div>; })}
    <Pill t="QUITA UNA" x={330} y={455} k={pop(f, fu - 9, 8)} c={T} f="#fff" tam={78} />{void d}</AbsoluteFill>;
};
