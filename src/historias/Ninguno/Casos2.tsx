// E89 · caso 3, Vermont (bosque de otoño) con CORTES arriba/abajo en vez de pantalla partida:
// arriba, ella en la reunión piensa «me va a bajar» → abajo, su compañera piensa «va a rapelar» → abajo, el arnés cae al suelo
// → arriba, suelta la cinta y se echa atrás → cae → reunión vacía.
import React from "react";
import { useCurrentFrame } from "remotion";
import { Plano, Persona, POSE, nudo } from "../../piezas/kit";
import { Encuadre, Caso, Falla, Vacio, MUNECOS, HIP, ANCLA, ABAJO, VN, cae, cuerdaBuena, toma, F, T, pop, type P } from "./comun";
import { FondoOtono } from "./fondos";

/** Arnés (mundo): cayendo desde la cintura (u 0→1) hasta el suelo. */
const Arnes: React.FC<{ x: number; y: number; u: number }> = ({ x, y, u }) => (
  <g transform={`translate(${x} ${y + (VN.suelo - 14 - y) * u * u}) rotate(${u * 25})`}><ellipse rx={60} ry={14} fill="none" stroke="#F2C230" strokeWidth={10} /><ellipse cx={-30} cy={12} rx={26} ry={9} fill="none" stroke="#F2C230" strokeWidth={8} /><ellipse cx={30} cy={12} rx={26} ry={9} fill="none" stroke="#F2C230" strokeWidth={8} /></g>
);
const Nube: React.FC<{ t: string; k: number; col?: string; top?: number }> = ({ t, k, col = "#F7F4EE", top = 1180 }) => k <= 0 ? null : (
  <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", justifyContent: "center", transform: `scale(${pop(k)})` }}>
    <div style={{ background: col, border: `7px solid ${T}`, borderRadius: 60, padding: "14px 36px", fontFamily: F, fontWeight: 900, fontSize: 62, color: T, whiteSpace: "nowrap" }}>💭 {t}</div>
  </div>
);
/** Plano del suelo: la compañera (sin arnés desde `quita`). */
const Suelo: React.FC<{ f: number; quita: number; z: number }> = ({ f, quita, z }) => {
  const ase = { x: 380, y: VN.pie }, u = Math.min(1, Math.max(0, (f - quita) / 14));
  const cx = 460, cy = VN.suelo - 420;
  return (
    <Plano via={VN} cx={cx} cy={cy} z={z * (1 + 0.03 * f / 30)} decorado="roca" cintas={false} fondo={<FondoOtono cx={cx} cy={cy} z={z} />}>
      <Persona p={ase} ang={f >= quita ? { ...POSE.pie, brazoA: [150, 60] } : POSE.pie} aspecto={MUNECOS.companera} cara="normal" />
      {f >= quita - 4 && <Arnes x={ase.x + 20} y={ase.y - 4} u={u} />}
      {f < quita && <path d={`M${ase.x + 18} ${ase.y - 6} L${ABAJO.x + 60} ${ANCLA.y + 1100}`} stroke="#FF6A1F" strokeWidth={10} />}
    </Plano>
  );
};
export const NVermont: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fS = pal("su") ?? Math.round(d * 0.35), fR = pal("rapelar,") ?? Math.round(d * 0.5), fQ = pal("quitó") ?? Math.round(d * 0.62), fE = pal("echó") ?? Math.round(d * 0.8), fA = (pal("atrás.") ?? Math.round(d * 0.9)) + 2;
  const caso = <Caso n={3} lugar="VERMONT" dato={f > fA + 14 ? "al suelo · murió" : "al suelo"} k={f + 12} />;
  if (f >= fA) {
    const k = f - fA, c = cae(k);
    if (k > 14) return (<><Vacio esc="bosque" k={k - 14} cuerda={[ABAJO, ANCLA, { x: HIP.p.x + 20, y: HIP.p.y + 220 + 10 * Math.sin(k / 4), sag: 40 }]} />{caso}</>);
    return (<><Encuadre esc="bosque" quien={MUNECOS.vermont} p={c.p} ang={c.ang} cara="miedo" anclada={false} cuerda={[ABAJO, ANCLA, { ...nudo(c.p), sag: 20 }]} cx={HIP.p.x + 40} cy={HIP.p.y - 30} z={1.6} />{caso}</>);
  }
  const abajo = f >= fS - 2 && f < fE - 2;
  if (abajo) return (
    <>
      <Suelo f={f} quita={fQ} z={f < fQ - 2 ? 1.9 : 1.35} />
      {caso}
      <Nube t="«VA A RAPELAR»" k={f - fR + 8} col="#FFE3A0" top={1150} />
      {f >= fQ && <Falla t="SE QUITA EL ARNÉS" top={1330} k={f - fQ + 4} />}
    </>
  );
  const cam = toma(f, [{ f0: 0, cx: HIP.p.x + 10, cy: HIP.p.y - 90, z: 2.3 }, { f0: fE - 2, cx: HIP.p.x + 40, cy: HIP.p.y - 30, z: 1.6 }]);
  const atras = f >= fE ? Math.min(1, (f - fE) / 10) : 0;
  return (
    <>
      <Encuadre esc="bosque" quien={MUNECOS.vermont} p={HIP.p} ang={{ ...HIP.ang, torso: HIP.ang.torso - 16 * atras }} cuerda={cuerdaBuena()} anclada={f < fE + 4} cara={f >= fE ? "normal" : "alivio"} {...cam} />
      {caso}
      {f < fE - 2 && <Nube t="«ME VA A BAJAR»" k={f - 4} top={1180} />}
      {f >= fE - 2 && <Falla t="SUELTA LA CINTA Y SE ECHA ATRÁS" top={1330} k={f - fE + 8} />}
    </>
  );
};
