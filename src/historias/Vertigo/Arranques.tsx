// E134 · Hoja de los 3 arranques (puerta 1): 0, 1, 2, 3 y 5 s. Solo para elegir.
import React from "react";
import { AbsoluteFill } from "remotion";
import { fuenteTexto, fuenteTitulo } from "../../tema";
import { ASE, ASEGURA, camara, Cuerda, ELLA, ESCALA, Figura, MisPies, Muro, SombraSuelo, type Cam, type Gesto, type V } from "./mundo";
const T = "#141B26", AM = "#FFC83D", RO = "#FF5A3C";
type F = { cam: Cam; H: number; cara?: V; g?: Gesto; pov?: boolean; lado?: boolean; t: string[]; col?: string; sub: string; cota?: string; ops?: number };
const Cuadro: React.FC<{ f: F }> = ({ f }) => {
  const c = camara(f.cam), o: V = [0, f.H, .36], mas = (v: V): V => [o[0] + v[0], o[1] + v[1], 0], P = { ...ESCALA, cara: f.cara ?? ESCALA.cara };
  const pies = f.pov ? [[-.24, f.H - .72, .1], [.24, f.H - .62, .1]] as V[] : [], ax = .62, az = 1.25, ap: V = [ax + .02, .92, az - .16];
  const cx = f.cota ? { a: c.p([-1.45, 0.02, .1]), b: c.p([-1.45, f.H, .1]) } : null;
  return <div style={{ position: "relative", width: 1080, height: 1920, overflow: "hidden", background: f.lado ? "linear-gradient(#B9CBDD,#E9DDCB)" : "#5B4A3E" }}>
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><defs><filter id="vt-b"><feGaussianBlur stdDeviation="9" /></filter><radialGradient id="vt-v" cx=".5" cy=".55" r=".75"><stop offset=".55" stopColor="#0A0F18" stopOpacity="0" /><stop offset="1" stopColor="#0A0F18" stopOpacity=".55" /></radialGradient></defs>
      <Muro c={c} H={f.H} lado={f.lado} agarres={f.pov ? [] : [mas(ESCALA.mD), mas(ESCALA.mI)]} pies={f.pov ? pies.map((p) => [p[0], p[1] - .03, 0] as V) : [mas(ESCALA.pD), mas(ESCALA.pI)]} />
      <SombraSuelo c={c} x={ax} z={az} /><Figura c={c} o={[ax, .92, az]} p={ASEGURA} t={ASE} />
      <Cuerda c={c} H={f.H} ap={ap} nudo={f.pov ? [0, f.H - .1, 1.5] : [0, f.H + .02, .27]} />
      {f.pov ? <MisPies c={c} ojo={f.cam.pos} pies={pies} /> : <Figura c={c} o={o} p={P} t={ELLA} g={f.g} pared />}
      {!f.lado && <rect width={1080} height={1920} fill="url(#vt-v)" />}
      {cx && <g strokeLinecap="round" strokeLinejoin="round" fill="none">{[[T, 30], [AM, 14]].map(([s, w]) => <path key={s} d={`M${cx.a.x} ${cx.a.y} L${cx.b.x} ${cx.b.y} M${cx.a.x - 34} ${cx.a.y} h68 M${cx.b.x - 34} ${cx.b.y} h68`} stroke={s as string} strokeWidth={w as number} />)}
        <g transform={`translate(${Math.max(170, (cx.a.x + cx.b.x) / 2)} ${Math.min(1250, (cx.a.y + cx.b.y) / 2)})`}><rect x={-125} y={-68} width={250} height={136} rx={30} fill={AM} stroke={T} strokeWidth={12} /><text y={36} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={100} fill={T}>{f.cota}</text></g></g>}
      {f.ops && [8, 10, 13].map((n, i) => <g key={n} transform={`translate(${250 + i * 290} 1520)`}><rect x={-125} y={-80} width={250} height={160} rx={36} fill="#fff" stroke={T} strokeWidth={12} /><text y={36} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={100} fill={T}>{n} m</text></g>)}
      {f.ops && f.ops < 1 && <g><rect x={125} y={1630} width={830} height={26} rx={13} fill={T} /><rect x={131} y={1635} width={818 * f.ops} height={16} rx={8} fill={AM} /></g>}
    </svg>
    <div style={{ position: "absolute", top: 225, width: 1080, textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 112, lineHeight: 1, WebkitTextStroke: `22px ${T}`, paintOrder: "stroke fill" }}>{f.t.map((l, i) => <div key={i} style={{ color: i === f.t.length - 1 ? f.col ?? AM : "#fff" }}>{l}</div>)}</div>
    <div style={{ position: "absolute", top: 1800, width: 1080, textAlign: "center" }}><span style={{ fontFamily: fuenteTexto, fontWeight: 700, fontSize: 56, color: "#fff", background: "rgba(20,27,38,.88)", borderRadius: 18, padding: "10px 30px" }}>{f.sub}</span></div>
  </div>;
};
const arr = (H: number, k = 0): Cam => ({ pos: [.25, H + 2.05 + k, 1.75 + k * .3], mira: [.02, H - .1, .2], f: 1120, up: [0, 0, -1] });
// Anclada a la escaladora: si la pared crece, quien se hunde es el suelo.
const lat = (H: number, k = 1): Cam => ({ pos: [6.2 * k, H - 3.2, 9.6 * k], mira: [-.25, H - 2.75, 0], f: 1500 });
const pov = (H: number, k = 0): Cam => ({ pos: [0, H + .72, .55], mira: [k, H - 1.5, .42], f: 900, up: [0, 0, -1] });
const AB: V = [.45, -.75, .75];
export const FILAS: { n: string; d: string; f: F[] }[] = [
  { n: "A · El suelo se va", d: "choque · ¿cómo que se aleja?", f: [
    { cam: arr(8), H: 8, cara: [.3, .5, .7], g: "miedo", t: ["NO MIRES", "ABAJO"], sub: "Miras abajo…" },
    { cam: arr(8), H: 10, cara: AB, g: "miedo", t: ["NO MIRES", "ABAJO"], sub: "…y el suelo" },
    { cam: arr(8), H: 14, cara: AB, g: "miedo", t: ["EL SUELO", "SE VA"], col: RO, sub: "se va." },
    { cam: arr(8), H: 22, cara: AB, g: "miedo", t: ["EL SUELO", "SE VA"], col: RO, sub: "Pero la pared" },
    { cam: lat(8), H: 8, lado: true, cara: [.7, -.6, .4], g: "miedo", t: ["LA PARED", "MIDE LO MISMO"], sub: "no ha crecido.", cota: "8 m" }] },
  { n: "B · La vía que crece", d: "comparación · ¿cuánto mide de verdad?", f: [
    { cam: lat(8), H: 8, lado: true, t: ["ESTA VÍA", "MIDE 8 METROS"], sub: "Esta vía mide", cota: "8 m" },
    { cam: lat(8, .97), H: 8, lado: true, cara: [.7, -.6, .4], t: ["ESTA VÍA", "MIDE 8 METROS"], sub: "ocho metros.", cota: "8 m" },
    { cam: { pos: [2.1, 8.9, 2.7], mira: [0, 8.25, .2], f: 1300 }, H: 8, lado: true, cara: [.6, -.5, .6], g: "miedo", t: ["HASTA QUE", "MIRAS ABAJO"], col: RO, sub: "Hasta que miras abajo." },
    { cam: lat(12.5, 1.12), H: 12.5, lado: true, cara: [.6, -.5, .6], g: "miedo", t: ["HASTA QUE", "MIRAS ABAJO"], col: RO, sub: "Entonces crece.", cota: "? m" },
    { cam: arr(8), H: 14, cara: AB, g: "miedo", t: ["¿CUÁNTO", "CRECE?"], sub: "Y le pasa a casi todos." }] },
  { n: "C · Di un número", d: "reto · ¿lo acertaría yo?", f: [
    { cam: pov(8), H: 8, pov: true, t: ["¿CUÁNTO HAY", "HASTA EL SUELO?"], sub: "Mira abajo." },
    { cam: pov(8, .06), H: 8, pov: true, t: ["¿CUÁNTO HAY", "HASTA EL SUELO?"], sub: "¿Cuánto hay" },
    { cam: pov(8, .1), H: 8, pov: true, t: ["¿CUÁNTO HAY", "HASTA EL SUELO?"], sub: "hasta el suelo?", ops: 1 },
    { cam: pov(8, .06), H: 8, pov: true, t: ["DI UN", "NÚMERO"], sub: "Di un número.", ops: .7 },
    { cam: arr(8), H: 8, cara: AB, g: "miedo", t: ["TU CABEZA", "HACE TRAMPA"], col: RO, sub: "Tu cabeza hace trampa." }] },
];
// La cámara de `arr` va siempre pegada a la escaladora, mida lo que mida la pared.
FILAS.forEach((r) => r.f.forEach((f) => { if (!f.lado && !f.pov) f.cam = arr(f.H); }));
export const HojaVertigo: React.FC<{ solo?: number }> = ({ solo }) => solo !== undefined ? <Cuadro f={FILAS[Math.floor(solo / 5)].f[solo % 5]} /> : (
  <AbsoluteFill style={{ background: T, fontFamily: fuenteTitulo }}>{FILAS.map((r, j) => <React.Fragment key={j}>
    <div style={{ position: "absolute", left: 24, top: 18 + j * 760, color: "#fff", fontSize: 46, fontWeight: 800 }}>{r.n} <span style={{ color: AM, fontSize: 34 }}>· {r.d}</span></div>
    {r.f.map((f, i) => <div key={i} style={{ position: "absolute", left: 24 + i * 384, top: 86 + j * 760, width: 368, height: 654, overflow: "hidden", borderRadius: 14 }}><div style={{ transform: "scale(.3407)", transformOrigin: "0 0" }}><Cuadro f={f} /></div><div style={{ position: "absolute", left: 10, top: 10, background: T, color: "#fff", fontSize: 26, padding: "2px 12px", borderRadius: 10 }}>{[0, 1, 2, 3, 5][i]} s</div></div>)}
  </React.Fragment>)}</AbsoluteFill>
);
