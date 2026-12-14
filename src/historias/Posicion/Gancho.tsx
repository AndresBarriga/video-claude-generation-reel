// Gancho (al 70 %: ya se suelta, congelado antes del golpe) · rebobinado con el medidor · pantalla partida cerca/lejos.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { sistemaCaida, Soga, Partida, Chip, Polvo } from "../../piezas/kit";
import { Rebobina, N_REB } from "../Agarra/comun";
import { PerroEscena } from "./Perro";
import { VIA, CERCA, LEJOS, AG, Plano, Aseg, Ella, CaeDeMas, deMas, Etiqueta, clamp, golpe, type P } from "./comun";

/** Escaladora justo por encima de la 1.ª chapa (0,6 m): pegado no llega al suelo; a 3 m, sí. */
export const P0 = VIA.cadera(VIA.mos(0).y - 100);
export const caeDesde = (k: number, x: number) => sistemaCaida(VIA, k, P0, AG, { i: 0, xAseg: x, comba: x < CERCA - 100 ? 0.8 : 0.3, sacada: deMas(x), dina: 0.5 });

const Escena: React.FC<{ k: number; x: number; brillo?: number; cx?: number; cy?: number; z?: number; sh?: number }> = ({ k, x, brillo = 0, cx = 420, cy = 2150, z = 0.95, sh = 0 }) => {
  const c = caeDesde(k, x);
  return (
    <Plano cx={cx} cy={cy} z={z} sh={sh + c.sh}>
      <Aseg {...c.aseg} x={x} comba={k < 0 ? (x < CERCA - 100 ? 0.75 : 0.12) : c.aseg.comba} cuerda={false} />
      <Soga pts={c.pts} brillo={brillo} />
      <Ella p={c.p} ang={c.ang} rot={c.rot} cara={k < 0 ? "esfuerzo" : c.cara} />
      {c.suelo && <Polvo x={c.p.x} k={c.j} />}
    </Plano>
  );
};

// 1 · «Este paso atrás que das para verlo mejor… él lo paga en metros.» Se suelta y se congela antes del golpe.
export const PGancho: React.FC<P> = () => {
  const f = useCurrentFrame(), k = Math.min(9, f * 0.4) - 2; // cámara lenta y congelado en el aire
  return (
    <AbsoluteFill>
      <Escena k={k} x={LEJOS} brillo={0.7 + 0.3 * Math.sin(f / 3)} z={0.95 + f * 0.0015} />
      <Etiqueta texto="¿PARA VERLO MEJOR?" top={340} tam={76} desde={-10} />
      <CaeDeMas m={deMas(LEJOS)} comba k={f + 8} />
    </AbsoluteFill>
  );
};

// 2 · ◀◀ «Cada paso atrás es cuerda de más. Y en las primeras chapas, lo que sobra es suelo.» Retrocede paso a paso.
export const PRebobina: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fS = pal("suelo.") ?? Math.round(d * 0.8);
  const pasos = 4, t = interpolate(f, [N_REB, fS - 6], [0, pasos], clamp), n = Math.floor(t), fr = t - n;
  const x = CERCA + (LEJOS - CERCA) * Math.min(1, (n + (fr < 0.5 ? fr * 2 : 1)) / pasos);
  return (
    <AbsoluteFill>
      <Escena k={-2} x={x} brillo={0.5 + 0.5 * Math.sin(f / 3)} />
      <Rebobina k={f} />
      {f >= N_REB && <Etiqueta texto="MÁS CUERDA HASTA LA 1.ª" top={340} tam={76} desde={N_REB} />}
      {f >= N_REB && <CaeDeMas m={deMas(x)} comba={x < CERCA - 100} />}
      {f >= fS && <Chip texto="lo que sobra es SUELO" top={1100} tam={58} k={(f - fS) / 8} color="#E5483B" />}
    </AbsoluteFill>
  );
};

// 3 · Pantalla partida (misma caída, a 3 m vs pegado) y, en «perro», la analogía a pantalla completa.
export const PPartida: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fP = Math.max(40, (pal("perro") ?? Math.round(d * 0.35)) - 4);
  const k = f - 6, corte = interpolate(f, [0, 8], [0, 1], clamp);
  if (f >= fP) return <PerroEscena k={f - fP} d={d - fP} />;
  return (
    <AbsoluteFill>
      <Partida corte={corte} rotulos={["A 3 METROS", "PEGADO"]} top={260}
        izq={<Escena k={k} x={LEJOS} cx={300} z={0.9} sh={golpe(f, 30, 12)} />}
        der={<Escena k={k} x={CERCA} cx={470} z={0.9} />} />
    </AbsoluteFill>
  );
};
