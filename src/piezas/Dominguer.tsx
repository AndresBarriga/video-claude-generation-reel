// Dominguer, el personaje de @sistemacima, redibujado en nuestro trazo para colaboraciones. De frente y estático, como en
// sus vídeos: el movimiento lo ponen las caras, los parpadeos y los elementos de alrededor. Origen = entre los pies, en el
// suelo; mide ~840 unidades de alto. Referencia: poses que pasó Sistema Cima (14-dic-2026).
import React from "react";

const T = "#1B1F29";
const PIEL = "#D9AE8A", PIEL_S = "#C2946F";
const CUADRO = "#A8312A", CUADRO_O = "#5E1A17", RAYA = "#E2C77A";

export type CaraDominguer = "normal" | "susto" | "mosqueo" | "duda";

const Bota: React.FC<{ x: number; espejo?: boolean; abre?: number }> = ({ x, espejo, abre = 0 }) => (
  <g transform={`translate(${x} 0) scale(${espejo ? -1 : 1} 1)`}>
    {/* caña */}
    <rect x={-30} y={-118} width={60} height={70} fill="#9A6A3E" stroke={T} strokeWidth={5} />
    <line x1={-30} y1={-62} x2={30} y2={-62} stroke="#6E4A2A" strokeWidth={3} />
    <rect x={-34} y={-130} width={68} height={18} rx={4} fill="#D9502F" stroke={T} strokeWidth={5} />
    {[0, 1, 2, 3].map((i) => <g key={i}><path d={`M-12 ${-104 + i * 13} L12 ${-96 + i * 13} M12 ${-104 + i * 13} L-12 ${-96 + i * 13}`} stroke="#D9502F" strokeWidth={4} strokeLinecap="round" /><circle cx={-15} cy={-100 + i * 13} r={3} fill="#E8E8E8" /><circle cx={15} cy={-100 + i * 13} r={3} fill="#E8E8E8" /></g>)}
    {/* pie (puntera hacia el espectador) */}
    <path d="M-36 -50 Q-38 -66 -20 -66 L22 -66 Q40 -66 40 -48 L40 -22 L-36 -22 Z" fill="#8A5A33" stroke={T} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-36 -36 L40 -36" stroke="#6E4A2A" strokeWidth={3} />
    {/* suela: franja amarilla + tacos; `abre` la despega por delante */}
    <g transform={`rotate(${abre * 16} -36 -16) translate(0 ${abre * 6})`}>
      <rect x={-38} y={-24} width={80} height={9} fill="#F2C23A" stroke={T} strokeWidth={4} />
      <path d={`M-38 -15 L42 -15 L42 -4 ${Array.from({ length: 7 }, (_, i) => `L${36 - i * 11} -4 L${34 - i * 11} 2 L${28 - i * 11} 2 L${26 - i * 11} -4`).join(" ")} L-38 -4 Z`} fill="#1E1E22" stroke={T} strokeWidth={4} strokeLinejoin="round" />
    </g>
    {abre > 0.05 && <path d={`M-34 -22 Q4 ${-18 + abre * 10} 40 ${-22 + abre * 4}`} stroke="#C9B48A" strokeWidth={3} fill="none" opacity={0.8} />}
  </g>
);

const Cara: React.FC<{ cara: CaraDominguer; parpadeo: number }> = ({ cara, parpadeo }) => {
  const susto = cara === "susto";
  return (
    <g>
      {/* barba difuminada */}
      <defs>
        <radialGradient id="dmBarba" cx="0.5" cy="0.25" r="0.75"><stop offset="0.45" stopColor="#5A3A22" stopOpacity="0" /><stop offset="0.7" stopColor="#5A3A22" stopOpacity="0.85" /><stop offset="1" stopColor="#4A2E1A" stopOpacity="0.95" /></radialGradient>
        <clipPath id="dmCabeza"><ellipse cx={0} cy={-724} rx={66} ry={76} /></clipPath>
      </defs>
      <ellipse cx={0} cy={-724} rx={66} ry={76} fill={PIEL} stroke={T} strokeWidth={5} />
      <filter id="dmBlur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7" /></filter>
      <g clipPath="url(#dmCabeza)"><path d="M-70 -730 Q-64 -700 -50 -690 Q-30 -706 0 -704 Q30 -706 50 -690 Q64 -700 70 -730 L74 -640 L-74 -640 Z" fill="#4A2E1A" opacity={0.78} filter="url(#dmBlur)" /></g>
      <ellipse cx={0} cy={-724} rx={66} ry={76} fill="none" stroke={T} strokeWidth={5} />
      <ellipse cx={-67} cy={-722} rx={10} ry={16} fill={PIEL_S} stroke={T} strokeWidth={4} />
      <ellipse cx={67} cy={-722} rx={10} ry={16} fill={PIEL_S} stroke={T} strokeWidth={4} />
      {/* cejas */}
      <path d={susto ? "M-46 -772 Q-30 -782 -14 -772 M14 -772 Q30 -782 46 -772" : cara === "mosqueo" ? "M-46 -762 L-14 -754 M14 -754 L46 -762" : "M-46 -762 Q-30 -770 -14 -762 M14 -762 Q30 -770 46 -762"} stroke="#3A2616" strokeWidth={8} strokeLinecap="round" fill="none" />
      {/* ojos asomando por encima de las gafas (susto) */}
      {susto && [-30, 30].map((x) => <g key={x}><circle cx={x} cy={-750} r={15} fill="#fff" stroke={T} strokeWidth={4} /><circle cx={x + 2} cy={-748} r={6} fill={T} /></g>)}
      {/* gafas de sol */}
      <g transform={`translate(0 ${susto ? 22 : 0})`}>
        <path d="M-66 -744 L-52 -740 M66 -744 L52 -740" stroke={T} strokeWidth={4} />
        <rect x={-54} y={-752} width={44} height={24 * (1 - 0.15 * parpadeo)} rx={9} fill="#0E1116" stroke={T} strokeWidth={4} />
        <rect x={10} y={-752} width={44} height={24 * (1 - 0.15 * parpadeo)} rx={9} fill="#0E1116" stroke={T} strokeWidth={4} />
        <path d="M-10 -744 L10 -744" stroke={T} strokeWidth={4} />
        <path d="M-46 -746 L-34 -746 M18 -746 L30 -746" stroke="#8C98AA" strokeWidth={4} strokeLinecap="round" />
      </g>
      {/* nariz */}
      <ellipse cx={0} cy={-712} rx={8} ry={7} fill={PIEL_S} />
      {/* bigote y boca */}
      <rect x={-26} y={-694} width={52} height={14} rx={7} fill="#3A2616" />
      {susto ? <ellipse cx={0} cy={-668} rx={11} ry={15} fill="#7A2A2E" stroke={T} strokeWidth={4} />
        : cara === "duda" ? <path d="M-14 -670 Q0 -676 14 -668" stroke="#B5615C" strokeWidth={4} fill="none" strokeLinecap="round" />
        : <path d="M-18 -674 Q0 -662 18 -674" stroke="#B5615C" strokeWidth={4} fill="none" strokeLinecap="round" />}
      {/* palillo (no en susto: se le ha caído) */}
      {!susto && <path d="M14 -674 L58 -690" stroke="#E2C88E" strokeWidth={4} strokeLinecap="round" />}
    </g>
  );
};

export const Dominguer: React.FC<{ x?: number; y?: number; s?: number; cara?: CaraDominguer; abre?: number; t?: number; sudor?: boolean }> = ({ x = 0, y = 0, s = 1, cara = "normal", abre = 0, t = 0, sudor }) => {
  const parpadeo = t % 90 < 4 ? 1 : 0;
  const resp = Math.sin(t / 14) * 2; // respiración mínima, como sus vídeos
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <pattern id="dmCuadros" width="56" height="56" patternUnits="userSpaceOnUse">
          <rect width="56" height="56" fill={CUADRO} />
          <rect x="0" y="0" width="28" height="56" fill={CUADRO_O} opacity="0.35" />
          <rect x="0" y="0" width="56" height="28" fill={CUADRO_O} opacity="0.35" />
          <rect x="22" width="3" height="56" fill={RAYA} /><rect y="22" width="56" height="3" fill={RAYA} />
        </pattern>
      </defs>
      <ellipse cx={0} cy={4} rx={130} ry={16} fill="#000" opacity={0.18} />
      <Bota x={-44} espejo /><Bota x={44} abre={abre} />
      {/* pantalón */}
      {[-1, 1].map((k) => <g key={k}>
        <rect x={k < 0 ? -72 : 6} y={-392} width={66} height={276} fill="#343C4A" stroke={T} strokeWidth={5} />
        <path d={`M${k < 0 ? -66 : 12} -240 Q${k < 0 ? -39 : 39} -270 ${k < 0 ? -12 : 66} -240`} stroke="#252B36" strokeWidth={4} fill="none" />
        <path d={`M${k < 0 ? -66 : 12} -196 Q${k < 0 ? -39 : 39} -170 ${k < 0 ? -12 : 66} -196`} stroke="#252B36" strokeWidth={4} fill="none" />
        <rect x={k < 0 ? -56 : 22} y={-392} width={30} height={26} fill="none" stroke="#252B36" strokeWidth={4} />
      </g>)}
      <g transform={`translate(0 ${resp})`}>
        {/* mangas y manos */}
        {[-1, 1].map((k) => <g key={k}>
          <path d={`M${k * 92} -620 Q${k * 140} -612 ${k * 148} -560 L${k * 158} -430 L${k * 104} -424 L${k * 96} -560 Z`} fill="url(#dmCuadros)" stroke={T} strokeWidth={5} strokeLinejoin="round" />
          <path d={`M${k * 104} -440 L${k * 156} -444`} stroke={T} strokeWidth={4} />
          <g transform={`translate(${k * 130} -404)`}><rect x={-26} y={-24} width={52} height={50} rx={22} fill={PIEL} stroke={T} strokeWidth={5} />{[-8, 2, 12].map((dx) => <path key={dx} d={`M${dx * k} 12 L${dx * k} 22`} stroke={PIEL_S} strokeWidth={3} />)}</g>
        </g>)}
        {/* cuerpo */}
        <path d="M-98 -620 Q-100 -640 -70 -644 L70 -644 Q100 -640 98 -620 L102 -350 L-102 -350 Z" fill="url(#dmCuadros)" stroke={T} strokeWidth={5} strokeLinejoin="round" />
        <path d="M-30 -644 L0 -580 L30 -644 Z" fill="#3A3F49" stroke={T} strokeWidth={4} />
        <path d="M-52 -644 L-30 -644 L0 -580 L-38 -600 Z M52 -644 L30 -644 L0 -580 L38 -600 Z" fill="url(#dmCuadros)" stroke={T} strokeWidth={5} strokeLinejoin="round" />
        <line x1={0} y1={-580} x2={0} y2={-350} stroke={T} strokeWidth={4} />
        {[-550, -505, -460, -415].map((yy) => <circle key={yy} cx={6} cy={yy} r={6} fill="#F4EFE6" stroke={T} strokeWidth={2} />)}
        {/* bolsillo con la libreta de CIMA */}
        <rect x={-80} y={-588} width={40} height={52} fill="#F4EEDD" stroke={T} strokeWidth={3} transform="rotate(-6 -60 -546)" />
        <path d="M-72 -566 L-62 -578 L-52 -566 Z" fill={T} transform="rotate(-6 -60 -546)" />
        <text x={-61} y={-548} textAnchor="middle" fontSize={11} fontWeight={900} fontFamily="Bricolage Grotesque, sans-serif" fill={T} transform="rotate(-6 -60 -546)">CIMA</text>
        <rect x={-88} y={-544} width={56} height={58} rx={4} fill="url(#dmCuadros)" stroke={T} strokeWidth={4} />
        {/* cuello */}
        <rect x={-22} y={-662} width={44} height={26} fill={PIEL_S} />
        <Cara cara={cara} parpadeo={parpadeo} />
        {/* gorro */}
        <path d="M-70 -770 Q-74 -860 0 -864 Q74 -860 70 -770 Z" fill="#1E2126" stroke={T} strokeWidth={5} />
        {Array.from({ length: 9 }, (_, i) => <line key={i} x1={-48 + i * 12} y1={-842 + Math.abs(i - 4) * 3} x2={-48 + i * 12} y2={-790} stroke="#3A3E46" strokeWidth={3} />)}
        <rect x={-76} y={-796} width={152} height={36} rx={14} fill="#16181C" stroke={T} strokeWidth={5} />
        <rect x={-22} y={-790} width={44} height={24} rx={3} fill="#C9E37A" stroke={T} strokeWidth={3} />
        <path d="M-14 -770 L-4 -784 L2 -776 L6 -780 L14 -770 Z" fill={T} />
        {sudor && <path d={`M76 ${-790 + (t % 30)} q-9 14 0 20 q9 -6 0 -20 Z`} fill="#8EC5FF" stroke="#4E86C9" strokeWidth={2} />}
      </g>
    </g>
  );
};

/** Bota de Dominguer de perfil (mirando a +x), para primeros planos. Origen = talón, a ras de suela; largo ~240.
 *  `abre` (grados): la suela se ha separado y cuelga del talón como una boca abierta; por el hueco se ve el fondo y los
 *  dos bordes de entresuela desmigada (crema). `t` mueve las migas que caen. */
export const BotaPerfilDominguer: React.FC<{ abre?: number; t?: number }> = ({ abre = 0, t = 0 }) => {
  const L = 256, rad = (abre * Math.PI) / 180;
  const borde = (n: number, y0: number, sgn: number) => `M-14 ${y0} ` + Array.from({ length: n }, (_, i) => `L${-14 + ((i + 1) * L) / n} ${y0 + sgn * (i % 2 ? 7 : 2)}`).join(" ") + ` L242 ${y0}`;
  return (
    <g>
      <path d="M-6 -1400 L96 -1400 L92 -196 L-2 -190 Z" fill="#343C4A" stroke={T} strokeWidth={7} />
      <path d="M8 -600 Q46 -630 84 -600" stroke="#252B36" strokeWidth={5} fill="none" />
      <path d="M-4 -230 L94 -236 L98 -120 L-8 -112 Z" fill="#9A6A3E" stroke={T} strokeWidth={7} strokeLinejoin="round" />
      <rect x={-12} y={-252} width={114} height={28} rx={6} fill="#D9502F" stroke={T} strokeWidth={7} />
      {[0, 1, 2, 3].map((i) => <g key={i}><circle cx={88 + i * 4} cy={-206 + i * 24} r={6} fill="#E8E8E8" stroke={T} strokeWidth={3} /><path d={`M${70 + i * 4} ${-214 + i * 24} L${112 + i * 6} ${-196 + i * 24}`} stroke="#D9502F" strokeWidth={8} strokeLinecap="round" /></g>)}
      <path d="M-10 -120 L100 -126 Q150 -100 196 -80 Q236 -66 240 -48 L240 -40 L-14 -40 Q-24 -70 -10 -120 Z" fill="#8A5A33" stroke={T} strokeWidth={7} strokeLinejoin="round" />
      <path d="M0 -112 Q70 -122 130 -100" stroke="#E0B98C" strokeWidth={4} strokeDasharray="10 8" fill="none" />
      {/* entresuela que se queda en la bota: borde inferior desmigado si está abierta */}
      <path d={abre > 1 ? `M-16 -40 L242 -40 L242 -30 ${borde(14, -30, 1).replace("M-14 -30 ", "L").split(" L").reverse().join(" L")} Z` : "M-16 -40 L242 -40 L242 -24 L-16 -24 Z"} fill="#EDE3C8" stroke={T} strokeWidth={5} strokeLinejoin="round" />
      {abre > 1 && Array.from({ length: 7 }, (_, i) => { const x = 20 + i * 32, c = ((t * 1.6 + i * 11) % 36) / 36; return <rect key={i} x={x} y={-24 + c * 120} width={9} height={7} fill="#E9DEC2" stroke={T} strokeWidth={2} opacity={1 - c} transform={`rotate(${i * 50 + t * 8} ${x + 4} ${-24 + c * 120})`} />; })}
      {/* lo que aún une suela y bota, en el talón */}
      {abre > 1 && <path d={`M-16 -30 L20 -30 L${20 * Math.cos((abre * Math.PI) / 180) - 14} ${-24 + 34 * Math.sin((abre * Math.PI) / 180)} L-16 -14 Z`} fill="#D9CDAF" stroke={T} strokeWidth={5} strokeLinejoin="round" />}
      {/* suela suelta, colgando del talón */}
      <g transform={`rotate(${abre} -14 -24)`}>
        <path d={abre > 1 ? `M-16 -24 ${borde(14, -24, -1).replace("M-14 -24 ", "L")} L242 -14 L-16 -14 Z` : "M-16 -24 L242 -24 L242 -14 L-16 -14 Z"} fill="#EDE3C8" stroke={T} strokeWidth={5} strokeLinejoin="round" />
        <rect x={-16} y={-16} width={L + 2} height={8} fill="#F2C23A" stroke={T} strokeWidth={5} />
        <path d={`M-16 -8 L242 -8 L240 10 ${Array.from({ length: 11 }, (_, i) => `L${226 - i * 22} 10 L${222 - i * 22} 20 L${212 - i * 22} 20 L${208 - i * 22} 10`).join(" ")} L-14 10 Z`} fill="#1E1E22" stroke={T} strokeWidth={6} strokeLinejoin="round" />
      </g>
    </g>
  );
};
