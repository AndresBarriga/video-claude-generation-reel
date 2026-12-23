// @ts-nocheck
// Croquis que se levanta: una malla con la forma de la pared; `k` 0 = papel plano, 1 = roca. Unidades: metros.
import * as THREE from "three";
export const X0 = -13, X1 = 13, Y0 = -4, Y1 = 30;
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ss = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const ns = (x, y) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return (hs(i, j) * (1 - u) + hs(i + 1, j) * u) * (1 - v) + (hs(i, j + 1) * (1 - u) + hs(i + 1, j + 1) * u) * v; };
export const fbm = (x, y) => ns(x, y) * .5 + ns(x * 2.1 + 7, y * 2.1) * .27 + ns(x * 4.3, y * 4.3 + 3) * .15 + ns(x * 8.7, y * 8.7) * .08;
/** Desplomes [centro x, y del punto bajo, medio ancho, vuelo, curvatura]. El primero es «la sonrisa». */
export const TECHOS = [[1.8, 9.6, 1.9, 2.1, .3]];
export const cima = (x) => 23.4 + 1.6 * Math.sin(x * .33 + 1) + 1.5 * (ns(x * .8, 2) - .5) + .6 * (ns(x * 2.3, 5) - .5);
/** Trazado de la vía. */
export const VIAS = [{ x: -8.6, g: "5c" }, { x: -1.7, g: "7a" }, { x: 1.7, g: "6a" }, { x: 4.6, g: "6b" }];
export const ARBOL = -4.3, MIA = 2;
export const via = (i, y) => VIAS[i].x + .32 * Math.sin(y * .5 + i * 1.7) - .32 * Math.sin(i * 1.7);
export const CHAPAS = [2.6, 4.9, 7.2, 9.5, 12.6, 15.4, 18.2], REUNION = 20.6;
export const alto = (x, y) => {
  if (y < 0) return .5 - y * 2.6 + .3 * fbm(x, y);
  const c = cima(x); if (y > c) return -.6;
  let z = 1.5 * (fbm(x * .16 + 3, y * .1) - .3) + .9 * Math.abs(ns(x * .5, y * .13 + 9) - .5) * 2 + .5 * ss(.25, .75, ns(x * .35 + 4, y * .5 + 1)) + .32 * (ns(x * 1.1, y * .8) - .5) + .07 * (ns(x * 3.4, y * 1.6) - .5);
  for (const [cx, cy, w, a, q] of TECHOS) { const u = (x - cx) / w; if (Math.abs(u) >= 1.12) continue; const s = y - (cy + q * (x - cx) ** 2), A = a * Math.sqrt(Math.max(0, 1 - (u / 1.12) ** 2)); z += A * ss(-.9, 1.1, s) * (1 - ss(1.1, 5.4, s)); }
  return z * ss(0, .8, c - y + .3) + .4 * (1 - ss(0, 1.2, y));
};
let R, tex, geo, W = 1080, H = 1920;
const lienzo = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
const HEX = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const PAL = ["#4A3A44", "#7B5A55", "#B07C5E", "#D7A476", "#F0CB98"].map(HEX), GRIS = ["#3F4250", "#666A78", "#8F909A", "#B6B3B2", "#D9D3C8"].map(HEX);
const roca = () => {
  const p = 72, w = (X1 - X0) * p, h = (Y1 - Y0) * p, Z = new Float32Array(w * h), c = lienzo(w, h), g = c.getContext("2d"), im = g.createImageData(w, h), D = im.data;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) Z[j * w + i] = alto(X0 + i / p, Y1 - j / p);
  const L = [-.42, .66, .62];
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const k = j * w + i, x = X0 + i / p, y = Y1 - j / p, o = k * 4, d = 5, z = Z[k]; D[o + 3] = 255;
    const nu = fbm(x * .3 + 20, y * .6);
    if (y > cima(x)) { const t = cl((y - 20) / 10), b = nu > .56 ? 1 : 0; const q = b ? [250, 246, 236] : [150 - 40 * t, 200 - 30 * t, 226 - 8 * t]; D[o] = q[0]; D[o + 1] = q[1]; D[o + 2] = q[2]; continue; }
    const zx = (Z[j * w + Math.min(w - 1, i + d)] - Z[j * w + Math.max(0, i - d)]) * p / (2 * d), zy = (Z[Math.max(0, j - d) * w + i] - Z[Math.min(h - 1, j + d) * w + i]) * p / (2 * d);
    const n = Math.hypot(zx, zy, 1); let l = (-zx * L[0] - zy * L[1] + L[2]) / n;
    let s = 0; for (let m = 1; m < 34; m++) { const t = m * .13, a = Math.round(i + L[0] * t * p), b = Math.round(j - L[1] * t * p); if (a < 0 || a >= w || b < 0) break; if (Z[b * w + a] > z + L[2] * t + .05) { s = 1; break; } }
    l = cl(l) * (s ? .34 : 1) + .1 + .05 * (ns(x * 1.6, y * 1.6) - .5);
    const r = fbm(x * 1.1, y * .13 + 4), mg = ss(.5, .58, r); let q = cl(l * 5.1, 0, 4); const a0 = Math.floor(q), f = ss(.36, .64, q - a0), a1 = Math.min(4, a0 + 1);
    let v = [0, 1, 2].map((e) => (PAL[a0][e] * (1 - f) + PAL[a1][e] * f) * (1 - mg * .8) + (GRIS[a0][e] * (1 - f) + GRIS[a1][e] * f) * mg * .8);
    if (y < 0 || (y < .5 && nu > .5)) { const T = l > .55 ? [142, 160, 84] : l > .3 ? [104, 126, 68] : [66, 84, 58]; v = T; }
    const gr = Math.abs(ns(x * .55 + 2, y * .12) - .5), gi = y > .3 && gr < .007 + .006 * ns(x * 3, y * 3) ? .5 : 1; // grietas
    const lab = Math.abs(zy) > 6 && zy > 0 ? .78 : 1;
    for (let e = 0; e < 3; e++) D[o + e] = v[e] * gi * lab;
  }
  g.putImageData(im, 0, 0); return c;
};
const papel = () => {
  const p = 72, w = (X1 - X0) * p, h = (Y1 - Y0) * p, c = lienzo(w, h), g = c.getContext("2d"), im = g.createImageData(w, h), D = im.data;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const o = (j * w + i) * 4, x = i / p, y = j / p, f = fbm(x * .5, y * .5) * 16 + hs(i, j) * 7 - 12; const pl = Math.min(Math.abs(x - 7.6), Math.abs(x - 18.7)) , ph = Math.min(Math.abs(y - 11), Math.abs(y - 23.2)); const m = Math.min(pl, ph), s = m < .05 ? -26 : m < .5 ? -9 * (1 - m / .5) : 0; D[o] = 246 + f + s; D[o + 1] = 236 + f + s; D[o + 2] = 214 + f + s; D[o + 3] = 255; }
  g.putImageData(im, 0, 0); return c;
};
const TI = "#25314A", RO = "#D8432B";
/** Tinta del croquis (símbolos UIAA: × = parabolt, círculo = reunión, media luna con dientes = desplome). */
const tinta = (soloVia) => {
  const p = 110, w = (X1 - X0) * p, h = (Y1 - Y0) * p, c = lienzo(w, h), g = c.getContext("2d"); g.scale(p, p); g.translate(-X0, Y1); g.scale(1, -1); g.lineCap = g.lineJoin = "round";
  const li = (f, a, b, n = 160) => { g.beginPath(); for (let i = 0; i <= n; i++) { const [x, y] = f(a + (b - a) * i / n); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); };
  const te = (t, x, y, s, col, al = "left", f = 800) => { g.save(); g.translate(x, y); g.scale(1, -1); g.fillStyle = col; g.font = `${f} ${s}px "Bricolage Grotesque"`; g.textAlign = al; g.fillText(t, 0, 0); g.restore(); };
  if (soloVia) return c;
  g.strokeStyle = TI; g.lineWidth = .13; li((x) => [x, cima(x)], X0, X1, 300); li((x) => [x, .12 * Math.sin(x * 2)], X0, X1, 200);
  g.lineWidth = .045; for (let i = 0; i < 60; i++) { const x = X0 + i * .45; li((t) => [x + t * .3, -.15 - t * .45], 0, 1, 2); }
  g.globalAlpha = .5; g.lineWidth = .06; for (const x of [-10.6, -4.2, 5.4, 10.4]) li((y) => [x + .5 * Math.sin(y * .5 + x) + .2 * Math.sin(y * 1.7), y], 1.2, 20.5); g.globalAlpha = 1;
  TECHOS.forEach(([cx, cy, W0, , q], n) => { const W1 = W0 * (n ? .8 : .86); g.lineWidth = n ? .1 : .2; const f = (x) => cy + q * (x - cx) ** 2; li((x) => [x, f(x)], cx - W1, cx + W1); g.lineWidth = n ? .08 : .15; const N = n ? 6 : 8; for (let i = 1; i < N; i++) { const x = cx - W1 + 2 * W1 * i / N; g.beginPath(); g.moveTo(x, f(x)); g.lineTo(x, f(x) + (n ? .6 : .95)); g.stroke(); } });
  VIAS.forEach((v, n) => { const mia = n === MIA, col = mia ? RO : TI; g.strokeStyle = col; g.lineWidth = mia ? .17 : .1; g.setLineDash([.5, .34]); li((y) => [via(n, y), y], .3, REUNION - .5); g.setLineDash([]);
    g.strokeStyle = TI; g.lineWidth = .13; for (const y of CHAPAS) { const x = via(n, y), r = .22; g.beginPath(); g.moveTo(x - r, y - r); g.lineTo(x + r, y + r); g.moveTo(x - r, y + r); g.lineTo(x + r, y - r); g.stroke(); }
    g.beginPath(); g.arc(via(n, REUNION), REUNION, .4, 0, 7); g.stroke(); te(v.g, v.x, -1.9, mia ? 1.75 : 1.4, col, "center"); });
  g.strokeStyle = TI; g.lineWidth = .15; g.fillStyle = "#F6ECD6"; const A = ARBOL; g.beginPath(); g.moveTo(A - .3, 0); g.lineTo(A - .22, 2.6); g.moveTo(A + .3, 0); g.lineTo(A + .22, 2.6); g.stroke();
  g.beginPath(); for (let i = 0; i <= 90; i++) { const t = i / 90 * Math.PI * 2, R = 1.55 + .2 * Math.abs(Math.sin(t * 4)); const x = A + R * Math.cos(t), y = 4.1 + R * 1.15 * Math.sin(t); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); g.fill(); g.stroke();
  return c;
};
let lista;
export const prepara = () => (lista ??= monta());
const monta = async () => { await Promise.all([document.fonts.load('800 40px "Bricolage Grotesque"')]);
  R = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); R.setSize(W, H, false);
  const T = (c) => { const t = new THREE.CanvasTexture(c); t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t; };
  tex = { papel: T(papel()), roca: T(roca()), tinta: T(tinta(false)), via: T(tinta(true)) };
  const nx = 520, ny = 1020, P = [], U = [], I = []; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const x = X0 + (X1 - X0) * i / nx, y = Y0 + (Y1 - Y0) * j / ny; P.push(x, y, alto(x, y)); U.push(i / nx, j / ny); }
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1; I.push(a, b, d, a, d, c); }
  geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(P), 3)); geo.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(U), 2)); geo.setIndex(I);
};
/** Cuánto se ha levantado cada punto: la ola sale de `foco` y mide `r` metros. */
export const sube = (x, y, o) => o.r <= 0 ? 0 : 1 - ss(o.r * .55, o.r, Math.hypot(x - o.x, y - o.y));
export const camara = (c) => { const k = new THREE.PerspectiveCamera(c.fov || 30, W / H, .1, 200); k.position.set(...c.pos); k.lookAt(...c.mira); k.updateMatrixWorld(); return k; };
/** Punto de la pared → píxel, y píxeles por metro ahí. */
export const proy = (x, y, dz, c, o) => { const k = camara(c), z = alto(x, y) * sube(x, y, o) + dz, v = new THREE.Vector3(x, y, z), d = v.clone().applyMatrix4(k.matrixWorldInverse).z, q = v.project(k); return { x: (q.x + 1) * W / 2, y: (1 - q.y) * H / 2, m: H / 2 / Math.tan(k.fov * Math.PI / 360) / -d }; };
export const dibuja = (c, o) => {
  const m = new THREE.ShaderMaterial({ uniforms: { pa: { value: tex.papel }, ro: { value: tex.roca }, ti: { value: tex.tinta }, vi: { value: tex.via }, f: { value: new THREE.Vector3(o.x, o.y, o.r) } },
    vertexShader: "uniform vec3 f;varying vec2 u;varying float k;void main(){u=uv;float d=distance(position.xy,f.xy);k=f.z<=0.?0.:1.-smoothstep(f.z*.55,f.z,d);vec3 p=position;p.z*=k;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",
    fragmentShader: "uniform sampler2D pa,ro,ti,vi;varying vec2 u;varying float k;void main(){float c=smoothstep(.12,.5,k);vec3 a=mix(texture2D(pa,u).rgb,texture2D(ro,u).rgb,c);vec4 t=texture2D(ti,u);a=mix(a,t.rgb/max(t.a,.001),t.a*(1.-smoothstep(.4,.85,k)));vec4 v=texture2D(vi,u);a=mix(a,v.rgb/max(v.a,.001),v.a*.95);float b=smoothstep(.02,.1,k)*(1.-smoothstep(.1,.24,k));a*=1.-.28*b;gl_FragColor=vec4(a,1.);}" });
  const s = new THREE.Scene(); s.background = new THREE.Color("#EFE4CE"); s.add(new THREE.Mesh(geo, m)); R.render(s, camara(c)); m.dispose(); return R.domElement;
};
