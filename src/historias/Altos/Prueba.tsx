import React from "react";
import { AbsoluteFill } from "remotion";
import { Escenario, FRENTE, GIRADA } from "./Pared3";
import { Cuerpo3, mezcla } from "./Cuerpo3";
const V: [number, number][] = [[0, 0], [45, 0], [90, 0], [90, 0.5], [90, 1], [0, 0], [0, 0.5], [0, 1], [30, 1], [60, 1]];
export const PruebaGiro: React.FC = () => <AbsoluteFill style={{ background: "#111", flexDirection: "row", flexWrap: "wrap" }}>{V.map(([az, t], i) => <svg key={i} width={540} height={960} viewBox="160 760 560 996" style={{ outline: "3px solid #111" }}><Escenario az={az}><Cuerpo3 q="ella" az={az} g={t === 1 ? "alivio" : "esfuerzo"} p={mezcla(FRENTE, GIRADA, t)} /></Escenario></svg>)}</AbsoluteFill>;
