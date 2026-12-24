// E138 · los dos seguros en primer plano, con la cuerda pasando por dentro del mosquetón. Mismo tamaño real en los dos (80 px = 1 cm).
import React from "react";
import { Cabo, Pieza, type V } from "./Cabo";
/** `g` = grados que baila el clavo en la grieta. */
export const ClavoG: React.FC<{ g?: number }> = ({ g = 0 }) => (<g transform={`translate(-190 -290) rotate(${g})`}><Pieza n="clavo" s={0.8} /><Cabo w={46} p={[[520, -900], [440 - g * 6, -260], [330 - g * 4, 330], [262, 640], [214, 880], [196 + g * 5, 1100], [250 + g * 6, 1700]] as V[]} /><Pieza n="clavo" s={0.8} frente /></g>);
export const ChapaG: React.FC = () => (<g transform="translate(-130 -330)"><Cabo w={46} moderna p={[[620, -900], [560, -100], [500, 700], [400, 1500], [330, 2000]] as V[]} /><Pieza n="chapa" s={0.8} /></g>);
