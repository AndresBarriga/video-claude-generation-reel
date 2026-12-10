// Tema visual de la familia «Cinta» (E64 v1c, E64 v4 y sus versiones). BASE = el original, que no cambia.
// Una versión nueva (p. ej. E64R, reel de prueba) llama a setTema() desde su index: cambia material, decorado, reparto y cámaras
// sin duplicar las escenas. Cada index llama a setTema() al empezar, así el original siempre se dibuja con BASE.
import { REPARTO } from "../../piezas/kit";

export type Tema = {
  /** false = dibujo original; true = piezas de Variante.tsx (chapa corazón, mosquetones anodizados, pared gris, sombras) */
  v2: boolean;
  cinta: string; goma: string; tu: typeof REPARTO.tu; ase: typeof REPARTO.ase;
  /** cámaras y tiempos por escena (los valores BASE son los del original) */
  cam: {
    giroZoom: [number, number]; balanceo: [number, number, number]; // amplitud, frecuencia, caída de la cinta vacía tras «¡FUERA!»
    backZoom: [number, number, number, number]; backDx: number; backGiro: number;
    caidaZoom: [number, number, number, number]; caidaCx: number; medidorX: number;
    reglaDeriva: [number, number]; reglaEscala: number; reglaMuelle: { damping: number; stiffness: number }; cortePuerta: number;
    gomaZ: number; gomaAdelanto: number;
    ctaZ: [number, number]; ctaCx: number; lupa: { x: number; y: number; r: number }; bucle: number;
    repasoDesde: 1 | -1; fondoInfo?: string; reencuadreSobrePlano: boolean;
    /** gancho: fracción de la bajada ya hecha en el fotograma 0, zoom (acercamiento) y titular grande opcional */
    ganchoTension: number; ganchoZoom: [number, number]; ganchoCy: number; titular?: [string, string];
  };
};

export const BASE: Tema = {
  v2: false, cinta: "#D4533F", goma: "#15181E", tu: REPARTO.tu, ase: REPARTO.ase,
  cam: {
    giroZoom: [1.45, 1.7], balanceo: [16, 0.45, 26],
    backZoom: [1.35, 1.5, 1.45, 1.65], backDx: 0, backGiro: 26,
    caidaZoom: [1.3, 1.45, 0.75, 0.62], caidaCx: 540, medidorX: 965,
    reglaDeriva: [50, -20], reglaEscala: 1, reglaMuelle: { damping: 9, stiffness: 160 }, cortePuerta: 0,
    gomaZ: 0.98, gomaAdelanto: 0,
    ctaZ: [1.5, 0.002], ctaCx: 520, lupa: { x: 300, y: 1000, r: 240 }, bucle: 6,
    repasoDesde: 1, reencuadreSobrePlano: false,
    ganchoTension: 0, ganchoZoom: [1.35, 1.7], ganchoCy: 1240,
  },
};

/** E64R (reel de prueba, 10-dic): misma información y tiempos; otro material, decorado de tarde, otra ropa y cámaras algo distintas. */
export const R: Tema = {
  v2: true, cinta: "#3568C0", goma: "#23272F",
  tu: { ...REPARTO.tu, chaqueta: "#C98A2B", chaquetaSombra: "#99661A", casco: "#D8533F", pantalon: "#3A3A44" },
  ase: { ...REPARTO.ase, chaqueta: "#3E7A5C", chaquetaSombra: "#2A5842", gorro: "#E8E2D4" },
  cam: {
    giroZoom: [1.55, 1.78], balanceo: [20, 0.38, 34],
    backZoom: [1.3, 1.56, 1.4, 1.72], backDx: -40, backGiro: 31,
    caidaZoom: [1.22, 1.38, 0.82, 0.68], caidaCx: 600, medidorX: 115,
    reglaDeriva: [-30, 40], reglaEscala: 1.05, reglaMuelle: { damping: 12, stiffness: 140 }, cortePuerta: -4,
    gomaZ: 1.05, gomaAdelanto: -3,
    ctaZ: [1.42, 0.003], ctaCx: 570, lupa: { x: 320, y: 980, r: 250 }, bucle: 8,
    repasoDesde: -1, fondoInfo: "#3B2D5E", reencuadreSobrePlano: true,
    ganchoTension: 0.5, ganchoZoom: [1.25, 1.9], ganchoCy: 1420, titular: ["CHAPADA…", "Y SE SALE"],
  },
};

export let T: Tema = BASE;
export const setTema = (t: Tema) => { T = t; };
