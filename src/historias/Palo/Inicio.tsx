// E90 · gancho (chapando la 2.ª, el palo fantasma desde el suelo), «parece de novato», la caída al suelo y el palo.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Persona, Asegurador, Soga, Expres, Polvo, Bocadillo, porChapas, nudo, accChapar, sogaChapar, sistemaCaida, POSE, REPARTO } from "../../piezas/kit";
import { conMano } from "../../piezas/kit/rig";
import { Pared, PaloMundo, PaloCerca, Pill, Grande, VIA, XA, AP, XI, IRENE, DANI, cl, pop, type P } from "./comun";

const M1 = VIA.mos(0), M2 = VIA.mos(1);
export const P0 = VIA.cadera(M2.y + 190); // estirada chapando la 2.ª
const CH1 = { x: VIA.xF(VIA.chapas[0]), y: VIA.chapas[0] }, CH2 = { x: VIA.xF(VIA.chapas[1]), y: VIA.chapas[1] };
export const Chapas: React.FC<{ dos?: boolean; uno?: boolean }> = ({ dos, uno = true }) => <g><circle cx={CH1.x + 4} cy={CH1.y} r={11} fill="#B8C0C8" stroke="#14213A" strokeWidth={4} />{uno && <Expres x={CH1.x} y={CH1.y} />}{dos && <Expres x={CH2.x} y={CH2.y} />}<circle cx={CH2.x + 4} cy={CH2.y} r={11} fill="#B8C0C8" stroke="#14213A" strokeWidth={4} /></g>;
export const Irene: React.FC<{ p: { x: number; y: number }; ang: any; cara?: any; rot?: number }> = (o) => <Persona p={o.p} ang={o.ang} aspecto={IRENE} cara={o.cara ?? "esfuerzo"} rot={o.rot} />;
export const Dani: React.FC<{ alza?: number; comba?: number; cara?: any; aspecto?: any }> = (o) => <Asegurador via={VIA} x={XA} aspecto={o.aspecto ?? DANI} alza={o.alza ?? 1} comba={o.comba ?? 0.1} cara={o.cara ?? "normal"} cuerda={false} />;
/** Irene de pie con el palo: mano en el agarre, el palo hasta `a`. */
export const ConPalo: React.FC<{ a: { x: number; y: number }; cinta?: boolean; quien?: any }> = ({ a, cinta = true, quien = IRENE }) => {
  const hip = { x: XI, y: VIA.pie }, g = { x: XI + 30, y: VIA.pie - 170 };
  return <g><Persona p={hip} ang={conMano(POSE.pie, g.x - hip.x, g.y - hip.y)} aspecto={quien} cara="normal" /><PaloMundo de={{ x: g.x - 30, y: g.y + 60 }} a={a} cinta={cinta} /></g>;
};

/** Plano del gancho: Irene estirada a la 2.ª con la cuerda sacada; temblor. */
const Estirada: React.FC<{ f: number; fantasma?: number; caida?: number }> = ({ f, fantasma = 0, caida = 0 }) => {
  const a = accChapar(VIA, P0, 1, 0.55, { temblor: 0.4 + 0.02 * f });
  return (
    <Pared cx={P0.x - 250} cy={P0.y + 250} z={1.18}>
      <Chapas />
      <Dani alza={1} comba={0.5} />
      <Irene p={P0} ang={a.ang} cara="miedo" />
      <Soga pts={sogaChapar(VIA, AP, 1, P0, a)} brillo={0.6} desde={1} />
      {caida > 0 && <g opacity={caida}><path d={`M${P0.x + 10} ${P0.y + 60} L${P0.x + 10} ${VIA.suelo - 30}`} stroke="#E5483B" strokeWidth={14} strokeDasharray="30 20" strokeLinecap="round" /><path d={`M${P0.x - 22} ${VIA.suelo - 62} L${P0.x + 10} ${VIA.suelo - 22} L${P0.x + 42} ${VIA.suelo - 62}`} fill="none" stroke="#E5483B" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" /></g>}
      {fantasma > 0 && <g opacity={Math.min(1, fantasma)}><PaloMundo de={{ x: XA + 120, y: VIA.pie - 60 }} a={{ x: M2.x - 4, y: M2.y - 50 }} fantasma /></g>}
    </Pared>
  );
};

export const PGancho: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fS = pal("suelo.") ?? Math.round(d * 0.75);
  return (
    <>
      <Estirada f={f} fantasma={(f - fS + 6) / 8} caida={f < fS - 4 ? 1 : Math.max(0, 1 - (f - fS + 4) / 8)} />
      {f < fS - 4
        ? <Pill t="SI FALLAS AQUÍ → AL SUELO" top={1240} k={f + 12} tam={60} />
        : <Grande t={"¿Y SI LA CHAPAS\nDESDE EL SUELO?"} top={1240} k={f - fS + 4} tam={84} fondo="#fff" />}
    </>
  );
};

export const PNovato: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), fN = pal("novato.") ?? 30;
  return (
    <>
      <Pared cx={XI - 190} cy={VIA.pie - 450} z={1.25}>
        <Chapas />
        <ConPalo a={{ x: XI + 70, y: VIA.pie - 520 }} cinta />
        <Persona p={{ x: XI - 420, y: VIA.pie }} ang={POSE.pie} aspecto={REPARTO.el} cara="serio" />
        <Persona p={{ x: XI - 560, y: VIA.pie }} ang={POSE.pie} aspecto={REPARTO.nueva} cara="normal" />
      </Pared>
      {f >= 6 && <Bocadillo x={330} y={860} texto="¿Palo? 🙄" s={Math.min(1, pop(f - 6))} />}
      {f >= fN - 4 && <Pill t="«PARECE DE NOVATO»" top={1330} k={f - fN + 4} neutro tam={58} />}
    </>
  );
};

export const PSuelo: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fF = (pal("fallas") ?? 6) + 2, fSu = pal("suelo") ?? Math.round(d * 0.5), fP = pal("primera") ?? Math.round(d * 0.75);
  const a0 = accChapar(VIA, P0, 1, 0.55).ang, k = f - fF;
  const c = sistemaCaida(VIA, Math.max(0, k), P0, a0, { i: 0, xAseg: XA, comba: 0.5, sacada: 1.3, dina: 0.2 });
  const p = k > 0 ? c.p : P0, ang = k > 0 ? c.ang : a0;
  const z = interpolate(f, [fF, fF + 20], [1.18, 1.1], cl);
  return (
    <>
      <Pared cx={P0.x - 250} cy={P0.y + 250} z={z} sh={c.j >= 0 && c.j < 8 ? Math.sin(c.j * 2.4) * 8 : 0}>
        <Chapas />
        <Dani alza={1} comba={0.3} cara={c.j >= 0 ? "miedo" : "normal"} />
        <Irene p={p} ang={ang} rot={k > 0 ? c.rot : 0} cara={k > 0 ? c.cara : "miedo"} />
        <Soga pts={porChapas(VIA, AP, 1, p, { floja: k > 0 ? 0 : 60 })} />
        <Polvo x={p.x} k={c.j} suelo={VIA.suelo} />
      </Pared>
      {f >= fSu && <Pill t="AL SUELO" top={1200} k={f - fSu} tam={64} />}
      {f >= fP - 2 && <Pill t="CON LA 1.ª CHAPADA" top={1330} k={f - fP + 2} ok tam={52} />}
    </>
  );
};

export const PPalo: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fAr = pal("arriba:") ?? 40, fP1 = pal("primera,") ?? Math.round(d * 0.6), fP2 = pal("segunda.") ?? Math.round(d * 0.85);
  const fCut = fAr + 10;
  if (f < fCut) return (
    <>
      <PaloCerca k={f} kClip={fAr - 4} />
      <Pill t="PALO PARA CHAPAR" top={470} k={f + 6} neutro tam={60} />
      {f >= fAr - 4 && <Pill t="CUERDA YA POR ARRIBA" top={1560} k={f - fAr + 4} ok tam={56} />}
    </>
  );
  const sube2 = interpolate(f, [fP2 - 16, fP2 + 4], [0, 1], cl), chap2 = f >= fP2 + 4;
  const base = { x: XI + 70, y: VIA.pie - 520 }, t2 = { x: M2.x - 4, y: M2.y - 46 };
  const tip = { x: base.x + (t2.x - base.x) * sube2, y: base.y + (t2.y - base.y) * sube2 };
  const hip = { x: XI, y: VIA.pie };
  return (
    <>
      <Pared cx={XI - 200} cy={VIA.pie - 540} z={1.2}>
        <Chapas uno dos={chap2} />
        <Dani alza={0.6} comba={0.2} />
        <Soga pts={sube2 > 0 && !chap2 ? [AP, M1, { x: tip.x - 6, y: tip.y + 42, sag: 20 }, { ...nudo(hip), sag: 20 }] : porChapas(VIA, AP, chap2 ? 2 : 1, hip)} />
        <ConPalo a={tip} cinta={sube2 > 0 && !chap2} />
      </Pared>
      {f >= fP1 && <Pill t={f >= fP2 ? "LA 1.ª ✓ · LA 2.ª, SI LLEGA ✓" : "LA 1.ª ✓"} top={1330} k={f - fP1} neutro tam={50} />}
    </>
  );
};
