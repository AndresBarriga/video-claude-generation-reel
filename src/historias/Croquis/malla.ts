// @ts-nocheck
// Croquis que se levanta: una malla con la forma de la pared; la ola `o` (centro y radio) dice qué trozo es ya roca (0 = papel). Unidades: metros.
// Dos sectores gemelos separados D metros: en el de la izquierda (el equivocado) no hay barriga; en el de la derecha, sí. El croquis está dibujado en los dos.
import * as THREE from "three";
export const X0 = -17, X1 = 17, Y0 = -10, Y1 = 32, D = 12;
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ss = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const ns = (x, y) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return (hs(i, j) * (1 - u) + hs(i + 1, j) * u) * (1 - v) + (hs(i, j + 1) * (1 - u) + hs(i + 1, j + 1) * u) * v; };
const fbm = (x, y) => ns(x, y) * .5 + ns(x * 2.1 + 7, y * 2.1) * .27 + ns(x * 4.3, y * 4.3 + 3) * .15 + ns(x * 8.7, y * 8.7) * .08;
/** x del árbol y de las tres vías en el sector izquierdo; el derecho es igual + D. La buena es la 2.ª (índice 1). */
export const ARBOL = -11.6, BASES = [-9, -5.8, -2.7];
/** Barriga [centro x, y del punto bajo, medio ancho, vuelo, curvatura]: solo en el sector derecho. */
export const BARRIGA = [-5.7 + D, 9.5, 1.95, 2.3, .3];
export const cima = (x) => 19.4 + 1.3 * Math.sin(x * .33 + 1) + 1.5 * (ns(x * .8, 2) - .5) + .6 * (ns(x * 2.3, 5) - .5);
/** Trazado de la vía i (0–2 izquierda, 3–5 derecha). */
export const via = (i, y) => BASES[i % 3] + (i > 2 ? D : 0) + .3 * (Math.sin(y * .5 + (i % 3) * 1.7) - Math.sin((i % 3) * 1.7));
export const CHAPAS = [2.5, 4.6, 6.7, 8.8, 11.2, 13.6], REUNION = 15.8;
export const alto = (x, y) => {
  if (y < 0) return .5 - y * 2.6 + .25 * ns(x * .6, y);
  const c = cima(x); if (y > c) return -.6;
  let z = 1.1 * (fbm(x * .16 + 3, y * .1) - .3) + .7 * Math.abs(ns(x * .5, y * .13 + 9) - .5) * 2 + .45 * ss(.25, .75, ns(x * .35 + 4, y * .5 + 1)) + .24 * (ns(x * .9, y * .65) - .5) + .05 * (ns(x * 3, y * 1.4) - .5);
  const [cx, cy, w, a, q] = BARRIGA, u = (x - cx) / w;
  if (Math.abs(u) < 1.15) { const s = y - (cy + q * (x - cx) ** 2), A = a * Math.sqrt(1 - (u / 1.15) ** 2); z += A * ss(-.8, 1, s) * (1 - ss(1.1, 4.8, s)); }
  return z * ss(0, .8, c - y + .3) + .4 * (1 - ss(0, 1.2, y));
};
let R, tex, geo; const W = 1080, H = 1920;
const lienzo = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
/** Roca en capas suaves (luz, sombra, veta gris, grieta / cielo, hierba, nube); los escalones de color los corta el sombreador, nítidos a cualquier distancia. */
const roca = () => {
  const p = 56, w = (X1 - X0) * p, h = (Y1 - Y0) * p, Z = new Float32Array(w * h), A = new Uint8Array(w * h * 4), B = new Uint8Array(w * h * 4), L = [-.42, .66, .62];
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) Z[j * w + i] = alto(X0 + (i + .5) / p, Y0 + (j + .5) / p);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const k = j * w + i, x = X0 + (i + .5) / p, y = Y0 + (j + .5) / p, o = k * 4, d = 4, z = Z[k];
    const zx = (Z[j * w + Math.min(w - 1, i + d)] - Z[j * w + Math.max(0, i - d)]) * p / (2 * d), zy = (Z[Math.min(h - 1, j + d) * w + i] - Z[Math.max(0, j - d) * w + i]) * p / (2 * d), n = Math.hypot(zx, zy, 1);
    let s = 0; for (let m = 1; m < 30; m++) { const t = m * .14, a = Math.round(i + L[0] * t * p), b = Math.round(j + L[1] * t * p); if (a < 0 || a >= w || b >= h) break; if (Z[b * w + a] > z + L[2] * t + .05) { s = 1; break; } }
    A[o] = 255 * cl((-zx * L[0] - zy * L[1] + L[2]) / n); A[o + 1] = 255 * s; A[o + 2] = 255 * cl(.5 + (fbm(x * 1.1, y * .13 + 4) - .54) * 5); A[o + 3] = 255 * cl(Math.abs(ns(x * .55 + 2, y * .12) - .5) * 9 + (ns(x * 2.2, y * .5) > .62 ? 1 : 0));
    B[o] = 255 * cl(.5 + (cima(x) - y) * .35); B[o + 1] = 255 * cl(.5 + (y - .16 - .3 * ns(x * 1.7, 3)) * .8); B[o + 2] = 255 * fbm(x * .22 + 20, y * .5); B[o + 3] = 255 * ns(x * 1.3, y * 5);
  }
  return [A, B].map((q) => { const t = new THREE.DataTexture(q, w, h, THREE.RGBAFormat); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t; });
};
const papel = () => {
  const p = 48, w = (X1 - X0) * p, h = (Y1 - Y0) * p, c = lienzo(w, h), g = c.getContext("2d"), im = g.createImageData(w, h), q = im.data, F = [-14.9, -1.1, D - 14.9 + .02, D - 1.1];
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const o = (j * w + i) * 4, x = X0 + i / p, y = Y1 - j / p, f = fbm(i / p * .5, j / p * .5) * 16 + hs(i, j) * 7 - 12, m = Math.min(...F.map((v) => Math.abs(x - v)), Math.abs(y - 6.2), Math.abs(y - 17)), s = m < .04 ? -24 : m < .5 ? -9 * (1 - m / .5) : 0; q[o] = 246 + f + s; q[o + 1] = 236 + f + s; q[o + 2] = 214 + f + s; q[o + 3] = 255; }
  g.putImageData(im, 0, 0); return c;
};
const TI = "#25314A", RO = "#D8432B";
/** Tinta del croquis (símbolos: × = chapa, círculo = reunión, media luna con dientes = desplome), repetida en los dos sectores. */
const tinta = () => {
  const p = 104, w = (X1 - X0) * p, h = (Y1 - Y0) * p, c = lienzo(w, h), g = c.getContext("2d"); g.scale(p, p); g.translate(-X0, Y1); g.scale(1, -1); g.lineCap = g.lineJoin = "round";
  const li = (f, a, b, n = 160) => { g.beginPath(); for (let i = 0; i <= n; i++) { const [x, y] = f(a + (b - a) * i / n); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); };
  const te = (t, x, y, s, col, rot = 0) => { g.save(); g.translate(x, y); g.scale(1, -1); g.rotate(rot); g.fillStyle = col; g.font = `800 ${s}px "Bricolage Grotesque"`; g.textAlign = "center"; g.fillText(t, 0, 0); g.restore(); };
  for (const dx of [0, D]) {
    g.save(); g.translate(dx, 0); const a = dx ? -13.6 : -14.6, b = dx ? -1 : -1.75; g.strokeStyle = TI;
    g.lineWidth = .11; li((x) => [x, 18 + .8 * Math.sin(x * .7) + .25 * Math.sin(x * 2.3)], a, b, 200); li((x) => [x, .12 * Math.sin(x * 2)], a, b, 200);
    g.lineWidth = .045; for (let i = 0; i < 30; i++) { const x = a + i * .45; li((t) => [x + t * .3, -.15 - t * .45], 0, 1, 2); }
    g.globalAlpha = .35; g.lineWidth = .05; for (const x of [-10.3, -7.5, -4.2]) li((y) => [x + .3 * Math.sin(y * .5 + x) + .12 * Math.sin(y * 1.7), y], 1.6, 14.5); g.globalAlpha = 1;
    BASES.forEach((bx, n) => { const mia = n === 1; g.strokeStyle = mia ? RO : TI; g.lineWidth = mia ? .18 : .1; g.setLineDash([.5, .34]); li((y) => [via(n, y), y], .3, REUNION - .5); g.setLineDash([]);
      g.strokeStyle = TI; g.lineWidth = .14; for (const y of CHAPAS) { const x = via(n, y), r = .23; g.beginPath(); g.moveTo(x - r, y - r); g.lineTo(x + r, y + r); g.moveTo(x - r, y + r); g.lineTo(x + r, y - r); g.stroke(); }
      g.beginPath(); g.arc(via(n, REUNION), REUNION, .4, 0, 7); g.stroke(); });
    { const cx = BARRIGA[0] - D, cy = BARRIGA[1], q = BARRIGA[4], w1 = 1.75, f = (x) => cy + .25 + q * (x - cx) ** 2; g.lineWidth = .2; li((x) => [x, f(x)], cx - w1, cx + w1); g.lineWidth = .14; for (let i = 1; i < 8; i++) { const x = cx - w1 + 2 * w1 * i / 8; g.beginPath(); g.moveTo(x, f(x)); g.lineTo(x, f(x) + .85); g.stroke(); } }
    g.lineWidth = .15; g.fillStyle = "#F6ECD6"; const A = ARBOL; g.beginPath(); g.moveTo(A - .3, 0); g.lineTo(A - .2, 2.5); g.moveTo(A + .3, 0); g.lineTo(A + .2, 2.5); g.stroke();
    g.beginPath(); for (let i = 0; i <= 90; i++) { const t = i / 90 * Math.PI * 2, r = 1.35 + .18 * Math.abs(Math.sin(t * 4)), x = A + r * Math.cos(t), y = 3.9 + r * 1.15 * Math.sin(t); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); g.fill(); g.stroke();
    te("¡esta!", BASES[1], -1.75, 1.15, RO, -.05); g.restore();
  }
  return c;
};
const VS = "uniform vec3 f;varying vec2 u;varying float k;void main(){u=uv;float d=distance(position.xy,f.xy);k=f.z<=0.?0.:1.-smoothstep(f.z*.6,f.z,d);vec3 p=position;p.z*=k;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}";
const FS = `uniform sampler2D pa,ro,rb,ti;varying vec2 u;varying float k;
const vec3 P[5]=vec3[5](vec3(.275,.215,.27),vec3(.475,.345,.335),vec3(.69,.49,.37),vec3(.85,.65,.465),vec3(.95,.805,.605));
const vec3 G[5]=vec3[5](vec3(.235,.245,.315),vec3(.39,.41,.475),vec3(.56,.565,.605),vec3(.72,.705,.695),vec3(.86,.83,.785));
const vec3 V[3]=vec3[3](vec3(.27,.36,.235),vec3(.42,.53,.29),vec3(.56,.65,.335));
float esc(float e,float x){float w=max(fwidth(x)*.75,.004);return smoothstep(e-w,e+w,x);}
void main(){vec4 a=texture2D(ro,u),b=texture2D(rb,u);
 float l=a.r*mix(1.,.36,esc(.5,a.g))+.09+(b.a-.5)*.045,q=clamp(l*5.,0.,3.999),i=floor(q),w=clamp(fwidth(q),.02,.4),t=smoothstep(.5-w,.5+w,q-i);int n=int(i);int m=min(n+1,4);
 vec3 c=mix(mix(P[n],P[m],t),mix(G[n],G[m],t),.82*esc(.5,a.b));
 c*=mix(.5,1.,esc(.075,a.a));
 vec3 v=l>.5?V[2]:l>.27?V[1]:V[0];v*=.94+.12*esc(.5,b.a);c=mix(v,c,esc(.5,b.g));
 float y=u.y*42.-10.;vec3 s=mix(vec3(.69,.85,.92),vec3(.42,.67,.85),clamp((y-17.)/8.,0.,1.));s=mix(s,vec3(.98,.965,.93),esc(.56,b.b));c=mix(s,c,esc(.5,b.r));
 float borde=smoothstep(.10,.45,k);vec3 o=mix(texture2D(pa,u).rgb,c,borde);vec4 h=texture2D(ti,u);o=mix(o,h.rgb/max(h.a,.001),h.a*(1.-smoothstep(.3,.75,k)));
 o*=1.-.3*smoothstep(.01,.08,k)*(1.-smoothstep(.08,.2,k));gl_FragColor=vec4(o,1.);}`;
let lista, mat; export const prepara = () => (lista ??= monta());
const monta = async () => {
  await document.fonts.load('800 40px "Bricolage Grotesque"');
  R = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); R.setSize(W, H, false);
  const T = (c) => { const t = new THREE.CanvasTexture(c); t.anisotropy = 8; t.minFilter = THREE.LinearMipmapLinearFilter; return t; }, [A, B] = roca();
  mat = new THREE.ShaderMaterial({ uniforms: { pa: { value: T(papel()) }, ro: { value: A }, rb: { value: B }, ti: { value: T(tinta()) }, f: { value: new THREE.Vector3() } }, vertexShader: VS, fragmentShader: FS });
  const nx = 400, ny = 540, P = [], U = [], I = []; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const x = X0 + (X1 - X0) * i / nx, y = Y0 + (Y1 - Y0) * j / ny; P.push(x, y, alto(x, y)); U.push(i / nx, j / ny); }
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1; I.push(a, b, d, a, d, c); }
  geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(P), 3)); geo.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(U), 2)); geo.setIndex(I);
};
/** Cuánto se ha levantado cada punto: la ola sale de `o` y mide `o.r` metros. */
export const sube = (x, y, o) => o.r <= 0 ? 0 : 1 - ss(o.r * .6, o.r, Math.hypot(x - o.x, y - o.y));
const camara = (c) => { const k = new THREE.PerspectiveCamera(c.fov || 30, W / H, .1, 200); k.position.set(...c.pos); k.lookAt(...c.mira); k.updateMatrixWorld(); return k; };
/** Punto de la pared (dz = metros por delante) → píxel, y píxeles por metro ahí. */
export const proy = (x, y, dz, c, o) => { const k = camara(c), v = new THREE.Vector3(x, y, alto(x, y) * sube(x, y, o) + dz), d = v.clone().applyMatrix4(k.matrixWorldInverse).z, q = v.project(k); return { x: (q.x + 1) * W / 2, y: (1 - q.y) * H / 2, m: H / 2 / Math.tan(k.fov * Math.PI / 360) / -d }; };
export const dibuja = (c, o) => { mat.uniforms.f.value.set(o.x, o.y, o.r); const s = new THREE.Scene(); s.background = new THREE.Color("#EFE4CE"); s.add(new THREE.Mesh(geo, mat)); R.render(s, camara(c)); return R.domElement; };
