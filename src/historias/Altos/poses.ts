// E131 · presas y posturas del paso del palmo (medidas de la pared, no de pantalla).
import type { Pose } from "./esqueleto";
export const HOLD = { x: 560, y: 912, n: 80 }, HI = { x: 380, y: 1080 }, HD = { x: 520, y: 1248 }, PD = { x: 566, y: 1592 }, PI = { x: 436, y: 1536 };
const NM = 82; // nudillos, por fuera del canto
/** De frente, cadera lejos: con el brazo a tope le falta un palmo. */
export const FRENTE: Pose = { cadera: { x: 500, y: 1366, n: 215 }, hombros: { x: 502, y: 1238, n: 166 }, giro: 0, mira: 90, nod: 22, manoD: { x: 558, y: 905, n: NM }, manoI: { x: HI.x, y: HI.y + 4, n: NM }, pieD: { x: PD.x, y: 1572, n: 52 }, pieI: { x: PI.x, y: 1516, n: 52 }, pieGD: -38, pieGI: 38, talonD: 0, talonI: 0, agD: 0, agI: 1, alza: 6, rodD: { x: 1, y: -0.2, n: -0.7 }, rodI: { x: -1, y: -0.2, n: 0.1 }, codoI: { x: -0.7, y: 1, n: 0.55 } };
/** Cadera derecha a la pared, pie derecho de canto, de puntillas. */
export const GIRADA: Pose = { cadera: { x: 536, y: 1277, n: 66 }, hombros: { x: 564, y: 1135, n: 62 }, giro: 80, mira: 90, nod: 26, manoD: { x: 560, y: HOLD.y + 5, n: NM }, manoI: { x: HI.x, y: HI.y + 4, n: NM }, pieD: { x: PD.x, y: 1572, n: 44 }, pieI: { x: PI.x, y: 1516, n: 52 }, pieGD: 84, pieGI: 40, talonD: 15, talonI: 15, agD: 1, agI: 1, alza: 20, rodD: { x: -1, y: -0.2, n: 0.35 }, rodI: { x: -1, y: -0.3, n: 0.5 }, codoI: { x: -1, y: 1, n: 0.15 } };

/** Él, de pie en la colchoneta (1,90): mano izquierda en la presa sin estirarse, la otra en la cadera. */
export const SUELO_TOCA: Pose = { cadera: { x: 800, y: 1296, n: 130 }, hombros: { x: 786, y: 1125, n: 122 }, giro: 0, mira: -90, nod: 0, manoI: { x: 612, y: HOLD.y + 5, n: NM }, manoD: { x: 872, y: 1252, n: 140 }, dirD: -112, agD: 1, agI: 1, pieD: { x: 862, y: 1632, n: 120 }, pieI: { x: 746, y: 1632, n: 120 }, codoD: { x: 1, y: 0.1, n: 0.3 }, codoI: { x: 0.2, y: 1, n: 0.4 } };
/** De pie, manos en la cadera, mirando. */
export const SUELO_MIRA: Pose = { ...SUELO_TOCA, manoI: { x: 742, y: 1392, n: 150 }, dirI: 176, agI: 0.5, codoI: { x: -1, y: 0.2, n: 0.4 }, hombros: { x: 800, y: 1125, n: 126 } };

/* ---- el segundo paso: subir el pie hasta la amarilla. Todo relativo a x = centro del carril ---- */
export const ALTO = { mano: 636, pie: { dx: 178, y: 1000 }, base: 1296, sig: { dx: -96, y: 452 } };
const v3 = (x: number, y: number, n: number) => ({ x, y, n });
/** Colgados de la misma presa, pies en las de abajo. */
export const cuelga = (x: number, q: "el" | "ella"): Pose => q === "el"
  ? { cadera: v3(x, 1050, 150), hombros: v3(x, 880, 128), giro: 0, mira: 90, nod: -8, manoD: v3(x + 34, ALTO.mano + 5, NM), manoI: v3(x - 34, ALTO.mano + 5, NM), pieD: v3(x + 66, ALTO.base - 20, 52), pieI: v3(x - 66, ALTO.base - 20, 52), codoD: v3(1, 0.8, 0.4), codoI: v3(-1, 0.8, 0.4) }
  : { cadera: v3(x, 990, 128), hombros: v3(x, 848, 116), giro: 0, mira: 90, nod: -8, manoD: v3(x + 34, ALTO.mano + 5, NM), manoI: v3(x - 34, ALTO.mano + 5, NM), pieD: v3(x + 66, ALTO.base - 20, 52), pieI: v3(x - 66, ALTO.base - 20, 52), codoD: v3(1, 0.8, 0.4), codoI: v3(-1, 0.8, 0.4) };
/** El pie derecho en la amarilla. Él tiene que plegar toda la pierna y el culo se le va fuera; ella casi no. */
export const pieAlto = (x: number, q: "el" | "ella"): Pose => q === "el"
  ? { ...cuelga(x, q), cadera: v3(x - 48, 1050, 196), hombros: v3(x - 30, 884, 148), pieD: v3(x + ALTO.pie.dx - 4, ALTO.pie.y - 20, 52), pieGD: -50, rodD: v3(-0.1, -1, 0.25), pieI: v3(x - 66, ALTO.base - 20, 52) }
  : { ...cuelga(x, q), cadera: v3(x + 4, 982, 134), hombros: v3(x + 2, 844, 114), pieD: v3(x + ALTO.pie.dx - 8, ALTO.pie.y - 20, 52), pieGD: -50, rodD: v3(0.1, -1, 0.3), pieI: v3(x - 66, ALTO.base - 20, 52) };
/** Ella se pone de pie sobre ese pie y coge la siguiente. */
export const dePie = (x: number): Pose => ({ ...cuelga(x, "ella"), cadera: v3(x + 86, 760, 92), hombros: v3(x + 46, 622, 92), nod: 14, manoD: v3(x + 40, ALTO.mano + 5, NM), manoI: v3(x + ALTO.sig.dx, ALTO.sig.y + 5, NM), pieD: v3(x + ALTO.pie.dx - 8, ALTO.pie.y - 20, 52), pieGD: -30, rodD: v3(1, -0.1, 0.3), pieI: v3(x - 20, 1010, 74), pieGI: 60, rodI: v3(-1, 0, 0.4), codoD: v3(1, 0.4, 0.6), alzaI: 10 });
/** Cayendo de espaldas, y sentado en la colchoneta. */
export const cayendo = (x: number, y: number): Pose => ({ cadera: v3(x - 40, y, 260), hombros: v3(x - 78, y - 160, 300), giro: 0, mira: 100, nod: -14, manoD: v3(x + 74, y - 350, 180), manoI: v3(x - 210, y - 330, 190), dirD: 26, dirI: -30, agD: 0, agI: 0, pieD: v3(x + 122, Math.min(1632, y + 118), 120), pieI: v3(x - 50, Math.min(1632, y + 232), 120), pieGD: -60, pieGI: 40, rodD: v3(1, -0.7, 0), rodI: v3(-1, -0.4, 0), codoD: v3(1, 0.4, 0), codoI: v3(-1, 0.4, 0) });
export const sentado = (x: number): Pose => ({ cadera: v3(x, 1604, 300), hombros: v3(x - 4, 1438, 330), giro: 0, mira: 82, nod: 20, manoD: v3(x + 158, 1628, 366), manoI: v3(x - 166, 1628, 366), dirD: 112, dirI: -112, fija: 1, agD: 0.15, agI: 0.15, pieD: v3(x + 206, 1632, 150), pieI: v3(x - 210, 1632, 150), pieGD: -62, pieGI: 62, rodD: v3(0.15, -1, 0), rodI: v3(-0.15, -1, 0), codoD: v3(1, 0, 0.6), codoI: v3(-1, 0, 0.6) });
/** De frente a cámara, de pie. */
export const deFrente = (x: number, q: "el" | "ella", mira: number): Pose => { const k = q === "el" ? 1 : 0.83, y = (d: number) => 1632 - d * k; return { cadera: v3(x, y(336), 120), hombros: v3(x, y(508), 120), giro: 180, mira, nod: 0, manoD: v3(x - 72 * k, y(384), 140), manoI: v3(x + 72 * k, y(384), 140), dirD: 112, dirI: -112, agD: 1, agI: 1, pieD: v3(x - 44 * k, 1632, 130), pieI: v3(x + 44 * k, 1632, 130), pieGD: 140, pieGI: -140, codoD: v3(-1, 0.1, 0.2), codoI: v3(1, 0.1, 0.2) }; };
