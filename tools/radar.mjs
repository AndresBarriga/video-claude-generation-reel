// Radar de virales: lee reels de cuentas de referencia (Business Discovery) → datos/radar.json + docs/radar.md.
// Uso: IG_TOKEN=… node tools/radar.mjs [--dias 60]   · Cuentas en datos/radar-cuentas.json. Guía: docs/radar.md
// Solo cuentas Business/Creator. Sin vídeo: pie, cifras y enlace. Outlier = vistas ÷ mediana de su cuenta.
import fs from 'node:fs';

const TOKEN = process.env.IG_TOKEN;
const VER = process.env.IG_API_VERSION || 'v25.0';
const IG_ID = process.env.IG_USER_ID || '17841432994190346'; // @ultimo.pegue
const API = `https://graph.facebook.com/${VER}`;
const args = process.argv.slice(2);
const DIAS = args.includes('--dias') ? Number(args[args.indexOf('--dias') + 1]) : 60;
const MIN_RATIO = 3; // un reel es outlier si tiene ≥3× la mediana de su cuenta
if (!TOKEN) { console.error('Falta IG_TOKEN (ver docs/metricas-api.md).'); process.exit(1); }

const leer = (p, d) => (fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) : d);
const mediana = (a) => { if (!a.length) return 0; const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
// Gancho de regalo: el reel promete algo a cambio de comentar/seguir/enlace → sus cifras no son solo del contenido.
const CTA = [[/\b(comenta|comment|escribe|type|drop)\b[^.\n]{0,30}?\b[A-ZÁÉÍÓÚÑ]{3,}\b/, 'palabra clave'], [/te (lo )?(mando|envío|envio|paso)|i'?ll send/i, 'te lo mando'],
  [/link in bio|enlace en (la )?bio|waitlist|lista de espera|descuento|discount|code |c[oó]digo|dm me/i, 'promo'], [/sorteo|giveaway/i, 'sorteo']];
const ctaDe = (pie) => (CTA.find(([re]) => re.test(pie || '')) || [])[1] || null;
const REGALO = new Set(['palabra clave', 'te lo mando', 'sorteo']); // 🎁; «promo» (vende su app/curso) no infla comentarios
const corto = (s, n = 160) => (s || '').replace(/\s+/g, ' ').trim().slice(0, n);

async function get(params) {
  const u = new URL(`${API}/${IG_ID}`);
  for (const [k, v] of Object.entries({ ...params, access_token: TOKEN })) u.searchParams.set(k, v);
  const r = await fetch(u); const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) throw new Error(j.error?.message || String(r.status));
  return j;
}

// formato "posts" (datos/radar-cuentas.json): también imágenes y carruseles; la API no da vistas de esos, así que se mide por «me gusta».
async function cuenta(user, formato) {
  const posts = formato === 'posts';
  const campos = 'id,caption,media_type,media_product_type,media_url,permalink,timestamp,like_count,comments_count,view_count';
  const desde = Date.now() - (posts ? 365 : DIAS) * 864e5, reels = []; // posts: un año (publican poco)
  let after = '', base;
  for (let pag = 0; pag < 6; pag++) { // ≤300 publicaciones
    const media = `media${after ? `.after(${after})` : ''}.limit(50){${campos}}`;
    const j = await get({ fields: `business_discovery.username(${user}){username,name,followers_count,media_count,${media}}` });
    base = j.business_discovery;
    const datos = base.media?.data || [];
    for (const m of datos) if ((m.media_product_type === 'REELS' || posts) && new Date(m.timestamp) >= desde) reels.push(posts ? { ...m, view_count: m.like_count, imagen: m.media_url, media_url: null } : m);
    after = base.media?.paging?.cursors?.after;
    if (!after || !datos.length || new Date(datos.at(-1).timestamp) < desde) break;
  }
  const vistas = reels.map((r) => r.view_count).filter((v) => v > 0);
  const med = mediana(vistas);
  const top = reels.filter((r) => r.view_count > 0)
    .map((r) => ({ id: r.id, url: r.permalink, video: r.media_url || null, fecha: r.timestamp.slice(0, 10), vistas: r.view_count, likes: r.like_count, comentarios: r.comments_count, ratio: med ? +(r.view_count / med).toFixed(1) : null, cta: ctaDe(r.caption), com_por_mil: r.view_count ? +(1000 * r.comments_count / r.view_count).toFixed(1) : null, pie: corto(r.caption), pie_completo: r.caption || '' }))
    .sort((a, b) => b.ratio - a.ratio).slice(0, 5);
  const menciones = reels.flatMap((r) => (r.caption || '').match(/@[\w.]{3,30}/g) || []).map((m) => m.slice(1).replace(/\.$/, '').toLowerCase());
  return { menciones, user: base.username, nombre: base.name, seguidores: base.followers_count, reels: reels.length, mediana: Math.round(med),
    metrica: posts ? 'likes' : 'vistas', vistas_por_seguidor: base.followers_count ? +(med / base.followers_count).toFixed(2) : null, outliers: top.filter((t) => t.ratio >= MIN_RATIO).length, top,
    ...(posts ? { posts: reels.map((r) => ({ url: r.permalink, fecha: r.timestamp.slice(0, 10), tipo: r.media_type, likes: r.like_count, comentarios: r.comments_count, imagen: r.imagen || null, pie: r.caption || '' })) } : {}) };
}

// RADAR_CUENTAS="cuenta:todo": cuenta entera (todos sus reels, hasta 300 publicaciones) → radar/<cuenta>.json; no toca radar.json ni docs/radar.md
const ENTERA = (process.env.RADAR_CUENTAS || '').match(/^\s*@?([\w.]+):todo\s*$/i)?.[1].toLowerCase();
if (ENTERA) {
  const campos = 'id,caption,media_type,media_product_type,media_url,permalink,timestamp,like_count,comments_count,view_count';
  let after = '', base; const todo = [];
  for (let pag = 0; pag < 6; pag++) {
    base = (await get({ fields: `business_discovery.username(${ENTERA}){username,name,biography,followers_count,media_count,media${after ? `.after(${after})` : ''}.limit(50){${campos}}}` })).business_discovery;
    todo.push(...(base.media?.data || [])); after = base.media?.paging?.cursors?.after;
    if (!after || !base.media.data.length) break;
  }
  const fila = (m) => ({ id: m.id, url: m.permalink, video: m.media_url || null, fecha: m.timestamp.slice(0, 10), vistas: m.view_count ?? null, likes: m.like_count, comentarios: m.comments_count, cta: ctaDe(m.caption), pie_completo: m.caption || '' });
  const reels = todo.filter((m) => m.media_product_type === 'REELS').map(fila);
  const med = mediana(reels.map((x) => x.vistas).filter((v) => v > 0));
  for (const x of reels) { x.ratio = med && x.vistas ? +(x.vistas / med).toFixed(1) : null; x.com_por_mil = x.vistas ? +(1000 * x.comentarios / x.vistas).toFixed(1) : null; }
  reels.sort((a, b) => (b.vistas || 0) - (a.vistas || 0));
  const otros = todo.filter((m) => m.media_product_type !== 'REELS').map((m) => ({ ...fila(m), video: undefined, tipo: m.media_type }));
  fs.writeFileSync(`radar/${ENTERA}.json`, JSON.stringify({ fecha: new Date().toISOString().slice(0, 10), cuentas: [{ user: base.username, bio: base.biography, seguidores: base.followers_count, publicaciones: base.media_count, reels: reels.length, mediana: Math.round(med), tipo: 'nicho', top: reels, otros }] }, null, 1) + '\n');
  console.log(`@${ENTERA}: ${reels.length} reels y ${otros.length} posts → radar/${ENTERA}.json`);
  process.exit(0);
}

const todas = leer('datos/radar-cuentas.json', { cuentas: [] }).cuentas;
// RADAR_CUENTAS="a,b": solo lee esas cuentas (menos llamadas a la API); las demás conservan su último dato
const SOLO = (process.env.RADAR_CUENTAS || '').split(',').map((x) => x.trim().replace(/^@/, '').toLowerCase()).filter(Boolean);
const lista = SOLO.length ? todas.filter((c) => SOLO.includes((c.user || c).replace(/^@/, '').toLowerCase())) : todas.filter((c) => !c.pausa);
const ok = [], fallos = [];
const previo = leer('datos/radar.json', { cuentas: [] }).cuentas;
// La API corta a mitad de lista: primero las cuentas sin dato o con dato viejo, para que no se queden siempre fuera las mismas
const alDia = new Set(previo.filter((x) => !x.nota?.includes('(dato anterior)')).map((x) => x.user));
lista.sort((a, b) => alDia.has(a.user) - alDia.has(b.user));
if (SOLO.length) for (const v of previo) if (!SOLO.includes(v.user.toLowerCase())) ok.push(v);
for (const c of lista) {
  const user = (c.user || c).replace(/^@/, '');
  try { const r = await cuenta(user, c.formato); ok.push({ ...r, nota: c.nota || '', tipo: c.tipo || 'nicho' }); console.log(`@${user}: ${r.seguidores} seg · ${r.reels} reels · mediana ${r.mediana} · ${r.outliers} outliers`); }
  catch (e) {
    fallos.push({ user, error: e.message }); console.warn(`@${user}: ${e.message}`);
    // Límite de la API u otro fallo pasajero: conserva lo último que se leyó de esa cuenta (no se pierden datos)
    const viejo = previo.find((x) => x.user === user);
    if (viejo) ok.push({ ...viejo, nota: (viejo.nota || '') + (viejo.nota?.includes('(dato anterior)') ? '' : ' (dato anterior)') });
  }
}
// Cuentas nuevas: las que mencionan las referencias (colaboraciones, citas). Se prueban y se proponen, no se añaden solas.
const conocidas = new Set([...todas.map((c) => (c.user || c).replace(/^@/, '').toLowerCase()), 'ultimo.pegue']);
const cuenta_m = {};
for (const c of ok) for (const m of new Set(c.menciones)) if (!conocidas.has(m)) cuenta_m[m] = (cuenta_m[m] || 0) + 1;
const candidatas = [];
for (const [user, veces] of Object.entries(cuenta_m).sort((a, b) => b[1] - a[1]).slice(0, 15)) {
  try { const j = await get({ fields: `business_discovery.username(${user}){username,followers_count,media_count,biography}` });
    candidatas.push({ user, veces, seguidores: j.business_discovery.followers_count, bio: corto(j.business_discovery.biography, 90) }); }
  catch { /* personal o inexistente: no sirve para el radar */ }
}
for (const c of ok) delete c.menciones;
// Ranking: cuentas con más outliers y más vistas por seguidor (= alcance que no depende de su tamaño) primero
ok.sort((a, b) => b.outliers - a.outliers || b.vistas_por_seguidor - a.vistas_por_seguidor);
const fecha = new Date().toISOString().slice(0, 10);
fs.writeFileSync('datos/radar.json', JSON.stringify({ fecha, dias: DIAS, cuentas: ok, candidatas, fallos }, null, 1) + '\n');

const md = [`# Radar de virales · ${fecha} (reels de los últimos ${DIAS} días)`, '', 'Generado por `tools/radar.mjs`; no editar a mano. Método y uso: `docs/radar-metodo.md`.', '',
  '| Cuenta | Tipo | Seg. | Reels | Mediana vistas | Vistas/seg. | Outliers (≥3×) |', '|---|---|---|---|---|---|---|',
  ...ok.map((c) => `| @${c.user} | ${c.tipo}${c.metrica === 'likes' ? ' (posts, por likes)' : ''} | ${c.seguidores} | ${c.reels} | ${c.mediana} | ${c.vistas_por_seguidor} | ${c.outliers} |`), '',
  '## Reels que más superan a su cuenta', '', '🎁 = promete algo a cambio (palabra clave, enlace, sorteo): parte de las cifras las pone el CTA, no el contenido. «com/1k» = comentarios por 1.000 vistas (si es muy alto, lo empuja el CTA).', '',
  ...ok.flatMap((c) => c.top.filter((t) => t.ratio >= MIN_RATIO).map((t) => `- **${t.ratio}×** ${REGALO.has(t.cta) ? `🎁 ${t.cta} · ` : `orgánico${t.cta ? ' (promo)' : ''} · `}@${c.user} · ${t.vistas} ${c.metrica === 'likes' ? 'likes' : 'vistas'} · ${t.comentarios} com. (${t.com_por_mil}/1k) · ${t.fecha} · [ver](${t.url}) — ${t.pie}`)),
  ...(candidatas.length ? ['', '## Cuentas candidatas (mencionadas por las referencias; añadir a `datos/radar-cuentas.json` si son de divulgación)', '', ...candidatas.map((c) => `- @${c.user} · ${c.seguidores} seg. · citada por ${c.veces} · ${c.bio}`)] : []),
  ...(fallos.length ? ['', '## No se pudieron leer (cuenta personal, nombre mal escrito o privada)', '', ...fallos.map((f) => `- @${f.user}: ${f.error}`)] : [])];
fs.writeFileSync('docs/radar.md', md.join('\n') + '\n');
console.log(`Radar: ${ok.length} cuentas leídas, ${fallos.length} fallos → docs/radar.md`);
