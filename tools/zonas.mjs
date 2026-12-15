// Comprobaciones visuales del final (15-dic, idea de iart-ai/tiktok-video-skills):
// (1) bucle: parecido entre el primer y el último fotograma (SSIM con ffmpeg); si < 0,6 el final no enlaza con el F0.
// (2) zonas que tapa Instagram: hoja de 6 fotogramas con la interfaz encima en rojo (abajo ~320 px, columna derecha
//     ~120 px desde 900 px, arriba ~120 px) → out/<id>-zonas.png para mirar que nada importante cae ahí.
// Uso: npm run zonas -- E109
import { spawnSync } from "node:child_process";
import fs from "node:fs";

const id = process.argv[2];
if (!id) { console.error("Uso: npm run zonas -- <id>"); process.exit(1); }
const v = fs.existsSync(`videos/escalada/${id}/final.mp4`) ? `videos/escalada/${id}/final.mp4` : `out/${id}.mp4`;
if (!fs.existsSync(v)) { console.error(`No hay ${v}. Renderiza antes.`); process.exit(1); }
const run = (a) => spawnSync("ffmpeg", a, { encoding: "utf8" });
const dur = parseFloat(spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", v], { encoding: "utf8" }).stdout);
fs.mkdirSync("out", { recursive: true });

// 1 · SSIM primer vs último fotograma
run(["-v", "error", "-y", "-i", v, "-vf", "select=eq(n\\,0)", "-frames:v", "1", "out/_f0.png"]);
run(["-v", "error", "-y", "-sseof", "-0.1", "-i", v, "-frames:v", "1", "out/_fz.png"]);
const s = run(["-i", "out/_f0.png", "-i", "out/_fz.png", "-lavfi", "ssim", "-f", "null", "-"]);
const m = /All:([\d.]+)/.exec(s.stderr);
const ssim = m ? parseFloat(m[1]) : null;

// 2 · hoja con la interfaz de Instagram en rojo
const t = [0.5, 0.2, 0.4, 0.6, 0.8, 0.97].map((p, i) => (i === 0 ? 0.5 : dur * p));
const mask = "drawbox=x=0:y=ih-320:w=iw:h=320:color=red@0.35:t=fill,drawbox=x=iw-120:y=900:w=120:h=ih-1220:color=red@0.35:t=fill,drawbox=x=0:y=0:w=iw:h=120:color=red@0.25:t=fill";
t.forEach((x, i) => run(["-v", "error", "-y", "-ss", String(x), "-i", v, "-frames:v", "1", "-vf", `${mask},scale=270:-1`, `out/_z${i}.png`]));
run(["-v", "error", "-y", ...t.flatMap((_, i) => ["-i", `out/_z${i}.png`]), "-filter_complex", `${t.map((_, i) => `[${i}]`).join("")}hstack=inputs=${t.length}`, `out/${id}-zonas.png`]);
[...t.keys()].forEach((i) => fs.rmSync(`out/_z${i}.png`, { force: true }));

console.log(`ZONAS ${id}: bucle primer/último fotograma SSIM ${ssim?.toFixed(2) ?? "?"} → ${ssim !== null && ssim >= 0.6 ? "✓ enlaza" : "! no enlaza (el final no vuelve al F0)"} · hoja con la interfaz de Instagram: out/${id}-zonas.png (mírala: nada importante en rojo)`);
