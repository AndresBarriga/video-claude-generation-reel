#!/usr/bin/env node
// Voz por API de ElevenLabs para la Action «Voz por API» (no hace falta ejecutarlo a mano).
// Busca videos/**/pedir-voz.json, manda su texto-voz.txt (el mismo que se pega en la web) y guarda voz-api.mp3 en la carpeta del vídeo.
// pedir-voz.json: {} (vídeo normal, voz de Danny) · {"prueba": true} (reel de prueba, voz_prueba) · o { "voice_id": "...", "model_id": "...", "stability": 0.45, "similarity_boost": 0.78, "style": 0, "max_caracteres": 1500 }
// Voz por defecto: config.json → "voz" (voice_id puede venir del secreto ELEVENLABS_VOICE_ID). Después, en la sesión:
//   npm run voz -- <id> --audio videos/<nicho>/<id>/voz-api.mp3  &&  python3 tools/alinear-fw.py <id>
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const raiz = path.resolve(import.meta.dirname, "..");
const KEY = process.env.ELEVENLABS_API_KEY;
if (!KEY) { console.error("Falta el secreto ELEVENLABS_API_KEY"); process.exit(1); }
const cfg = JSON.parse(fs.readFileSync(path.join(raiz, "config.json"), "utf8"));

const buscar = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
  d.isDirectory() ? buscar(path.join(dir, d.name)) : d.name === "pedir-voz.json" ? [path.join(dir, d.name)] : []);
const pedidos = buscar(path.join(raiz, "videos"));
if (!pedidos.length) { console.log("Sin pedidos de voz"); process.exit(0); }

let fallos = 0;
for (const p of pedidos) {
  const dir = path.dirname(p), id = path.basename(dir);
  const pide = JSON.parse(fs.readFileSync(p, "utf8") || "{}");
  const v = { ...(pide.prueba ? cfg.voz_prueba : cfg.voz), ...pide }; // reels de prueba: voz_prueba; vídeos normales: voz (Danny)
  const voice = v.voice_id && !String(v.voice_id).startsWith("PON_AQUI") ? v.voice_id : process.env.ELEVENLABS_VOICE_ID;
  const txtPath = path.join(dir, "texto-voz.txt");
  if (!voice || !fs.existsSync(txtPath)) { console.error(`${id}: falta voice_id o texto-voz.txt (npm run texto -- ${id})`); fallos++; continue; }
  const texto = fs.readFileSync(txtPath, "utf8").trim();
  const max = v.max_caracteres ?? 1500;
  if (texto.length > max) { console.error(`${id}: ${texto.length} caracteres > ${max}; sube max_caracteres en pedir-voz.json si es correcto`); fallos++; continue; }
  const huella = crypto.createHash("sha1").update(JSON.stringify([texto, voice, v.model_id, v.stability, v.similarity_boost, v.style])).digest("hex");
  const salida = path.join(dir, "voz-api.mp3"), marca = path.join(dir, "voz-api.sha1");
  if (fs.existsSync(salida) && fs.existsSync(marca) && fs.readFileSync(marca, "utf8").trim() === huella && !pide.nueva) {
    console.log(`${id}: ya hay voz para este texto y esta voz (no se gastan créditos)`); fs.unlinkSync(p); continue;
  }
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}?output_format=mp3_44100_128`, {
    method: "POST", headers: { "xi-api-key": KEY, "Content-Type": "application/json", Accept: "audio/mpeg" },
    body: JSON.stringify({ text: texto, model_id: v.model_id, voice_settings: { stability: v.stability, similarity_boost: v.similarity_boost, style: v.style } }),
  });
  if (!res.ok) { console.error(`${id}: error ElevenLabs ${res.status}: ${await res.text()}`); fallos++; continue; }
  fs.writeFileSync(salida, Buffer.from(await res.arrayBuffer()));
  fs.writeFileSync(marca, huella + "\n");
  fs.unlinkSync(p);
  console.log(`${id}: voz-api.mp3 (${texto.length} caracteres, voz ${voice}, ${v.model_id})`);
}
process.exit(fallos ? 1 : 0);
