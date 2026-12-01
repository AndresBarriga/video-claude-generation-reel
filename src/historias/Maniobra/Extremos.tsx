// E86 · gancho (primer plano de la mano en el nudo → se abre a 25 m), cambio, regla, «practícalo en el suelo» y cierre.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { OchoGrande, Agarre, MosquetonGrande, Plano, Persona, Reunion, crearVia, PERFILES, POSE, Envio } from "../../piezas/kit";
import { conMano } from "../../piezas/kit/rig";
import { PovDesatar, FondoTarde, FILTRO_ROCA } from "./Decorado";
import { Encuadre, Marcador, Pill, Grande, cuerdaNudo, HIP, IRENE, COL, F, T, VERDE, cl, pop, type P } from "./comun";

/** Primer plano: el ocho en el arnés y la mano a punto de deshacerlo; el cabo azul sube a la reunión. */
export const CercaOcho: React.FC<{ f: number }> = ({ f }) => (
  <AbsoluteFill style={{ background: "linear-gradient(#BFE0F5 0%, #EADFCB 38%, #E2D3BA 100%)" }}>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <path d="M760 0 L980 0 L1080 1920 L820 1920 Z" fill="#D8C7A8" opacity={0.6} />
      <path d="M640 1560 Q900 1100 960 640" stroke={T} strokeWidth={34} fill="none" strokeLinecap="round" />
      <path d="M640 1560 Q900 1100 960 640" stroke="#3D7BE0" strokeWidth={22} fill="none" strokeLinecap="round" />
      <MosquetonGrande x={960} y={590} s={0.75} rot={10} rosca={1} />
      <OchoGrande x={470} y={1100} s={1.4 + 0.002 * f} />
      <Agarre x={330} y={1330} s={0.62} rot={35} cierra={0.45 + 0.08 * Math.sin(f / 6)} piel={IRENE.piel} pielS={IRENE.pielSombra} manga={IRENE.chaqueta} />
    </svg>
  </AbsoluteFill>
);

export const MGancho: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fA = 40, fF = pal("falta.") ?? Math.round(d * 0.8);
  const z = interpolate(f, [fA, fA + 24], [1.8, 0.95], { ...cl, easing: (t) => 1 - Math.pow(1 - t, 3) });
  return (
    <>
      {f < fA ? <PovDesatar f={f} /> : <Encuadre cuerda={cuerdaNudo()} z={z} cy={HIP.p.y + interpolate(f, [fA, fA + 24], [0, 380], cl)} />}
      {f < fA && <div style={{ position: "absolute", left: 560, top: 1190, transform: `scale(${pop(f + 8)})`, fontFamily: F, fontWeight: 900, fontSize: 130, color: "#fff", WebkitTextStroke: `10px ${T}`, paintOrder: "stroke" }}>25 M</div>}
      {f >= fA + 10 && <div style={{ position: "absolute", left: 70, top: 900, transform: `scale(${pop(f - fA - 10)})` }}>
        <div style={{ fontFamily: F, fontWeight: 900, fontSize: 150, color: "#fff", WebkitTextStroke: `10px ${T}`, paintOrder: "stroke" }}>25 M</div>
        <div style={{ width: 14, height: 520, background: "#fff", border: `6px solid ${T}`, marginLeft: 60 }} />
      </div>}
      <Grande t={"¿DESATARTE\nA 25 M?"} top={690} k={f + 12} tam={96} fondo="#fff" />
      <Marcador cabo={1} cuerda={1} f={f} />
      {f >= fF - 2 && <Pill t="NO HACE FALTA" top={1530} k={f - fF + 2} neutro tam={70} />}
    </>
  );
};

export const MCambio: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fC = pal("cambio:") ?? 6, fN = pal("nada.") ?? Math.round(d * 0.8);
  const alarma = f >= fN - 4;
  return (
    <>
      <Encuadre cuerda={cuerdaNudo()} cara={alarma ? "miedo" : "serio"} />
      {alarma && <AbsoluteFill style={{ boxShadow: `inset 0 0 160px rgba(229,72,59,${0.35 + 0.15 * Math.sin(f / 3)})` }} />}
      <Marcador cabo={alarma ? -1 : 1} cuerda={alarma ? -1 : 1} f={f} />
      <Pill t="EL CAMBIO" top={1180} k={f - fC + 2} neutro tam={70} />
      {alarma && <Pill t="UN FALLO → NADA TE SUJETA" top={1330} k={f - fN + 4} tam={54} />}
    </>
  );
};

export const MRegla: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fR = pal("regla:") ?? 2, fC = pal("cuerda.") ?? Math.round(d * 0.75);
  return (
    <>
      <Encuadre cuerda={cuerdaNudo()} />
      <AbsoluteFill style={{ background: "rgba(255,248,238,.55)" }} />
      <Marcador cabo={1} cuerda={1} f={f} />
      <Grande t={"NUNCA TE QUEDES\nSIN NADA\nQUE TE SUJETE"} top={720} k={f - fR + 4} tam={88} fondo="#fff" />
      {f >= fC - 8 && <Pill t="NO SUELTES NUNCA LA CUERDA" top={1210} k={f - fC + 8} ok tam={54} />}
    </>
  );
};

const SALA = crearVia({ perfil: PERFILES.vertical, metros: [2.2, 3.6] });
export const MSuelo: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fE = pal("experiencia?") ?? 4, fP = pal("pocas") ?? Math.round(d * 0.35), fS = pal("suelo.") ?? Math.round(d * 0.8);
  const ancla = { x: SALA.xF(SALA.aM(1.6)) - 8, y: SALA.aM(1.6) }, n = Math.min(10, 1 + Math.floor(Math.max(0, f - fS + 30) / 5));
  const hip = { x: ancla.x - 170, y: SALA.pie };
  return (
    <>
      <AbsoluteFill style={{ filter: FILTRO_ROCA }}><Plano via={SALA} cx={ancla.x - 220} cy={ancla.y + 60} z={1.5} decorado="roca" cintas={false} fondo={<FondoTarde cx={ancla.x - 220} cy={ancla.y + 60} z={1.5} />}>
        <Reunion x={ancla.x} y={ancla.y} />
        <Persona p={hip} ang={conMano(POSE.pie, ancla.x - hip.x - 20 + 6 * Math.sin(f / 5), ancla.y - hip.y + 30)} aspecto={IRENE} cara="esfuerzo" />
      </Plano></AbsoluteFill>
      {f < fS - 30 && <Pill t="¿GENTE CON EXPERIENCIA?" top={1150} k={f - fE + 2} neutro tam={56} />}
      {f >= fP && f < fS - 30 && <div style={{ position: "absolute", top: 1280, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 14 }}>
        {["POCAS VECES", "ARRIBA", "CANSADO"].map((t, i) => f >= fP + i * 9 && <div key={t} style={{ transform: `scale(${pop(f - fP - i * 9)})`, fontFamily: F, fontWeight: 900, fontSize: 44, color: "#fff", background: "rgba(5,11,20,.86)", borderRadius: 30, padding: "8px 22px" }}>{t}</div>)}
      </div>}
      {f >= fS - 30 && <Grande t={`×${n}`} top={1150} k={f - fS + 30} tam={110} fondo={COL.amarillo} />}
      {f >= fS - 2 && <Pill t="PRACTÍCALO EN EL SUELO" top={1530} k={f - fS + 2} ok tam={58} />}
    </>
  );
};

const PASOS = ["Ánclate corto · seguro cerrado", "Bucle POR DENTRO de las anillas", "Nudo en el bucle → arnés con seguro", "¡Pilla! → ¡Te tengo! → siéntate → suelta"];
export const MCierre: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fE = pal("mándaselo") ?? Math.round(d * 0.4), fin = d - 10;
  if (f >= fin) return <PovDesatar f={0} />;
  return (
    <AbsoluteFill style={{ background: COL.crema }}>
      <div style={{ position: "absolute", top: 420, left: 60, right: 60, background: "#fff", border: `9px solid ${T}`, borderRadius: 40, padding: "30px 36px", transform: `scale(${pop(f + 8)})` }}>
        <div style={{ fontFamily: F, fontWeight: 900, fontSize: 54, color: T, marginBottom: 18 }}>BAJAR SIN DESATARTE</div>
        {PASOS.map((t, i) => (
          <div key={t} style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 16 }}>
            <div style={{ minWidth: 64, height: 64, borderRadius: 32, background: VERDE, border: `6px solid ${T}`, color: "#fff", fontFamily: F, fontWeight: 900, fontSize: 40, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</div>
            <div style={{ fontFamily: F, fontWeight: 800, fontSize: 42, color: T }}>{t}</div>
          </div>
        ))}
        <div style={{ fontFamily: F, fontWeight: 900, fontSize: 40, color: "#C0392B", marginTop: 8 }}>✗ Nunca al portamaterial</div>
      </div>
      <Envio a="quien te asegura" k={(f - fE + 2) / 8} top={1330} />
    </AbsoluteFill>
  );
};
