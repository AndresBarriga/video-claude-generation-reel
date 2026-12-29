#!/usr/bin/env node
// Uso: node tools/tira.mjs E149 0,0.7,1.4 [salida.png] [escala 0.25] [columnas 6] → hoja de contacto con esos segundos, dibujada en una sola página (rápida con 3D).
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { carpetaVideo } from "./rutas.mjs";
const [id, ts, out = `out/${id}-tira.png`, esc = "0.25", cols = "6"] = process.argv.slice(2);
const { gl } = JSON.parse(fs.readFileSync(path.join(carpetaVideo(id), "guion.json"), "utf8")), fr = ts.split(",").map((t) => Math.round(+t * 30));
const r = spawnSync("npx", ["remotion", "still", "src/index.ts", "Tira", out, `--props=${JSON.stringify({ id, fr, cols: +cols, esc: +esc })}`, "--timeout=500000", ...(gl ? [`--gl=${gl}`] : []), ...(process.env.BROWSER_EXE ? ["--browser-executable", process.env.BROWSER_EXE] : [])], { encoding: "utf8" });
console.log(r.status === 0 ? `OK ${fr.length} fotogramas → ${out}` : (r.stdout + r.stderr).slice(-1500)); process.exit(r.status ?? 1);
