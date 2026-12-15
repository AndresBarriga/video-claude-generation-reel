// E59 «La segunda chapa». Usa el KIT de cuerda (src/piezas/kit): aquí solo quedan el reparto, la geometría de ESTA vía y sus poses.
// Escala real: 170 px = 1 m. 1.ª chapa (mosquetón) a 3 m, 2.ª a 4,5 m. Chapando por encima de la cabeza la cadera está 1,1 m más abajo:
// la caída mide lo mismo (2 × distancia entre chapas = 3 m) pero empieza más abajo → los pies llegan al suelo.
import { crearVia, REPARTO, POSE, conMano, mix, pChapa, caeSuelo as caeSueloKit, caeCuerda as caeCuerdaKit, kSuelo as kSueloKit, kTensa as kTensaKit, type Angulos, type Cara } from "../../piezas/kit";
export { C, Etiqueta, Svg, clamp, golpe, type P, PC, G, PM, nudo, hombro, mano, cabeza, boca, ikBrazo, conMano, mix, suave, resbala, pNudo } from "../../piezas/kit";
export type { Angulos, Cara };

export const FANTASMA = REPARTO.fantasma;
/** Reparto y decorado; una variante (otra versión del vídeo) los cambia con setVariante() desde index.tsx. */
export let ELLA = REPARTO.ella, EL = REPARTO.el;
export let CALIDO = 0;
/** Versión de exterior (roca al atardecer) en vez de la cueva; color de las cintas; acento de subtítulos; viñeta cálida. */
export let TARDE = false, CINTA: string | undefined = undefined, ACENTO: string | undefined = undefined, LUZ = false;
type Variante = { ella?: Partial<typeof REPARTO.ella>; el?: Partial<typeof REPARTO.el>; calido?: number; tarde?: boolean; cinta?: string; acento?: string; luz?: boolean; hook?: { dx: number; z: number; zFin: number } };
export const VARIANTES: Record<string, Variante> = {
  // E59R (reel de prueba, 8-dic): otra ropa y atardecer más cálido; mismo guion, escenas y arranque
  E59R: { ella: { chaqueta: "#4F8A5B", chaquetaSombra: "#36643F", casco: "#E9E4D8" }, el: { chaqueta: "#6A5A9A", chaquetaSombra: "#4B3F70", gorro: "#D9B44A" }, calido: 1 },
  // E59S (3.ª versión, reel de prueba, 11-dic): roca exterior al atardecer, otro reparto, cintas moradas, gancho más abierto que se acerca
  E59S: { ella: { chaqueta: "#2F4E8C", chaquetaSombra: "#203763", casco: "#F08A3C", peinado: "trenzas" }, el: { chaqueta: "#C99A2E", chaquetaSombra: "#99741F", gorro: "#D8533F" },
    tarde: true, cinta: "#7A5AB8", acento: "#FFD27A", luz: true, hook: { dx: -50, z: 1.55, zFin: 1.95 } },
};
export function setVariante(id: string) {
  const v = VARIANTES[id] ?? {};
  ELLA = { ...REPARTO.ella, ...v.ella }; EL = { ...REPARTO.el, ...v.el }; CALIDO = v.calido ?? 0;
  TARDE = !!v.tarde; CINTA = v.cinta; ACENTO = v.acento; LUZ = !!v.luz;
  HOOK = v.hook ? { cx: HOOK0.cx + v.hook.dx, cy: HOOK0.cy, z: v.hook.z } : HOOK0; HOOK_ZFIN = v.hook ? v.hook.zFin : HOOK0.z + 0.1;
}

/* ---- geometría de esta vía ---- */
export const VIA = crearVia({ chapas: [2086, 1831, 1531, 1231, 931], presas: [1700, 1765, 1850, 1930, 2010, 2105, 2190, 2280, 2370, 2460] });
export const { xF, suelo: SUELO, pie: PIE, chapas: HY, mos, hipX } = VIA;
export const B1 = mos(0), B2 = mos(1);
export const ALTO = VIA.cadera(2070); // chapando por encima de la cabeza
export const CINT = VIA.cadera(1885); // con la chapa en la cintura
export const LEJOS = 400, CERCA = 735; // cadera de quien asegura
const HOOK0 = { cx: ALTO.x + 62, cy: 2000, z: 1.75 };
/** Encuadre del gancho (fotograma 0 y bucle final) y zoom al que llega justo antes de caer. */
export let HOOK = HOOK0, HOOK_ZFIN = HOOK0.z + 0.1;

/* ---- poses ---- */
export const AG = POSE.agarreMira, CAE = POSE.cae, ANG_COLGADO = POSE.colgado;
/** Chapando por encima de la cabeza: la mano (con la cuerda) junto al mosquetón de la 2.ª. `j` = temblor. */
export const pAlto = (j = 0) => pChapa(ALTO, B2, 1, j);
/** Chapando con la chapa a la cintura. */
export const pCint = (t = 1) => mix(conMano({ ...AG, cabeza: -6 }, 22, -18, false), conMano({ ...AG, cabeza: -6 }, B2.x - 14 - CINT.x, B2.y + 2 - CINT.y, false), t);

/* ---- caídas ---- */
export const D_CAIDA = 510; // 3 m
export const kSuelo = (y0: number) => kSueloKit(VIA, y0);
export const kTensa = (dy = 0) => kTensaKit(D_CAIDA, dy);
export const caeSuelo = (k: number, p0: { x: number; y: number }, a0: Angulos, xFin: number) => caeSueloKit(VIA, k, p0, a0, xFin);
export const caeCuerda = (k: number, p0: { x: number; y: number }, a0: Angulos, dy = 0) => caeCuerdaKit(k, p0, a0, { d: D_CAIDA, ancla: B1, dy });
