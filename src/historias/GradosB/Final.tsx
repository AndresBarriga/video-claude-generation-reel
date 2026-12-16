// E77B · plan (lista con casillas sobre la caliza, Bruno sube suelto) y CTA (guarda + mensaje en chat, no la hoja de enviar del kit).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Persona, Soga, accEscalar, porChapas, aparato } from "../../piezas/kit";
import { RocaP, VIA, BRUNO, XA, cl, pop, K, T, F, Rot, type P } from "./comun";

const Casilla: React.FC<{ t: string; y: number; k: number; hecho: boolean }> = ({ t, y, k, hecho }) => {
  const e = pop(k);
  if (e <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 110, top: y, transform: `translateX(${(1 - e) * -200}px)`, opacity: Math.min(1, e), display: "flex", alignItems: "center", gap: 24, background: K.papel, border: `6px solid ${T}`, borderRadius: 12, padding: "12px 26px", boxShadow: `8px 8px 0 ${T}` }}>
      <div style={{ width: 62, height: 62, border: `6px solid ${T}`, borderRadius: 10, background: hecho ? K.ok : "#fff", color: "#fff", fontFamily: F, fontWeight: 900, fontSize: 52, lineHeight: "56px", textAlign: "center" }}>{hecho ? "✓" : ""}</div>
      <div style={{ fontFamily: F, fontWeight: 900, fontSize: 50, color: T, whiteSpace: "pre" }}>{t}</div>
    </div>
  );
};
export const Plan: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fE = pal("escalones,") ?? 50, fM = pal("magnesio") ?? 90, fR = pal("repite") ?? 130;
  const y0 = VIA.mos(1).y + 100, a = accEscalar(VIA, y0, y0 - 380, interpolate(f, [0, d], [0, 1], cl), 5);
  return (
    <>
      <RocaP cx={a.p.x + 160} cy={a.p.y - 60} z={1.15}>
        <Soga pts={porChapas(VIA, aparato(VIA, XA, 0), 1, a.p)} />
        <Persona p={a.p} ang={a.ang} aspecto={BRUNO} cara={f >= fR ? "alivio" : "esfuerzo"} />
      </RocaP>
      <Rot t="TUS PRIMEROS DÍAS EN ROCA" x={540} y={470} k={f + 6} fondo={K.aviso} tam={46} />
      <Casilla t={"BAJA 2-3\nESCALONES"} y={1040} k={f - fE + 6} hecho={f >= fM} />
      <Casilla t="SIGUE EL MAGNESIO" y={1260} k={f - fM + 6} hecho={f >= fR} />
      <Casilla t="REPITE VÍAS" y={1420} k={f - fR + 6} hecho={f >= fR + 30} />
    </>
  );
};
export const Cta: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fS = pal("séptimo.") ?? 50, fM = pal("mándaselo") ?? 20;
  const g = pop(f + 4), m = pop(f - fM + 4), z = interpolate(f, [0, d], [1, 1.06], cl);
  return (
    <div style={{ position: "absolute", inset: 0, background: K.fondo, transform: `scale(${z})` }}>
      <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        {g > 0 && <g transform={`translate(540 640) scale(${g})`}><path d="M-110 -150 H110 V170 L0 90 L-110 170 Z" fill={K.azul} stroke={T} strokeWidth={12} strokeLinejoin="round" /><text y={10} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={70} fill="#fff">5+</text></g>}
      </svg>
      <Rot t="GUÁRDALO PARA TU PRÓXIMA SALIDA" x={540} y={900} k={f + 2} fondo={K.papel} tam={44} />
      {m > 0 && <div style={{ position: "absolute", left: 150, top: 1080, width: 780, transform: `scale(${m})`, transformOrigin: "50% 0" }}>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 34, color: T, marginBottom: 12 }}>Para: el de 7.º del roco 😏</div>
        <div style={{ background: K.ok, color: "#fff", fontFamily: F, fontWeight: 800, fontSize: 44, padding: "22px 30px", borderRadius: "34px 34px 8px 34px", border: `6px solid ${T}`, marginLeft: 90 }}>Tú en roca, ¿de qué eres? 👀</div>
        {f >= fS && <div style={{ textAlign: "right", fontFamily: F, fontWeight: 800, fontSize: 30, color: T, marginTop: 10, opacity: Math.min(1, (f - fS) / 8) }}>Enviado ✓✓</div>}
      </div>}
    </div>
  );
};
