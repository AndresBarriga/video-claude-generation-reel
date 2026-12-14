// Gancho (al 70 %: ya se suelta, congelado antes del golpe) · rebobinado con el medidor · pantalla partida cerca/lejos.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { sistemaCaida, Soga, Partida, Chip, Polvo } from "../../piezas/kit";
import { Rebobina, N_REB } from "../Agarra/comun";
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

// 3 · Pantalla partida: la misma caída, pegado vs a 3 m. Analogía de la correa.
export const PPartida: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fC = pal("correa") ?? Math.round(d * 0.3);
  const k = f - 6, corte = interpolate(f, [0, 8], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Partida corte={corte} rotulos={["A 3 METROS", "PEGADO"]} top={260}
        izq={<Escena k={k} x={LEJOS} cx={300} z={0.9} sh={golpe(f, 30, 12)} />}
        der={<Escena k={k} x={CERCA} cx={470} z={0.9} />} />
      <Perro k={f - fC} d={d - fC} />
    </AbsoluteFill>
  );
};

/** Viñeta de la analogía: alguien con la correa larga y floja; el perro corre y el tirón llega tarde (la correa se tensa lejos). */
const Perro: React.FC<{ k: number; d: number }> = ({ k, d }) => {
  if (k < 0) return null;
  const u = Math.min(1, k / Math.max(10, d * 0.7)), dx = 180 + u * 470, tensa = u > 0.82, salto = tensa ? Math.sin((k % 6) / 6 * Math.PI) * 8 : Math.abs(Math.sin(k / 2.5)) * 14;
  const mano = { x: 170, y: 120 }, cuello = { x: dx + 50, y: 120 - salto };
  const panza = tensa ? 0 : 120 * (1 - u);
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: 1600, height: 290, background: "#F6F1E7", border: "10px solid #050B14", borderRadius: 30, boxShadow: "8px 10px 0 #050B14", overflow: "hidden", transform: `scale(${Math.min(1, k / 5)})` }}>
      <svg viewBox="0 0 940 270" width={940} height={270}>
        <rect y={220} width={940} height={50} fill="#C9BFAE" />
        {/* persona (de lado, quieta) */}
        <circle cx={120} cy={60} r={28} fill="#C99068" stroke="#050B14" strokeWidth={5} /><rect x={98} y={88} width={44} height={90} rx={14} fill="#3F7F86" stroke="#050B14" strokeWidth={5} /><path d="M110 178 L104 222 M130 178 L136 222" stroke="#3A3530" strokeWidth={14} strokeLinecap="round" /><path d="M136 110 L170 120" stroke="#3F7F86" strokeWidth={14} strokeLinecap="round" />
        {/* correa */}
        <path d={`M${mano.x} ${mano.y} Q${(mano.x + cuello.x) / 2} ${120 + panza} ${cuello.x} ${cuello.y}`} stroke={tensa ? "#E5483B" : "#8A5A33"} strokeWidth={8} fill="none" />
        {/* perro corriendo */}
        <g transform={`translate(${dx} ${150 - salto})`}>
          <ellipse cx={0} cy={0} rx={64} ry={30} fill="#B5793C" stroke="#050B14" strokeWidth={5} />
          <circle cx={62} cy={-26} r={26} fill="#B5793C" stroke="#050B14" strokeWidth={5} /><path d="M70 -50 l12 -18 l6 22 Z" fill="#7A4A22" stroke="#050B14" strokeWidth={4} /><circle cx={72} cy={-30} r={4} fill="#050B14" /><ellipse cx={88} cy={-20} rx={8} ry={6} fill="#050B14" />
          {[-40, -20, 24, 44].map((lx, i) => <path key={i} d={`M${lx} 22 l${Math.sin(k / 2 + i) * 14} 48`} stroke="#7A4A22" strokeWidth={11} strokeLinecap="round" />)}
          <path d="M-62 -8 q-30 -24 -20 -40" stroke="#7A4A22" strokeWidth={9} fill="none" strokeLinecap="round" />
        </g>
        {tensa && <text x={dx + 40} y={60} textAnchor="middle" fontFamily="Bricolage Grotesque" fontWeight={800} fontSize={46} fill="#E5483B">¡TIRÓN!</text>}
        {!tensa && <text x={470} y={46} textAnchor="middle" fontFamily="Bricolage Grotesque" fontWeight={800} fontSize={40} fill="#050B14">correa larga…</text>}
      </svg>
    </div>
  );
};
