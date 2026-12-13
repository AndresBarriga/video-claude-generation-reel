// E108 · «rayos X» de perfil: el músculo que trabaja en rojo, latiendo, encima del atleta de perfil (mismo esqueleto que Escalador).
import React from "react";
import type { Angulos } from "../../piezas/kit";
import { COL, S } from "./comun";

type Pt = { x: number; y: number };
export type Zona = "brazo" | "antebrazo" | "pecho" | "espalda" | "abdomen" | "muslo";
const rad = (g: number) => (g * Math.PI) / 180;
const ext = (p: Pt, a: number, L: number): Pt => ({ x: p.x + Math.sin(rad(a)) * L, y: p.y + Math.cos(rad(a)) * L });

/** Articulaciones en el mundo (cadera p, giro rot, escala s). */
export const juntas = (p: Pt, a: Angulos, rot = 0, s = S) => {
  const c = Math.cos(rad(rot)), si = Math.sin(rad(rot)), w = (q: Pt) => ({ x: p.x + s * (q.x * c - q.y * si), y: p.y + s * (q.x * si + q.y * c) });
  const o = { x: 0, y: 0 }, hom = ext(o, 180 - a.torso, 88), codo = ext(hom, a.brazoA[0], 52), mano = ext(codo, a.brazoA[1], 50);
  const rod = ext(o, a.piernaA[0], 66), medio = ext(o, 180 - a.torso, 44), pecho = ext(o, 180 - a.torso, 72);
  return { hom: w(hom), codo: w(codo), mano: w(mano), rod: w(rod), cad: w(o), medio: w(medio), pecho: w(pecho) };
};

export const Rayos: React.FC<{ p: Pt; a: Angulos; rot?: number; zonas: Zona[]; f: number; s?: number }> = ({ p, a, rot = 0, zonas, f, s = S }) => {
  const j = juntas(p, a, rot, s), o = 0.4 + 0.3 * (0.5 + 0.5 * Math.sin(f * 0.32));
  const cap = (a1: Pt, b1: Pt, w: number, k: string) => <path key={k} d={`M${a1.x} ${a1.y} L${b1.x} ${b1.y}`} stroke={COL.rojo} strokeWidth={w * s} strokeLinecap="round" />;
  return (
    <g opacity={o}>
      {zonas.includes("brazo") && cap(j.hom, j.codo, 20, "b")}
      {zonas.includes("antebrazo") && cap(j.codo, j.mano, 18, "a")}
      {zonas.includes("pecho") && cap(j.pecho, j.hom, 34, "p")}
      {zonas.includes("espalda") && cap(j.cad, j.pecho, 30, "e")}
      {zonas.includes("abdomen") && cap(j.cad, j.medio, 34, "ab")}
      {zonas.includes("muslo") && cap(j.cad, j.rod, 24, "m")}
    </g>
  );
};
