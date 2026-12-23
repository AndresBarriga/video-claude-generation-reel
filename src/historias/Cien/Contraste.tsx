// E138 · hoja v2 (23-dic, tras elegir C): arranque con quien asegura y los seis pares ANTES / AHORA. Solo para decidir.
import React from "react";
import { AbsoluteFill } from "remotion";
import { fuenteTitulo } from "../../tema";
import { Zapato } from "../Boreal/Zapato";
import { Cuadro, FILAS, P, Presas, suelta, type Q } from "./Arranques";
import { Escuela, Hombro, Lupa, ParedAlpina, Suelo } from "./Asegurar";
import { Cabo, T, type V } from "./Cabo";
import { Cuerpo } from "./Cuerpo";
import { CuerdaAhora, CuerdaAntes, DefsMat, SeguroAhora, SeguroAntes } from "./Materiales";
import { Lado, Muro, PieGrande } from "./Muro";
const GOMA = <Lado><g transform="translate(6 -4) scale(1.22) rotate(-2)"><g transform="scale(20.4) translate(-27.4 -0.3)"><path d="M-0.8 -33 L-5.6 -90 L8.3 -90 L9.6 -34 Z" fill="#2E3440" stroke={T} strokeWidth={0.45} /></g><Zapato viejo={false} /></g></Lado>, CANAMO = <Lado><PieGrande ang={-2} /></Lado>;
const CLAVO = <Muro cam={{ x: 0, y: 0, z: 1 }} grieta={-10}><DefsMat /><g transform="translate(-10 -190) scale(1.32)"><SeguroAntes /><Cabo w={40} p={[[390, -1000], [330, -420], [250, 0], [176, 210], [150, 330], [120, 560], [150, 900], [110, 1300]] as V[]} /><SeguroAntes frente /></g></Muro>;
const CHAPA = <Muro cam={{ x: 0, y: 0, z: 1 }}><DefsMat /><g transform="translate(0 -290) scale(1.02)"><SeguroAhora /><Cabo w={48} moderna p={[[420, -1000], [350, -100], [220, 420], [70, 610], [10, 700], [-30, 900], [10, 1300], [-30, 1700]] as V[]} /><SeguroAhora frente /></g></Muro>;
const cintura = (viejo: boolean) => <Muro cam={{ x: 0, y: 6, z: 4.3 }}><Presas /><Cuerpo p={P.sube} g="normal" r={{ viejo }} baja={suelta} w={17} /></Muro>;
const cuerda = (n: boolean) => <Muro cam={{ x: 0, y: 0, z: 1 }}><DefsMat /><g transform="translate(70 -170) rotate(15)"><g opacity={0.35} transform="translate(34 40)"><rect x={-95} y={-60} width={190} height={1700} rx={60} fill="#3B2C38" /></g>{n ? <CuerdaAhora /> : <CuerdaAntes />}</g></Muro>;
const HOM = <Muro cam={{ x: 26, y: -56, z: 1.55 }}><Hombro /></Muro>, GRI = <Muro cam={{ x: 26, y: -56, z: 1.55 }}><Suelo /><g transform="scale(.6)"><Lupa x={360} y={-330} rr={205} /></g></Muro>;
const c = FILAS[2].f, V2: Q[] = [c[0], { t: ["Y ESTO,", "UNA CHAPA"], sub: "Y esto, una chapa.", e: CLAVO }, c[3],
  { t: ["SU COMPAÑERO,", "CON EL HOMBRO"], sub: "Lo para su compañero. Con el hombro.", e: HOM },
  { t: ["HOY, TÚ", "CALIENTAS"], col: "#5AD08C", sub: "Hoy, con ese grado, calientas.", e: c[4].e },
  { t: ["CÁÑAMO.", "GOMA."], sub: "Suela de cáñamo. Goma.", e: <><div style={{ position: "absolute", inset: 0 }}>{GOMA}</div><div style={{ position: "absolute", left: 0, top: 0, width: 520, height: 1920, overflow: "hidden" }}>{CANAMO}</div><div style={{ position: "absolute", left: 513, top: 0, width: 14, height: 1920, background: "#fff", boxShadow: `0 0 0 6px ${T}` }} /></> }];
const A = (t: string[], sub: string, e: React.ReactNode, col = "#F0D79F"): Q => ({ t, sub, e, col }), V = "#5AD08C";
const FIL: { n: string; d: string; s: string[]; f: Q[] }[] = [
  { n: "Arranque C, retocado", d: "ahora sale quien asegura, y el tuyo ya no es «la misma vía»: es el mismo grado", s: ["0 s", "2 s", "3,5 s", "5 s", "8 s", "14 s"], f: V2 },
  { n: "ANTES · 1926", d: "los seis pares, con el mismo encuadre: una línea barre la pantalla y cambia el objeto", s: ["pies", "cintura", "cuerda", "seguro", "quien asegura", "la vía"], f: [A(["SUELA DE", "CÁÑAMO"], "Suela de cáñamo.", CANAMO), A(["UN NUDO EN", "LA BARRIGA"], "Un nudo en la barriga.", cintura(true)), A(["CASI NO", "ESTIRA"], "Una cuerda que casi no estira.", cuerda(false)), A(["UN", "CLAVO"], "Un clavo en una grieta.", CLAVO), A(["EL", "HOMBRO"], "El hombro.", HOM), A(["15 CLAVOS", "EN TOTAL"], "Más de mil metros. Quince clavos.", <ParedAlpina />)] },
  { n: "AHORA", d: "", s: ["pies", "cintura", "cuerda", "seguro", "quien asegura", "la vía"], f: [A(["", "GOMA"], "Goma.", GOMA, V), A(["", "ARNÉS"], "Un arnés.", cintura(false), V), A(["ESTIRA", "Y FRENA"], "Una que te frena suave.", cuerda(true), V), A(["", "CHAPA"], "Una chapa.", CHAPA, V), A(["", "APARATO"], "Un aparato que ayuda a frenar.", GRI, V), A(["UNA CHAPA", "CADA POCO"], "Los que tú chapas en una vía.", <Escuela />, V)] }];
export const HojaContraste: React.FC = () => (<AbsoluteFill style={{ background: T, fontFamily: fuenteTitulo }}>{FIL.map((q, j) => <React.Fragment key={j}>
  <div style={{ position: "absolute", left: 24, top: 18 + j * 760, color: "#fff", fontSize: 46, fontWeight: 800 }}>{q.n} <span style={{ color: "#FFC83D", fontSize: 32 }}>{q.d && `· ${q.d}`}</span></div>
  {q.f.map((k, i) => <div key={i} style={{ position: "absolute", left: 24 + i * 384, top: 86 + j * 760, width: 368, height: 654, overflow: "hidden", borderRadius: 14 }}><div style={{ transform: "scale(.3407)", transformOrigin: "0 0" }}><Cuadro q={k} /></div><div style={{ position: "absolute", left: 10, top: 10, background: T, color: "#fff", fontSize: 26, padding: "2px 12px", borderRadius: 10 }}>{q.s[i]}</div></div>)}</React.Fragment>)}</AbsoluteFill>);
export const CuadroV2: React.FC<{ j: number; i: number }> = ({ j, i }) => <Cuadro q={FIL[j].f[i]} />;
