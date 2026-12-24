// E140 «¿Esto es trampa?» v2 · Hoja del arranque C rehecho (puerta 1): ocho planos grandes. Solo para elegir.
import React from "react";
import { AbsoluteFill } from "remotion";
import { fuenteTitulo } from "../../tema";
import { Cuadro } from "../Etiqueta/Arranques";
import { Paisaje } from "../Etiqueta/Paisaje";
import { PLANOS, SEG } from "./planos";
import { ABAJO, ALTO, CERCA, Y } from "./pov";
export const HojaPanic: React.FC<{ solo?: number }> = ({ solo }) => solo !== undefined ? <Cuadro f={PLANOS[solo]} /> : (
  <AbsoluteFill style={{ background: "#141B26" }}>{PLANOS.map((f, i) => <div key={i} style={{ position: "absolute", left: 24 + (i % 4) * 640, top: 24 + Math.floor(i / 4) * 1130, width: 616, height: 1096, overflow: "hidden", borderRadius: 20 }}><div style={{ transform: "scale(.5704)", transformOrigin: "0 0" }}><Cuadro f={f} /></div><div style={{ position: "absolute", left: 14, top: 14, background: "#141B26", color: "#fff", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 38, padding: "4px 18px", borderRadius: 12 }}>{SEG[i]} s</div></div>)}</AbsoluteFill>
);
/** Fondos 3D pintados una sola vez: se guardan en public/fotos/panic-*.jpg para que el vídeo no los repinte en cada fotograma. */
export const FondoPanic: React.FC<{ n?: "chapa" | "abajo" | "macro" }> = ({ n = "chapa" }) => <AbsoluteFill>{n === "macro" ? <Paisaje cam={{ pos: [2.2, Y + 0.2, 2.6], mira: [0.2, Y, 0], f: 1200 }} sitio={{ ...ALTO, arista: 9 }} blur={12} /> : <Paisaje cam={n === "chapa" ? CERCA : ABAJO} sitio={ALTO} />}</AbsoluteFill>;
