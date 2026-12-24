// E140 · portada: la pregunta, la cinta larga y el que grita. Lo importante cae dentro del recorte 3:4 de la cuadrícula.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Protesta, Titulo } from "./Arranque";
import { AMA } from "./cinta";
import { BIEN, Quien, Vista } from "./comun";
export const PortadaPanic: React.FC = () => <AbsoluteFill>
  <Vista cam={[590, 1040, 0.96]} encima={<Protesta f={3} />}><Quien id="po" p={{ ...BIEN, cabeza: -10, mB: [344, 962] }} cara="alivio" f={4} enMano={{ h: [318, 690], larga: true, abre: 1 }} /></Vista>
  <Titulo t="¿ESTO ES" y={268} tam={128} /><Titulo t="TRAMPA?" y={396} tam={172} col={AMA} /></AbsoluteFill>;
