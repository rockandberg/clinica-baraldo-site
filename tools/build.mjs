// Build estático da Clínica Baraldo — sem dependências.
// Uso: node tools/build.mjs   →   gera dist/
// Cada página em src/pages/*.html começa com um bloco <!--meta {...} --> (JSON).
// Componentes disponíveis no HTML das páginas:
//   <x-img name="familia" alt="..." sizes="..." class="..." eager></x-img>
//   <x-picture desktop="fachada-hero" mobile="fachada-hero-m" alt="..." class="..." eager></x-picture>
//   <x-include name="cta-contato"></x-include>   (src/partials/<name>.html)
//   {{site.chave}}  → valores de src/site.json
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.join(root, 'src');
// Prévia (ex.: GitHub Pages em subpasta): BASE=/repo OUT=dist-preview PREVIEW=1 node tools/build.mjs
//   BASE    → prefixa caminhos absolutos (/assets/…, /contato/) com a subpasta
//   PREVIEW → força noindex em todas as páginas e robots.txt bloqueando indexação
const BASE = (process.env.BASE || '').replace(/\/$/, '');
const PREVIEW = !!process.env.PREVIEW;
const dist = path.join(root, process.env.OUT || 'dist');
const withBase = (html) => !BASE ? html : html.replace(/\b(href|src|srcset|action)="([^"]*)"/g, (m, k, v) =>
  `${k}="${k === 'srcset' ? v.split(/,\s*/).map((s) => s.replace(/^\/(?!\/)/, BASE + '/')).join(', ') : v.replace(/^\/(?!\/)/, BASE + '/')}"`);
const site = JSON.parse(fs.readFileSync(path.join(src, 'site.json'), 'utf8'));
// PUBLIC_URL → endereço onde esta build fica no ar (og:url / og:image absolutos, usados pelo WhatsApp e redes sociais)
const PUBLIC_URL = (process.env.PUBLIC_URL || site.url).replace(/\/$/, '');
const manifest = JSON.parse(fs.readFileSync(path.join(src, 'assets/img/manifest.json'), 'utf8'));
const read = (p) => fs.readFileSync(p, 'utf8');
const partial = (name) => read(path.join(src, 'partials', `${name}.html`));

const attr = (s, k) => { const m = s.match(new RegExp(`\\b${k}="([^"]*)"`)); return m ? m[1] : null; };
const has = (s, k) => new RegExp(`\\s${k}(\\s|>|$)`).test(s);

function srcset(name) {
  const m = manifest[name];
  if (!m) throw new Error(`Imagem desconhecida: ${name}`);
  const sizes = [...m.sizes].sort((a, b) => a.w - b.w);
  return { m, sizes, set: sizes.map((s) => `/assets/img/${s.file} ${s.w}w`).join(', '), fallback: sizes[Math.min(1, sizes.length - 1)] };
}

function imgTag(a) {
  const name = attr(a, 'name');
  const { set, fallback } = srcset(name);
  const eager = has(a, 'eager');
  const cls = attr(a, 'class');
  const sizes = attr(a, 'sizes') || '100vw';
  const alt = attr(a, 'alt') ?? '';
  return `<img src="/assets/img/${fallback.file}" srcset="${set}" sizes="${sizes}" width="${fallback.w}" height="${fallback.h}" alt="${alt}"${cls ? ` class="${cls}"` : ''} ${eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

function pictureTag(a) {
  const d = srcset(attr(a, 'desktop'));
  const mo = srcset(attr(a, 'mobile'));
  const eager = has(a, 'eager');
  const cls = attr(a, 'class');
  const alt = attr(a, 'alt') ?? '';
  return `<picture>
  <source media="(max-width: 767px)" srcset="${mo.set}" sizes="100vw" width="${mo.fallback.w}" height="${mo.fallback.h}">
  <img src="/assets/img/${d.fallback.file}" srcset="${d.set}" sizes="100vw" width="${d.fallback.w}" height="${d.fallback.h}" alt="${alt}"${cls ? ` class="${cls}"` : ''} ${eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'} decoding="async">
</picture>`;
}

function render(html) {
  html = html.replace(/<x-include\b([^>]*)><\/x-include>/g, (_, a) => render(partial(attr(a, 'name'))));
  html = html.replace(/<x-img\b([^>]*)><\/x-img>/g, (_, a) => imgTag(a));
  html = html.replace(/<x-picture\b([^>]*)><\/x-picture>/g, (_, a) => pictureTag(a));
  html = html.replace(/\{\{site\.(\w+)\}\}/g, (_, k) => {
    if (!(k in site)) throw new Error(`site.${k} indefinido`);
    return site[k];
  });
  return html;
}

function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const e of fs.readdirSync(from, { withFileTypes: true })) {
    if (e.name === 'manifest.json' || e.name.startsWith('.')) continue;
    const a = path.join(from, e.name), b = path.join(to, e.name);
    e.isDirectory() ? copyDir(a, b) : fs.copyFileSync(a, b);
  }
}

fs.rmSync(dist, { recursive: true, force: true });
copyDir(path.join(src, 'assets'), path.join(dist, 'assets'));

const layout = partial('layout');
const urls = [];
for (const file of fs.readdirSync(path.join(src, 'pages')).filter((f) => f.endsWith('.html')).sort()) {
  const raw = read(path.join(src, 'pages', file));
  const mm = raw.match(/^<!--meta\s*([\s\S]*?)-->/);
  if (!mm) throw new Error(`Sem bloco meta: ${file}`);
  const meta = JSON.parse(mm[1]);
  const body = raw.slice(mm[0].length);
  const canonical = site.url + meta.path;
  const navs = (meta.nav || '').split(' ').filter(Boolean);
  let out = layout
    .replace(/\{\{title\}\}/g, meta.title)
    .replace(/\{\{description\}\}/g, meta.description)
    .replace(/\{\{canonical\}\}/g, canonical)
    .replace(/\{\{ogUrl\}\}/g, PUBLIC_URL + meta.path)
    .replace(/\{\{ogImage\}\}/g, PUBLIC_URL + '/assets/img/og-clinica-baraldo-2026.jpg')
    .replace('{{robots}}', meta.noindex || PREVIEW ? 'noindex, nofollow' : 'index, follow')
    .replace('{{bodyClass}}', meta.bodyClass || '')
    .replace('{{schema}}', meta.schema ? `<script type="application/ld+json">${JSON.stringify(meta.schema)}</script>` : '')
    .replace('{{analytics}}', site.ga4 ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${site.ga4}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${site.ga4}');</script>` : '<!-- GA4: preencher "ga4" em src/site.json -->')
    .replace('{{content}}', body);
  out = withBase(render(out)).replace(/data-nav="([\w-]+)"/g, (m, k) => (navs.includes(k) ? `${m} aria-current="page"` : m));
  const outFile = meta.path === '/' ? 'index.html' : meta.file || path.join(meta.path, 'index.html');
  fs.mkdirSync(path.dirname(path.join(dist, outFile)), { recursive: true });
  fs.writeFileSync(path.join(dist, outFile), out);
  if (!meta.noindex) urls.push(canonical);
  console.log('✓', outFile);
}

fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(dist, 'robots.txt'), PREVIEW ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
if (PREVIEW) fs.writeFileSync(path.join(dist, '.nojekyll'), '');
console.log(`Build concluído: ${urls.length} páginas indexáveis.`);
