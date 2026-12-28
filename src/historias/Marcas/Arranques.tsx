// E147 «Las marcas negras» · hoja de la puerta 1: 3 arranques y 5 escenas clave del cuerpo. Solo para elegir.
import React from "react";
import type { Postura } from "../Giro/Espalda";
import { Aro, AM, Flecha, HojaFilas, RO, VE, type Fila } from "../../piezas/HojaFilas";
import { AZ, GS, NA, Presa, VD } from "../Altos/muro";
import { Apoyo, Goma, Mano, Pie, Quien, Roca, Roco, Tiza } from "./dibujo";
const P = (o: Partial<Postura>): Postura => ({ cadera: { x: 540, y: 1100 }, incl: 0, manoD: { x: 655, y: 690 }, manoI: { x: 415, y: 720 }, pieD: { x: 650, y: 1390 }, pieI: { x: 430, y: 1400 }, codoD: 1, codoI: -1, mira: 1, ...o });
/* roco */
const MANOS = <><Mano x={660} y={700} w={1.25} /><Mano x={410} y={730} w={1.15} /></>;
const PIES3 = <><Presa x={300} y={1450} c={GS[0]} s={GS[1]} o={GS[2]} w={1.5} /><Presa x={560} y={1540} c={GS[0]} s={GS[1]} o={GS[2]} w={1.2} /><Tiza x={560} y={1540} s={1.1} /><Presa x={800} y={1430} c={GS[0]} s={GS[1]} o={GS[2]} w={0.9} pie /><Goma x={800} y={1412} w={92} a={34} /></>;
const N3 = <><Aro x={300} y={1450} r={118} n="1" c="#fff" /><Aro x={560} y={1540} r={104} n="2" c="#fff" /><Aro x={800} y={1430} r={92} n="3" c="#fff" /></>;
const AIRE = P({ pieD: { x: 640, y: 1330 }, pieI: { x: 470, y: 1360 }, puntaD: 40, puntaI: 40 });
/* roca: manos blancas y cuatro apoyos */
const AP: [number, number, number][] = [[350, 1500, 1.25], [735, 1390, 1.15], [400, 1230, 1.1], [790, 1110, 1.2]];
/** Repisas limpias: están, pero nadie las ha pisado. */
const SENUELO: [number, number, number][] = [[190, 1330, 0.8], [585, 1570, 0.9], [905, 1290, 0.8]];
const PARED = (negro = 0.5) => <Roca><Apoyo x={655} y={712} w={1.2} blanco k={1} /><Apoyo x={415} y={742} w={1.1} blanco k={2} /><Apoyo x={600} y={400} w={1.1} blanco k={3} />{SENUELO.map(([x, y, w], i) => <Apoyo key={x + y} x={x} y={y} w={w} k={i + 11} />)}{AP.map(([x, y, w], i) => <Apoyo key={i} x={x} y={y} w={w} negro={negro} k={i + 4} />)}</Roca>;
const BUSCA = P({ cadera: { x: 540, y: 1085 }, pieD: { x: 612, y: 1370 }, pieI: { x: 520, y: 1392 }, puntaD: 38, puntaI: 30, mira: -1 });
/* primer plano: presa grande ×3,4 en el mundo 540,1130 */
const G = (c: string[], hijos: React.ReactNode, tras?: React.ReactNode) => <Roco><g transform="translate(540 1130)">{tras}<g transform="scale(3.6)"><Presa x={0} y={0} c={c[0]} s={c[1]} o={c[2]} /></g>{hijos}</g></Roco>;
const FILAS: Fila[] = [
  { n: "A · ¿Y los pies?", d: "Choque. Todos miran lo blanco", f: [
    { t: ["LO BLANCO,", "LAS MANOS"], col: "#fff", sub: "Lo blanco, las manos.", z: [540, 850, 1.75], m: <Roco>{MANOS}<Quien p={AIRE} g="esfuerzo" /></Roco> },
    { t: ["¿Y LOS", "PIES?"], col: RO, sub: "¿Y los pies?", z: [560, 1130, 1.42], m: <Roco>{MANOS}<Goma x={715} y={1330} w={120} a={110} /><Quien p={AIRE} g="esfuerzo" /></Roco>, encima: <path d="M400 1500 l-10 54 M452 1506 l0 54 M690 1470 l12 54" stroke="#fff" strokeWidth={13} strokeLinecap="round" /> },
    { t: ["MIRA", "LO NEGRO"], sub: "Mira lo negro.", z: [540, 1130, 1], m: <Roco><Goma x={540} y={1130} w={420} a={400} n={34} /></Roco>, encima: <Flecha a={[230, 760]} b={[400, 960]} w={24} /> },
    { t: ["AQUÍ HUBO", "UN PIE"], sub: "Aquí pisó alguien.", z: [560, 1090, 1.36], m: <Roco>{MANOS}<Goma x={690} y={1390} w={120} a={90} /><Quien p={P({ pieD: { x: 690, y: 1390 }, pieI: { x: 470, y: 1370 }, puntaI: 36 })} g="alivio" /></Roco> },
    { t: ["Y TE DICE", "CÓMO"], sub: "Y según dónde esté, te dice cómo.", m: G(AZ, <><Goma x={0} y={-62} w={300} a={90} n={24} /></>), encima: <><Flecha a={[250, 760]} b={[420, 990]} w={22} /></> }] },
  { n: "B · ¿Cuál pisas?", d: "Decisión. Tres apoyos y un pie en el aire", f: [
    { t: ["¿CUÁL", "PISAS?"], sub: "Tienes un pie en el aire.", z: [540, 1130, 1.02], m: <Roco>{MANOS}{PIES3}<Quien p={AIRE} g="miedo" />{N3}</Roco> },
    { t: ["LA MÁS", "GRANDE"], col: "#fff", sub: "¿La uno, la más grande?", z: [300, 1440, 2.9], m: <Roco>{PIES3}</Roco> },
    { t: ["LA MÁS", "BLANCA"], col: "#fff", sub: "¿La dos, la más blanca?", z: [560, 1530, 2.9], m: <Roco>{PIES3}</Roco> },
    { t: ["¿O LA", "MÁS FEA?"], sub: "¿O la tres, la más fea?", z: [800, 1420, 3.3], m: <Roco>{PIES3}</Roco> },
    { t: ["ALGUIEN YA", "TE LO DIJO"], sub: "La pared ya te lo está diciendo.", z: [600, 1130, 1.34], m: <Roco>{MANOS}{PIES3}<Quien p={AIRE} g="normal" /></Roco>, encima: <Aro x={808} y={1526} r={112} /> }] },
  { n: "C · Cuatro apoyos", d: "Reto (recomendado). Los buscas tú; se responden al final", f: [
    { t: ["4 APOYOS", "¿LOS VES?"], sub: "Aquí hay cuatro apoyos.", z: [560, 1110, 1.46], m: <>{PARED(1)}<Quien p={BUSCA} g="esfuerzo" /></> },
    { t: ["ELLA NO VE", "NINGUNO"], col: RO, tam: 104, sub: "Y ella no ve ninguno.", z: [560, 1390, 2.3], m: <>{PARED(1)}<Quien p={BUSCA} g="miedo" /></>, encima: <path d="M436 1196 l-16 70 M530 1232 l0 74 M700 1162 l20 66" stroke="#fff" strokeWidth={15} strokeLinecap="round" /> },
    { t: ["¿LOS VES", "TÚ?"], sub: "¿Los ves tú?", z: [560, 1130, 1.1], m: PARED(1) },
    { t: ["NO ES LO BLANCO", "ES LO NEGRO"], tam: 104, sub: "La pista no es lo blanco: es lo negro.", z: [735, 1390, 3.4], m: PARED(1), encima: <Flecha a={[250, 800]} b={[410, 1010]} w={24} /> },
    { t: ["PRIMERO,", "EN EL ROCO"], sub: "Míralo en el rocódromo y volvemos.", z: [540, 1130, 1.02], m: <Roco>{MANOS}<Presa x={350} y={1440} c={NA[0]} s={NA[1]} o={NA[2]} w={1} pie /><Goma x={350} y={1422} w={92} a={30} /><Presa x={740} y={1330} c={NA[0]} s={NA[1]} o={NA[2]} w={0.9} pie /><Goma x={740} y={1312} w={84} a={30} /><Quien p={P({ pieD: { x: 730, y: 1316 }, pieI: { x: 360, y: 1424 } })} /></Roco> }] },
  { n: "Las escenas del cuerpo", d: "dónde está la goma = qué hace el pie", s: ["s 9", "s 13", "s 17", "s 21", "s 28"], f: [
    { t: ["ENCIMA:", "SE PISA"], col: VE, sub: "Encima: ahí se pisa.", m: G(NA, <><Goma x={0} y={-62} w={330} a={80} n={24} /><Pie x={20} y={-86} s={1.55} rot={4} pierna={-96} /></>) },
    { t: ["DEBAJO:", "LA PUNTA"], col: VE, sub: "Debajo: engancha la punta.", m: G(AZ, <><Goma x={40} y={96} w={300} a={90} n={24} /><Pie x={-70} y={275} s={1.55} rot={-4} pierna={-122} /></>), encima: <Flecha a={[760, 1520]} b={[760, 1330]} c={VE} w={24} curva={0} /> },
    { t: ["AL LADO:", "EL TALÓN"], col: VE, sub: "Al lado: va el talón.", z: [680, 1130, 1], m: G(VD, <><Goma x={262} y={-10} w={110} a={150} n={20} /><Pie x={468} y={30} s={1.45} rot={-14} pierna={-128} /></>), encima: <Flecha a={[800, 1380]} b={[600, 1380]} c={VE} w={24} curva={0} /> },
    { t: ["SIN PRESA:", "APRIETA"], col: VE, sub: "¿Y sin presa? El pie, contra la pared.", m: <Roco><Goma x={600} y={1190} w={330} a={330} n={34} /><Pie x={500} y={1150} s={1.7} rot={-34} pierna={-104} /></Roco> },
    { t: ["AHORA", "SÍ LOS VES"], col: VE, sub: "Ahora, en la roca.", z: [560, 1080, 1.02], m: <>{PARED(1)}<Quien p={P({ cadera: { x: 560, y: 1040 }, pieI: { x: 425, y: 1222 }, pieD: { x: 730, y: 1382 }, rodI: 1 })} g="alivio" />{AP.map(([x, y], i) => <Aro key={i} x={x} y={y} r={88} n={String(i + 1)} />)}</> }] },
];
export const HojaMarcas: React.FC = () => <HojaFilas filas={FILAS} />;
