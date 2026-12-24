// E137 · Hoja de los 3 arranques (puerta 1): 0, 1, 2, 3 y 5 s. Solo para elegir.
import React from "react";
import { AbsoluteFill } from "remotion";
import { fuenteTexto, fuenteTitulo } from "../../tema";
import { Manos, type Cam as Cam3, type O } from "./Manos";
import { LILA, ROJA, Sala, type Baja, type Cam, type Gesto } from "./sala";
const T = "#141B26", AM = "#FFC83D", RO = "#FF5A3C";
type Et = { x: number; y: number; t: string; col?: string };
type F = { s?: { cam: Cam; q: Baja[]; metros?: number; aseg?: boolean; ca?: Gesto[] }; m?: O[]; corre?: boolean | "cuerda"; m5?: string; et?: Et[]; t: string[]; col?: string; sub: string };
const Placa: React.FC<Et & { tam?: number }> = ({ x, y, t, col = AM, tam = 92 }) => { const w = t.length * tam * .58 + 56; return <g transform={`translate(${x} ${y})`}><rect x={-w / 2} y={-tam * .72} width={w} height={tam * 1.44} rx={tam * .34} fill={col} stroke={T} strokeWidth={12} /><text y={tam * .36} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={tam} fill={T}>{t}</text></g>; };
const FondoManos: React.FC = () => <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><defs><filter id="bj-d"><feGaussianBlur stdDeviation="16" /></filter><linearGradient id="bj-g" x2="0" y2="1"><stop stopColor="#EBC592" /><stop offset="1" stopColor="#C8945A" /></linearGradient></defs><rect width={1080} height={1920} fill="url(#bj-g)" /><g filter="url(#bj-d)">{[330, 830, 1330].map((y) => <path key={y} d={`M-20 ${y} H1100`} stroke="#A87440" strokeWidth={9} />)}<path d="M470 -20 V1600" stroke="#A87440" strokeWidth={9} /><path d="M760 760 L1080 640 L1100 1080 Z" fill="#7B5BB5" /><path d="M760 760 L1100 1080 L820 1010 Z" fill="#503A7C" /><ellipse cx={180} cy={520} rx={95} ry={62} fill="#2F8FA8" /><ellipse cx={890} cy={330} rx={80} ry={55} fill="#D9644A" /><rect y={1640} width={1080} height={300} fill="#2C7A72" /></g></svg>;
const Corre: React.FC = () => <g strokeLinecap="round" stroke="#fff" opacity={.9}>{[[640, 330, 190], [905, 420, 150], [600, 1180, 160], [860, 1240, 200], [610, 1500, 150], [830, 1540, 130]].map(([x, y, l], i) => <path key={i} d={`M${x} ${y + l} V${y}`} strokeWidth={12} />)}</g>;
const Cuadro: React.FC<{ f: F }> = ({ f }) => <div style={{ position: "relative", width: 1080, height: 1920, overflow: "hidden", background: "#3C4A63" }}>
  {f.s && <Sala cam={f.s.cam} q={f.s.q} metros={f.s.metros} aseg={f.s.aseg} carasAseg={f.s.ca} />}
  {f.m && <><FondoManos />{f.m.map((o, i) => <div key={i} style={{ position: "absolute", inset: 0, ...(f.m!.length > 1 ? { transform: `translateY(${i ? 330 : -265}px)`, clipPath: i ? "inset(630px 0 0 0)" : "inset(0 0 711px 0)" } : {}) }}><Manos o={o} /></div>)}</>}
  <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>{f.m && f.m.length > 1 && <rect y={944} width={1080} height={16} fill={T} />}{f.corre === true && <Corre />}{f.corre === "cuerda" && <g strokeLinecap="round" stroke="#fff" strokeWidth={12} opacity={.95}><path d="M668 660 L676 540 M790 700 L800 590 M610 1330 L590 1450 M700 1300 L682 1410" /></g>}{f.et?.map((e, i) => <Placa key={i} {...e} />)}</svg>
  <div style={{ position: "absolute", top: 235, width: 1080, textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 112, lineHeight: 1, WebkitTextStroke: `22px ${T}`, paintOrder: "stroke fill" }}>{f.t.map((l, i) => <div key={i} style={{ color: i === f.t.length - 1 ? f.col ?? AM : "#fff" }}>{l}</div>)}</div>
  <div style={{ position: "absolute", top: 255 + f.t.length * 112, width: 1080, textAlign: "center" }}><span style={{ fontFamily: fuenteTexto, fontWeight: 700, fontSize: 56, color: "#fff", background: "rgba(20,27,38,.88)", borderRadius: 18, padding: "8px 28px" }}>{f.sub}</span></div>
</div>;
const alta = (h: number): Cam => ({ pos: [1.35, h + 1.45, 2.05], mira: [-.04, h - .16, .62], f: 960 }), gen = (y = 3.7): Cam => ({ pos: [5.2, 4.6, 10.4], mira: [.1, y, .5], f: 1850 });
const MC: Cam3 = { pos: [2.4, .3, 15.5], mira: [-.25, -.75, 0] }, MD: Cam3 = { pos: [2.4, .3, 27], mira: [-.3, -1.35, 0] };
const FILAS: { n: string; d: string; f: F[] }[] = [
  { n: "A · Cinco metros", d: "cuenta atrás · ¿le da tiempo a pararla?", f: [
    { s: { cam: alta(5.3), q: [{ x: 0, h: 5.3 }], metros: 5 }, et: [{ x: 185, y: 1010, t: "5 m" }], corre: "cuerda", t: ["CINCO", "METROS"], sub: "Cinco metros." },
    { m: [{ cam: MC, morro: .45, freno: 1 }], t: ["CASI", "ABAJO"], sub: "Casi estás abajo…" },
    { m: [{ cam: MC, morro: 1.4, freno: .1, fase: .17 }], corre: true, t: ["LA CUERDA", "SE ESCAPA"], col: RO, sub: "y la cuerda" },
    { s: { cam: alta(4.5), q: [{ x: 0, h: 4.5, cae: 1, g: "miedo" }], metros: 4 }, et: [{ x: 185, y: 1010, t: "4 m" }], t: ["LA CUERDA", "SE ESCAPA"], col: RO, sub: "se escapa." },
    { s: { cam: gen(), q: [{ x: 0, h: 3.7, cae: 1, g: "miedo" }], metros: 3, ca: ["miedo"] }, et: [{ x: 190, y: 1090, t: "3 m" }], t: ["¿LE DA", "TIEMPO?"], sub: "¿Le da tiempo a pararla?" }] },
  { n: "B · Una llega. La otra cae.", d: "comparación · ¿qué hace distinto?", f: [
    { s: { cam: { pos: [3.4, 5.6, 10.5], mira: [.15, 3.7, .5], f: 1700 }, q: [{ x: -1, h: 5.3 }, { x: .9, h: 5.3, t: ROJA }] }, t: ["LAS DOS", "A 5 METROS"], sub: "Las dos bajan." },
    { s: { cam: { pos: [3.1, 5.4, 9.6], mira: [.1, 3.8, .5], f: 1700 }, q: [{ x: -1, h: 5.0 }, { x: .9, h: 5.0, t: ROJA }] }, t: ["LAS DOS", "A 5 METROS"], sub: "Mismo aparato." },
    { s: { cam: { pos: [2.4, 4.6, 5.4], mira: [.1, 4.75, .5], f: 1650 }, q: [{ x: -.75, h: 4.7 }, { x: .85, h: 4.7, t: ROJA }], aseg: false }, t: ["UNA LLEGA", "ANDANDO"], sub: "Una llega andando." },
    { s: { cam: { pos: [3.4, 5.0, 9.6], mira: [.15, 3.3, .5], f: 1700 }, q: [{ x: -1, h: 4.4 }, { x: .9, h: 3.5, t: ROJA, cae: 1, g: "miedo" }], ca: ["normal", "miedo"] }, t: ["LA OTRA", "CAE"], col: RO, sub: "La otra, no." },
    { m: [{ cam: MD, morro: .5, freno: 1 }, { cam: MD, morro: 1.4, freno: .1, fase: .17 }], t: ["¿QUÉ CAMBIA?"], sub: "¿Qué cambia?" }] },
  { n: "C · ¿Cuál de las dos la frena?", d: "decisión · ¿qué mano haría yo?", f: [
    { m: [{ cam: MC, morro: .45, freno: 1 }], et: [{ x: 160, y: 1010, t: "1" }, { x: 160, y: 1370, t: "2" }], t: ["¿QUÉ MANO", "LA FRENA?"], sub: "La estás bajando." },
    { s: { cam: gen(), q: [{ x: 0, h: 5.3 }], metros: 5 }, et: [{ x: 190, y: 1010, t: "5 m" }], t: ["¿QUÉ MANO", "LA FRENA?"], sub: "Le quedan cinco metros." },
    { m: [{ cam: MC, morro: .5, freno: 1 }], et: [{ x: 160, y: 1010, t: "1" }, { x: 160, y: 1370, t: "2" }], t: ["¿QUÉ MANO", "LA FRENA?"], sub: "¿Qué mano la frena?" },
    { m: [{ cam: MC, morro: 1.4, freno: .1, fase: .17 }], corre: true, et: [{ x: 160, y: 1010, t: "1" }, { x: 160, y: 1370, t: "2" }], t: ["SE TE", "ESCAPA"], col: RO, sub: "Se te escapa." },
    { s: { cam: alta(4.3), q: [{ x: 0, h: 4.3, cae: 1, g: "miedo" }], metros: 3.8 }, et: [{ x: 430, y: 1480, t: "1" }, { x: 650, y: 1480, t: "2" }], t: ["¿CUÁL", "APRIETAS?"], sub: "¿Cuál aprietas?" }] },
];
void LILA;
export const HojaBajar: React.FC = () => <AbsoluteFill style={{ background: T, fontFamily: fuenteTitulo }}>{FILAS.map((r, j) => <React.Fragment key={j}>
  <div style={{ position: "absolute", left: 24, top: 18 + j * 760, color: "#fff", fontSize: 46, fontWeight: 800 }}>{r.n} <span style={{ color: AM, fontSize: 34 }}>· {r.d}</span></div>
  {r.f.map((f, i) => <div key={i} style={{ position: "absolute", left: 24 + i * 384, top: 86 + j * 760, width: 368, height: 654, overflow: "hidden", borderRadius: 14 }}><div style={{ transform: "scale(.3407)", transformOrigin: "0 0" }}><Cuadro f={f} /></div><div style={{ position: "absolute", left: 10, top: 10, background: T, color: "#fff", fontSize: 26, padding: "2px 12px", borderRadius: 10 }}>{[0, 1, 2, 3, 5][i]} s</div></div>)}
</React.Fragment>)}</AbsoluteFill>;
