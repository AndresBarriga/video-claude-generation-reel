// Gancho (al 70 %: ya se suelta, congelado antes del golpe) · rebobinado con el medidor · pantalla partida cerca/lejos.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { sistemaCaida, Soga, Partida, Chip, Polvo, Persona, REPARTO } from "../../piezas/kit";
import { Rebobina, N_REB } from "../Agarra/comun";
import { PerroEscena } from "./Perro";
import { VIA, CERCA, LEJOS, MURO, PM, AG, Plano, Aseg, Ella, CaeDeMas, deMas, Etiqueta, clamp, golpe, type P } from "./comun";

/** Escaladora justo por encima de la 1.ª chapa (0,6 m): pegado no llega al suelo; a 3 m, sí. */
export const P0 = VIA.cadera(VIA.mos(0).y - 100);
export const caeDesde = (k: number, x: number) => sistemaCaida(VIA, k, P0, AG, { i: 0, xAseg: x, comba: x < CERCA - 100 ? 0.8 : 0.3, sacada: deMas(x), dina: 0.5 });

export const Escena: React.FC<{ k: number; x: number; brillo?: number; cx?: number; cy?: number; z?: number; sh?: number }> = ({ k, x, brillo = 0, cx = 420, cy = 2150, z = 0.95, sh = 0 }) => {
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
export const PGancho: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), k = Math.min(9, f * 0.4) - 2; // cámara lenta y congelado en el aire
  const fM = pal("metros.") ?? Math.round(d * 0.8); // el contador NO sale en el F0: aparece a 0 en «metros»
  return (
    <AbsoluteFill>
      <Escena k={k} x={LEJOS} brillo={0.7 + 0.3 * Math.sin(f / 3)} z={0.95 + f * 0.0015} />
      <Etiqueta texto="¿PARA VERLO MEJOR?" top={340} tam={76} desde={-10} />
      {f >= fM && <CaeDeMas m={0} k={f - fM} />}
    </AbsoluteFill>
  );
};

// 2 · ◀◀ «Cada paso atrás es cuerda de más. Y en las primeras chapas, lo que sobra es suelo.» Retrocede paso a paso.
export const PRebobina: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fS = pal("suelo.") ?? Math.round(d * 0.8);
  const pasos = 4, t = interpolate(f, [N_REB, fS - 8], [0, pasos], clamp), n = Math.floor(t), fr = t - n;
  const x = CERCA + (LEJOS - CERCA) * Math.min(1, (n + (fr < 0.5 ? fr * 2 : 1)) / pasos);
  // fantasma: dónde acabaría su cadera con esa cuerda de más si no hubiera suelo (pies bajo el suelo)
  const caida = 2 * (VIA.mos(0).y - (P0.y - 6)) + (0.8 + deMas(LEJOS)) * PM, g = { x: P0.x, y: P0.y + caida };
  const vf = interpolate(f, [fS - 4, fS + 6], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Plano cx={420} cy={2200} z={0.9}>
        <Aseg x={x} comba={x < CERCA - 100 ? 0.75 : 0.12} cuerda={false} />
        <Soga pts={caeDesde(-2, x).pts} brillo={0.5 + 0.5 * Math.sin(f / 3)} />
        <Ella p={P0} ang={AG} cara="esfuerzo" />
        {vf > 0 && <g opacity={0.75 * vf}>
          <path d={`M${P0.x + 20} ${P0.y} L${g.x + 20} ${g.y}`} stroke="#E5483B" strokeWidth={8} strokeDasharray="22 16" />
          <Persona p={g} ang={{ ...AG, torso: 20 }} aspecto={REPARTO.fantasma} cara="miedo" rot={8} />
        </g>}
      </Plano>
      <Rebobina k={f} />
      {f >= N_REB && <Etiqueta texto="+ CUERDA" top={340} tam={96} desde={N_REB} />}
      {f >= N_REB && <CaeDeMas m={deMas(x)} comba={x < CERCA - 100} />}
      {f >= fS && <Chip texto="lo que sobra es SUELO" top={560} tam={60} k={(f - fS) / 8} color="#E5483B" />}
    </AbsoluteFill>
  );
};

// 2b · «Y aún falta lo peor. Ahora te lo enseño.» Bucle que se cierra en el golpe: flecha discontinua del asegurador a la pared.
export const PPeor: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fE = pal("peor.") ?? Math.round(d * 0.7);
  const a = interpolate(f, [4, 18], [0, 1], clamp), z = interpolate(f, [0, d], [1.05, 1.35], clamp);
  return (
    <AbsoluteFill>
      <Plano cx={330 + 40 * a} cy={2420} z={z}>
        <Aseg x={LEJOS} comba={0.75} cuerda={false} cara="normal" />
        <Soga pts={caeDesde(-2, LEJOS).pts} />
        <Ella p={caeDesde(-2, LEJOS).p} ang={caeDesde(-2, LEJOS).ang} rot={caeDesde(-2, LEJOS).rot} cara="esfuerzo" />
        <path d={`M${LEJOS + 60} ${VIA.pie - 120} L${LEJOS + 60 + (MURO - LEJOS - 120) * a} ${VIA.pie - 160}`} stroke="#E5483B" strokeWidth={16} strokeDasharray="30 20" strokeLinecap="round" />
        {a >= 1 && <text x={MURO - 60} y={VIA.pie - 190} textAnchor="middle" fontFamily="Bricolage Grotesque" fontWeight={800} fontSize={150} fill="#E5483B" stroke="#050B14" strokeWidth={8} paintOrder="stroke">?</text>}
      </Plano>
      {(() => { const fF = pal("final,") ?? Math.round(d * 0.5); return f >= fF ? <Etiqueta texto="Y AL FINAL, LO PEOR" top={340} tam={88} desde={fF} /> : <Etiqueta texto="DÓNDE PONERTE" top={340} tam={88} desde={0} />; })()}
      {(() => { const fT = pal("tres"); return fT !== undefined && f >= fT ? <Chip texto="1 · 2 · 3 SITIOS" top={520} tam={64} k={(f - fT) / 8} color="#3FA76A" /> : null; })()}
    </AbsoluteFill>
  );
};

// 3 · Pantalla partida (misma caída, a 3 m vs pegado) y, en «perro», la analogía a pantalla completa.
export const PPartida: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), wP = pal("perro"), fP = wP === undefined ? Infinity : Math.max(40, wP - 4); // sin «perro» en la voz: solo la pantalla partida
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
