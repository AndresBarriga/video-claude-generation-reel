// E104 v3 «¿A o B?» · escenas. Mundo: sector a la izquierda (SECTOR), fila de hitos FILA_A hacia él, hito A junto al cruce,
// torre B en el ramal del mirador (derecha), mirador con banco y torres de selfi, borde del valle (BORDE_M).
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { Chip } from "../../piezas/kit";
import { Paisaje, Hito, Gnomo, Lagartija, Andando, SUELO, IKER, NEREA, VERDE, AMA, ROJO, T, F, cl, lerp, ease, type P } from "./comun";
import { XF, XA, XB, FILA_A, SECTOR, BANCO, TORRES_M, ParedSector, Mirador, Sendas, Niebla, Mirada, Migas, Pajaro, Caracol, Escarabajo, Pegatina, Pistas, Letra } from "./piezas";

/** Cámara con «empuje» continuo: nunca está quieta. */
const Cam: React.FC<{ cx: number; cy: number; z: number; children: React.ReactNode; tilt?: number }> = ({ cx, cy, z, children, tilt = 0 }) => (
  <AbsoluteFill><svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><g transform={`translate(540 960) rotate(${tilt}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g></svg></AbsoluteFill>
);
const Puerta: React.FC<{ x: number; abre?: number }> = ({ x, abre = 0 }) => {
  const y = SUELO(x);
  return (
    <g>
      <path d={`M${x - 16} ${y - 2} v-30 q16 -16 32 0 v30 Z`} fill="#2A1A10" stroke={T} strokeWidth={4} />
      <g transform={`translate(${x - 16} 0) scale(${1 - 0.8 * abre} 1) translate(${-(x - 16)} 0)`}><path d={`M${x - 16} ${y - 2} v-30 q16 -16 32 0 v30 Z`} fill="#6B4425" stroke={T} strokeWidth={4} /><circle cx={x + 8} cy={y - 16} r={3} fill={AMA} /></g>
    </g>
  );
};
/** Mundo completo (fondo + sendas + hitos + mirador). `torresM` = cuántas torres del mirador están puestas (0–5). */
const Mundo: React.FC<{ cx: number; noche?: number; torresM?: number; puertaB?: number; children?: React.ReactNode; marcaA?: number }> = ({ cx, noche = 0, torresM = 5, puertaB = 0, children, marcaA = 0 }) => (
  <>
    <Paisaje cx={cx} noche={noche} />
    <ParedSector noche={noche} />
    <Mirador noche={noche} />
    <Sendas />
    {FILA_A.map((x) => <Hito key={x} x={x} s={1.35} />)}
    <Hito x={XA} marca={marcaA} s={1.5} />
    <Hito x={XB} torre s={1.9} />
    <Puerta x={XB} abre={puertaB} />
    {TORRES_M.slice(0, Math.max(0, Math.min(5, Math.floor(torresM)))).map((x, i) => <Hito key={x} x={x} torre s={1.4 + (i % 3) * 0.2} />)}
    {children}
  </>
);
const Gancho: React.FC<{ t: string; k: number; c?: string; top?: number; tam?: number }> = ({ t, k, c = "#fff", top = 1440, tam = 120 }) => k < 0 ? null : (
  <div style={{ position: "absolute", top, width: 1080, textAlign: "center", fontFamily: F, fontWeight: 900, fontSize: tam, color: c, WebkitTextStroke: `10px ${T}`, paintOrder: "stroke", transform: `scale(${interpolate(k, [0, 4], [0.7, 1], cl)})` }}>{t}</div>
);

// 1 · «Vas a escalar y el camino se parte. ¿A o B?»  Fotograma 0 = la decisión: A y B en grande, los dos dudando.
export const AGancho: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame(), z = interpolate(f, [0, d], [1.5, 1.68], cl), mI = Math.floor(f / 9) % 2 ? 1 : -1;
  return (
    <AbsoluteFill>
      <Cam cx={1215} cy={SUELO(1215) - 190} z={z}>
        <Mundo cx={1215}>
          <Andando x={XF - 40} aspecto={IKER} quien="joe" paso={0} quieto mira={mI as 1 | -1} cara="serio" />
          <Andando x={XF + 70} aspecto={NEREA} quien="simon" paso={0} quieto mira={1} />
          <Letra x={XA} y={SUELO(XA) - 290} t="A" k={1} />
          <Letra x={XB} y={SUELO(XB) - 330} t="B" k={1} />
        </Mundo>
      </Cam>
      <Gancho t="¿A o B?" k={f + 6} c={AMA} tam={150} />
    </AbsoluteFill>
  );
};

// 2 · «No, B no es la casa de un gnomo. Es un hito. Y solo uno marca el camino.»: zoom a B, se abre la puerta y asoma el gnomo.
export const AGnomo: React.FC<P> = ({ d, pal }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), fS = pal("solo") ?? Math.round(d * 0.7);
  const abre = interpolate(f, [2, 10], [0, 1], cl), asoma = interpolate(f, [6, 14], [0, 1], { ...cl, easing: Easing.out(Easing.back(2)) });
  const z = interpolate(f, [0, 12], [1.8, 3.2], { ...cl, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill>
      <Cam cx={interpolate(f, [0, 12], [1300, XB], cl)} cy={SUELO(XB) - 120} z={z}>
        <Mundo cx={XB} puertaB={abre}>
          <g transform={`translate(${XB + 10 + 70 * asoma} ${SUELO(XB) + 4}) scale(${0.2 + 0.32 * asoma})`}><Gnomo x={0} y={0} pose="saluda" t={f} s={1} /></g>
        </Mundo>
      </Cam>
      <Pegatina t="ES UN HITO" x={540} y={1450} k={f - Math.round(d * 0.35)} fps={fps} />
      <Pegatina t="SOLO UNO MARCA EL CAMINO" x={540} y={1580} k={f - fS + 2} fps={fps} fondo="#fff" rot={4} tam={50} />
    </AbsoluteFill>
  );
};

// 3 · «Con dos pistas lo sabrás leer en cualquier monte.»: aparecen las casillas fijas; montaje rápido de montes.
export const APistas: React.FC<P> = ({ d }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), u = f / d;
  return (
    <AbsoluteFill>
      <Cam cx={lerp(1500, 600, ease(u))} cy={SUELO(1000) - 260} z={interpolate(f, [0, d], [1.05, 1.2], cl)}>
        <Mundo cx={lerp(1500, 600, ease(u))} />
      </Cam>
      <Pistas k={f} m1={-1} m2={-1} fps={fps} />
      <Pegatina t="2 PISTAS" x={540} y={1000} k={f - 4} fps={fps} tam={110} rot={-5} />
      <Gancho t="EN CUALQUIER MONTE" k={f - Math.round(d * 0.45)} tam={84} />
    </AbsoluteFill>
  );
};

// 4 · «Los hitos marcan el camino donde casi no se ve: uno tras otro, como migas de pan.»
//     Rastro de migas desde A hacia el sector; cada grupo de migas se convierte en un hito; un pájaro picotea y se da con la piedra.
export const AMigas: React.FC<P> = ({ d, pal }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), fM = pal("migas") ?? Math.round(d * 0.7);
  const ap = interpolate(f, [4, fM - 4], [0, 1], cl), piedra = interpolate(f, [fM, fM + 14], [0, 1], cl);
  const cx = interpolate(f, [0, d], [XA - 120, 420], { ...cl, easing: Easing.inOut(Easing.quad) }), choca = f > fM + 12 ? 1 : 0;
  return (
    <AbsoluteFill>
      <Cam cx={cx} cy={SUELO(cx) - 170} z={1.45}>
        <Paisaje cx={cx} /><ParedSector /><Mirador /><Sendas />
        <Hito x={XA} s={1.5} />
        {piedra < 1 && <g opacity={1 - piedra}><Migas x0={XA - 60} x1={-40} aparece={ap} f={f} /></g>}
        {FILA_A.map((x, i) => <g key={x} transform={`translate(${x} ${SUELO(x)}) scale(${piedra > 0 ? interpolate(piedra, [i * 0.2, i * 0.2 + 0.5], [0, 1], cl) : 0}) translate(${-x} ${-SUELO(x)})`}><Hito x={x} s={1.35} /></g>)}
        <Pajaro x={FILA_A[0] + 90 + (choca ? 0 : Math.max(0, 120 - f * 2))} y={SUELO(FILA_A[0]) + 10} f={f} mira={-1} choca={choca} />
      </Cam>
      <Pistas k={99} m1={-1} m2={-1} fps={fps} />
      <Gancho t="COMO MIGAS DE PAN" k={f - fM + 2} c={AMA} tam={90} />
    </AbsoluteFill>
  );
};

// 5 · «Pista uno: desde un hito bien puesto ves el siguiente, incluso con niebla.»: entra la niebla; ojo en A y línea de mirada al siguiente; ✓ 1.
export const APista1: React.FC<P> = ({ d, pal }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), fN = pal("niebla") ?? Math.round(d * 0.7);
  const ver = interpolate(f, [Math.round(d * 0.25), Math.round(d * 0.55)], [0, 1], cl), niebla = interpolate(f, [fN - 10, fN + 6], [0, 1], cl);
  const cx = (XA + FILA_A[0]) / 2;
  return (
    <AbsoluteFill>
      <Cam cx={cx} cy={SUELO(cx) - 160} z={interpolate(f, [0, d], [1.7, 1.85], cl)}>
        <Mundo cx={cx}>
          <Niebla k={niebla} f={f} x0={cx - 700} x1={cx + 700} />
          <Mirada a={[XA, SUELO(XA) - 150]} b={[FILA_A[0], SUELO(FILA_A[0]) - 70]} k={ver} />
          <Letra x={XA} y={SUELO(XA) - 300} t="A" k={1} />
        </Mundo>
      </Cam>
      <Pistas k={99} m1={f - Math.round(d * 0.6)} m2={-1} fps={fps} />
      <Gancho t="VES EL SIGUIENTE" k={f - Math.round(d * 0.4)} c={VERDE} tam={96} />
      {niebla > 0 && <Pegatina t="INCLUSO CON NIEBLA" x={540} y={1600} k={f - fN} fps={fps} fondo="#fff" tam={50} rot={3} />}
    </AbsoluteFill>
  );
};

// 6 · Re-gancho «Pero ojo: desde B también se ven más.»: barrido rápido a B; líneas de mirada a varias torres; «¿?».
export const AOjo: React.FC<P> = ({ d }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), barre = interpolate(f, [0, 8], [0, 1], { ...cl, easing: Easing.inOut(Easing.cubic) });
  const cx = lerp(XA, XB + 140, barre);
  return (
    <AbsoluteFill>
      <Cam cx={cx} cy={SUELO(cx) - 160} z={1.6} tilt={Math.sin(barre * Math.PI) * -2}>
        <Mundo cx={cx}>
          {TORRES_M.map((x, i) => <Mirada key={x} a={[XB, SUELO(XB) - 170]} b={[x, SUELO(x) - 80]} k={interpolate(f, [10 + i * 3, 18 + i * 3], [0, 1], cl)} c={AMA} />)}
          <Letra x={XB} y={SUELO(XB) - 320} t="B" k={1} />
        </Mundo>
      </Cam>
      <Pistas k={99} m1={99} m2={-1} fps={fps} />
      <Pegatina t="¿¿??" x={800} y={760} k={f - 14} fps={fps} fondo={ROJO} c="#fff" tam={80} rot={8} />
      <Gancho t="PERO OJO" k={f - 2} c={ROJO} tam={110} />
    </AbsoluteFill>
  );
};

// 7 · «Pista dos: mira dónde está. Las torres para la foto suelen salir en grupo, junto a miradores y zonas de descanso.»
//     La cámara se aleja: B está en un mirador con banco; las torres salen una a una con contador; el gnomo, selfi; ✓ 2.
export const APista2: React.FC<P> = ({ d, pal }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), fG = pal("grupo") ?? Math.round(d * 0.45);
  const n = interpolate(f, [Math.round(d * 0.2), Math.round(d * 0.6)], [0, 5], cl), aleja = interpolate(f, [0, 16], [0, 1], { ...cl, easing: Easing.out(Easing.cubic) });
  const flash = f > d * 0.64 && f < d * 0.64 + 3, cx = lerp(XB, 1760, aleja);
  return (
    <AbsoluteFill>
      <Cam cx={cx} cy={SUELO(cx) - 200} z={lerp(2.2, 1.4, aleja)}>
        <Mundo cx={cx} torresM={n}>
          <Gnomo x={BANCO - 110} pose={f > d * 0.62 ? "selfi" : "carga"} s={1.3} t={f} />
        </Mundo>
      </Cam>
      {flash && <AbsoluteFill style={{ background: "#fff", opacity: 0.75 }} />}
      <Pistas k={99} m1={99} m2={f - Math.round(d * 0.75)} fps={fps} />
      {n > 0.5 && <Pegatina t={`×${Math.max(1, Math.round(n) + 1)} TORRES`} x={760} y={1150} k={f - Math.round(d * 0.2)} fps={fps} tam={60} />}
      <Gancho t="MIRADOR = FOTO" k={f - Math.round(d * 0.6)} c={AMA} tam={96} />
    </AbsoluteFill>
  );
};

// 8 · «Así que A. Y aun así: si un hito no cuadra con tu croquis, no lo sigas.»: ✓ verde grande en A; B tachada; croquis que encaja.
export const AResultado: React.FC<P> = ({ d, pal }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), fC = pal("croquis") ?? Math.round(d * 0.55);
  const croq = interpolate(f, [fC - 6, fC + 4], [0, 1], { ...cl, easing: Easing.out(Easing.back(1.6)) }), traza = interpolate(f, [fC, fC + 16], [0, 1], cl);
  const anda = interpolate(f, [fC + 10, d], [0, 1], cl);
  return (
    <AbsoluteFill>
      <Cam cx={XF - 40} cy={SUELO(XF) - 200} z={1.5}>
        <Mundo cx={XF} marcaA={1}>
          <Letra x={XA} y={SUELO(XA) - 260} t="A" k={1} marca={1} />
          <Letra x={XB} y={SUELO(XB) - 280} t="B" k={1} tacha={interpolate(f, [4, 10], [0, 1], cl)} />
          <Andando x={lerp(XF - 30, XA + 60, anda)} aspecto={NEREA} quien="simon" paso={f * 0.42} mira={-1} croquis quieto={anda === 0} />
          <Andando x={lerp(XF + 80, XA + 170, anda)} aspecto={IKER} quien="joe" paso={f * 0.42 + 1.4} mira={-1} quieto={anda === 0} cara="alivio" />
        </Mundo>
      </Cam>
      {/* croquis en grande: la aproximación pasa por el cruce y sigue por la izquierda (A) */}
      <div style={{ position: "absolute", left: 680, top: 470, width: 330, height: 390, background: "#F7F4EE", border: `9px solid ${T}`, borderRadius: 20, boxShadow: `6px 8px 0 ${T}`, transform: `rotate(5deg) scale(${croq})` }}>
        <svg viewBox="0 0 400 470" width={312} height={372}>
          <text x={24} y={52} fontFamily={F} fontWeight={900} fontSize={38} fill={T}>CROQUIS</text>
          <path d="M40 120 Q60 110 90 130 L120 110 L80 420" stroke="#B9A68A" strokeWidth={14} fill="none" />
          <text x={22} y={100} fontFamily={F} fontWeight={800} fontSize={26} fill={T}>SECTOR</text>
          <path d="M80 420 L200 330 L330 260" stroke="#ccc" strokeWidth={8} strokeDasharray="14 10" fill="none" />
          <text x={250} y={240} fontFamily={F} fontWeight={800} fontSize={24} fill="#999">mirador</text>
          <path d={`M330 430 L200 330 L${200 - 120 * traza} ${330 - 200 * traza}`} stroke={ROJO} strokeWidth={10} fill="none" strokeLinecap="round" />
          <circle cx={200} cy={330} r={14} fill={VERDE} stroke={T} strokeWidth={5} />
        </svg>
      </div>
      <Gancho t="A ✓" k={f + 2} c={VERDE} tam={150} top={1360} />
      <Pegatina t="¿NO CUADRA CON TU CROQUIS?" x={540} y={1610} k={f - fC - 2} fps={fps} fondo="#fff" tam={48} rot={-2} />
      <Pegatina t="NO LO SIGAS" x={540} y={1720} k={f - fC - 12} fps={fps} fondo={ROJO} c="#fff" tam={56} rot={3} />
    </AbsoluteFill>
  );
};

// 9 · «Y no hagas torres: las piedras sueltas son refugio de insectos, caracoles y lagartijas.»
//     El gnomo levanta una piedra: salen un escarabajo, un caracol y la lagartija, que le mira mal; él la deja en su sitio.
export const ABichos: React.FC<P> = ({ d, pal }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), X = 1520, y = SUELO(X);
  const fI = pal("insectos") ?? Math.round(d * 0.45), fC = pal("caracoles") ?? fI + 10, fL = pal("lagartijas") ?? fI + 20;
  const alza = interpolate(f, [fI - 14, fI - 4, d - 14, d - 4], [0, 1, 1, 0], { ...cl, easing: Easing.inOut(Easing.cubic) });
  const v = (t: number) => interpolate(f, [t - 2, t + 4], [0, 1], { ...cl, easing: Easing.out(Easing.back(2)) });
  return (
    <AbsoluteFill>
      <Cam cx={X - 30} cy={y - 120} z={3.0}>
        <Mundo cx={X}>
          <ellipse cx={X + 40} cy={y + 2} rx={84} ry={14} fill="#6E5F4C" opacity={0.6} />
          <g transform={`translate(${X - 20} ${y - 6}) scale(${v(fI)})`}><Escarabajo x={0} y={0} s={0.8} f={f} /></g>
          <g transform={`translate(${X + 40} ${y - 4}) scale(${v(fC)})`}><Caracol x={0} y={0} s={0.8} /></g>
          <g transform={`translate(${X + 110} ${y - 4}) scale(${v(fL)})`}><Lagartija x={0} y={0} s={0.7} t={f} mira={-1} enfado={f > fL + 6} /></g>
          <Gnomo x={X - 110} pose={alza > 0.15 ? "carga" : "pena"} s={1.0} piedra={false} />
          <ellipse cx={lerp(X + 40, X - 110 + 36, alza)} cy={lerp(y - 26, y - 126, alza)} rx={lerp(82, 46, alza)} ry={lerp(38, 22, alza)} fill="#9C948A" stroke={T} strokeWidth={6} />
        </Mundo>
      </Cam>
      <Pegatina t="INSECTOS" x={260} y={760} k={f - fI} fps={fps} tam={46} rot={-8} />
      <Pegatina t="CARACOLES" x={540} y={660} k={f - fC} fps={fps} tam={46} rot={4} fondo="#fff" />
      <Pegatina t="LAGARTIJAS" x={810} y={780} k={f - fL} fps={fps} tam={46} rot={-3} />
      <Gancho t="NO HAGAS TORRES" k={f - 2} c={ROJO} tam={100} />
    </AbsoluteFill>
  );
};

// 10 · «Cuando bajes de la vía con frontal, te alegrarás de que nadie los haya tocado.»: de noche, bajan del sector hacia el
//      cruce y los hitos se van encendiendo con la luz del frontal.
export const ANoche: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame(), u = interpolate(f, [0, d], [0, 1], cl), xI = lerp(SECTOR + 260, XA + 60, u), xN = xI - 130, cx = xI;
  return (
    <AbsoluteFill>
      <Cam cx={cx} cy={SUELO(cx) - 190} z={1.55}>
        <Mundo cx={cx} noche={1} torresM={0}>
          {[...FILA_A, XA].map((x) => { const k = Math.max(0, 1 - Math.abs(x - (xI + 260)) / 420); return k > 0 && <g key={x}><circle cx={x} cy={SUELO(x) - 55} r={110} fill="#FFF3C4" opacity={0.35 * k} /><circle cx={x} cy={SUELO(x) - 55} r={55} fill="#FFF8DD" opacity={0.3 * k} /></g>; })}
          <Andando x={xN} aspecto={NEREA} quien="simon" paso={f * 0.4 + 1.4} frontal />
          <Andando x={xI} aspecto={IKER} quien="joe" paso={f * 0.4} frontal />
        </Mundo>
      </Cam>
      <AbsoluteFill style={{ background: "radial-gradient(circle at 55% 58%, rgba(0,0,0,0) 28%, rgba(0,0,12,.6) 85%)" }} />
    </AbsoluteFill>
  );
};

// 11 · Cierre: el gnomo se mete en su torre y cierra la puerta; CTA.
export const ACierre: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame(), cierra = interpolate(f, [d * 0.5, d * 0.5 + 6], [1, 0], cl), mete = interpolate(f, [d * 0.3, d * 0.5], [0, 1], cl);
  return (
    <AbsoluteFill>
      <Cam cx={XB} cy={SUELO(XB) - 110} z={3.0}>
        <Mundo cx={XB} puertaB={cierra}>
          {mete < 1 && <g transform={`translate(${XB + 26 + 60 * (1 - mete)} ${SUELO(XB) + 6 - 56 * (1 - mete)}) scale(0.42)`}><Gnomo x={0} y={0} pose="saluda" t={f} s={1} /></g>}
        </Mundo>
      </Cam>
      <Chip texto="Mándaselo a quien hace" tam={58} k={interpolate(f, [2, 10], [0, 1], cl)} top={1440} />
      <Chip texto="torres en cada excursión" tam={58} k={interpolate(f, [4, 12], [0, 1], cl)} top={1545} />
    </AbsoluteFill>
  );
};
