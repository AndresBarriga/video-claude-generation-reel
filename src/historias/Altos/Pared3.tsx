// E131 · la pared que se puede rodear: plano (de espaldas) y corte (de perfil), la sala detrás y las posturas del paso del palmo.
import React from "react";
import { Muro, Presa, Magnesio, Colchoneta, AZ, NA, RS, VD, SUELO } from "./muro";
import { camara } from "./esqueleto";
import { HOLD, HI, HD, PD, PI } from "./poses";
/** Presa de perfil: base pegada a la pared (x = 0), hueco y labio. */
const Lado: React.FC<{ pie?: boolean; c: string[] }> = ({ pie, c }) => pie
  ? <><path d="M3 -30 L-6 -22 L-56 -20 Q-70 -8 -56 8 L3 32 Z" fill={c[1]} /><path d="M3 -30 L-6 -22 L-56 -20 Q-68 -12 -62 -4 Q-30 2 3 0 Z" fill={c[0]} /></>
  : <><path d="M3 -38 Q-18 -8 -44 -8 Q-60 -8 -68 -20 Q-82 -22 -84 -8 Q-80 24 3 34 Z" fill={c[1]} /><path d="M3 -38 Q-18 -8 -44 -8 Q-60 -8 -68 -20 Q-82 -22 -84 -8 Q-82 2 -70 8 Q-40 12 3 8 Z" fill={c[0]} /><path d="M-76 -8 Q-60 2 -40 3" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.5} fill="none" /></>;
type Ag = { x: number; y: number; col: string[]; pie?: boolean; w?: number; az: number; x0: number; aro?: number };
export const Agarre: React.FC<Ag> = ({ x, y, col, pie, w = 1, az, x0, aro }) => { const C = camara(az, x0), px = C.x({ x, n: 0 }); return <g>
  {/* cara de delante, a la distancia que sobresale, y el canto que mira a cámara */}
  {C.s > 0.06 && C.c < 0.06 && <rect x={px + 2} y={y - 5} width={52} height={9} fill="#6F7C8A" />}
  {C.c > 0.06 && <g transform={`translate(${px - (pie ? 40 : 58) * C.s} ${y}) scale(${C.c} 1)`}><Presa x={0} y={0} c={col[0]} s={col[1]} o={col[2]} pie={pie} w={w} aro={aro} /></g>}
  {C.s > 0.06 && <g transform={`translate(${px + (pie ? 42 : 62) * w * C.c} ${y}) scale(${C.s} ${w < 1 ? 0.85 : 1})`}><Lado pie={pie} c={col} /></g>}</g>; };
const X = [["#8FB0D6", "#7396BD"], ["#D9A3A3", "#BF8585"], ["#DCC48A", "#BFA568"], ["#9CC7AE", "#7DAA91"]];
/** Lo que hay al fondo de la sala cuando se mira de perfil: otra pared, ventanas altas y un banco. */
const Sala: React.FC<{ az: number }> = ({ az }) => { const d = (90 - az) * 7; return <g>
  <defs><linearGradient id="sala3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8096AD" /><stop offset="1" stopColor="#B6C5D3" /></linearGradient></defs>
  <rect x={-1600} y={-1200} width={4400} height={2900} fill="url(#sala3)" />
  <g transform={`translate(${d} 0)`}>
    {[-560, -250, 60, 370].map((x) => <g key={x}><rect x={x} y={180} width={230} height={250} rx={6} fill="#D5E3EC" /><path d={`M${x + 115} 180 V430 M${x} 305 H${x + 230}`} stroke="#8CA1B6" strokeWidth={9} /><rect x={x} y={180} width={230} height={250} rx={6} fill="none" stroke="#7389A0" strokeWidth={12} /></g>)}
    <path d="M-900 560 H40 L160 1640 H-900 Z" fill="#92A7BC" /><path d="M40 560 L160 1640 H210 L82 560 Z" fill="#74899F" /><path d="M-420 560 L-360 1640 M-900 1010 H88" stroke="#7E94AB" strokeWidth={6} />
    <path d="M-250 1180 L-60 1060 L-40 1300 Z" fill="#A3B6C8" /><path d="M-250 1180 L-60 1060 L-120 1200 Z" fill="#8298AF" />
    {([[-330, 760, 0], [-190, 690, 1], [-60, 800, 2], [-140, 930, 0], [20, 960, 1], [-300, 1010, 3], [-30, 1420, 2], [-220, 1460, 0], [70, 1240, 3], [-110, 1560, 1]] as const).map(([x, y, i]) => <g key={`${x}${y}`} transform={`translate(${x} ${y}) scale(.5)`}><path d="M-60 -10 Q-52 -30 -10 -32 Q50 -30 58 -8 Q56 28 10 34 Q-50 30 -60 -10 Z" fill={X[i][1]} /><path d="M-60 -10 Q-52 -30 -10 -32 Q50 -30 58 -8 Q30 6 -4 6 T-60 -10 Z" fill={X[i][0]} /></g>)}
  </g></g>; };
/** Escenario del palmo visto desde cualquier ángulo. */
export const Escenario: React.FC<{ az: number; x0?: number; aro?: number; detras?: React.ReactNode; children?: React.ReactNode }> = ({ az, x0 = 540, aro = 0, detras, children }) => { const C = camara(az, x0), corte = 830, xc = C.x({ x: corte, n: 0 }), g = { az, x0 }, w = 58 * C.s, xe = xc + w, id = React.useId().replace(/:/g, "");
  return <g>
    {az > 0 && <Sala az={az} />}
    {C.c > 0.02 && <g transform={`translate(${x0 * (1 - C.c)} 0) scale(${C.c} 1)`}>{az > 0 && <defs><clipPath id={id}><rect x={-3000} y={-1500} width={3000 + corte} height={6000} /></clipPath></defs>}<g clipPath={az > 0 ? `url(#${id})` : undefined}><Muro /></g></g>}
    {az > 0 && <g>{/* trasera: estructura de acero bien atada */}
      <rect x={xe} y={-1200} width={1800} height={2900} fill="#3E4F66" />
      {[-120, 420, 960, 1500].map((y) => <g key={y}><path d={`M${xe} ${y} H${xe + 175 * C.s}`} stroke="#5F738B" strokeWidth={22} /><path d={`M${xe + 6} ${y + 8} L${xe + 175 * C.s} ${y + 270}`} stroke="#52667E" strokeWidth={18} /></g>)}
      <rect x={xe + 165 * C.s} y={-1200} width={34 * C.s} height={2840} fill="#6C8199" /><rect x={xe + 188 * C.s} y={-1200} width={11 * C.s} height={2840} fill="#52667E" />{[-120, 420, 960, 1500].map((y) => <g key={y}><rect x={xe + 158 * C.s} y={y - 22} width={48 * C.s} height={44} rx={5} fill="#7E93AB" /><circle cx={xe + 182 * C.s} cy={y} r={7 * C.s} fill="#3E4F66" /></g>)}
      <rect x={xc} y={-1200} width={w} height={2840} fill="#DDBE90" />{[0.3, 0.52, 0.74].map((t) => <path key={t} d={`M${xc + w * t} -1200 V1640`} stroke="#BC9762" strokeWidth={4} />)}<rect x={xc} y={-1200} width={11 * C.s} height={2840} fill="#CBD6E0" /></g>}
    <Colchoneta />
    {C.c > 0.5 && <g opacity={(C.c - 0.5) * 2}><Magnesio x={C.x({ x: HOLD.x, n: 0 })} y={HOLD.y} /><Magnesio x={C.x({ x: HI.x, n: 0 })} y={HI.y} /></g>}
    <Agarre {...PI} col={RS} pie {...g} /><Agarre {...HI} col={AZ} {...g} />{detras}<Agarre {...PD} col={RS} pie {...g} /><Agarre {...HD} col={VD} w={0.62} {...g} /><Agarre x={HOLD.x} y={HOLD.y} col={NA} aro={aro * C.c} {...g} />
    {children}</g>; };
void SUELO;
