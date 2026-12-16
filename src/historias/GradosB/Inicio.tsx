// E77B · gancho (un solo escalador grande en roca, temblando y sudando, «5+» enorme; «6b ✓ ROCÓDROMO» pequeño de recuerdo)
// y promesa («No has empeorado. Y tiene arreglo.»).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Persona, Soga, Asegurador, POSE, accEscalar, porChapas, aparato } from "../../piezas/kit";
import { Gym, RocaP, VIA, BRUNO, BRUNO_GYM, ALBA, XA, cl, K, Sudor, Cifra, Rot, type P } from "./comun";

const Y0 = VIA.mos(2).y + 140, Y1 = VIA.mos(2).y - 110;
/** Bruno trepando suelto en el rocódromo (t 0–1, bucle); `luz` marca la vía de color. */
export const EnGym: React.FC<{ t: number; z?: number; dx?: number; luz?: number }> = ({ t, z = 1.35, dx = -60, luz = 0 }) => {
  const a = accEscalar(VIA, Y0, Y1, t % 1, 4);
  const presas = VIA.presas.filter((y) => y < a.p.y + 60 && y > a.p.y - 520).map((y) => ({ x: VIA.xF(y) + 30, y }));
  return (
    <Gym cx={a.p.x + dx} cy={a.p.y - 200} z={z}>
      {luz > 0 && <g opacity={luz}>{presas.map((h, i) => <g key={i}><ellipse cx={h.x} cy={h.y} rx={42} ry={28} fill={K.malva} stroke={K.tinta} strokeWidth={6} /><ellipse cx={h.x} cy={h.y} rx={62} ry={44} fill="none" stroke={K.aviso} strokeWidth={8} strokeDasharray="10 10" /></g>)}</g>}
      <Asegurador via={VIA} x={XA} aspecto={ALBA} />
      <Soga pts={porChapas(VIA, aparato(VIA, XA, 0), 2, a.p)} />
      <Persona p={a.p} ang={a.ang} aspecto={BRUNO_GYM} cara="normal" />
    </Gym>
  );
};
/** Bruno parado en la caliza (dudando, sudando). */
export const EnRoca: React.FC<{ z?: number; dx?: number; dy?: number; cara?: "miedo" | "esfuerzo" | "alivio" | "normal"; tiembla?: number }> = ({ z = 1.6, dx = 60, dy = -200, cara = "miedo", tiembla = 3 }) => {
  const f = useCurrentFrame(), p = VIA.cadera(Y0 - 30);
  return (
    <RocaP cx={p.x + dx} cy={p.y + dy} z={z}>
      <Soga pts={porChapas(VIA, aparato(VIA, XA, 0), 2, p)} />
      <Persona p={p} ang={POSE.agarreMira} aspecto={BRUNO} cara={cara} tiembla={Math.sin(f * 2.4) * tiembla} />
    </RocaP>
  );
};
export const Gancho: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fC = pal("cinco") ?? 60;
  const z = interpolate(f, [0, d], [1.75, 1.95], cl);
  return (
    <>
      <EnRoca z={z} tiembla={4} />
      <Rot t="6b ✓ ROCÓDROMO" x={300} y={560} k={f + 10} fondo={K.ok} color="#fff" tam={44} />
      <Cifra t="5+" x={600} y={1430} k={f + 12} color={K.mal} tam={300} rot={Math.sin(f / 2) * 4} />
      <Sudor x={640} y={760} k={f - fC + 30} />
      <Rot t="EN ROCA 😰" x={600} y={1660} k={f - fC + 2} fondo={K.aviso} tam={52} />
    </>
  );
};
export const Promesa: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fE = pal("empeorado.") ?? 8, fA = pal("arreglo.") ?? 34;
  return (
    <>
      <EnRoca z={interpolate(f, [0, d], [1.95, 1.4], cl)} dx={-40} dy={-120} cara={f >= fE ? "alivio" : "miedo"} tiembla={f >= fE ? 0 : 3} />
      <Rot t={"NO HAS\nEMPEORADO"} x={540} y={1300} k={f - fE + 4} fondo={K.papel} tam={96} />
      <Rot t="Y TIENE ARREGLO ✓" x={540} y={1560} k={f - fA + 2} fondo={K.ok} color="#fff" tam={58} />
    </>
  );
};
