// Hoja para aprobar: el romo con la mano actual (dedos abiertos) y con los dedos juntos. No se usa en el vídeo.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Mano3D, type Cam } from "../../piezas/mano3d/Mano3D";
import { fuenteTitulo } from "../../tema";
import { CAM_LAZO } from "./comun";
const ROCA: Cam = { pos: [1.4, 5.0, 10.3], mira: [-0.1, 0.5, 0.6] };
const F = [["agarra", false, "AHORA · abiertos"], ["juntos", false, "NUEVA · juntos"], ["agarra", true, "AHORA · abiertos"], ["juntosRoca", true, "NUEVA · juntos"]] as const;
export const HojaRomo: React.FC = () => <AbsoluteFill style={{ background: "#141B26" }}>{F.map(([e, roca, t], i) => <div key={i} style={{ position: "absolute", left: (i % 2) * 812, top: Math.floor(i / 2) * 932, width: 800, height: 920, overflow: "hidden" }}><div style={{ position: "absolute", left: -140, top: -380, width: 1080, height: 1920 }}><Mano3D tipo="romo" roca={roca} de={e} a={e} t={0} cam={roca ? ROCA : CAM_LAZO} /></div><div style={{ position: "absolute", left: 24, top: 20, padding: "6px 22px", borderRadius: 16, background: "#141B26", color: i % 2 ? "#FFC83D" : "#fff", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 46 }}>{t}</div></div>)}</AbsoluteFill>;
