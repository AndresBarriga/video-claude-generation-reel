// E139 · poses de la mano en el canto (formato de piezas/mano3d/estados.ts). La mano es la DERECHA: alianza en el anular.
// `ancla`: en vez de `pos`, el punto del mundo donde queda el centro del anillo. El reborde del canto pasa por (x, 0,13, 0,86) y la muesca está en x = 0,1.
export type PoseMano = { pos?: number[]; ancla?: number[]; sube?: number; rot: number[]; ap?: Record<string, (number | string)[]>; fijo?: Record<string, number[]>; brazo?: number[]; saca?: boolean };
export const MANOS: Record<string, PoseMano> = {
  // bien cogida: el anular entra por la muesca y el anillo se ve entero
  agarra: { pos: [-0.16, -1.12, 1.5], rot: [-19, 0, 0], ap: { index: [-0.42, -0.02, 0.5], middle: [-0.16, -0.04, 0.5], ring: [0.1, -0.08, 0.5], pinky: [0.35, 0.0, 0.54], thumb: [-0.76, -0.08, 0.8] } },
  // se abre: solo aguantan las yemas
  abre: { pos: [-0.14, -1.2, 1.66], rot: [-24, 0, -2], ap: { index: [-0.42, 0.12, 0.84], middle: [-0.16, 0.13, 0.86], ring: [0.1, 0.05, 0.84], pinky: [0.35, 0.1, 0.84] }, fijo: { thumb: [-14, 6, 6, 10] } },
  // el dedo, en la muesca; el anillo, justo detrás del reborde, no pasa; los demás ya no agarran. Los CINCO dedos siempre a la vista: si el meñique se hunde en la presa, parece amputado
  engancha: { ancla: [0.1, 0.1, 0.7], sube: 0.05, rot: [-58, 0, 0], fijo: { index: [-12, 40, 24, -8], middle: [-9, 30, 18, -4], ring: [10, 14, 8, 0], pinky: [-22, 34, 20, 19], thumb: [-14, 8, 6, 10] }, brazo: [0.05, -1, 0.5] },
  // va hacia el canto, abierta
  llega: { pos: [-0.35, -1.75, 2.3], rot: [-10, 8, 4], fijo: { index: [10, 22, 12, -7], middle: [8, 20, 12, -2], ring: [8, 22, 12, 4], pinky: [10, 26, 14, 11], thumb: [-6, 8, 8, 10] } },
  // el anillo se ha roto: la mano sale entera
  libre: { pos: [0.02, -1.45, 2.0], rot: [-16, -6, 8], fijo: { index: [4, 22, 12, -7], middle: [2, 18, 12, -2], ring: [4, 20, 12, 4], pinky: [4, 24, 14, 11], thumb: [-12, 8, 6, 10] } },
  // colgando hacia abajo, como en el ensayo de 1999: el brazo viene de arriba y se tira del anillo hacia la punta
  abajo: { ancla: [0, 0, 1.4], sube: 0.03, rot: [4, 0, 180], fijo: { index: [14, 30, 18, -8], middle: [10, 22, 14, -4], ring: [2, 6, 4, 0], pinky: [14, 34, 18, 12], thumb: [4, 8, 10, 12] }, brazo: [0.04, 1, 0.06] },
  // «llega» con los dedos bien separados: comprobar que está entera
  abierta: { pos: [-0.35, -1.72, 2.32], rot: [-8, 8, 2], fijo: { index: [-2, 12, 8, -13], middle: [-2, 10, 8, -4], ring: [-2, 12, 8, 7], pinky: [-2, 14, 10, 17], thumb: [-14, 8, 6, 8] } },
};
