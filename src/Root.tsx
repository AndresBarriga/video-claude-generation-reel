import React from "react";
import { Composition, staticFile } from "remotion";
import { Reel } from "./Reel";
import { Vacio } from "./historias/Vacio";
import { Poses } from "./historias/Poses";
import { Pegue } from "./historias/Pegue";
import { Bloque } from "./historias/Bloque";
import { Pierna } from "./historias/Pierna";
import { Traductor } from "./historias/Traductor";
import { Beta } from "./historias/Beta";
import { Presa } from "./historias/Presa";
import { ChatRechazo } from "./historias/Chat";
import { Asmr } from "./historias/Asmr";
import { Honnold } from "./historias/Honnold";
import { Grossglockner } from "./historias/Grossglockner";
import { Hippies } from "./historias/Hippies";
import { Puerta } from "./historias/Puerta";
import { Descanso } from "./historias/Descanso";
import { Pump } from "./historias/Pump";
import { Rapel } from "./historias/Rapel";
import { Asegurador } from "./historias/Asegurador";
import { Everest } from "./historias/Everest";
import { Cuerda } from "./historias/Cuerda";
import { Nanga } from "./historias/Nanga";
import { Ferrata } from "./historias/Ferrata";
import { FreeBase } from "./historias/FreeBase";
import { Suelta } from "./historias/Suelta";
import { Factor } from "./historias/Factor";
import { Chapa } from "./historias/Chapa";
import { Agarra } from "./historias/Agarra";
import { Freno } from "./historias/Freno";
import { Catalogo } from "./historias/Catalogo";
import { InfoDemo } from "./historias/InfoDemo";
import { GatosV2 } from "./historias/GatosV2";
import { CintaV2, CintaV2R } from "./historias/CintaV2";
import { PumpV2 } from "./historias/PumpV2";
import { Miedo } from "./historias/Miedo";
import { Frenada } from "./historias/Frenada";
import { Descuelgue } from "./historias/Descuelgue";
import { Ninguno } from "./historias/Ninguno";
import { Maniobra } from "./historias/Maniobra";
import { Palo } from "./historias/Palo";
import { Nudo } from "./historias/Nudo";
import { Reuniones } from "./historias/Reuniones";
import { Kalymnos } from "./historias/Kalymnos";
import { Potrero } from "./historias/Potrero";
import { Mosqueton } from "./historias/Mosqueton";
import { Check } from "./historias/Check";
import { Partner } from "./historias/Partner";
import { GuiaDib } from "./historias/Reuniones/Guia";
import { DescuelguePortada } from "./historias/Descuelgue/Portada";
import { FrenadaPortada } from "./historias/Frenada/Portada";
import { FrenadaPortadaE80 } from "./historias/Frenada/G2Portada";
import { Grados } from "./historias/Grados";
import { GradosB } from "./historias/GradosB";
import { TestDedos } from "./historias/TestDedos";
import { Apretar } from "./historias/Apretar";
import { Aprietas } from "./historias/Aprietas";
import { AprietasV2 } from "./historias/AprietasV2";
import { Fisico } from "./historias/Fisico";
import { Circuito } from "./historias/Circuito";
import { Setter } from "./historias/Setter";
import { Movil } from "./historias/Movil";
import { Sietec } from "./historias/Sietec";
import { Michi } from "./historias/Michi";
import { Hitos } from "./historias/Hitos";
import { Posicion } from "./historias/Posicion";
import { Edad } from "./historias/Edad";
import { Tormenta } from "./historias/Tormenta";
import { Desplome } from "./historias/Desplome";
import { Talon } from "./historias/Talon";
import { Tablero } from "./historias/Tablero";
import { Semana } from "./historias/Semana";
import { Adelanta } from "./historias/Adelanta";
import { PortadaAdelanta } from "./historias/Adelanta/Portada";
import { Codo } from "./historias/Codo";
import { Botas } from "./historias/Botas";
import { Rompe } from "./historias/Rompe";
import { Corazon } from "./historias/Corazon";
import { Tram } from "./historias/Tram";
import { Presas } from "./historias/Presas";
import { Altos } from "./historias/Altos";
import { Friend } from "./historias/Friend";
import { Tornillo } from "./historias/Tornillo";
import { Aviso } from "./historias/Aviso";
import { Tela } from "./historias/Tela";
import { Giro } from "./historias/Giro";
import { Hoja as HojaGiro } from "./historias/Giro/Hoja";
import { Boreal } from "./historias/Boreal";
import { Fuerza } from "./historias/Fuerza";
import { PoleasV2 } from "./historias/PoleasV2";
import { Poleas } from "./historias/Poleas";

import { Gatos } from "./historias/Gatos";
import { Cinta } from "./historias/Cinta";
import { LaPuertaBocetos } from "./historias/LaPuerta/Bocetos";
import { LaPuerta } from "./historias/LaPuerta";

const PLANTILLAS: Record<string, React.FC<{ datos: Datos }>> = { Croquis, ChatRechazo, Vacio, Pegue, Bloque, Pierna, Traductor, Beta, Presa, Asmr, Hippies, Puerta, Pump, Rapel, Asegurador, Poleas, Everest, Cuerda, Nanga, Ferrata, FreeBase, Suelta, Factor, Chapa, Descanso, Grossglockner, Honnold, Poses: Poses as any, Catalogo: Catalogo as any, Agarra, Freno, Gatos, Cinta, InfoDemo: InfoDemo as any, GatosV2, CintaV2, CintaV2R, PumpV2, Miedo, PoleasV2, Grados, GradosB, TestDedos, Boreal, Apretar, Aprietas, AprietasV2, Fisico, Fuerza, Frenada, Descuelgue, Ninguno, Maniobra, Palo, Nudo, Reuniones, Kalymnos, Potrero, Mosqueton, Check, Partner, Movil, Sietec, Michi, Hitos, Posicion, Edad, Tormenta, Codo, Botas, Rompe, Corazon, FrenadaPortada: FrenadaPortada as any, FrenadaPortadaE80: FrenadaPortadaE80 as any, DescuelguePortada: DescuelguePortada as any, LaPuertaBocetos, LaPuerta, Desplome, Talon, Tablero, Tram, Semana, Circuito, Setter, Presas, Altos, Friend, Vertigo, Cincuenta, Adelanta, Rutina, Anillo, Sexta, Cien, Tornillo, Aviso, Tela, Bajar, Panic, Toca, Marcas, Interior, Bloqueo, Giro, Dentro, Palanca, Diez, Columpio, TrampaAlto, Prusik: PrusikV };
const Video: React.FC<{ datos: Datos }> = ({ datos }) => {
  const C = (datos.plantilla && PLANTILLAS[datos.plantilla]) || Reel;
  return <C datos={datos} />;
};
/** Hoja de contacto en una sola página: muchos momentos del vídeo a la vez (`fr` = fotogramas). La usa tools/tira.mjs; con 3D es ~10 veces más rápido que `hoja`. */
const Tira: React.FC<{ datos: Datos; fr: number[]; cols: number; esc: number; total: number }> = ({ datos, fr, cols, esc, total }) => <div style={{ position: "absolute", inset: 0, background: "#000" }}>{fr.map((n, i) => <div key={i} style={{ position: "absolute", left: (i % cols) * (1080 * esc + 6), top: Math.floor(i / cols) * (1920 * esc + 6), width: 1080 * esc, height: 1920 * esc, overflow: "hidden" }}><div style={{ position: "absolute", width: 1080, height: 1920, transform: `scale(${esc})`, transformOrigin: "0 0" }}><Freeze frame={n}><Sequence durationInFrames={total}><Video datos={datos} /></Sequence></Freeze></div><div style={{ position: "absolute", left: 4, top: 4, background: "#000", color: "#fff", font: "700 18px sans-serif", padding: "1px 6px" }}>{(n / 30).toFixed(1)}</div></div>)}</div>;
import type { Datos } from "./tipos";
import { Freeze, Sequence, Still } from "remotion";
import { Dentro } from "./historias/Dentro";
import { HojaPalanca } from "./historias/Palanca/Arranques";
import { Columpio } from "./historias/Columpio";
import { HojaColumpio } from "./historias/Columpio/Arranques";
import { HojaPalanca2 } from "./historias/Palanca/Arranques2";
import { Palanca } from "./historias/Palanca";
import { HojaBajar } from "./historias/Bajar/Arranques";
import { Bajar } from "./historias/Bajar";
import { HojaFriend } from "./historias/Friend/Arranques";
import { Anillo } from "./historias/Anillo";
import { F0Anillo, HojaAnillo2 } from "./historias/Anillo/Hoja2";
import { HojaTornillo } from "./historias/Tornillo/Arranques";
import { HojaAviso } from "./historias/Aviso/Arranques";
import { HojaTela } from "./historias/Tela/Arranques";
import { HojaVertigo } from "./historias/Vertigo/Arranques";
import { Cien } from "./historias/Cien";
import { PiezaCien } from "./historias/Cien/Piezas3D";
import { RocaCien } from "./historias/Cien/Textura";
import { HojaCien } from "./historias/Cien/Arranques";
import { CuadroV2, HojaContraste } from "./historias/Cien/Contraste";
import { HojaRomo } from "./historias/Presas/HojaRomo";
import { Croquis } from "./historias/Croquis";
import { HojaAltos, HojaAltosElegido } from "./historias/Altos/Arranques";
import { HojaRosca } from "./historias/Rosca/Arranques";
import { HojaEtiqueta } from "./historias/Etiqueta/Arranques";
import { Bloqueo } from "./historias/Bloqueo";
import { HojaBloqueo, HojaBloqueo2 } from "./historias/Bloqueo/Arranques";
import { HojaNavaja, StoryNavaja } from "./historias/Navaja/Arranques";
import { PrusikV } from "./historias/Prusik";
import { HojaPrusik2, HojaPrusik3 } from "./historias/Prusik/Arranques2";
import { RocaRapel } from "./historias/Prusik/Textura";
import { PruebaCerca } from "./historias/Prusik/Cerca";
import { HojaPrusik, HojaPrusikClave } from "./historias/Prusik/Arranques";
import { FondoPanic, HojaPanic } from "./historias/Panic/Arranques";
import { Rutina } from "./historias/Rutina";
import { HojaRutina, HojaRutina2 } from "./historias/Rutina/Arranques";
import { Cincuenta } from "./historias/Cincuenta";
import { Toca } from "./historias/Toca";
import { Marcas } from "./historias/Marcas";
import { HojaMarcas } from "./historias/Marcas/Arranques";
import { Prueba3D } from "./historias/Interior/Prueba3D";
import { Interior } from "./historias/Interior";
import { Diez } from "./historias/Diez";
import { TrampaAlto } from "./historias/Deseo";
import { FondoDiez, HojaDiezRoca } from "./historias/Diez/Roca";
import { HojaTrampa } from "./historias/Deseo/Trampa";
import { HojaDiez } from "./historias/Diez/Arranques";
import { HojaDeseo } from "./historias/Deseo/Arranques";
import { HojaInterior, HojaPico } from "./historias/Interior/Arranques";
import { HojaToca, HojaTocaClave } from "./historias/Toca/Arranques";
import { HojaCincuenta, HojaCincuentaElegido } from "./historias/Cincuenta/Arranques";
import { HojaSemana, HojaSemanaElegida } from "./historias/Semana/Arranques";
import { Sexta } from "./historias/Sexta";
import { Vertigo } from "./historias/Vertigo";
import { Panic } from "./historias/Panic";
import { PortadaPanic } from "./historias/Panic/Portada";
import { PortadaVertigo } from "./historias/Vertigo/Portada";
import { CarruselPierna } from "./carrusel/pierna";
import { CalcoDebug } from "./carrusel/pierna/Debug";

const vacio: Datos = { id: "_ejemplo", titulo: "", nicho: "otro", fps: 30, duracion: 5, palabras: [], escenas: [] };

export const Root: React.FC = () => (
  <>
  <Still id="HojaPalanca" component={HojaPalanca} width={1944} height={3060} />
  <Still id="HojaPalanca2" component={HojaPalanca2} width={1944} height={3060} />
  <Still id="HojaColumpio" component={HojaColumpio} width={1944} height={3060} />
  <Still id="HojaBajar" component={HojaBajar} width={1944} height={2300} />
  <Still id="PortadaVertigo" component={PortadaVertigo} width={1080} height={1920} />
  <Still id="F0Anillo" component={F0Anillo} width={1080} height={1920} defaultProps={{}} />
      <Still id="HojaAnillo2" component={HojaAnillo2} width={1940} height={2264} />
  <Still id="HojaVertigo" component={HojaVertigo} width={1944} height={2300} />
  <Still id="PiezaCien" component={PiezaCien as any} width={1500} height={3400} defaultProps={{ pieza: "clavo", pase: "color" }} />
  <Still id="RocaCien" component={RocaCien} width={2220} height={3000} />
  <Still id="HojaCien" component={HojaCien} width={1944} height={2300} />
  <Still id="HojaContraste" component={HojaContraste} width={2328} height={2300} />
  <Still id="CuadroCien" component={CuadroV2 as any} width={1080} height={1920} defaultProps={{ j: 1, i: 0 }} />
  <Still id="HojaRomo" component={HojaRomo} width={1612} height={1852} />
  <Still id="HojaAltos" component={HojaAltos} width={1944} height={2300} />
  <Still id="HojaAltosElegido" component={HojaAltosElegido} width={1944} height={764} />
  <Still id="HojaRosca" component={HojaRosca} width={1944} height={2300} />
  <Still id="HojaTornillo" component={HojaTornillo} width={1944} height={2300} />
  <Still id="HojaAviso" component={HojaAviso} width={1944} height={2300} />
  <Still id="HojaTela" component={HojaTela} width={1944} height={2300} />
  <Still id="PortadaPanic" component={PortadaPanic} width={1080} height={1920} />
  <Still id="FondoPanic" component={FondoPanic} width={1080} height={1920} defaultProps={{ n: "chapa" as const }} />
  <Still id="HojaBloqueo2" component={HojaBloqueo2} width={1944} height={770} defaultProps={{}} />
  <Still id="HojaBloqueo" component={HojaBloqueo} width={1944} height={2300} defaultProps={{}} />
  <Still id="HojaNavaja" component={HojaNavaja} width={1944} height={2300} defaultProps={{}} />
      <Still id="HojaPrusik3" component={HojaPrusik3} width={1944} height={1204} defaultProps={{}} />
      <Still id="HojaPrusik2" component={HojaPrusik2} width={1944} height={2300} defaultProps={{}} />
      <Still id="RocaRapel" component={RocaRapel} width={1400} height={2400} />
      <Still id="PruebaCerca" component={PruebaCerca} width={1080} height={1920} defaultProps={{ i: 0 }} />
      <Still id="HojaPrusikClave" component={HojaPrusikClave} width={1944} height={770} defaultProps={{}} />
      <Still id="HojaPrusik" component={HojaPrusik} width={1944} height={3060} defaultProps={{}} />
  <Still id="StoryNavaja" component={StoryNavaja} width={1080} height={1920} defaultProps={{ n: 1 as 1 | 2 }} />
  <Still id="PanicPlano" component={HojaPanic} width={1080} height={1920} defaultProps={{ solo: 0 }} />
  <Still id="HojaPanic" component={HojaPanic} width={2584} height={2274} defaultProps={{}} />
  <Still id="EtiquetaPlano" component={HojaEtiqueta} width={1080} height={1920} defaultProps={{ solo: 0 }} />
  <Still id="HojaEtiqueta" component={HojaEtiqueta} width={1944} height={2300} defaultProps={{}} />
  <Still id="PortadaAdelanta" component={PortadaAdelanta} width={1080} height={1920} />
  <Still id="HojaSemana" component={HojaSemana} width={1944} height={2300} />
  <Still id="HojaSemanaElegida" component={HojaSemanaElegida} width={1944} height={764} />
  <Still id="HojaFriend" component={HojaFriend} width={1944} height={2300} />
  <Still id="HojaRutina" component={HojaRutina} width={1944} height={2300} />
  <Still id="HojaRutina2" component={HojaRutina2} width={1944} height={2300} />
  <Still id="HojaCincuenta" component={HojaCincuenta} width={1944} height={2300} />
  <Still id="HojaCincuentaElegido" component={HojaCincuentaElegido} width={1944} height={764} />
  <Still id="HojaMarcas" component={HojaMarcas} width={1944} height={3060} />
  <Still id="FondoDiez" component={FondoDiez} width={1080} height={1920} />
  <Still id="HojaDiezRoca" component={HojaDiezRoca} width={1944} height={2300} />
  <Still id="HojaTrampa" component={HojaTrampa} width={1944} height={2300} />
  <Still id="HojaDiez" component={HojaDiez} width={1944} height={2300} />
  <Still id="HojaDeseo" component={HojaDeseo} width={1944} height={2300} />
  <Still id="HojaInterior" component={HojaInterior} width={1944} height={3060} />
  <Still id="HojaPico" component={HojaPico} width={1944} height={3060} />
  <Composition id="Prueba3D" component={Prueba3D} width={1080} height={1920} fps={30} durationInFrames={215} />
  <Still id="HojaToca" component={HojaToca} width={1944} height={2300} />
  <Still id="HojaTocaClave" component={HojaTocaClave} width={1944} height={764} />
  <Still id="HojaGiro" component={HojaGiro} width={2160} height={1606} />
      <Still id="GuiaDib" component={GuiaDib as any} width={1080} height={1300} defaultProps={{ id: "abierta" }} />
  <Still id="CalcoDebug" component={CalcoDebug as any} width={739} height={1600} defaultProps={{ k: 1, mal: true }} />
  <Still id="CarruselPierna" component={CarruselPierna as any} width={1080} height={1350} defaultProps={{ n: 1 }} />
  <Composition id="Tira" component={Tira as any} width={1080} height={1920} fps={30} durationInFrames={150} defaultProps={{ id: "_ejemplo", datos: vacio, fr: [0], cols: 6, esc: 0.25, total: 150 } as any} calculateMetadata={async ({ props }: any) => { const datos: Datos = await (await fetch(staticFile(`datos/${props.id}.json`))).json(), n = props.fr.length; return { durationInFrames: Math.ceil(datos.duracion * 30) + 15, width: Math.round(Math.min(n, props.cols) * (1080 * props.esc + 6)), height: Math.round(Math.ceil(n / props.cols) * (1920 * props.esc + 6)), props: { ...props, datos: { ...datos, voz: undefined }, total: Math.ceil(datos.duracion * 30) + 15 } }; }} />
  <Composition
    id="Reel"
    component={Video}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={150}
    defaultProps={{ datos: vacio, id: "_ejemplo" } as any}
    calculateMetadata={async ({ props }: any) => {
      const r = await fetch(staticFile(`datos/${props.id}.json`));
      const datos: Datos = await r.json();
      return { durationInFrames: Math.ceil(datos.duracion * datos.fps) + ((datos as any).mudo ? 0 : 15), fps: datos.fps, props: { ...props, datos } };
    }}
  />
  </>
);
