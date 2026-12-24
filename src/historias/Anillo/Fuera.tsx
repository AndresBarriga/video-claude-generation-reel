// E139 «El anillo» · fuera
import React from "react";
import { useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { Bolsillo } from "./Bolsillo";
export const Fuera: React.FC<P> = ({ pal, d }) => { const f = useCurrentFrame(); return <Bolsillo f={f} d={d} cae={(pal("Fuera") ?? 0) + 9} />; };
