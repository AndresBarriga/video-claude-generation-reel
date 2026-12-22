#!/usr/bin/env node
// Uso: node tools/puerta.mjs E119  → comprueba las puertas escritas antes de producir (manual §2–3, decisión 21-dic).
// Solo comprueba que los campos y el OK existen; que el fotograma 0 sea bueno lo juzgan `critico`, `revisor` y Andrés.
// Aplica a E119 en adelante. Para forzar (solo Andrés): PUERTA_FORZAR=1.
import fs from "node:fs";
import path from "node:path";
import { carpetaVideo } from "./rutas.mjs";

// Formas de gancho (lista cerrada, manual §3, Andrés 23-dic). Obligatorias desde E128; E119–E127 siguen con los campos antiguos.
export const FORMAS = ["choque", "misterio", "fases", "decision", "cuenta-atras", "comparacion", "reto", "peligro"];
const NUEVO = 128;
const num = (id) => Number(/^E(\d+)/.exec(id)?.[1] ?? 0);

/** Avisos que no bloquean: forma repetida respecto al vídeo anterior y respuesta demasiado pronto. */
export function avisos(id) {
  const gp = path.join(carpetaVideo(id), "guion.json");
  if (num(id) < NUEVO || !fs.existsSync(gp)) return [];
  const g = JSON.parse(fs.readFileSync(gp, "utf8"));
  const a = [];
  const dir = path.dirname(carpetaVideo(id));
  const previo = fs.readdirSync(dir)
    .filter((v) => /^E\d+$/.test(v) && num(v) < num(id) && fs.existsSync(path.join(dir, v, "guion.json")))
    .sort((x, y) => num(y) - num(x))
    .map((v) => ({ v, forma: JSON.parse(fs.readFileSync(path.join(dir, v, "guion.json"), "utf8")).forma }))
    .find((x) => x.forma);
  if (g.forma && previo?.forma === g.forma) a.push(`la forma «${g.forma}» es la misma que la de ${previo.v}: cámbiala o publica otro vídeo entre medias.`);
  if (typeof g.se_responde_s === "number" && g.se_responde_s < 8) a.push(`la pregunta se responde en el s ${g.se_responde_s}: el manual pide que no sea antes del 8.`);
  return a;
}

export function puerta(id) {
  const n = Number(/^E(\d+)/.exec(id)?.[1] ?? 0);
  if (n < 119) return [];
  const f = [];
  const c = carpetaVideo(id);
  const gp = path.join(c, "guion.json");
  if (!fs.existsSync(gp)) return [`falta guion.json en ${c}`];
  const g = JSON.parse(fs.readFileSync(gp, "utf8"));
  if (n >= NUEVO) {
    if (!FORMAS.includes(g.forma)) f.push(`guion.json: "forma" debe ser una de: ${FORMAS.join(", ")}.`);
    if (!String(g.pregunta ?? "").trim()) f.push('guion.json: falta "pregunta" (lo que se pregunta el espectador en el segundo 2).');
    if (typeof g.se_responde_s !== "number") f.push('guion.json: falta "se_responde_s" (segundo en que se contesta esa pregunta, un número).');
    if (!String(g.envio ?? "").trim()) f.push('guion.json: falta "envio" (a quién se lo manda, una persona concreta).');
  }
  if (n < NUEVO && !g.molde_gancho) f.push('guion.json: falta "molde_gancho" (mecanismo de la apertura; no repetir el de los 4 últimos vídeos).');
  if (n < NUEVO && !g.motor_radar) f.push('guion.json: falta "motor_radar" (patrón del radar que usa, o "ninguno" con motivo).');
  if (g.f0_prueba !== true) f.push('guion.json: "f0_prueba" debe ser true (las 4 preguntas del manual §3, contestadas en la propuesta).');
  const pp = path.join(c, "propuesta.md");
  if (!fs.existsSync(pp)) f.push("falta propuesta.md");
  else {
    const t = fs.readFileSync(pp, "utf8");
    if (!/OK de Andrés \(puerta 1\)\s*:\s*\d/i.test(t)) f.push('propuesta.md: falta la línea "OK de Andrés (puerta 1): <fecha>".');
    if (!/prueba del fotograma 0/i.test(t)) f.push('propuesta.md: falta la sección "Prueba del fotograma 0" con las 4 respuestas sí/no.');
    if (!/^#+\s*Decisiones de Andrés/im.test(t)) f.push('propuesta.md: falta la sección "Decisiones de Andrés" (todo lo que dijo en el chat: gustos, cambios, matices; la otra sesión no lo ha visto).');
    if (!/^#+\s*Contexto para quien produzca/im.test(t)) f.push('propuesta.md: falta la sección "Contexto para quien produzca" (qué leer, qué evitar, por qué se arriesga el F0).');
  }
  return f;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const id = process.argv[2];
  if (!id) { console.error("Falta el id. Ej: node tools/puerta.mjs E119"); process.exit(1); }
  const f = puerta(id);
  f.forEach((m) => console.log("  ✗ PUERTA:", m));
  avisos(id).forEach((m) => console.log("  ⚠ PUERTA:", m));
  if (!f.length) console.log(`  ✓ Puertas escritas en orden (${id})`);
  process.exit(f.length && !process.env.PUERTA_FORZAR ? 1 : 0);
}
