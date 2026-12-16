// E77B · gancho (un solo escalador grande en roca, temblando y sudando, «5+» enorme; «6b ✓ ROCÓDROMO» pequeño de recuerdo)
// y promesa («No has empeorado. Y tiene arreglo.»).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Persona, Soga, Asegurador, POSE, accEscalar, porChapas, aparato } from "../../piezas/kit";
import { Gym, RocaP, VIA, BRUNO, BRUNO_GYM, ALBA, XA, cl, pop, K, Sudor, Rot, type P } from "./comun";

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
/** F0: el bloqueo ya está pasando. Bruno agarrado con las piernas temblando, la chapa lejos, pide «¡PILLA!» y la cuerda le recoge.
 * «5+» pintado en la roca, al lado; titular fijo con la paradoja desde el fotograma 0. */
export const Gancho: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fP = 26;
  const z = interpolate(f, [0, d], [1.85, 2.05], cl), cuelga = interpolate(f, [fP, fP + 8], [0, 26], cl);
  const p0 = VIA.cadera(Y0 - 30), p = { x: p0.x + cuelga * 0.4, y: p0.y + cuelga }, chapa = VIA.chapas.find((y) => y < p0.y - 200) ?? p0.y - 400;
  const pilla = pop(f - fP + 6), sacude = f >= fP && f < fP + 10 ? Math.sin(f * 3) * 6 : 0;
  return (
    <>
      <RocaP cx={p0.x + 60} cy={p0.y - 20 + sacude} z={z}>
        <text x={VIA.xF(p0.y) + 120} y={p0.y + 40} fontFamily="Bricolage Grotesque" fontWeight={900} fontSize={120} fill="#FFFFFF" stroke="#8A4B24" strokeWidth={4} opacity={0.9} transform={`rotate(-8 ${VIA.xF(p0.y) + 160} ${p0.y})`}>5+</text>
        <circle cx={VIA.xF(chapa)} cy={chapa} r={34} fill="none" stroke={K.aviso} strokeWidth={8} strokeDasharray="12 10" opacity={f < fP ? 1 : 0.4} />
        <Soga pts={porChapas(VIA, aparato(VIA, XA, 0), 2, p)} />
        <Persona p={p} ang={f < fP ? POSE.agarreMira : POSE.agarre} aspecto={BRUNO} cara="miedo" tiembla={f < fP ? Math.sin(f * 2.6) * 6 : Math.sin(f * 2.6) * 2} />
      </RocaP>
      {pilla > 0 && <div style={{ position: "absolute", left: 560, top: 480, transform: `scale(${pilla}) rotate(4deg)`, transformOrigin: "0% 100%", background: "#fff", border: `8px solid ${K.tinta}`, borderRadius: 40, padding: "10px 34px 16px", fontFamily: "Bricolage Grotesque", fontWeight: 900, fontSize: 96, color: K.tinta, boxShadow: `8px 8px 0 ${K.tinta}` }}>¡PILLA!</div>}
      <Rot t="6b EN EL ROCO ✓" x={540} y={1390} k={99} fondo={K.ok} color="#fff" tam={72} />
      <Rot t="5+ EN ROCA 😰" x={540} y={1530} k={99} fondo={K.mal} color="#fff" tam={72} />
      <Sudor x={520} y={760} k={f + 1} />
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
