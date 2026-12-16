// 1 · Pantalla partida «68 AÑOS». Primero se mueve solo el que escala (el salón, gris y quieto); en «El otro…» se invierte:
// la pared se apaga y el del salón empuja contra el sofá. 2 · No se levanta sin apoyarse · «¿Y tú, cuál vas a ser?».
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Partida, Etiqueta, Chip, golpe, type P, Salon, Viejo, Nieto, Pared, tramo } from "./comun";

const Apagado: React.FC<{ on: number; children: React.ReactNode }> = ({ on, children }) => (
  <AbsoluteFill style={{ filter: `grayscale(${1 - on}) brightness(${0.45 + 0.55 * on})` }}>{children}</AbsoluteFill>
);
/** F0 y su eco al final del vídeo: el escalador en marcha, el salón apagado. */
export const PartidaF0: React.FC<{ f: number; luzIzq?: number; fase?: number; tNieto?: number; tPared?: number; octavo?: number }> = ({ f, luzIzq = 0, fase = 1.5, tNieto = 0, tPared, octavo = -1 }) => {
  const tp = tPared ?? 0.3 + f * 0.006;
  return (
    <AbsoluteFill>
      <Partida sellos={false} rotulos={["68 AÑOS", "68 AÑOS"]} top={300}
        izq={<Apagado on={Math.min(1, luzIzq)}><Salon><Nieto t={tNieto} /><Viejo fase={fase} cara={luzIzq > 0.5 ? "esfuerzo" : "normal"} tiembla={luzIzq > 0.5 ? Math.sin(f * 2.1) * 4 : 0} /></Salon></Apagado>}
        der={<Apagado on={luzIzq >= 2 ? 1 : 1 - luzIzq * 0.85}><Pared t={tp} z={1.3} /></Apagado>} />
      {octavo >= 0 && <div style={{ position: "absolute", left: 540, width: 540, top: 1180, display: "flex", justifyContent: "center", transform: `scale(${Math.min(1, octavo / 6) * (1 + 0.15 * Math.max(0, 1 - octavo / 8))})` }}>
        <div style={{ background: "#2FB36B", color: "#fff", fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 96, padding: "4px 34px 12px", borderRadius: 30, border: "8px solid #050B14" }}>8a</div>
      </div>}
    </AbsoluteFill>
  );
};

export const PPartida: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fO = pal("octavo.") ?? Math.round(d * 0.7), fE = fO + 18;
  const luz = tramo(f, fE - 4, fE + 4), tp = 0.3 + Math.min(f, fE) * 0.006;
  return <PartidaF0 f={f} luzIzq={luz} fase={1.5 + 1.2 * tramo(f, fE, d)} tNieto={tramo(f, fE, d + 30)} tPared={tp} octavo={f >= fO ? f - fO : -1} />;
};

export const PSuelo: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fA = pal("apoyarse.") ?? Math.round(d * 0.3), fS = pal("ser?") ?? Math.round(d * 0.6);
  // empuja, se queda a medias, se rinde y vuelve a intentarlo
  const fase = f < fA + 10 ? 2.7 + 0.3 * tramo(f, 0, fA + 10) : 2.6 + 0.4 * Math.abs(Math.sin((f - fA) / 14));
  const z = 1 + 0.12 * tramo(f, 0, d);
  return (
    <AbsoluteFill style={{ transform: `scale(${z}) translateX(${-40 * tramo(f, 0, d)}px)`, transformOrigin: "60% 70%" }}>
      <AbsoluteFill style={{ transform: `translateX(${golpe(f, fA, 6)}px)` }}>
        <Salon><Nieto t={1} /><Viejo fase={fase} cara="esfuerzo" tiembla={Math.sin(f * 2.1) * 4} /></Salon>
      </AbsoluteFill>
      {f >= fA - 4 && <Chip texto="no se levanta sin apoyarse" top={560} tam={58} k={(f - fA + 4) / 8} color="#E5484D" />}
      {f >= fS - 10 && <Etiqueta texto="¿Y TÚ, CUÁL VAS A SER?" top={300} tam={80} desde={fS - 10} />}
    </AbsoluteFill>
  );
};
