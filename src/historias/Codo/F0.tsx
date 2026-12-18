// F0 v5: escalador del kit estirando el antebrazo contra la pared del rocódromo (palma en la pared, dedos abajo); el codo late
// en rojo; «CALIENTAS · ESTIRAS» → «Y DUELE IGUAL». Lo que crees que te protege… y duele igual (molde protegido-y-falla).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Escalador, type Angulos } from "../../piezas/Escalador";
import { Caja, Late, K } from "./comun";

const S = 4.3, HX = 400, HY = 1420; // cadera
const ESTIRA: Angulos = { torso: 8, cabeza: 6, brazoA: [92, 90], brazoB: [60, 100], piernaA: [8, 0], piernaB: [-10, 0] };
const ASPECTO = { chaqueta: "#C8553D", chaquetaSombra: "#8F3A29", pantalon: "#2E3440", casco: null, pelo: "#2A1B14", peinado: "corto" as const, barba: "#2A1B14", piel: "#C99A72", pielSombra: "#A67A55", manos: "piel" as const, arnes: false };
const rad = (g: number) => (g * Math.PI) / 180;
const ext = (x: number, y: number, a: number, L: number): [number, number] => [x + Math.sin(rad(a)) * L, y + Math.cos(rad(a)) * L];

export const Rocodromo: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
    <defs><linearGradient id="salaF0" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#14232E" /><stop offset="1" stopColor="#21394A" /></linearGradient></defs>
    <rect width={1080} height={1920} fill="url(#salaF0)" />
    {[180, 420, 660].map((y) => <rect key={y} x={-20} y={y} width={700} height={14} fill="#1B2E3B" />)}
    <rect x={862} y={0} width={240} height={1920} fill="#2C4A4E" stroke="#0B1624" strokeWidth={10} />
    {[[960, 520, "#E8C547"], [1010, 860, "#C8566B"], [950, 1240, "#4F7FC9"], [1020, 1560, "#6FA34A"], [990, 300, "#E8E4DA"]].map(([x, y, c], i) => <ellipse key={i} cx={x as number} cy={y as number} rx={44} ry={30} fill={c as string} stroke="#0B1624" strokeWidth={7} />)}
    <rect x={0} y={1700} width={1080} height={220} fill="#2C5D86" /><rect x={0} y={1700} width={1080} height={18} fill="#3C76A8" />
    {children}
  </svg>
);

/** Plano del escalador. `circulos` = calienta con círculos de brazo; `z` = zoom hacia el codo; `rotulo` = texto grande. */
export const EscenaF0: React.FC<{ f: number; rotulo?: string | null; rotuloK?: number; rotuloColor?: string; circulos?: number; z?: number; children?: React.ReactNode }> = ({ f, rotulo = null, rotuloK = 1, rotuloColor = "#fff", circulos = 0, z = 1, children }) => {
  const balanceo = Math.sin(f / 10) * 3; // se inclina hacia la pared y vuelve: está estirando
  const giro = 90 + 75 * Math.sin(f / 4); // calentar: círculos de brazo
  const brazo: [number, number] = circulos > 0 ? [giro, giro + 12] : [92 - balanceo * 0.5, 90 - balanceo * 0.5];
  const a: Angulos = { ...ESTIRA, torso: ESTIRA.torso + (circulos ? 0 : balanceo), brazoA: brazo, brazoB: circulos ? [-giro * 0.6, -giro * 0.5] : ESTIRA.brazoB };
  const hombro = ext(0, 0, 180 - a.torso, 88), codo = ext(hombro[0], hombro[1], a.brazoA[0], 52);
  const cx = HX + codo[0] * S, cy = HY + codo[1] * S;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: `${cx}px ${cy}px` }}>
        <Rocodromo>
          <Escalador x={HX} y={HY} quien="joe" angulos={a} cara={circulos ? "esfuerzo" : "dolor"} s={S} aspecto={ASPECTO} />
          <circle cx={cx} cy={cy} r={34} fill="#FF3B2E" stroke="#0B1624" strokeWidth={6} />
          <Late x={cx} y={cy} f={f} r={58} />
          {children}
        </Rocodromo>
      </AbsoluteFill>
      {rotulo && <Caja texto={rotulo} k={rotuloK} color={rotuloColor} tinta={rotuloColor === "#fff" ? K.tinta : "#fff"} tam={rotulo.length > 14 ? 70 : 104} />}
    </AbsoluteFill>
  );
};
