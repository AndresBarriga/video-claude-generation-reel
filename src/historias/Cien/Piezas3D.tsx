// E138 · modelos 3D de los dos seguros (clavo forjado de 1926 y chapa de hoy). Se renderizan UNA vez a PNG por pases (color, id, normal, sombra)
// y tools/piezas-cien.py los entinta → public/piezas/cien-{clavo,chapa}.png. En las escenas solo se usan esas imágenes. Unidad: 1 = 1 cm.
import React, { useLayoutEffect, useRef, useState } from "react";
import { continueRender, delayRender } from "remotion";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
export const W3 = 1500, H3 = 3400, ESC = 100; // px por cm en el PNG
type Pase = "color" | "id" | "normal" | "sombra";
const v = (x: number, y: number, z = 0) => new THREE.Vector3(x, y, z), rad = (g: number) => (g * Math.PI) / 180;
const metal = (c: string, rough = 0.36, m = 0.85) => new THREE.MeshStandardMaterial({ color: c, roughness: rough, metalness: m, side: THREE.DoubleSide });
/** Hierro forjado: ruido por píxel que lo abolla (normal) y lo oxida (color). `ox` 0…1 = cuánto óxido. */
const forja = (g: THREE.BufferGeometry, base: string, ox: number, bolla: number) => { const m = metal(base, 0.55, 0.6); m.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vQ;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvQ = position;");
  s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vQ; float h3(vec3 p){ p=fract(p*.3183+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float n3(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fb(vec3 p){ return .55*n3(p)+.28*n3(p*2.1+3.)+.17*n3(p*4.3+7.); }`)
    .replace("#include <color_fragment>", `#include <color_fragment>\nfloat o=smoothstep(${(0.66 - ox * 0.3).toFixed(2)},${(0.84 - ox * 0.3).toFixed(2)},fb(vQ*1.5+4.)); diffuseColor.rgb=mix(diffuseColor.rgb*(.82+.36*fb(vQ*2.6)), mix(vec3(.2,.075,.035),vec3(.36,.14,.055),fb(vQ*5.)), o*.8);`)
    .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>\nvec3 dn=vec3(fb(vQ*1.9+vec3(.12,0,0))-fb(vQ*1.9-vec3(.12,0,0)),fb(vQ*1.9+vec3(0,.12,0))-fb(vQ*1.9-vec3(0,.12,0)),fb(vQ*1.9+vec3(0,0,.12))-fb(vQ*1.9-vec3(0,0,.12))); normal=normalize(normal-${bolla.toFixed(2)}*dn);`)
    .replace("#include <metalnessmap_fragment>", "#include <metalnessmap_fragment>\nmetalnessFactor*=1.-.85*o;").replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.95,o);"); }; m.customProgramCacheKey = () => `f${base}${ox}${bolla}`; return new THREE.Mesh(g, m); };
const tubo = (pts: THREE.Vector3[], r: number, cerrada = false, seg = 220) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, cerrada, "centripetal"), seg, r, 28, cerrada);
const tapas = (g: THREE.Group, m: THREE.Material, ps: THREE.Vector3[], r: number, id: number) => ps.forEach((p) => { const s = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 18), m); s.position.copy(p); s.userData.id = id; g.add(s); });
const pon = (g: THREE.Group, m: THREE.Mesh, id: number) => { m.userData.id = id; g.add(m); return m; };
/** Rejilla fina de una silueta con agujero, con grosor: permite abollar y doblar. */
const lamina = (s: THREE.Shape, grosor: number, bisel = 0.07) => { const g = new THREE.ExtrudeGeometry(s, { depth: grosor - bisel * 2, bevelEnabled: true, bevelSize: bisel, bevelThickness: bisel, bevelSegments: 4, curveSegments: 60, steps: 3 }); g.translate(0, 0, -grosor / 2 + bisel); return g; };
const clavo = () => {
  const g = new THREE.Group();
  // hoja plana en el plano (z, y): sale de la grieta, se ensancha y lleva el ojo cerca de la cabeza
  const s = new THREE.Shape(); s.moveTo(-1.6, 0.66); s.lineTo(1.2, 1.0); s.bezierCurveTo(1.9, 1.12, 2.2, 1.72, 3.2, 1.82); s.bezierCurveTo(4.2, 1.9, 5.0, 1.7, 6.0, 1.42); s.lineTo(6.0, -1.3); s.bezierCurveTo(5.2, -1.5, 4.9, -2.3, 3.5, -2.36); s.bezierCurveTo(2.3, -2.36, 1.9, -1.3, 1.1, -1.0); s.lineTo(-1.6, -0.62); s.closePath();
  const h = new THREE.Path(); h.absarc(3.4, -0.45, 1.12, 0, Math.PI * 2, true); s.holes.push(h);
  const hoja = lamina(s, 0.6, 0.12); hoja.rotateY(-Math.PI / 2); pon(g, forja(hoja, "#838B95", 0.36, 1.5), 1); // x de la silueta → z del mundo
  // cabeza machacada por el martillo: más gruesa que la hoja y con el canto vuelto
  const c = new THREE.Shape(); c.moveTo(-0.5, 1.3); c.bezierCurveTo(-0.34, 1.7, 0.3, 1.74, 0.55, 1.36); c.bezierCurveTo(0.72, 0.6, 0.6, -0.6, 0.56, -1.2); c.bezierCurveTo(0.3, -1.6, -0.3, -1.62, -0.52, -1.28); c.bezierCurveTo(-0.68, -0.5, -0.6, 0.5, -0.5, 1.3);
  const cab = lamina(c, 0.56, 0.2); cab.translate(0, 0, 6.15); pon(g, forja(cab, "#9BA3AC", 0.05, 2.4), 2);
  // mosquetón de acero en pera, en paralelo a la pared, colgado del ojo
  const y0 = -1.12, Z = 3.4, r = 0.42, ac = (forja(new THREE.BufferGeometry(), "#6F7780", 0.12, 0.5).material as THREE.MeshStandardMaterial), P = [v(2.16, y0 - 3.3, Z), v(1.5, y0 - 1.1, Z), v(0.62, y0 - 0.06, Z), v(-0.55, y0 - 0.02, Z), v(-1.42, y0 - 0.95, Z), v(-2.1, y0 - 3.2, Z), v(-2.7, y0 - 6.2, Z), v(-2.55, y0 - 8.5, Z), v(-1.35, y0 - 9.75, Z), v(0.1, y0 - 9.95, Z), v(1.55, y0 - 9.7, Z), v(2.62, y0 - 8.45, Z), v(2.78, y0 - 7.7, Z)];
  pon(g, new THREE.Mesh(tubo(P, r), ac), 3); tapas(g, ac, [P[0], P[P.length - 1]], r, 3);
  const ga = metal("#747B84", 0.4, 0.85), G = [v(2.76, y0 - 7.75, Z), v(2.5, y0 - 5.6, Z), v(2.2, y0 - 3.45, Z)]; pon(g, new THREE.Mesh(tubo(G, r * 0.8), ga), 4);
  // bisagra (abajo) y cierre de muesca con pasador (arriba)
  const horq = new THREE.Mesh(new THREE.CapsuleGeometry(0.56, 0.7, 8, 24), ac); horq.position.set(2.77, y0 - 7.72, Z); horq.rotation.z = 0.12; pon(g, horq, 3); const pas = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 1.42, 20), metal("#D6DBE0")); pas.rotation.x = Math.PI / 2; pas.position.set(2.76, y0 - 7.62, Z); pon(g, pas, 5);
  const cie = new THREE.Mesh(new THREE.CapsuleGeometry(0.53, 0.42, 8, 24), ac); cie.position.set(2.14, y0 - 3.2, Z); cie.rotation.z = 0.2; pon(g, cie, 3); const pi = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 1.3, 20), metal("#D6DBE0")); pi.rotation.x = Math.PI / 2; pi.position.set(2.19, y0 - 3.5, Z); pon(g, pi, 5);
  return g;
};
const mosqueton = (g: THREE.Group, y0: number, Z: number, giro: number, x0: number, col: string, alambre: boolean, id: number) => {
  const m = new THREE.Group(), r = 0.47, ac = metal(col, 0.24, 0.8), P = [v(1.92, -2.35), v(1.55, -0.95), v(0.72, -0.12), v(-0.5, 0), v(-1.72, -0.5), v(-2.2, -1.75), v(-2.02, -4.6), v(-1.82, -7.3), v(-1.3, -8.7), v(-0.1, -9.25), v(1.05, -8.85), v(1.6, -7.75), v(1.66, -7.1)];
  pon(m, new THREE.Mesh(tubo(P, r), ac), id); tapas(m, ac, [P[0], P[P.length - 1]], r, id);
  if (alambre) { const w = metal("#E8ECF0", 0.25, 0.9); for (const s of [-1, 1]) pon(m, new THREE.Mesh(tubo([v(1.66, -7.05, s * 0.3), v(1.84, -4.8, s * 0.24), v(1.94, -2.75, s * 0.14), v(1.95, -2.4, 0)], 0.13), w), id + 1); }
  else { const w = metal("#C9D0D8", 0.22, 0.9); pon(m, new THREE.Mesh(tubo([v(1.66, -7), v(1.8, -4.7), v(1.93, -2.55)], 0.36), w), id + 1); const n = new THREE.Mesh(new THREE.CapsuleGeometry(0.52, 0.3, 8, 24), ac); n.position.set(1.93, -2.3, 0); pon(m, n, id); }
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 1.16, 20), metal("#EEF1F4")); b.rotation.x = Math.PI / 2; b.position.set(1.66, -7.05, 0); pon(m, b, id + 2);
  m.position.set(x0, y0, Z); m.rotation.y = giro; g.add(m);
};
const texCinta = () => { const c = document.createElement("canvas"); c.width = 220; c.height = 1000; const x = c.getContext("2d")!; x.fillStyle = "#0F4FB0"; x.fillRect(0, 0, 220, 1000); x.fillStyle = "#0A3070"; x.fillRect(0, 0, 34, 1000); x.fillRect(186, 0, 34, 1000); for (let y = 0; y < 1000; y += 9) for (let i = 0; i < 24; i++) { x.fillStyle = (i + y / 9) % 2 ? "rgba(255,255,255,.1)" : "rgba(0,0,0,.12)"; x.fillRect(i * 9.2, y, 7, 7); } x.strokeStyle = "#F4F7FA"; x.lineWidth = 6; for (const y0 of [150, 690]) for (let k = 0; k < 9; k++) { x.beginPath(); for (let i = 0; i <= 20; i++) x[i ? "lineTo" : "moveTo"](40 + i * 7, y0 + k * 18 + (i % 2 ? 7 : -3)); x.stroke(); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
const chapa = () => {
  const g = new THREE.Group(), inox = metal("#C6CDD5", 0.27, 0.88), H = 2.05, F = 1.75, Rb = 0.55, TH = rad(74), e = 0.32, pl = new THREE.Group();
  // plato: media luna alrededor del tornillo hasta la línea de doblez
  const A = new THREE.Shape(); A.moveTo(F, H); A.lineTo(0, H); A.absarc(0, 0, H, Math.PI / 2, (Math.PI * 3) / 2, false); A.lineTo(F, -H); A.closePath(); pon(pl, new THREE.Mesh(lamina(A, e, 0.07), inox), 1);
  // doblez: tira de cilindro con grosor
  const n = 26, D = new THREE.Shape(); for (let i = 0; i <= n; i++) { const a = (TH * i) / n; D[i ? "lineTo" : "moveTo"]((Rb + e / 2) * Math.sin(a), Rb - (Rb + e / 2) * Math.cos(a)); } for (let i = n; i >= 0; i--) { const a = (TH * i) / n; D.lineTo((Rb - e / 2) * Math.sin(a), Rb - (Rb - e / 2) * Math.cos(a)); } const gd = new THREE.ExtrudeGeometry(D, { depth: 2 * H, bevelEnabled: false, curveSegments: 40 }); gd.translate(0, 0, -H); gd.rotateX(-Math.PI / 2); gd.scale(1, 1, -1); gd.computeVertexNormals(); const dz = new THREE.Mesh(gd, inox); dz.position.set(F, 0, 0); pon(pl, dz, 1);
  // oreja con el ojo, doblada hacia fuera
  const B = new THREE.Shape(); B.moveTo(0, H); B.bezierCurveTo(1.2, H, 3.75, 1.75, 3.75, 0); B.bezierCurveTo(3.75, -1.75, 1.2, -H, 0, -H); B.closePath(); const o = new THREE.Path(); o.absarc(1.98, 0, 1.12, 0, Math.PI * 2, true); B.holes.push(o);
  const or = new THREE.Mesh(lamina(B, e, 0.1), inox); or.rotation.y = -TH; or.position.set(F + Rb * Math.sin(TH), 0, Rb - Rb * Math.cos(TH)); pon(pl, or, 2);
  pl.rotation.z = rad(-52); pl.position.z = 0.2; g.add(pl); pl.updateMatrixWorld(true);
  const ojo = or.localToWorld(v(2.35, 0, 0)), nor = or.localToWorld(v(1.98, 0, 1)).sub(or.localToWorld(v(1.98, 0, 0)));
  // tornillo: arandela, tuerca hexagonal con chaflán y espárrago roscado
  const cil = (r: number, h: number, z: number, m: THREE.Material, id: number, seg = 48, r2 = r) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(r2, r, h, seg), m); c.rotation.x = Math.PI / 2; c.position.z = z; return pon(g, c, id); };
  cil(1.28, 0.2, 0.47, metal("#9BA4AE", 0.34), 3); const hx = new THREE.Shape(); for (let i = 0; i < 6; i++) hx[i ? "lineTo" : "moveTo"](1.02 * Math.cos((i * Math.PI) / 3 + 0.3), 1.02 * Math.sin((i * Math.PI) / 3 + 0.3)); hx.closePath(); const tu = new THREE.Mesh(lamina(hx, 0.86, 0.12), metal("#D3D9DF", 0.25)); tu.position.z = 1.0; pon(g, tu, 4); cil(0.52, 0.9, 1.75, metal("#8C95A0", 0.4), 5, 40, 0.46); for (let i = 0; i < 5; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.51, 0.05, 10, 40), metal("#C0C8D0", 0.3)); t.position.z = 1.5 + i * 0.15; pon(g, t, 5); }
  const giro = -Math.atan2(nor.z, nor.x) + (nor.x < 0 ? Math.PI : 0), Y = ojo.y - 0.42; mosqueton(g, Y, ojo.z, giro * 0.4, ojo.x + 0.1, "#B4BDC7", false, 6);
  // cinta cosida, con goma abajo
  const X = ojo.x + 0.02, y1 = Y - 8.35, L = 7.4, S = new THREE.Shape(); S.moveTo(-1.18, 0); S.bezierCurveTo(-1.18, -1.2, -0.92, -1.5, -0.92, -2.2); S.lineTo(-0.92, -L + 2.2); S.bezierCurveTo(-0.92, -L + 1.5, -1.18, -L + 1.2, -1.18, -L); S.lineTo(1.18, -L); S.bezierCurveTo(1.18, -L + 1.2, 0.92, -L + 1.5, 0.92, -L + 2.2); S.lineTo(0.92, -2.2); S.bezierCurveTo(0.92, -1.5, 1.18, -1.2, 1.18, 0); S.closePath();
  const gc = lamina(S, 0.56, 0.16), p = gc.attributes.position, uv = gc.attributes.uv; for (let i = 0; i < p.count; i++) { const Y = p.getY(i), t = Math.max(0, 1 - Math.min(-Y, L + Y) / 2.3); uv.setXY(i, (p.getX(i) + 1.18) / 2.36, 1 + Y / L); p.setZ(i, p.getZ(i) * (1 + 1.9 * t * t)); } gc.computeVertexNormals(); const ci = new THREE.Mesh(gc, new THREE.MeshStandardMaterial({ map: texCinta(), roughness: 0.85, metalness: 0 })); ci.position.set(X, y1, ojo.z + 0.26); pon(g, ci, 9);
  const tela = new THREE.MeshStandardMaterial({ color: "#0F4FB0", roughness: 0.85 }); for (const yy of [y1, y1 - L]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 0.92, 2.36, 40), tela); c.rotation.z = Math.PI / 2; c.position.set(X, yy, ojo.z + 0.22); pon(g, c, 9); }
  mosqueton(g, y1 - L + 0.42, ojo.z, 0.12, X + 0.05, "#2F7DE0", true, 11);
  return g;
};
export const PiezaCien: React.FC<{ pieza: "clavo" | "chapa"; pase: Pase }> = ({ pieza, pase }) => {
  const ref = useRef<HTMLCanvasElement>(null), [h] = useState(() => delayRender("pieza"));
  useLayoutEffect(() => {
    const ren = new THREE.WebGLRenderer({ canvas: ref.current!, alpha: true, antialias: pase !== "id", preserveDrawingBuffer: true }); ren.setSize(W3, H3, false); ren.setClearColor(0, 0); ren.toneMapping = pase === "color" ? THREE.ACESFilmicToneMapping : THREE.NoToneMapping; ren.toneMappingExposure = 1.25; if (pase === "id") ren.outputColorSpace = THREE.LinearSRGBColorSpace;
    const es = new THREE.Scene(), g = pieza === "clavo" ? clavo() : chapa(); es.add(g);
    // cámara ortográfica desde la izquierda y algo arriba: la pieza sale de la pared hacia la derecha
    const az = rad(pieza === "clavo" ? -52 : -24), el = rad(pieza === "clavo" ? 16 : 14), w = W3 / ESC / 2, a = H3 / ESC, cam = new THREE.OrthographicCamera(-w, w, 6, 6 - a, 0.1, 200); cam.position.set(60 * Math.sin(az) * Math.cos(el), 60 * Math.sin(el), 60 * Math.cos(az) * Math.cos(el)); cam.lookAt(0, 0, 0);
    if (pase === "color") { es.environment = new THREE.PMREMGenerator(ren).fromScene(new RoomEnvironment(), 0.03).texture; es.environmentIntensity = 0.75; const k = new THREE.DirectionalLight("#FFF3DE", 2.6); k.position.set(-6, 9, 9); es.add(k); const f = new THREE.DirectionalLight("#9DB8FF", 0.7); f.position.set(8, -4, 5); es.add(f); }
    if (pase === "id") g.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) m.material = new THREE.MeshBasicMaterial({ color: new THREE.Color((m.userData.id * 18) / 255, 1, 0), side: THREE.DoubleSide }); });
    if (pase === "normal") g.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) m.material = new THREE.MeshNormalMaterial({ side: THREE.DoubleSide }); });
    if (pase === "sombra") { g.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) m.material = new THREE.MeshBasicMaterial({ color: "#000", side: THREE.DoubleSide }); }); const M = new THREE.Matrix4().set(1, 0, 0.5, 0, 0, 1, -0.62, 0, 0, 0, 0.0001, 0, 0, 0, 0, 1); g.updateMatrixWorld(true); const s = new THREE.Group(); g.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) { const c = new THREE.Mesh(m.geometry, m.material); c.matrixAutoUpdate = false; c.matrix.copy(M).multiply(m.matrixWorld); s.add(c); } }); es.remove(g); es.add(s); }
    // lo que queda dentro de la roca no se ve
    ren.clippingPlanes = pase === "sombra" ? [] : [new THREE.Plane(new THREE.Vector3(0, 0, 1), 0)]; ren.render(es, cam); continueRender(h);
  }, []);
  return <canvas ref={ref} width={W3} height={H3} style={{ position: "absolute", inset: 0 }} />;
};
