// E140 «¿Esto es trampa?» · Hoja de los 3 arranques (puerta 1). Solo para elegir.
import React from "react";
import { Hoja } from "../Etiqueta/Arranques";
import { FILAS } from "./planos";
export const HojaPanic: React.FC<{ solo?: number }> = ({ solo }) => <Hoja filas={FILAS} solo={solo} />;
