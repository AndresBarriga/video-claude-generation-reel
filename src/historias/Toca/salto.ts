// E144 · el salto, con física de verdad. 400 px = 1 m. dy = px por debajo del momento cero de ÉL (0 = manos en la presa con los brazos a tope).
// Él se para en dy = 0; ella, un palmo más arriba (dy = −80).
import type { Pose } from "../Altos/esqueleto";
import { META, SALE, PIE } from "./sala";
export const N = 82, G = 0.5 * 9.8 * 400 / 900; // px por fotograma² (a 30 fps), ya con el ½
export const DESPEGA = 150, AGACHA = 330, /** lo que sube de más quien lo hace bien: 40 px = 10 cm (Fuss y Niegl, 2010) */ PALMO = 40, COLGADO = -22, SUELO_DY = 424;
/** Velocidad (km/h) a d px del punto más alto. */
export const kmh = (d: number) => Math.sqrt(2 * 9.8 * Math.max(0, d) / 400) * 3.6;
/** Fotogramas (a velocidad real) hasta el punto más alto desde d px por debajo. */
export const T = (d: number) => Math.sqrt(d / G);
const v3 = (x: number, y: number, n: number) => ({ x, y, n }), L = (a: number, b: number, t: number) => a + (b - a) * t;
const sv = (x: number) => { const t = Math.max(0, Math.min(1, x)); return t * t * (3 - 2 * t); };
type O = { /** manos en la presa de arriba */ en?: boolean; /** 0 yemas – 1 mano cerrada */ ag?: number; /** vaivén de las piernas */ vaiven?: number; tiembla?: number; mira?: number; nod?: number };
/** Subiendo o colgado. dy 330 = agachado en la salida · 150 = despega · 0 = roza la presa · −40 = lo más alto de ella. */
export const sube = (x: number, dy: number, { en, ag = 0, vaiven = 0, tiembla = 0, mira = 90, nod }: O = {}): Pose => {
  const suelta = sv((215 - dy) / 120), pies = sv((DESPEGA + 4 - dy) / 95), pliega = sv((dy - 150) / 180), t = tiembla;
  const hx = L(88, en ? 64 : 56, suelta), my = en ? META + L(26, 4, ag) + Math.max(0, dy) * (ag > 0.5 ? 0 : 1) : L(SALE + 5, META + 26 + dy, suelta), arco = Math.sin(suelta * Math.PI) * 46;
  const pie = (l: 1 | -1) => v3(L(x + l * 82, x + l * (l > 0 ? 58 : 52) + vaiven * 0.35, pies), L(PIE - 8, (l > 0 ? 1318 : 1290) + dy, pies), L(52, (l > 0 ? 214 : 236) + vaiven, pies));
  return { cadera: v3(x + t, 1000 + dy, L(168, 226, pliega) + vaiven * 0.3), hombros: v3(x + t * 0.6, 826 + dy + 8 * pliega, L(128, 168, pliega)), giro: 0, mira, nod: nod ?? L(24, 30, pliega),
    manoD: v3(x + hx, my, N + arco), manoI: v3(x - hx, my, N + arco), agD: suelta < 0.05 ? 1 : ag, agI: suelta < 0.05 ? 1 : ag, pieD: pie(1), pieI: pie(-1), pieGD: L(-44, -24, pies), pieGI: L(44, 24, pies), talonD: L(6 + 12 * (1 - pliega), 34, pies), talonI: L(6 + 12 * (1 - pliega), 34, pies),
    codoD: v3(1, 0.5, 0.6), codoI: v3(-1, 0.5, 0.6), rodD: v3(L(0.5, 1, pliega), -0.2, L(-1, 0.35, pliega)), rodI: v3(L(-0.5, -1, pliega), -0.2, L(-1, 0.35, pliega)) };
};
/** Cayendo desde la presa: los brazos se quedan arriba y las piernas buscan el suelo. */
export const cae = (x: number, dy: number): Pose => {
  const k = sv((dy - 24) / 300), a = sube(x, 0), hy = 1000 + dy;
  return { ...a, cadera: v3(x - 10 * k, hy, L(168, 262, k)), hombros: v3(x - 22 * k, hy - 172, L(128, 282, k)), mira: L(90, 96, k), nod: L(24, 18, k), manoD: v3(x + L(56, 142, k), hy - L(434, 372, k), L(N, 190, k)), manoI: v3(x - L(56, 168, k), hy - L(434, 356, k), L(N, 200, k)), dirD: 22 * k, dirI: -24 * k, agD: 0.05, agI: 0.05,
    pieD: v3(x + L(58, 96, k), Math.min(1632, hy + L(318, 236, k)), L(214, 170, k)), pieI: v3(x - L(52, 92, k), Math.min(1632, hy + L(290, 222, k)), L(236, 180, k)), pieGD: -40, pieGI: 40, talonD: 34 * (1 - k), talonI: 34 * (1 - k), rodD: v3(1, -0.2, -0.3), rodI: v3(-1, -0.2, -0.3), codoD: v3(1, 0.4, 0.2), codoI: v3(-1, 0.4, 0.2) };
};
/** En la colchoneta. k 0 = recién caído, en cuclillas · 1 = de pie, mirando arriba. */
export const suelo = (x: number, k: number): Pose => ({ cadera: v3(x - 10, L(1428, 1302, k), L(262, 236, k)), hombros: v3(x - 14, L(1276, 1130, k), L(300, 238, k)), giro: 0, mira: 90, nod: L(4, 26, k), manoD: v3(x + L(176, 104, k), L(1470, 1330, k), 262), manoI: v3(x - L(198, 124, k), L(1470, 1330, k), 262), dirD: L(128, 168, k), dirI: L(-128, -168, k), fija: 1, agD: 0.4, agI: 0.4, pieD: v3(x + 96, 1632, 170), pieI: v3(x - 92, 1632, 180), pieGD: -40, pieGI: 40, rodD: v3(1, -0.3, -0.2), rodI: v3(-1, -0.3, -0.2), codoD: v3(1, 0.1, 0.3), codoI: v3(-1, 0.1, 0.3) });
/** Colgada de la presa tras agarrarla. g = fotogramas reales desde que se cierra la mano (a PALMO px de su punto más alto). */
export const cuelgaDy = (g: number) => { const t = T(PALMO); if (g < t) return -PALMO + G * (t - g) ** 2; const b = g - t, d = COLGADO - -PALMO; return Math.min(COLGADO + 14 * Math.exp(-b / 7) * Math.max(0, Math.sin((b - T(d)) * 0.5)), -PALMO + G * b * b); };
export const vaiven = (g: number) => (g < 0 ? 0 : 84 * Math.sin(g * 0.21) * Math.exp(-g / 34));
