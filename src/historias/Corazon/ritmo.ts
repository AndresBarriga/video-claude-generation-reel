// E118 · el pulso del vídeo: momentos de cada latido y tensión 0–1. La misma receta genera el audio
// (videos/escalada/E118/sonido/generar.py): si cambias algo aquí, cámbialo allí y vuelve a generar.
import type { Datos } from "../../tipos";

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-zñ0-9]/g, "");
export type Ritmo = { latidos: number[]; calma: number[]; tb: number; tsol: number; tc: number; fin: number; tension: (t: number) => number; lento: (t: number) => boolean };

/** tb = «entrena» (respiro) · tsol = empiezan los trucos · tc = cierre · fin = último fotograma (cae en latido, como el 0). */
export const ritmo = (d: Datos, fps: number, total: number): Ritmo => {
  const w = d.palabras.find((p) => norm(p.w) === "entrena");
  const tb = w ? w.start : d.duracion * 0.6;
  const esc = (v: string) => d.escenas.find((e) => e.visual === v)?.inicio ?? d.duracion;
  const tsol = esc("trucos"), tc = esc("cierre"), fin = (total - 1) / fps;
  const lat: number[] = [-2.25, -1.5, -0.75]; // latidos «de antes» a 80 ppm: el F0 ya trae su línea de pulso, igual que el final
  // A: 72 → 138 ppm acelerando (0 … tb)
  for (let t = 0; t < tb - 0.15; ) { lat.push(t); const bpm = 72 + 66 * Math.pow(t / tb, 1.5); t += 60 / bpm; }
  // C: calma 62 ppm desde tb + 1,2 s hasta el cierre
  for (let t = tb + 1.2; t < tc - 0.2; t += 60 / 62) lat.push(t);
  // D: cierre a 80 ppm contado hacia atrás desde el último fotograma
  const D: number[] = [];
  for (let t = fin; t > tc; t -= 60 / 80) D.push(t);
  lat.push(...D.reverse());
  const tension = (t: number) => {
    if (t < tb) return 0.18 + 0.82 * Math.pow(t / tb, 1.3);
    if (t < tc) return Math.max(0, 1 - (t - tb) / 0.25) * 0.9;
    return 0.18 * Math.min(1, (t - tc) / Math.max(0.5, fin - tc));
  };
  const P = fin / Math.max(1, Math.round(fin / 1.05)), calma: number[] = [];
  for (let k = -3; k * P < fin + 1; k++) calma.push(k * P); // línea verde: 57 ppm, cae en latido en el 0 y en el final
  return { latidos: lat, calma, tb, tsol, tc, fin, tension, lento: (t) => t >= tb && t < tc };
};

/** Pulso 0–1 del corazón en t: golpe («lub») en el latido y otro menor («dub») 0,26 s después. */
export const pulso = (r: Ritmo, t: number) => {
  let v = 0;
  for (const b of r.latidos) {
    const a = t - b;
    if (a < -0.05) break;
    if (a >= 0 && a < 0.5) v = Math.max(v, Math.exp(-a * 9), 0.6 * Math.exp(-Math.max(0, a - 0.26) * 12) * (a > 0.26 ? 1 : 0));
  }
  return v;
};
