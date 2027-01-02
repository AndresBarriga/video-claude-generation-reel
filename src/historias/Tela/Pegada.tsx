// E155 · ella pegada a la chapa: plano medio compartido (sube, se engancha, cuelga del maillón).
import React from "react";
import { Escena, type Cam } from "../Tornillo/Escena";
import { cam, proy } from "../Tornillo/escena3d";
import type { Gesto3 } from "../Tornillo/comun";
import { ABAJO, camino, Expres2, Maillon2, OJ, px, type Q } from "./maniobra";
import { Colgada, OJAL, Ramal, Valle } from "./piezas";
export const MEDIA = cam(22, 17.5, [-3.1, 0.3, 0]), ARR = { x: -3.44, y: -4.3 };
export const Pegada: React.FC<{ c?: Cam; x?: number; y?: number; cara: Gesto3; mira?: Q; coge?: Q; cogeB?: Q; e1?: boolean; /** extremos de la otra exprés */ e2?: [Q, Q] | null; ma?: boolean; /** puntos por los que pasa la cuerda desde el nudo */ por: Q[]; comba?: number[]; d?: number; pies?: Q; children?: React.ReactNode }> = ({ c = MEDIA, x = ARR.x, y = ARR.y, cara, mira = [-0.3, -0.8], coge, cogeB, e1 = true, e2, ma, por, comba = [], d = 0, pies = [-5.6, -8.2], children }) => { const m = proy(OJAL, c).m, u = por[por.length - 1], M = px(c, [OJ[0] + 0.1, OJ[1]]);
  return <><Valle d={d} /><Escena o={{ cam: c, roca: {}, tornillo: {}, chapa: { giro: 0, claro: 0.9 } }} /><svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
    {e1 && <Expres2 c={c} a={OJ} b={ABAJO} largo={2.7} />}<Ramal d={camino(c, [...por.slice(1), [0.05, -30]], [...comba.slice(1), 0])} w={m * 0.1} />{por.length === 1 && <Ramal d={camino(c, [u, [0.05, -30]])} w={m * 0.1} />}{ma && <Maillon2 x={M[0]} y={M[1]} m={m} cierra={1} />}
    <Colgada c={c} x={x} y={y} cara={cara} mira={mira} cabeza={-6} coge={coge} cogeB={cogeB} arriba={px(c, por[0])} pies={pies} soga={(n) => { const p = px(c, por[0]), k = (comba[0] ?? 0) * m; return `M${n.x} ${n.y} Q${(n.x + p[0]) / 2} ${(n.y + p[1]) / 2 + k * 1.8} ${p[0]} ${p[1]}`; }} />
    {e2 && <Expres2 c={c} a={e2[0]} b={e2[1]} col="#3F7BE0" osc="#2A57A8" largo={2.66} />}{children}</svg></>; };
