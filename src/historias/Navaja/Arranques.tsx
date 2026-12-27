// E145 · Hoja de los 3 arranques (puerta 1) y las dos stories para preguntar. Solo para elegir.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Escalador } from "../../piezas/Escalador";
import { fuenteTexto, fuenteTitulo } from "../../tema";
import { Hoja } from "../Etiqueta/Arranques";
import type { F } from "../Etiqueta/planos";
import type { Cam } from "../Vertigo/mundo";
import { AMA, Anclaje, ARR, Arriba, Borde, CaraGrande, Entera, Gorda, Hueco, N, Navaja, ParedMedia, QUIEN, Rapela, ROJ, Sogas, T, Tope, XM, yM } from "./dibujo";
const cam: Cam = { pos: [0, 0, 1], mira: [0, 0, 0], f: 1000 };
const xr = XM - 34;
const Cuelga5 = ({ id }: { id: string }) => <ParedMedia x={720} suelo={1850}><Rapela id={id} v={[560, 790]} pared={720} arriba={-40} s={1.3} cola={34} cabeza={34} /><Hueco x={420} a={905} b={1830} t="5 m" /></ParedMedia>;
const Agachado = ({ corta }: { corta?: boolean }) => <Borde><Anclaje v={[980, 1100]} s={0.9} /><Sogas w={17} d="M980 1112 C900 1150 840 1118 740 1122 H520 Q478 1122 474 1180 L470 1960" /><path d="M800 1010 Q900 1130 966 1108" fill="none" stroke={T} strokeWidth={19} strokeLinecap="round" /><path d="M800 1010 Q900 1130 966 1108" fill="none" stroke="#3D7FD0" strokeWidth={10} strokeLinecap="round" /><Escalador x={790} y={1024} s={2} mira={-1} quien="joe" angulos={{ torso: 40, cabeza: 6, brazoA: [34, 26], brazoB: [58, 40], piernaA: [100, -30], piernaB: [80, -20] }} navaja={corta} aspecto={QUIEN} cara={corta ? "esfuerzo" : "serio"} pies="#E2533F" /></Borde>;
const Marcas = () => <g>{[[5, "5"], [15, "15"], [25, "25"], [35, "35"]].map(([m, t]) => <g key={t}><path d={`M${xr - 26} ${yM(m as number)} H${xr + 26}`} stroke={T} strokeWidth={20} strokeLinecap="round" /><path d={`M${xr - 26} ${yM(m as number)} H${xr + 26}`} stroke={AMA} strokeWidth={9} strokeLinecap="round" /><N x={410} y={yM(m as number)} t={`${t} m`} a={[xr - 24, yM(m as number)]} col={AMA} s={0.95} /></g>)}</g>;
const Cuerda50 = () => <g><Sogas w={12} d={`M${xr} ${ARR + 14} V${yM(50)}`} /><Tope v={[xr, yM(50)]} s={0.8} /></g>;
const Corte = ({ filo = 0 }: { filo?: number }) => <Borde y={1500} x={760}><Gorda d="M420 -20 V1940" /><g transform={`translate(${filo} 0)`}><Navaja v={[800, 1090]} rot={-82} s={1.05} brazo={[-60, 560]} /></g>{filo < 0 && <g stroke="#FF6A1F" strokeWidth={9} strokeLinecap="round">{[[372, 1010, 330, 968], [366, 1046, 312, 1040], [374, 1084, 334, 1124]].map((l) => <path key={l[1]} d={`M${l[0]} ${l[1]} L${l[2]} ${l[3]}`} />)}</g>}</Borde>;
const Una = () => <ParedMedia x={860}><Navaja v={[500, 1210]} rot={-14} s={1.25} brazo={[330, 640]} /></ParedMedia>;
export const FILAS: { n: string; d: string; f: F[] }[] = [
  { n: "A · Le faltan cinco metros", d: "Reto. Ya ha fallado: ¿por dónde había que cortar?", f: [
    { cam, t: ["LE FALTAN", "5 METROS"], col: ROJ, sub: "Le faltan cinco metros.", m: () => <Cuelga5 id="a0" /> },
    { cam, t: ["NO HAY", "MÁS CUERDA"], sub: "Y no hay más cuerda.", m: () => <ParedMedia x={800}><Rapela id="a1" v={[470, 1240]} pared={800} arriba={-40} s={2.7} cola={70} cabeza={34} cara="esfuerzo" /></ParedMedia> },
    { cam, t: ["TUVO QUE CORTARLA", "Y CORTÓ MAL"], tam: 92, col: ROJ, sub: "Tuvo que cortarla. Y cortó mal.", m: () => <Corte filo={-20} /> },
    { cam, t: ["¿POR DÓNDE", "CORTAS TÚ?"], sub: "¿Por dónde cortas tú?", m: () => <Agachado /> },
    { cam, t: ["60 DE PARED", "50 DE CUERDA"], tam: 104, sub: "Pared de 60. Cuerda de 50.", m: () => <Entera><Cuerda50 /><Hueco x={xr} a={yM(52.5)} b={yM(59.4)} t="FALTA" s={0.6} tx={410} /><Arriba /><CaraGrande v={[210, 850]} hacia={[XM + 20, ARR - 40]} r={125} /></Entera> },
  ] },
  { n: "B · Solo tienes una navaja", d: "Decisión. ¿Qué harías tú?", f: [
    { cam, t: ["NO LLEGA", "AL SUELO"], col: ROJ, sub: "Tu cuerda no llega al suelo.", m: () => <Entera cotas={false}><Cuerda50 /><Hueco x={xr} a={yM(52.5)} b={yM(59.4)} t="FALTA" s={0.6} tx={410} /><Arriba /><CaraGrande v={[260, 900]} hacia={[XM + 20, ARR - 40]} r={190} /></Entera> },
    { cam, t: ["Y SOLO TIENES", "UNA NAVAJA"], tam: 104, sub: "Y solo tienes una navaja.", m: () => <Una /> },
    { cam, t: ["¿LA", "CORTAS?"], sub: "¿La cortas?", m: () => <Corte /> },
    { cam, t: ["SI CORTAS", "MAL…"], col: ROJ, sub: "Si cortas mal…", m: () => <Agachado corta /> },
    { cam, t: ["TE QUEDAS", "AQUÍ"], col: ROJ, sub: "…te quedas aquí.", m: () => <Cuelga5 id="b5" /> },
  ] },
  { n: "C · Corta tu única cuerda", d: "Choque. ¿Cómo que la corto?", f: [
    { cam, t: ["CORTA", "TU CUERDA"], col: ROJ, sub: "Corta tu única cuerda.", m: () => <Corte filo={-20} /> },
    { cam, t: ["O NO", "BAJAS"], sub: "O no bajas de aquí.", m: () => <Agachado /> },
    { cam, t: ["60 DE PARED", "50 DE CUERDA"], tam: 104, sub: "Pared de 60. Cuerda de 50.", m: () => <Entera><Cuerda50 /><Arriba /></Entera> },
    { cam, t: ["¿POR", "DÓNDE?"], sub: "¿Por dónde la cortas?", m: () => <Entera cotas={false}><Cuerda50 /><Marcas /><Arriba /></Entera> },
    { cam, t: ["SI FALLAS,", "TE QUEDAS AQUÍ"], tam: 100, col: ROJ, sub: "Si fallas, te quedas aquí.", m: () => <Cuelga5 id="c5" /> },
  ] },
];
export const HojaNavaja: React.FC<{ solo?: number }> = ({ solo }) => <Hoja filas={FILAS} solo={solo} />;
const Txt: React.FC<{ y: number; tam?: number; col?: string; children: React.ReactNode; caja?: boolean }> = ({ y, tam = 92, col = "#fff", children, caja }) => <div style={{ position: "absolute", top: y, width: 1080, textAlign: "center", fontFamily: caja ? fuenteTexto : fuenteTitulo, fontWeight: caja ? 700 : 800, fontSize: tam, lineHeight: 1.12, color: col, ...(caja ? {} : { WebkitTextStroke: `20px ${T}`, paintOrder: "stroke fill" }) }}>{caja ? <span style={{ display: "inline-block", background: "rgba(20,27,38,.9)", borderRadius: 22, padding: "14px 30px" }}>{children}</span> : children}</div>;
/** Stories: 1 = el problema; 2 = cómo funciona el corte y la pregunta (hueco abajo para la pegatina). */
export const StoryNavaja: React.FC<{ n?: 1 | 2 }> = ({ n = 1 }) => <AbsoluteFill>{n === 1 ? <><svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><g><Entera><Cuerda50 /><Hueco x={xr} a={yM(52.5)} b={yM(59.4)} t="NO LLEGA" s={0.6} tx={330} /><Arriba /><CaraGrande v={[230, 860]} hacia={[XM + 20, ARR - 40]} r={150} /><N x={330} y={yM(30)} t="CUERDA: 50 m" a={[xr - 8, yM(30)]} col="#FF8A4C" s={0.9} /></Entera></g></svg><Txt y={260} tam={104}>¿CÓMO BAJAS<br /><span style={{ color: AMA }}>DE AQUÍ?</span></Txt><Txt y={1770} tam={44} caja>Una cuerda. Una navaja. Una sola parada.</Txt></>
  : <><AbsoluteFill style={{ background: "#1D2C40" }} /><svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
    {[270, 810].map((x, i) => <g key={x}><rect x={x - 236} y={520} width={472} height={640} rx={36} fill="#CDD3DE" stroke={T} strokeWidth={8} /><Anclaje v={[x, 640]} />
      <path d={`M${x} 652 V850`} stroke="#2F6DB5" strokeWidth={30} strokeLinecap="round" /><path d={`M${x} 652 V850`} stroke="#5FA9E8" strokeWidth={20} strokeLinecap="round" /><ellipse cx={x} cy={880} rx={24} ry={32} fill="none" stroke="#2F6DB5" strokeWidth={22} /><ellipse cx={x} cy={880} rx={24} ry={32} fill="none" stroke="#5FA9E8" strokeWidth={13} />
      {i === 0 ? <Sogas w={18} d={`M${x - 26} 1120 V930 Q${x - 26} 896 ${x} 896 Q${x + 26} 896 ${x + 26} 930 V1120`} /> : <><Sogas w={18} d={`M${x - 26} 960 V930 Q${x - 26} 896 ${x} 896 Q${x + 26} 896 ${x + 26} 930 V1120`} /><path d={`M${x + 100} 940 V1080 M${x + 66} 1046 L${x + 100} 1084 L${x + 134} 1046`} fill="none" stroke={T} strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" /><path d={`M${x + 100} 940 V1080 M${x + 66} 1046 L${x + 100} 1084 L${x + 134} 1046`} fill="none" stroke={AMA} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" /></>}</g>)}
    <N x={270} y={750} t="SE QUEDA" col="#5FA9E8" s={0.72} /></svg>
    <Txt y={235} tam={92}>CORTAS LA CUERDA<br /><span style={{ color: AMA }}>EN DOS</span></Txt>
    <div style={{ position: "absolute", top: 1185, left: 34, width: 472, textAlign: "center", color: "#fff", fontFamily: fuenteTexto, fontWeight: 700, fontSize: 42, lineHeight: 1.2 }}>Un trozo se queda arriba. El otro pasa doblado por su punta.</div><div style={{ position: "absolute", top: 1185, left: 574, width: 472, textAlign: "center", color: "#fff", fontFamily: fuenteTexto, fontWeight: 700, fontSize: 42, lineHeight: 1.2 }}>Bajas, tiras de un lado y lo recuperas para seguir.</div>
    <Txt y={1385} tam={76}>¿CUÁNTOS METROS<br /><span style={{ color: AMA }}>DEJAS ARRIBA?</span></Txt></>}</AbsoluteFill>;
