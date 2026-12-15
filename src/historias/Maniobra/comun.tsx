// E86 «La luz que no se apaga» (serie «La reunión» 2/5). Hilo visual: marcador QUÉ TE SUJETA (luces CABO y CUERDA) arriba
// a la derecha todo el vídeo; regla: nunca cero luces. Irene en una reunión de caliza clara (escenario distinto de E89).
// Método sin desatarse: cabo → bucle por las anillas → nudo en el bucle chapado al arnés → «¡pilla!» / «¡te tengo!» →
// se sienta → quita el cabo → deshace su nudo. Reutiliza encuadre y piezas de E89 (Ninguno).
import React from "react";
import { AbsoluteFill } from "remotion";
import { crearVia, PERFILES, Plano, Persona, Soga, Reunion, nudo, accDescolgar, type Via, type Angulos } from "../../piezas/kit";
import { COL, F, pop, cl, c01, Grande, type P } from "../Frenada/comun";
import { IRENE_BASE as IRENE, DANI_BASE as DANI } from "../Frenada/comun";
import { CintaAnclaje as CintaE89 } from "../Ninguno/comun";
import { OchoMini } from "../Ninguno/Casos1";
export { COL, F, pop, cl, c01, Grande, IRENE, DANI, OchoMini, type P };

export const T = "#050B14", ROJO = "#E5483B", VERDE = "#2FB36B";
export const VM: Via = crearVia({ perfil: PERFILES.vertical, metros: [3, 6, 9, 12] });
export const ANCLA = { x: VM.xF(VM.aM(15)) - 8, y: VM.aM(15) };
export const HIP = accDescolgar(VM, ANCLA.y + 190, ANCLA.y + 190, 0);
export const ABAJO = { x: ANCLA.x - 150, y: ANCLA.y + 1400 };
import { FondoTarde, FILTRO_ROCA as FILTRO } from "./Decorado";

/** Cuerda de siempre: de abajo (cintas fuera de plano) a su nudo. `suelta` = 0–1, el extremo cae (nudo deshecho). */
export const cuerdaNudo = (p = HIP.p) => [ABAJO, { ...nudo(p), sag: 14 }];
/** Bucle: del nudo sube por la anilla y baja al arnés. t 0–1 = cuánto ha subido; `chapado` = ya en el mosquetón ventral. */
export const Bucle: React.FC<{ t: number; p?: { x: number; y: number }; dentro?: boolean; ocho?: boolean }> = ({ t, p = HIP.p, dentro = true, ocho }) => {
  if (t <= 0) return null;
  const n = nudo(p), arriba = dentro ? { x: ANCLA.x + 2, y: ANCLA.y - 4 } : { x: ANCLA.x - 40, y: ANCLA.y + 30 };
  const top = { x: n.x + (arriba.x - n.x) * c01(t), y: n.y + (arriba.y - n.y) * c01(t) };
  const vuelta = { x: n.x - 10, y: n.y + 14 };
  return (
    <g>
      <Soga pts={[{ x: n.x + 4, y: n.y - 4 }, { ...top, sag: 6 }]} w={9} />
      {t >= 1 && <Soga pts={[top, { ...vuelta, sag: 8 }]} w={9} />}
      {ocho && <OchoMini x={vuelta.x - 4} y={vuelta.y + 6} />}
      {ocho && <ellipse cx={vuelta.x - 2} cy={vuelta.y + 24} rx={9} ry={14} fill="none" stroke="#C9D1D8" strokeWidth={5} />}
    </g>
  );
};

/** Encuadre fijo: reunión arriba, Irene colgada debajo. */
export const Encuadre: React.FC<{ p?: { x: number; y: number }; ang?: Angulos; cara?: any; cuerda?: any[]; cabo?: boolean; nudoPropio?: boolean; extra?: React.ReactNode; z?: number; cx?: number; cy?: number; sh?: number }> = (o) => {
  const p = o.p ?? HIP.p, n = nudo(p);
  return (
    <AbsoluteFill style={{ filter: FILTRO }}>
      <Plano via={VM} cx={o.cx ?? ANCLA.x - 160} cy={o.cy ?? ANCLA.y + 330} z={o.z ?? 1.35} sh={o.sh} decorado="roca" cintas={false} fondo={<FondoTarde cx={o.cx ?? ANCLA.x - 160} cy={o.cy ?? ANCLA.y + 330} z={o.z ?? 1.35} />}>
        <Reunion x={ANCLA.x} y={ANCLA.y} />
        {o.cuerda && <Soga pts={o.cuerda} />}
        {o.cabo !== false && <CintaE89 p={p} />}
        <Persona p={p} ang={o.ang ?? HIP.ang} aspecto={IRENE} cara={o.cara ?? "normal"} />
        {o.nudoPropio !== false && <OchoMini x={n.x} y={n.y + 4} />}
        {o.extra}
      </Plano>
    </AbsoluteFill>
  );
};

/** Marcador QUÉ TE SUJETA (pantalla): dos luces. 1 verde · 0 apagada · -1 roja parpadeando. */
export const Marcador: React.FC<{ cabo: number; cuerda: number; f: number; top?: number }> = ({ cabo, cuerda, f, top = 470 }) => {
  const luz = (v: number, t: string) => {
    const roja = v < 0, on = roja ? (Math.floor(f / 5) % 2 === 0) : v > 0;
    const bg = roja ? (on ? ROJO : "#7A2A24") : on ? VERDE : "#9AA3AD";
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 44, height: 44, borderRadius: 22, background: bg, border: `6px solid ${T}`, boxShadow: on ? `0 0 22px ${bg}` : "none" }} />
        <div style={{ fontFamily: F, fontWeight: 900, fontSize: 38, color: T }}>{t}</div>
      </div>
    );
  };
  return (
    <div style={{ position: "absolute", top, right: 40, background: COL.crema, border: `7px solid ${T}`, borderRadius: 30, padding: "12px 22px", display: "flex", flexDirection: "column", gap: 8 }}>
      <div style={{ fontFamily: F, fontWeight: 900, fontSize: 26, color: T, opacity: 0.7, letterSpacing: 1 }}>QUÉ TE SUJETA</div>
      {luz(cabo, "CABO")}
      {luz(cuerda, "CUERDA")}
    </div>
  );
};

/** Contador de golpes 1/4 → 4/4 con el nombre del paso. */
export const Golpe: React.FC<{ n: number; t: string; k: number }> = ({ n, t, k }) => {
  const e = pop(k);
  return e <= 0 ? null : (
    <div style={{ position: "absolute", top: 1470, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `scale(${e})` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, background: COL.crema, border: `7px solid ${T}`, borderRadius: 40, padding: "8px 26px" }}>
        {[1, 2, 3, 4].map((i) => <div key={i} style={{ width: 34, height: 34, borderRadius: 17, border: `5px solid ${T}`, background: i < n ? VERDE : i === n ? COL.amarillo : "#fff" }} />)}
        <div style={{ fontFamily: F, fontWeight: 900, fontSize: 52, color: T, marginLeft: 8, whiteSpace: "nowrap" }}>{n}/4 · {t}</div>
      </div>
    </div>
  );
};
/** Píldora ✓/✗. */
export const Pill: React.FC<{ t: string; top: number; k: number; ok?: boolean; neutro?: boolean; tam?: number }> = ({ t, top, k, ok, neutro, tam = 58 }) => {
  const e = pop(k);
  return e <= 0 ? null : (
    <div style={{ position: "absolute", top, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `scale(${e})` }}>
      <div style={{ fontFamily: F, fontWeight: 900, fontSize: tam, color: neutro ? T : "#fff", background: neutro ? COL.amarillo : ok ? VERDE : ROJO, border: `8px solid ${T}`, borderRadius: 32, padding: "4px 30px 10px", whiteSpace: "nowrap" }}>{neutro ? "" : ok ? "✓ " : "✗ "}{t}</div>
    </div>
  );
};
/** Mundo ampliado dentro de una lupa. */
export const Zoom: React.FC<{ cx: number; cy: number; s: number; children: React.ReactNode }> = ({ cx, cy, s, children }) => <g transform={`scale(${s}) translate(${-cx} ${-cy})`}>{children}</g>;

/** Arnés en primer plano (para la lupa): cinturón, anillo ventral y un portamaterial. `en` = dónde va el mosquetón. */
export const ArnesCerca: React.FC<{ en: "porta" | "ventral"; rompe?: number }> = ({ en, rompe = 0 }) => (
  <g>
    <rect x={-260} y={-90} width={520} height={90} rx={30} fill="#3A4150" stroke={T} strokeWidth={8} />
    <path d="M-40 0 Q-40 110 0 120 Q40 110 40 0" fill="none" stroke={T} strokeWidth={34} />
    <path d="M-40 0 Q-40 110 0 120 Q40 110 40 0" fill="none" stroke="#E2561A" strokeWidth={22} />
    {/* portamaterial: lazo fino de plástico */}
    <path d={rompe > 0 ? `M140 0 Q150 ${70 + rompe * 40} 175 ${60 + rompe * 90}` : "M140 0 Q150 80 200 80 Q240 78 240 0"} fill="none" stroke={T} strokeWidth={16} />
    <path d={rompe > 0 ? `M140 0 Q150 ${70 + rompe * 40} 175 ${60 + rompe * 90}` : "M140 0 Q150 80 200 80 Q240 78 240 0"} fill="none" stroke="#9BC4E8" strokeWidth={8} />
    {rompe > 0 && <path d={`M240 0 Q245 ${50 + rompe * 30} 228 ${70 + rompe * 80}`} fill="none" stroke="#9BC4E8" strokeWidth={8} />}
    <text x={0} y={-110} textAnchor="middle" fontFamily="Bricolage Grotesque" fontWeight={900} fontSize={44} fill={T}>ANILLO</text>
    <text x={200} y={-110} textAnchor="middle" fontFamily="Bricolage Grotesque" fontWeight={900} fontSize={40} fill={T}>PORTA</text>
    <path d="M0 -96 L0 -70 M200 -96 L200 -70" stroke={T} strokeWidth={6} />
    {/* mosquetón */}
    <g transform={en === "ventral" ? "translate(0 175)" : `translate(${200} ${150 + rompe * 160}) rotate(${rompe * 25})`}>
      <ellipse rx={30} ry={52} fill="none" stroke={T} strokeWidth={16} /><ellipse rx={30} ry={52} fill="none" stroke="#C9D1D8" strokeWidth={8} />
    </g>
  </g>
);
void cl; void Grande; void DANI;
