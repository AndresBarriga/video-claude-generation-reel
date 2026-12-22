#!/usr/bin/env node
// Uso: npm run fotograma -- E15 3.5  → out/E15-3.5.png (imagen fija para storyboard)
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { carpetaVideo } from "./rutas.mjs";
const [id, seg = "1"] = process.argv.slice(2);
if (!id) { console.error("Ej: npm run fotograma -- E15 3.5"); process.exit(1); }
const raiz = path.resolve(import.meta.dirname, "..");
fs.mkdirSync(path.join(raiz, "out"), { recursive: true });
const frame = Math.round(parseFloat(seg) * 30);
const extra = process.env.BROWSER_EXE ? ["--browser-executable", process.env.BROWSER_EXE] : [];
const { gl } = JSON.parse(fs.readFileSync(path.join(carpetaVideo(id), "guion.json"), "utf8")); // vídeos con 3D (mano3d)
if (gl) extra.push(`--gl=${gl}`, "--timeout=240000");
const r = spawnSync("npx", ["remotion", "still", "src/index.ts", "Reel", `out/${id}-${seg}.png`, `--frame=${frame}`, `--props=${JSON.stringify({ id })}`, ...extra], { cwd: raiz, stdio: "inherit" });
process.exit(r.status ?? 1);
