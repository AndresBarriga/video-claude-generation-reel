// Estados de la mano en cada presa: dónde está la muñeca (dm), cómo gira y dónde apoya cada dedo. `agarra` = bien cogida.
// ap: [x, y, z, libre?, pip mín?, "pega"?] · fijo: ángulos a mano [mcp, pip, dip, abre] (pulgar: [flexión, oposición, mcp, ip]).
type Ap = (number | string)[];
export type Estado = { pos: number[]; rot: number[]; ap?: Record<string, Ap>; fijo?: Record<string, number[]>; brazo?: number[] };
export type Tipo = "cazo" | "regleta" | "pinza" | "agujero" | "mono" | "romo" | "canto" | "pared";
export const COLOR: Record<Tipo, string> = { cazo: "#2F7DE0", regleta: "#F2B01E", pinza: "#E8507F", agujero: "#7A55D6", mono: "#7A55D6", romo: "#167A4E", canto: "#F0642F", pared: "#167A4E" };
const suelta = { index: [12, 28, 16, -4], middle: [16, 30, 18, 0], ring: [18, 32, 18, 3], pinky: [20, 32, 18, 8], thumb: [8, 8, 12, 14] };
export const ESTADOS: Partial<Record<Tipo, Record<string, Estado>>> = {
  cazo: {
    agarra: { pos: [-0.12, -1.2, 1.36], rot: [-14, 0, 0], ap: { index: [-0.36, -0.12, 0.42], middle: [-0.1, -0.15, 0.42], ring: [0.16, -0.14, 0.42], pinky: [0.33, -0.08, 0.45], thumb: [-0.72, -0.05, 0.8] } },
    // E144: solo las yemas en el labio, dedos casi rectos
    yemas: { pos: [-0.1, -1.62, 1.42], rot: [-10, 0, 0], ap: { index: [-0.36, 0.02, 0.8], middle: [-0.1, 0.03, 0.8], ring: [0.16, 0.02, 0.8], pinky: [0.38, -0.02, 0.78] }, fijo: { thumb: [6, 8, 10, 12] } },
    fuera: { pos: [-0.1, -1.5, 2.1], rot: [-4, 0, 0], fijo: suelta },
  },
  regleta: {
    agarra: { pos: [-0.12, -1.12, 0.92], rot: [-6, 0, 0], ap: { index: [-0.34, 0.1, 0.3], middle: [-0.09, 0.1, 0.29], ring: [0.16, 0.1, 0.29], pinky: [0.36, 0.1, 0.31] }, fijo: { thumb: [8, 12, 12, 18] } },
    pulgar: { pos: [-0.12, -0.7, 0.95], rot: [8, 0, 0], ap: { index: [-0.34, 0.1, 0.3, 0, 70], middle: [-0.09, 0.1, 0.29, 0, 70], ring: [0.16, 0.1, 0.29, 0, 60], pinky: [0.36, 0.1, 0.31, 0, 50], thumb: [0, 0, 0, 1, 0, "monta"] } },
    fuera: { pos: [-0.1, -1.5, 1.7], rot: [0, 0, 0], fijo: suelta },
  },
  pinza: {
    agarra: { pos: [0.62, -1.05, 1.2], rot: [-8, 42, -6], ap: { index: [0.36, 0.42, 0.42], middle: [0.36, 0.2, 0.36], ring: [0.36, -0.02, 0.36], pinky: [0.36, -0.24, 0.42], thumb: [-0.36, 0, 0.62] }, brazo: [0.12, -1, 0.2] },
    sinpulgar: { pos: [0.7, -1.2, 1.26], rot: [-6, 38, -8], ap: { index: [0.36, 0.3, 0.42], middle: [0.36, 0.08, 0.36], ring: [0.36, -0.14, 0.36], pinky: [0.36, -0.36, 0.42] }, fijo: { thumb: [-22, 34, 4, 8] }, brazo: [0.12, -1, 0.2] },
    resbala: { pos: [1.0, -2.0, 1.6], rot: [0, 30, -12], fijo: { ...suelta, thumb: [-22, 30, 4, 8] }, brazo: [0.12, -1, 0.2] },
  },
  agujero: {
    agarra: { pos: [-0.12, -1.15, 1.2], rot: [-8, 0, 0], ap: { index: [-0.44, -0.02, 0.9], middle: [-0.1, 0.02, 0.3, 1], ring: [0.12, 0.02, 0.3, 1], pinky: [0.48, -0.1, 0.88], thumb: [-0.75, -0.35, 0.7] } },
    fuera: { pos: [-0.12, -1.55, 1.95], rot: [-4, 0, 0], fijo: { index: [30, 50, 30, -4], middle: [8, 14, 8, 0], ring: [8, 14, 8, 0], pinky: [32, 50, 30, 6], thumb: [10, 10, 12, 14] } },
  },
  // E127: UN solo canto útil; los otros lados caen en rampa hasta la pared (no se puede pinzar). Todo en el marco de la PRESA:
  // la presa y la mano giran juntas con `giro` (0 arriba · −90 lateral · 180 invertido · 90 gastón). `brazo` también va en ese marco.
  canto: {
    agarra: { pos: [-0.1, -1.0, 1.2], rot: [-12, 0, 0], ap: { index: [-0.36, 0.14, 0.32], middle: [-0.1, 0.14, 0.3], ring: [0.16, 0.14, 0.3], pinky: [0.37, 0.14, 0.33], thumb: [-0.66, -0.35, 0.5] } },
    lateral: { pos: [-0.1, -1.0, 1.2], rot: [-12, 0, 0], ap: { index: [-0.36, 0.14, 0.32], middle: [-0.1, 0.14, 0.3], ring: [0.16, 0.14, 0.3], pinky: [0.37, 0.14, 0.33], thumb: [-0.66, -0.35, 0.5] }, brazo: [0.8, -0.7, 0.2] },
    invertido: { pos: [0.0, 1.0, 1.54], rot: [-114, 0, 0], ap: { index: [-0.33, 0.2, 0.4], middle: [-0.09, 0.2, 0.38], ring: [0.15, 0.2, 0.38], pinky: [0.37, 0.2, 0.4] }, fijo: { thumb: [0, 0, 6, 8] }, brazo: [0.1, 1, 0.45] },
    gaston: { pos: [-0.1, -1.0, 1.2], rot: [-12, 0, 0], ap: { index: [-0.36, 0.14, 0.32], middle: [-0.1, 0.14, 0.3], ring: [0.16, 0.14, 0.3], pinky: [0.37, 0.14, 0.33], thumb: [-0.66, -0.35, 0.5] }, brazo: [0.42, -0.85, 0.45] },
    fuera: { pos: [-0.1, -1.6, 2.0], rot: [-4, 0, 0], fijo: suelta },
  },
  // con el ÍNDICE: con el corazón solo parece una peineta
  mono: {
    agarra: { pos: [0.24, -1.5, 1.2], rot: [-10, 0, 4], ap: { index: [0, 0.03, 0.46, 1] }, fijo: { middle: [34, 104, 64, 3], ring: [36, 104, 64, 4], pinky: [38, 104, 64, 7], thumb: [14, 14, 16, 18] } },
    fuera: { pos: [0.26, -1.75, 1.95], rot: [-4, 0, 0], fijo: { index: [10, 14, 8, 0], middle: [22, 96, 60, 0], ring: [24, 98, 60, 3], pinky: [26, 98, 60, 6], thumb: [14, 14, 16, 18] } },
    lejos: { pos: [0.6, -3.2, 2.6], rot: [4, 0, 0], fijo: suelta },
  },
  romo: {
    agarra: { pos: [-0.05, -0.28, 1.54], rot: [-54, 0, 8], ap: { index: [-0.5, 0.36, 0.2, 0, 0, "pega"], middle: [-0.1, 0.38, 0.15, 0, 0, "pega"], ring: [0.3, 0.36, 0.15, 0, 0, "pega"], pinky: [0.68, 0.25, 0.25, 0, 0, "pega"], thumb: [-0.95, -0.1, 0.6] } },
    // como «agarra», con los dedos juntos y el pulgar pegado al índice (Andrés, 23-dic)
    juntos: { pos: [-0.02, -0.28, 1.54], rot: [-54, 0, 4], ap: { index: [-0.21, 0.4, 0.15, 0, 0, "pega"], middle: [-0.05, 0.44, 0.12, 0, 0, "pega"], ring: [0.1, 0.41, 0.13, 0, 0, "pega"], pinky: [0.23, 0.32, 0.18, 0, 0, "pega"], thumb: [-0.46, 0.04, 0.5] } },
    // lo mismo para el romo de roca (más ancho: el anular se metía debajo del corazón)
    juntosRoca: { pos: [-0.02, -0.28, 1.54], rot: [-54, 0, 4], ap: { index: [-0.24, 0.4, 0.15, 0, 0, "pega"], middle: [-0.08, 0.44, 0.12, 0, 0, "pega"], ring: [0.2, 0.41, 0.13, 0, 0, "pega"], pinky: [0.32, 0.32, 0.18, 0, 0, "pega"], thumb: [-0.46, 0.04, 0.5] } },
    garra: { pos: [-0.05, -0.36, 1.44], rot: [-40, 0, 0], ap: { index: [-0.42, 0.35, 0.35], middle: [-0.06, 0.42, 0.3], ring: [0.27, 0.38, 0.3], pinky: [0.56, 0.28, 0.4], thumb: [-0.85, -0.05, 0.75] } },
    // solo aguantan las yemas: dedos tensos y palma en el aire
    despega: { pos: [0.02, -0.42, 1.9], rot: [-24, 0, 0], ap: { index: [-0.42, 0.2, 0.6, 0, 62], middle: [-0.06, 0.28, 0.55, 0, 66], ring: [0.27, 0.22, 0.56, 0, 62], pinky: [0.54, 0.08, 0.6, 0, 50] }, fijo: { thumb: [-14, 6, 6, 10] } },
    escurre: { pos: [0, -0.8, 1.66], rot: [-26, 0, 0], ap: { index: [-0.4, 0.02, 0.78], middle: [-0.05, 0.1, 0.75], ring: [0.26, 0.04, 0.76], pinky: [0.5, -0.08, 0.76], thumb: [-0.7, -0.5, 0.95] } },
    fuera: { pos: [0.12, -1.9, 2.1], rot: [-6, 0, 0], fijo: { index: [35, 55, 30, -4], middle: [35, 55, 30, 0], ring: [35, 55, 30, 3], pinky: [35, 55, 30, 6], thumb: [10, 5, 20, 25] } },
  },
};
