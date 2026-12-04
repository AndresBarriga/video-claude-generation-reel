// E92 · el que empieza vs el que se lo sabe, las 3 reglas (la 3.ª = check en 5 s tocando) y el cierre.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Bocadillo, MosquetonGrande } from "../../piezas/kit";
import { NudoCerca, Paso, Pill, Grande, COL, F, T, VERDE, ROJO, cl, pop, type P } from "./comun";
import { NudoMini } from "./Inicio";

const Tarjeta: React.FC<{ x: number; y: number; w: number; h: number; k: number; titulo: string; color?: string; children: React.ReactNode }> = ({ x, y, w, h, k, titulo, color = T, children }) => k <= 0 ? null : (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: "#fff", border: `9px solid ${T}`, borderRadius: 36, overflow: "hidden", transform: `scale(${pop(k)})` }}>
    <svg viewBox={`${-w / 2} ${-h / 2 + 40} ${w} ${h}`} width={w} height={h}>{children}</svg>
    <div style={{ position: "absolute", bottom: 12, left: 0, right: 0, textAlign: "center", fontFamily: F, fontWeight: 900, fontSize: 38, color }}>{titulo}</div>
  </div>
);

export const NVeterano: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fD = pal("diez") ?? 20, fH = pal("hablando.") ?? Math.round(d * 0.8), fM = pal("memoria") ?? Math.round(d * 0.55);
  const n = Math.min(10, 1 + Math.floor(Math.max(0, f - 6) / 3));
  const rep = interpolate(f, [fM - 4, d], [0.2, 0.55], cl);
  return (
    <AbsoluteFill style={{ background: COL.crema }}>
      <Tarjeta x={40} y={520} w={480} h={720} k={f + 6} titulo="EL QUE EMPIEZA"><NudoMini repaso={1} s={0.55} /></Tarjeta>
      {f >= 4 && <div style={{ position: "absolute", left: 160, top: 560, fontFamily: F, fontWeight: 900, fontSize: 72, color: T }}>👀 ×{f >= fD ? 10 : n}</div>}
      <Tarjeta x={560} y={520} w={480} h={720} k={f - fM + 8} titulo="EL QUE SE LO SABE" color={ROJO}><NudoMini repaso={rep} s={0.55} /></Tarjeta>
      {f >= fM && <Bocadillo x={800} y={600} texto="…y entonces le dije…" s={Math.min(0.6, pop(f - fM) * 0.6)} />}
      {f >= fH - 4 && <Pill t="SE ATA HABLANDO" top={1330} k={f - fH + 4} tam={58} />}
    </AbsoluteFill>
  );
};

export const NReglas: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fU = pal("uno:") ?? 4, fH = pal("hablan,") ?? 40, fD = pal("Dos:") ?? Math.round(d * 0.5), fDe = pal("deshazlo") ?? Math.round(d * 0.7), fC = pal("cero.") ?? Math.round(d * 0.88);
  const dos = f >= fD;
  const rep = !dos ? 0.4 : f < fDe ? 0.4 : f < fC ? interpolate(f, [fDe, fDe + 14], [0.4, 0], cl) : interpolate(f, [fC, fC + 16], [0, 1], cl);
  return (
    <>
      <NudoCerca repaso={rep} f={f} mano={1} />
      <Paso n={dos ? 2 : 1} t={dos ? "SI TE CORTAN, DE CERO" : "NO SE INTERRUMPE"} k={f - (dos ? fD : fU) + 6} top={470} />
      {!dos && f >= fH - 4 && <Bocadillo x={760} y={1560} texto="¿Me pasas las cintas?" s={0.7} />}
      {!dos && f >= fH && <Pill t="✋ LUEGO" top={1700} k={f - fH} neutro tam={60} />}
      {dos && f >= fDe && <Pill t={f >= fC ? "DE CERO" : "DESHAZLO"} top={1620} k={f - fDe} ok={f >= fC} neutro={f < fC} tam={60} />}
    </>
  );
};

/** Iconos del check (mundo de la tarjeta). */
const Hebilla: React.FC = () => (
  <g>
    <rect x={-200} y={-40} width={400} height={80} rx={26} fill="#3A4150" stroke={T} strokeWidth={8} />
    <rect x={-60} y={-60} width={120} height={120} rx={16} fill="none" stroke="#C9D1D8" strokeWidth={16} />
    <path d="M-30 -60 L-30 60" stroke="#C9D1D8" strokeWidth={14} />
  </g>
);
const NudoFinal: React.FC = () => (
  <g>
    <path d="M-160 120 Q-60 60 0 -20 Q30 -80 10 -150" stroke="#E2561A" strokeWidth={26} fill="none" strokeLinecap="round" />
    <circle cx={-170} cy={128} r={34} fill="#C2441A" stroke={T} strokeWidth={8} />
    {[0, 1, 2].map((i) => <ellipse key={i} cx={40 + i * 6} cy={130 + i * 18} rx={150 - i * 20} ry={34} fill="none" stroke="#E2561A" strokeWidth={18} />)}
  </g>
);

export const NCheck: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fT = pal("tocando.") ?? 30, fN = pal("nudo,") ?? Math.round(d * 0.4), fHe = pal("hebillas") ?? Math.round(d * 0.55), fAp = pal("aparato,") ?? Math.round(d * 0.68), fFi = pal("final") ?? Math.round(d * 0.85);
  const w = 470, h = 430;
  return (
    <AbsoluteFill style={{ background: COL.crema }}>
      <Paso n={3} t="CHECK EN 5 S" k={f + 6} top={440} />
      {f >= fT - 4 && <Pill t="👆 TOCANDO, NO SOLO MIRANDO" top={560} k={f - fT + 4} neutro tam={44} />}
      <Tarjeta x={50} y={680} w={w} h={h} k={f - fN + 4} titulo="✓ NUDO TERMINADO" color={VERDE}><NudoMini repaso={1} s={0.38} /></Tarjeta>
      <Tarjeta x={560} y={680} w={w} h={h} k={f - fHe + 4} titulo="✓ HEBILLAS" color={VERDE}><Hebilla /></Tarjeta>
      <Tarjeta x={50} y={1130} w={w} h={h} k={f - fAp + 4} titulo="✓ APARATO Y SEGURO" color={VERDE}><MosquetonGrande x={0} y={0} s={0.8} rosca={1} /></Tarjeta>
      <Tarjeta x={560} y={1130} w={w} h={h} k={f - fFi + 4} titulo="✓ NUDO AL FINAL" color={VERDE}><NudoFinal /></Tarjeta>
    </AbsoluteFill>
  );
};

const ITEMS = ["Tu nudo, terminado", "Hebillas del arnés", "Aparato y mosquetón cerrado", "Nudo al final de la cuerda"];
export const NCierre: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fM = pal("Mándaselo") ?? 2, fin = d - 10;
  if (f >= fin) return <NudoCerca repaso={0.3} f={0} />;
  return (
    <AbsoluteFill style={{ background: COL.crema }}>
      <Grande t="CHECK EN 5 SEGUNDOS" top={440} k={f + 10} tam={70} fondo={COL.amarillo} />
      <div style={{ position: "absolute", top: 650, left: 60, right: 60, background: "#fff", border: `9px solid ${T}`, borderRadius: 40, padding: "26px 32px", transform: `scale(${pop(f + 4)})` }}>
        {ITEMS.map((t, i) => (
          <div key={t} style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 14 }}>
            <div style={{ minWidth: 58, height: 58, borderRadius: 29, background: VERDE, border: `6px solid ${T}`, color: "#fff", fontFamily: F, fontWeight: 900, fontSize: 36, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</div>
            <div style={{ fontFamily: F, fontWeight: 800, fontSize: 44, color: T }}>{t}</div>
          </div>
        ))}
        <div style={{ fontFamily: F, fontWeight: 900, fontSize: 38, color: "#C0392B", marginTop: 6 }}>Si te interrumpen: deshazlo y de cero</div>
      </div>
      {f >= fM - 2 && <div style={{ position: "absolute", top: 1330, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: Math.min(1, (f - fM + 2) / 6) }}><div style={{ fontFamily: "Figtree", fontWeight: 700, fontSize: 46, color: "#fff", background: "rgba(5,11,20,.86)", borderRadius: 40, padding: "14px 36px", textAlign: "center" }}>Mándaselo a tu compañero de cordada</div></div>}
    </AbsoluteFill>
  );
};
