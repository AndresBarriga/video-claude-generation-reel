// Escenas cortas que montan piezas ya hechas: gancho (la cuerda se sale), giro (bien pasada… y se sale igual), error 2 (regla + fallo) y CTA.
import React from "react";
import { AbsoluteFill, Sequence, spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Plano, Persona, Asegurador, Soga, aparato, accChapar, sogaChapar, Lupa, Sello, Chip, Guardar, HojaEnviar } from "../../piezas/kit";
import { suave, type P, VIA, TU, ASE, TOP, B6, XASE, VERDE, CintaF, ParedCerca, clamp, T, FondoTarde, RocaR } from "./comun";
import { Salta } from "./Salta";
import { Regla } from "./Regla";

const Titular: React.FC<{ d: number }> = ({ d }) => {
  const f = useCurrentFrame(), t = T.cam.titular;
  if (!t) return null;
  const k = interpolate(f, [d - 8, d - 2], [1, 0], clamp), s = 1 + 0.04 * Math.sin(Math.min(1, f / 10) * Math.PI);
  const txt = (x: string, tam: number, color: string) => <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: tam, lineHeight: 1.02, color, WebkitTextStroke: "12px #050B14", paintOrder: "stroke fill", letterSpacing: 1 }}>{x}</div>;
  return <div style={{ position: "absolute", left: 0, right: 0, top: 410, textAlign: "center", opacity: k, transform: `scale(${s})` }}>{txt(t[0], 92, "#fff")}{txt(t[1], 118, "#FF8E7E")}</div>;
};
/** Gancho: la cuerda baja (en la versión R ya va tensa en el fotograma 0), se sale en «sale»; acercamiento de cámara. */
const PlanoGancho: React.FC<{ d: number; fS: number }> = ({ d, fS }) => <Salta fP={-Math.round(fS * T.cam.ganchoTension)} fS={fS} d={d} ok zoom={T.cam.ganchoZoom} cy={T.cam.ganchoCy} />;
export const Gancho: React.FC<P> = ({ d, pal }) => <AbsoluteFill><PlanoGancho d={d} fS={(pal("sale") ?? 40) - 2} /><Titular d={d} /></AbsoluteFill>;

export const Giro: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fA = pal("aunque") ?? 6, fS = (pal("salir") ?? 60) - 2;
  return (
    <AbsoluteFill>
      <Salta fP={fA + 12} fS={fS} d={d} ok fuera="¡OTRA VEZ!" zoom={T.cam.giroZoom} bal={T.cam.balanceo} />
      <Chip texto="✓ SIN BACK-CLIP" top={700} tam={52} color="rgba(31,110,64,.92)" k={f < fS ? 1 : 0} />
    </AbsoluteFill>
  );
};

export const Puerta: React.FC<P> = (p) => {
  const fSi = (p.pal("si") ?? Math.round(p.d * 0.62)) + T.cam.cortePuerta, fC = p.pal("caer") ?? fSi + 12, fA = p.pal("abrirla") ?? fSi + 40;
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={fSi}><Regla {...p} d={fSi} /></Sequence>
      <Sequence from={fSi}><Salta fP={fC - fSi} fS={fA - fSi + 4} d={p.d - fSi} bal={T.cam.balanceo} /></Sequence>
    </AbsoluteFill>
  );
};

export const Cta: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), { fps } = useVideoConfig();
  if (f >= d - T.cam.bucle) return <PlanoGancho d={d} fS={40} />;
  const fG = pal("guárdalo") ?? 2, fM = pal("mándaselo") ?? 30, p = VIA.cadera(B6.y + 96), t = 0.24 + 0.4 * suave(f / 30) + 0.36 * suave((f - 40) / 16);
  const a = accChapar(VIA, p, TOP, t), k = spring({ frame: f - 20, fps, config: { damping: 12, stiffness: 170 } });
  return (
    <>
      <Plano via={VIA} cx={T.cam.ctaCx} cy={B6.y + 120} z={T.cam.ctaZ[0] + f * T.cam.ctaZ[1]} decorado="roca" fondo={T.v2 ? <FondoTarde cx={T.cam.ctaCx} cy={B6.y + 120} z={T.cam.ctaZ[0] + f * T.cam.ctaZ[1]} /> : undefined} mundo={T.v2 ? <RocaR xF={VIA.xF} suelo={VIA.suelo} cintas={VIA.chapas} magnesio={VIA.presas} cinta={T.cinta} /> : undefined}>
        <Asegurador via={VIA} x={XASE} aspecto={ASE} cuerda={false} alza={1} />
        <Soga pts={sogaChapar(VIA, aparato(VIA, XASE), TOP, p, a)} />
        <Persona p={p} ang={{ ...a.ang, cabeza: -34 }} aspecto={TU} cara={a.chapada ? "alivio" : "serio"} />
      </Plano>
      <Lupa x={T.cam.lupa.x} y={T.cam.lupa.y} r={T.cam.lupa.r} k={k} fondo={T.v2 ? "#C6C0B5" : "#CDBB9E"}>
        <g transform="scale(0.9)"><ParedCerca seed="ci" /><CintaF x={-30} y={-250} s={0.62} puerta="izq" haloArriba={VERDE} haloAbajo={VERDE} /></g>
      </Lupa>
      <Sello x={T.cam.lupa.x + 170} y={T.cam.lupa.y - 170} ok k={suave((f - 26) / 8)} s={0.8} />
      <div style={{ opacity: interpolate(f, [fM - 4, fM + 2], [1, 0], clamp) }}><Guardar k={(f - fG) / 8} y={430} /></div>
      <HojaEnviar k={(f - fM) / 40} para="Al que dice «si está chapada, está chapada»" />
    </>
  );
};
