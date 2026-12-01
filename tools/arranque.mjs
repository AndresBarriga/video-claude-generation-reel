#!/usr/bin/env node
// Control de ARRANQUE (regla 1-dic): fotogramas 0, 1 y 3 s en miniatura (como se ven en el feed y la cuadrícula).
// Uso: npm run arranque -- E89  → out/E89-arranque.png. Si a ese tamaño no se lee la promesa, no pasa.
import { spawnSync } from "node:child_process";
import path from "node:path";
const id = process.argv[2];
if (!id) { console.error("Ej: npm run arranque -- E89"); process.exit(1); }
const raiz = path.resolve(import.meta.dirname, "..");
for (const s of ["0", "1", "3"]) {
  const r = spawnSync("node", ["tools/fotograma.mjs", id, s], { cwd: raiz, stdio: "ignore" });
  if (r.status !== 0) { console.error(`Fallo al renderizar ${s} s`); process.exit(1); }
}
const py = `from PIL import Image
ims=[Image.open('out/${id}-'+s+'.png').resize((216,384)) for s in ('0','1','3')]
o=Image.new('RGB',(216*3+20,384),'white')
for i,im in enumerate(ims): o.paste(im,(i*226,0))
o.save('out/${id}-arranque.png')`;
const r = spawnSync("python3", ["-c", py], { cwd: raiz, stdio: "inherit" });
if (r.status === 0) console.log(`OK → out/${id}-arranque.png (0 · 1 · 3 s, tamaño feed)`);
process.exit(r.status ?? 1);
