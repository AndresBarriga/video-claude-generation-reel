// E101 · el caso real (2024): RECREACIÓN con personajes genéricos. Muro vertical de 13 m; ella se deja caer desde arriba
// (caída de prueba); abajo, el entrenador habla con otra persona y NO tiene la mano de freno en la cuerda. La caída se corta
// antes del suelo (nada gráfico). Luego, lupa a las manos y las lesiones en dos rótulos.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";
import { crearVia, PERFILES, accEscalar, Persona, Soga, Lupa, Chip, Bocadillo, Cota, caeSuelo, nudo, aparato, POSE } from "../../piezas/kit";
import { Escalador } from "../../piezas/Escalador";
import type { Aspecto } from "../../piezas/Rasgos";
import { C, PC } from "../../piezas/kit/base";
import { ikBrazo, mano } from "../../piezas/kit/rig";
import { Gym, Grigri, ROJO, AMA, T, F, cl, type P } from "./comun";

const V2 = crearVia({ perfil: PERFILES.vertical, metros: [2.2, 3.6, 5, 6.4, 7.8, 9.2, 10.6, 12, 13.4] });
const XE = V2.xF(V2.pie) + 300, XO = XE + 260; // entrenador · la otra persona
const AE = aparato(V2, XE);
const ARRIBA = V2.cadera(V2.mos(8).y + 60);

/** Escaladora genérica (no es la persona real): azul petróleo, coleta castaña. Entrenador: gorra negra, polo verde. Amiga: abrigo mostaza. */
const ELLA: Aspecto = { chaqueta: "#2C7A8C", chaquetaSombra: "#1E5562", pantalon: "#2E2F38", casco: null, pelo: "#5A3520", peinado: "coleta", piel: "#D9A57C", pielSombra: "#B6835C", manos: "piel" } as Aspecto;
const COACH: Aspecto = { chaqueta: "#3E7A4A", chaquetaSombra: "#2A5633", pantalon: "#3A3530", casco: null, gorro: "#22262C", pelo: "#3B2A20", peinado: "corto", piel: "#EBC3A0", pielSombra: "#C99A78", manos: "piel" } as Aspecto;
const AMIGA: Aspecto = { chaqueta: "#C9A23C", chaquetaSombra: "#94762A", pantalon: "#33404F", casco: null, pelo: "#1E1612", peinado: "trenzas", piel: "#8A5A3A", pielSombra: "#6C4328", manos: "piel" } as Aspecto;

const cu = (d: string, w = 9) => <><path d={d} stroke={C.cuerdaS} strokeWidth={w + 4} fill="none" strokeLinecap="round" /><path d={d} stroke={C.cuerda} strokeWidth={w} fill="none" strokeLinecap="round" /></>;
/** Entrenador: mano guía sobre el aparato; la otra (la de freno) gesticula hacia la amiga, FUERA de la cuerda. El lado de freno cuelga solo hasta la madeja. */
const Coach: React.FC<{ mira?: number; habla: number }> = ({ habla }) => {
  const hip = { x: XE, y: V2.pie }, TO = -4, g = Math.sin(habla * 0.35) * 18;
  const guia = { x: AE.x - 6, y: AE.y - 12 }, gesto = { x: hip.x + 60 + g * 0.3, y: hip.y - 150 - g * 0.2 };
  const brazoB = ikBrazo(TO, guia.x - hip.x, guia.y - hip.y, -1), brazoA = ikBrazo(TO, gesto.x - hip.x, gesto.y - hip.y, 1);
  const ang = { torso: TO, cabeza: -6, brazoA, brazoB, piernaA: [12, 0] as [number, number], piernaB: [-10, 0] as [number, number] };
  const mA = mano(ang, "A"), mB = mano(ang, "B"); // las manos donde de verdad acaba cada brazo
  const pl = { x: XE - 110, y: V2.suelo - 8 };
  return (
    <g>
      {Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={pl.x + (i % 2) * 14} cy={pl.y - i * 5} rx={60 - i * 3} ry={15} fill="none" stroke={C.cuerda} strokeWidth={9} />)}
      {cu(`M${AE.x} ${AE.y + 10} C${AE.x + 10} ${AE.y + 120} ${pl.x + 60} ${pl.y - 80} ${pl.x + 10} ${pl.y - 14}`)}
      <Escalador x={hip.x} y={hip.y} quien="simon" angulos={ang} cara="normal" aspecto={COACH} mira={1} sombra={V2.suelo} />
      <rect x={AE.x - 12} y={AE.y - 10} width={22} height={26} rx={6} fill="#B8C0C8" stroke={PC.tinta} strokeWidth={4} />
      <circle cx={hip.x + mB.x} cy={hip.y + mB.y} r={12} fill={COACH.piel} stroke={PC.tinta} strokeWidth={4} />
      <circle cx={hip.x + mA.x} cy={hip.y + mA.y} r={13} fill={COACH.piel} stroke={PC.tinta} strokeWidth={4} />
    </g>
  );
};
const Amiga: React.FC = () => <Escalador x={XO} y={V2.pie} quien="joe" angulos={POSE.pie} cara="normal" aspecto={AMIGA} mira={-1} sombra={V2.suelo} />;

export const MCaso: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fC = pal("cayó") ?? 50, fSu = pal("Su") ?? Math.round(d * 0.35), fFr = pal("freno") ?? Math.round(d * 0.65), fSe = pal("Se") ?? Math.round(d * 0.8);
  // A · la caída (cámara lenta, se corta a 1,5 m del suelo)
  const k = Math.max(0, (f - (fC - 8)) * 0.55), c = caeSuelo(V2, k, ARRIBA, POSE.agarre, ARRIBA.x - 30);
  const sube = accEscalar(V2, ARRIBA.y + 170, ARRIBA.y, interpolate(f, [0, fC - 10], [0, 1], cl), 2);
  const corte = c.y > V2.pie - 1.5 * 170, p = k <= 0 ? sube.p : corte ? { x: c.x, y: V2.pie - 1.5 * 170 } : c;
  const pts = [AE, ...V2.chapas.map((_, i) => V2.mos(i)), { ...nudo(p), sag: 6 }];
  const cyA = interpolate(p.y, [ARRIBA.y, V2.pie], [ARRIBA.y + 120, V2.pie - 500], cl), zA = interpolate(f, [0, fC + 40], [1.35, 1.1], cl);
  if (f < fSu) return (
    <AbsoluteFill>
      <Gym via={V2} cx={V2.xF(ARRIBA.y) + 190} cy={cyA} z={zA}>
        <Coach habla={f} /><Amiga />
        <Soga pts={pts} />
        <Persona p={p} ang={k > 0 ? c.ang : sube.ang} aspecto={ELLA} cara={k > 2 ? "miedo" : "normal"} />
        <Cota x={V2.xF(ARRIBA.y) + 330} y={ARRIBA.y} largo={13 * 170} suelo={V2.suelo} texto="13 m" color={AMA} />
      </Gym>
      {corte && <AbsoluteFill style={{ background: "rgba(7,9,13,.94)" }}><div style={{ position: "absolute", top: 760, width: 1080, textAlign: "center", fontFamily: F, fontWeight: 900, fontSize: 150, color: "#fff", WebkitTextStroke: `10px ${T}`, paintOrder: "stroke" }}>13 m</div></AbsoluteFill>}
      <Chip texto="RECREACIÓN · 2024" top={430} tam={40} />
    </AbsoluteFill>
  );
  // B · antes de la caída: él habla con otra persona; lupa a las manos (sin mano de freno)
  if (f < fSe) {
    const g = f - fSu, kL = interpolate(f, [fFr - 10, fFr], [0, 1], cl);
    return (
      <AbsoluteFill>
        <Gym via={V2} cx={XE + 120} cy={V2.pie - 260} z={interpolate(g, [0, 40], [1.35, 1.5], cl)}>
          <Coach habla={f} /><Amiga />
          <Soga pts={[AE, { ...V2.mos(0), sag: 30 }]} />
        </Gym>
        <Bocadillo x={760} y={700} texto="…y entonces…" s={interpolate(g, [2, 8], [0, 1], cl)} />
        <Lupa x={330} y={1250} r={230} k={kL} fondo="#3B3240">
          <g transform="translate(0 10)"><Grigri x={0} y={0} s={0.5} corre={Math.max(0, f - fFr) * 30} /></g>
          <circle cx={30} cy={160} r={70} fill="none" stroke={ROJO} strokeWidth={14} strokeDasharray="22 14" />
        </Lupa>
        <Chip texto="SIN MANO DE FRENO" top={1520} k={interpolate(f, [fFr, fFr + 6], [0, 1], cl)} tam={52} color="rgba(229,72,59,.95)" />
        <Chip texto="RECREACIÓN · 2024" top={430} tam={40} />
      </AbsoluteFill>
    );
  }
  // C · las lesiones
  const g = f - fSe, fE = pal("espalda") ?? fSe + 10, fP = pal("pies.") ?? fSe + 30;
  return (
    <AbsoluteFill style={{ background: "#0B0F16" }}>
      <div style={{ position: "absolute", top: 760, width: 1080, textAlign: "center", fontFamily: F, fontWeight: 900, fontSize: 120, color: ROJO, WebkitTextStroke: `10px ${T}`, paintOrder: "stroke", transform: `scale(${interpolate(g, [0, 6], [0.7, 1], { ...cl, easing: Easing.out(Easing.back(2)) })})` }}>AL SUELO</div>
      <Chip texto="ESPALDA ROTA" top={1040} k={interpolate(f, [fE - 2, fE + 6], [0, 1], cl)} tam={60} color="rgba(229,72,59,.95)" />
      <Chip texto="LOS DOS PIES ROTOS" top={1170} k={interpolate(f, [fP - 4, fP + 4], [0, 1], cl)} tam={60} color="rgba(229,72,59,.95)" />
    </AbsoluteFill>
  );
};
