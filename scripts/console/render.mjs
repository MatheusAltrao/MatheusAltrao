// Renders README.md and assets/console/*.svg from content.mjs.
// Usage: node scripts/console/render.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { profile, links, ai, impact, experience, stack } from './content.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const out = join(root, 'assets', 'console');
mkdirSync(out, { recursive: true });

const W = 1000;
const C = {
  bg: '#0d1117', panel: '#161b22', border: '#30363d', text: '#e6edf3', muted: '#8b949e',
  green: '#3fb950', purple: '#bc8cff', blue: '#79c0ff', orange: '#f0883e', dim: '#21262d',
};
const FONT = `ui-monospace,SFMono-Regular,'SF Mono',Menlo,Consolas,'DejaVu Sans Mono',monospace`;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const t = (x, y, s, { size = 14, fill = C.text, weight = 400, anchor = 'start' } = {}) =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}"${weight !== 400 ? ` font-weight="${weight}"` : ''}${anchor !== 'start' ? ` text-anchor="${anchor}"` : ''}>${s}</text>`;
const span = (s, fill, weight = 400) => `<tspan fill="${fill}"${weight !== 400 ? ` font-weight="${weight}"` : ''}>${esc(s)}</tspan>`;

function wrap(str, max) {
  const words = str.split(' ');
  const lines = [];
  let cur = '';
  for (const w of words) {
    if ((cur + ' ' + w).trim().length > max) { lines.push(cur); cur = w; } else cur = (cur + ' ' + w).trim();
  }
  if (cur) lines.push(cur);
  return lines;
}

const svg = (h, body, { top = false, bottom = false } = {}) => {
  const frame = [
    `<line x1="0.5" y1="0" x2="0.5" y2="${h}" stroke="${C.border}"/>`,
    `<line x1="${W - 0.5}" y1="0" x2="${W - 0.5}" y2="${h}" stroke="${C.border}"/>`,
    top ? `<line x1="0" y1="0.5" x2="${W}" y2="0.5" stroke="${C.border}"/>` : '',
    bottom ? `<line x1="0" y1="${h - 0.5}" x2="${W}" y2="${h - 0.5}" stroke="${C.border}"/>` : '',
  ].join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${h}" viewBox="0 0 ${W} ${h}" font-family="${FONT}">
<style>.blink{animation:b 1.1s steps(1) infinite}@keyframes b{50%{opacity:0}}</style>
<rect width="${W}" height="${h}" fill="${C.bg}"/>${body}${frame}</svg>\n`;
};

const files = {};

// header ----------------------------------------------------------------
{
  // faint "rain" of hex digits in the background, deterministic
  let seed = 7;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  let rain = '';
  for (let i = 0; i < 70; i++) {
    const x = Math.floor(rnd() * 380) + 600, y = Math.floor(rnd() * 200) + 20;
    rain += `<text x="${x}" y="${y}">${'0123456789abcdef'[Math.floor(rnd() * 16)]}</text>`;
  }
  const lines = profile.prompt.map((p, i) =>
    t(36, 122 + i * 28, `${span('>>', C.purple)} ${span(p, i === 2 ? C.blue : C.text)}`, { size: 15 })).join('');
  files['header.svg'] = svg(240,
    `<g font-size="12" fill="${C.dim}">${rain}</g>` +
    t(36, 78, esc(profile.name), { size: 44, weight: 700, fill: C.text }) +
    lines +
    t(36, 222, span('$ ', C.green), { size: 15 }) +
    `<rect class="blink" x="54" y="208" width="9" height="17" fill="${C.green}"/>`, { top: true });
}

// links (two per row, 500 wide each) --------------------------------------
links.forEach((l, i) => {
  const w = 500, h = 76, left = i % 2 === 0;
  const x = left ? 12 : 6, bw = w - 18;
  files[`link-${l.label.toLowerCase()}.svg`] = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family="${FONT}">
<rect width="${w}" height="${h}" fill="${C.bg}"/>
<rect x="${x}" y="10" width="${bw}" height="56" rx="6" fill="${C.panel}" stroke="${C.border}"/>
${t(x + 16, 34, `${span(`[${i + 1}]`, C.green)} ${span(l.label, C.text, 700)}`, { size: 15 })}
${t(x + 16, 54, esc(l.sub), { size: 12, fill: C.muted })}
${t(x + bw - 16, 40, '↗', { size: 16, fill: C.blue, anchor: 'end' })}
${left ? `<line x1="0.5" y1="0" x2="0.5" y2="${h}" stroke="${C.border}"/>` : `<line x1="${w - 0.5}" y1="0" x2="${w - 0.5}" y2="${h}" stroke="${C.border}"/>`}
</svg>\n`;
});

// section titles ---------------------------------------------------------
const section = (n, title, meta = '') => {
  const label = `${n}. // ${title}()`;
  const lineStart = 40 + label.length * 13.2 + 24;
  const metaW = meta ? meta.length * 7.5 + 20 : 0;
  return svg(76,
    `<rect x="18" y="14" width="${W - 36}" height="48" rx="6" fill="${C.panel}" stroke="${C.border}"/>` +
    t(38, 45, `${span(`${n}.`, C.green, 700)} ${span('//', C.muted)} ${span(title, C.text, 700)}${span('()', C.purple, 700)}`, { size: 22 }) +
    `<defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="${C.green}"/><stop offset="1" stop-color="${C.green}" stop-opacity="0"/></linearGradient></defs>` +
    `<rect x="${lineStart}" y="37" width="${W - 40 - lineStart - metaW}" height="2" fill="url(#g)"/>` +
    (meta ? t(W - 38, 44, esc(meta), { size: 12, fill: C.muted, anchor: 'end' }) : ''));
};
files['sec-ai.svg'] = section('01', ai.title, ai.meta);
files['sec-impact.svg'] = section('02', 'impact');
files['sec-experience.svg'] = section('03', 'experience');
files['sec-stack.svg'] = section('04', 'stack');
files['sec-city.svg'] = section('05', 'contribution-city');

// ai block ---------------------------------------------------------------
{
  const lead = wrap(ai.lead, 98);
  let y = 30, body = '';
  lead.forEach((l) => { body += t(38, y, esc(l), { size: 15, weight: 700 }); y += 23; });
  y += 10;
  const termH = 44 + ai.terminal.length * 26;
  body += `<rect x="38" y="${y}" width="${W - 76}" height="${termH}" rx="6" fill="${C.panel}" stroke="${C.border}"/>`;
  body += ['#ff5f56', '#ffbd2e', '#27c93f'].map((c, i) => `<circle cx="${56 + i * 18}" cy="${y + 16}" r="5" fill="${c}"/>`).join('');
  body += t(W / 2, y + 20, 'eng-rag — zsh', { size: 12, fill: C.muted, anchor: 'middle' });
  body += `<line x1="38" y1="${y + 30}" x2="${W - 38}" y2="${y + 30}" stroke="${C.border}"/>`;
  let ty = y + 52;
  ai.terminal.forEach((r) => {
    if (r.cmd) body += t(56, ty, esc(r.cmd), { size: 13 });
    if (r.out) body += t(56, ty, esc(r.out), { size: 13, fill: C.green });
    if (r.note) body += t(W - 56, ty, esc(r.note), { size: 12, fill: C.muted, anchor: 'end' });
    ty += 26;
  });
  y += termH + 30;
  ai.bullets.forEach((b) => {
    const cont = b.startsWith('  ');
    body += cont ? t(54, y, esc(b.trim()), { size: 13 }) : t(38, y, `${span('▸', C.green)} ${esc(b)}`, { size: 13 });
    y += 22;
  });
  files['ai.svg'] = svg(y + 10, body);
}

// impact -----------------------------------------------------------------
files['impact-head.svg'] = svg(40, t(38, 26, `${span('$', C.green)} ${span('cat impact.log', C.text)} ${span('# measured in production', C.muted)}`, { size: 14 }));
impact.forEach((it, i) => {
  const desc = wrap(it.desc, 104);
  const h = 44 + desc.length * 20 + 6;
  let body = t(38, 28, `0x0${i + 1}`, { size: 12, fill: C.green }) + t(96, 28, esc(it.title), { size: 15, weight: 700 });
  desc.forEach((d, j) => { body += t(96, 52 + j * 20, esc(d), { size: 13, fill: C.muted }); });
  body += `<line x1="38" y1="${h - 2}" x2="${W - 38}" y2="${h - 2}" stroke="${C.border}" stroke-dasharray="2 4"/>`;
  files[`impact-0${i + 1}.svg`] = svg(h, body);
});

// experience -------------------------------------------------------------
{
  let y = 30, body = t(38, y, `${span('$', C.green)} ${span('git log --career --oneline', C.text)}`, { size: 14 });
  y += 36;
  experience.forEach((e, i) => {
    body += `<circle cx="48" cy="${y - 5}" r="5" fill="${i === 0 ? C.green : C.bg}" stroke="${C.green}" stroke-width="2"/>`;
    if (i < experience.length - 1) body += `<line x1="48" y1="${y + 2}" x2="48" y2="${y + 52}" stroke="${C.border}" stroke-width="2"/>`;
    body += t(68, y, esc(e.when), { size: 12, fill: C.orange });
    body += t(178, y, `${span(e.role, C.text, 700)} ${span('@', C.muted)} ${span(e.org, C.blue, 700)}`, { size: 14 });
    body += t(178, y + 22, esc(e.desc), { size: 12, fill: C.muted });
    y += 58;
  });
  files['experience.svg'] = svg(y - 10, body);
}

// stack ------------------------------------------------------------------
{
  let y = 30, body = t(38, y, `${span('$', C.green)} ${span('cat stack.toml', C.text)}`, { size: 14 });
  y += 34;
  stack.forEach((s) => {
    body += t(38, y, esc(s.k), { size: 13, fill: C.purple }) + t(128, y, '=', { size: 13, fill: C.muted }) + t(148, y, esc(s.v), { size: 13 });
    y += 26;
  });
  files['stack.svg'] = svg(y, body);
}

// footer -----------------------------------------------------------------
files['footer.svg'] = svg(60, t(38, 34, `${span('$', C.green)} ${span('exit', C.text)}  ${span('Connection closed.', C.muted)}`, { size: 14 }), { bottom: true });

for (const [name, content] of Object.entries(files)) writeFileSync(join(out, name), content);

// README -----------------------------------------------------------------
const img = (file, alt, width = '100%') => `<img src="${file.startsWith('./') ? file : `./assets/console/${file}`}" width="${width}" align="top" alt="${esc(alt)}">`;
const a = (href, inner) => `<a href="${href}">${inner}</a>`;
const linkRows = [];
for (let i = 0; i < links.length; i += 2) {
  linkRows.push(links.slice(i, i + 2).map((l) => a(l.href, img(`link-${l.label.toLowerCase()}.svg`, `${l.label}: ${l.sub}`, '50%'))).join(''));
}
const readme = [
  '<!-- Generated by scripts/console/render.mjs from scripts/console/content.mjs. Edit those, not this file. -->',
  '<p align="center">',
  img('header.svg', profile.alt),
  ...linkRows,
  img('sec-ai.svg', 'ai engineering'),
  img('ai.svg', `${ai.lead} ${ai.bullets.join(' ').replace(/\s+/g, ' ')}`),
  img('sec-impact.svg', 'impact'),
  img('impact-head.svg', 'impact log'),
  ...impact.map((it, i) => img(`impact-0${i + 1}.svg`, `${it.title}. ${it.desc}`)),
  img('sec-experience.svg', 'experience'),
  img('experience.svg', experience.map((e) => `${e.when}: ${e.role} @ ${e.org}. ${e.desc}`).join(' ')),
  img('sec-stack.svg', 'stack'),
  img('stack.svg', stack.map((s) => `${s.k}: ${s.v}`).join('. ')),
  img('sec-city.svg', 'contribution city'),
  img('./profile-3d-contrib/profile-night-green.svg', 'Contribution city: one building per day of the last year'),
  img('footer.svg', 'Connection closed.'),
  '</p>',
  '',
].join('\n');
writeFileSync(join(root, 'README.md'), readme);
console.log(`wrote README.md and ${Object.keys(files).length} svgs`);
