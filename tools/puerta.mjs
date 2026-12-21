#!/usr/bin/env node
// Uso: node tools/puerta.mjs E119  → comprueba las puertas escritas antes de producir (manual §2–3, decisión 21-dic).
// Solo comprueba que los campos y el OK existen; que el fotograma 0 sea bueno lo juzgan `critico`, `revisor` y Andrés.
// Aplica a E119 en adelante. Para forzar (solo Andrés): PUERTA_FORZAR=1.
import fs from "node:fs";
import path from "node:path";
import { carpetaVideo } from "./rutas.mjs";

export function puerta(id) {
  const n = Number(/^E(\d+)/.exec(id)?.[1] ?? 0);
  if (n < 119) return [];
  const f = [];
  const c = carpetaVideo(id);
  const gp = path.join(c, "guion.json");
  if (!fs.existsSync(gp)) return [`falta guion.json en ${c}`];
  const g = JSON.parse(fs.readFileSync(gp, "utf8"));
  if (!g.molde_gancho) f.push('guion.json: falta "molde_gancho" (mecanismo de la apertura; no repetir el de los 4 últimos vídeos).');
  if (!g.motor_radar) f.push('guion.json: falta "motor_radar" (patrón del radar que usa, o "ninguno" con motivo).');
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
  if (!f.length) console.log(`  ✓ Puertas escritas en orden (${id})`);
  process.exit(f.length && !process.env.PUERTA_FORZAR ? 1 : 0);
}
