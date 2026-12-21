// E123 · decorado de casa (regleta en el marco de la puerta; sofá para el descanso). Coordenadas de pantalla 1080×1920.
import React from "react";
import { useCurrentFrame } from "remotion";

export const Casa: React.FC<{ sofa?: boolean; regleta?: boolean; children?: React.ReactNode }> = ({ sofa, regleta, children }) => {
  const f = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={{ position: "absolute" }}>
      <rect width={1080} height={1920} fill="#E9DCC6" />
      {/* ventana con cielo y nubes que se mueven */}
      <rect x={640} y={640} width={340} height={430} rx={12} fill="#9CCBE6" stroke="#8A6E4E" strokeWidth={16} />
      <ellipse cx={700 + ((f * 0.6) % 300)} cy={760} rx={70} ry={22} fill="#fff" opacity={0.9} />
      <path d="M810 640 V1070 M640 855 H980" stroke="#8A6E4E" strokeWidth={10} />
      {/* suelo de madera */}
      <rect x={0} y={1500} width={1080} height={420} fill="#B98A5A" />
      {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${i * 170} 1500 L${i * 170 - 60} 1920`} stroke="#A0774B" strokeWidth={5} />)}
      {/* planta */}
      <path d="M150 1500 h90 l-12 -110 h-66 Z" fill="#C2553F" />
      {[-40, -10, 20, 50].map((a, i) => <ellipse key={i} cx={195 + a} cy={1340 - (i % 2) * 40} rx={22} ry={60} fill="#4FA06F" transform={`rotate(${a} ${195 + a} ${1340 - (i % 2) * 40})`} />)}
      {regleta && <g>
        {/* marco de puerta con la regleta */}
        <path d="M250 560 V1500 M830 560 V1500" stroke="#8A6E4E" strokeWidth={30} />
        <rect x={235} y={540} width={610} height={36} fill="#8A6E4E" />
        <rect x={330} y={740} width={420} height={70} rx={14} fill="#C8A06A" stroke="#6B4F2E" strokeWidth={6} />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={352 + i * 100} y={756} width={78} height={20} rx={6} fill="#6B4F2E" opacity={0.75} />)}
      </g>}
      {sofa && <g>
        <rect x={120} y={1210} width={700} height={240} rx={50} fill="#4F7FD0" />
        <rect x={90} y={1290} width={130} height={220} rx={40} fill="#3F6CB8" />
        <rect x={720} y={1290} width={130} height={220} rx={40} fill="#3F6CB8" />
        <rect x={170} y={1300} width={600} height={150} rx={30} fill="#5B8BDB" />
        <rect x={150} y={1450} width={40} height={50} fill="#2A3342" /><rect x={750} y={1450} width={40} height={50} fill="#2A3342" />
      </g>}
      {children}
    </svg>
  );
};
