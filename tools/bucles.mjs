// Mapa de bucles de un guion (15-dic). Cada escena de guion.json puede llevar:
//   "abre": ["L1"]   preguntas que abre (definidas en guion.bucles: { "L1": "¿cuántos metros?" })
//   "cierra": ["L1"] preguntas que cierra (al final de la escena)
//   "cambio": "qué pasa a mitad"  si la escena pasa de 6 s pero tiene un cambio interno (gesto, cifra)
// Con los tiempos de public/datos/<id>.json comprueba: (1) desde el s 3 hasta el CTA siempre queda alguna pregunta abierta;
// (2) ninguna escena pasa de 6 s sin novedad (escena nueva = novedad); (3) toda pregunta que se abre se cierra; (4) el gancho
// (escena 0) abre algo. Uso: npm run bucles -- E109
import fs from "node:fs";

const id = process.argv[2];
if (!id) { console.error("Uso: npm run bucles -- <id>"); process.exit(1); }
const g = JSON.parse(fs.readFileSync(`videos/escalada/${id}/guion.json`, "utf8"));
const dpath = `public/datos/${id}.json`;
const d = fs.existsSync(dpath) ? JSON.parse(fs.readFileSync(dpath, "utf8")) : null;
const esc = g.escenas.map((e, i) => ({ ...e, ini: d?.escenas?.[i]?.inicio ?? null }));
const fin = d?.duracion ?? null;
const fallos = [], avisos = [];
const nombres = g.bucles ?? {};

if (!esc.some((e) => e.abre || e.cierra)) { console.log(`BUCLES ${id}: el guion no marca "abre"/"cierra" en las escenas. Añádelos (y guion.bucles con el texto de cada pregunta).`); process.exit(0); }
if (!(esc[0].abre ?? []).length) fallos.push("El gancho (escena 0) no abre ninguna pregunta.");

const abiertas = new Map(); const lineas = []; let sinAbierta = [];
esc.forEach((e, i) => {
  (e.abre ?? []).forEach((b) => abiertas.set(b, i));
  const durante = [...abiertas.keys()]; // lo abierto mientras dura la escena (lo que cierra se cierra al final de ella)
  const t = e.ini, sig = esc[i + 1]?.ini ?? fin;
  const dur = t !== null && sig !== null ? sig - t : null;
  if (dur !== null && dur > 6 && i < esc.length - 1 && !e.cambio) avisos.push(`Escena ${i} (${e.visual}) dura ${dur.toFixed(1)} s sin escena nueva: mete un cambio a mitad (gesto, cifra, corte).`);
  const esCta = i === esc.length - 1;
  if (!esCta && durante.length === 0 && t !== null && t >= 3) sinAbierta.push(`${e.visual} (${t.toFixed(1)} s)`);
  lineas.push(`${t !== null ? t.toFixed(1).padStart(5) : "  ?  "} s  ${String(e.visual).padEnd(10)} abre ${(e.abre ?? []).join(",") || "—"}  cierra ${(e.cierra ?? []).join(",") || "—"}  · abiertas: ${durante.join(",") || "NINGUNA"}`);
  (e.cierra ?? []).forEach((b) => { if (!abiertas.has(b)) avisos.push(`Escena ${i} (${e.visual}) cierra ${b}, que no estaba abierta.`); abiertas.delete(b); });
});
if (sinAbierta.length) fallos.push(`Sin ninguna pregunta abierta en: ${sinAbierta.join(", ")}. El espectador no tiene motivo para quedarse.`);
abiertas.forEach((i, b) => { if (b !== "BUCLE") avisos.push(`${b} («${nombres[b] ?? "?"}») se abre en la escena ${i} y no se cierra: promesa incumplida.`); });

console.log(`BUCLES ${id}`);
Object.entries(nombres).forEach(([b, q]) => console.log(`  ${b}: ${q}`));
lineas.forEach((l) => console.log("  " + l));
fallos.forEach((m) => console.log("  ✗ FALLO:", m));
avisos.forEach((m) => console.log("  ! aviso:", m));
if (!fallos.length && !avisos.length) console.log("  ✓ Siempre hay una pregunta abierta y todas se cierran");
process.exit(fallos.length ? 1 : 0);
