// Portada de «Empezó después que tú»: todo lo importante cae dentro del recorte 3:4 (y 240–1680).
import React from "react";
import { AbsoluteFill } from "remotion";
import { AM, Cam3, T, Titulo } from "../Altos/piezas";
import { Dos } from "./Inicio";
import { Rotulo } from "./comun";
export const PortadaAdelanta: React.FC = () => <AbsoluteFill><Cam3 x={690} y={1070} z={1.24}><Dos t={1} f={0} /></Cam3><Titulo tam={128} y={275} l={[{ t: "EMPEZÓ", k: 1 }, { t: "DESPUÉS", k: 1 }, { t: "QUE TÚ", k: 1, c: AM }]} /><Rotulo t="¿QUÉ HACE ELLA?" k={1} y={1545} f={AM} c={T} tam={62} /></AbsoluteFill>;
