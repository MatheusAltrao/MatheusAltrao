// Renders README.md and assets/console/*.svg from content.mjs.
// Usage: node scripts/console/render.mjs
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { profile, links, metrics, ai, experience, stack, footer } from './content.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const out = join(root, 'assets', 'console');
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const W = 1000;
const C = {
  ink: '#12133a', card: '#1b1d52', line: '#2c2f6e', text: '#f1f2ff', muted: '#a4a8dc',
  coral: '#ff6b57', mint: '#6ee7c3', track: '#2a2d68',
};
const SANS = `-apple-system,BlinkMacSystemFont,'Segoe UI','Helvetica Neue',Arial,'DejaVu Sans',sans-serif`;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const text = (x, y, s, { size = 15, fill = C.text, weight = 400, anchor = 'start', ls = 0 } = {}) =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}"${weight !== 400 ? ` font-weight="${weight}"` : ''}${anchor !== 'start' ? ` text-anchor="${anchor}"` : ''}${ls ? ` letter-spacing="${ls}"` : ''}>${esc(s)}</text>`;

// rough width of sans text; errs wide so lines never overflow
const width = (s, size, weight = 400) => s.length * size * (weight >= 700 ? 0.62 : 0.57);
function wrap(str, maxW, size, weight) {
  const lines = [];
  let cur = '';
  for (const w of str.split(' ')) {
    const next = cur ? `${cur} ${w}` : w;
    if (width(next, size, weight) > maxW && cur) { lines.push(cur); cur = w; } else cur = next;
  }
  if (cur) lines.push(cur);
  return lines;
}
const para = (x, y, str, maxW, { size = 15, lh = 1.45, ...o } = {}) => {
  const lines = wrap(str, maxW, size, o.weight);
  return { svg: lines.map((l, i) => text(x, y + i * size * lh, l, { size, ...o })).join(''), h: lines.length * size * lh };
};

const doc = (w, h, body, extra = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family="${SANS}">${extra}${body}</svg>\n`;
const card = (x, y, w, h, fill = C.ink) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" fill="${fill}"/>`;

const files = {};

// hero: name and pitch on the left, conversion gauge on the right ----------
{
  const h = 330;
  let b = card(0, 0, W, h);
  b += `<circle cx="${W - 40}" cy="-40" r="230" fill="${C.card}" opacity="0.55"/>`;
  b += text(56, 72, profile.kicker, { size: 15, fill: C.muted });
  b += text(52, 142, profile.name, { size: 62, weight: 800, ls: -1.5 });
  b += text(56, 190, profile.role, { size: 24, weight: 700, fill: C.coral });
  b += para(56, 228, profile.pitch, 560, { size: 17, fill: C.muted, lh: 1.5 }).svg;

  // 270-degree gauge
  const cx = 815, cy = 172, r = 104, sw = 18, sweep = 270;
  const arcLen = 2 * Math.PI * r * (sweep / 360);
  const val = arcLen * (profile.gauge.value / 100);
  const rot = 135; // start bottom-left
  const circle = (stroke, dash, extra = '') =>
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${dash}" transform="rotate(${rot} ${cx} ${cy})"${extra}/>`;
  b += circle(C.track, `${arcLen.toFixed(1)} 9999`);
  b += circle(C.coral, `${val.toFixed(1)} 9999`, ` class="fill-arc"`);
  b += text(cx, cy + 12, `${profile.gauge.value}${profile.gauge.suffix}`, { size: 50, weight: 800, anchor: 'middle', ls: -1 });
  b += text(cx, cy + 40, profile.gauge.label, { size: 14, fill: C.muted, anchor: 'middle' });
  const style = `<style>.fill-arc{animation:fill 1.6s cubic-bezier(.2,.8,.2,1) both}@keyframes fill{from{stroke-dasharray:0 9999}}@media (prefers-reduced-motion:reduce){.fill-arc{animation:none}}</style>`;
  files['hero.svg'] = doc(W, h, b, style);
}

// links: four pills, each its own image so each can be a link ------------
links.forEach((l) => {
  const w = 250, h = 84;
  const arrow = `<path d="M${w - 48} 50 l12 -12 M${w - 46} 38 h10 v10" stroke="${C.coral}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  files[`link-${l.label.toLowerCase()}.svg`] = doc(w, h,
    `<rect x="6" y="10" width="${w - 12}" height="${h - 20}" rx="32" fill="${C.ink}"/>` +
    text(34, 40, l.label, { size: 17, weight: 700 }) +
    text(34, 60, l.sub, { size: 13, fill: C.muted }) + arrow);
});

// section heading used above each block -------------------------------------
const heading = (title, sub = '') => doc(W, sub ? 92 : 70,
  text(8, 46, title, { size: 30, weight: 800, fill: '#7b7fd6', ls: -0.6 }) +
  (sub ? text(8, 76, sub, { size: 15, fill: '#8a8fc7' }) : ''));

// metrics -------------------------------------------------------------------
{
  files['h-metrics.svg'] = heading(metrics.title, metrics.sub);
  const gap = 16, tw = (W - gap * 3) / 4, h = 220;
  let b = '';
  metrics.items.forEach((m, i) => {
    const x = i * (tw + gap);
    b += card(x, 0, tw, h);
    b += text(x + 24, 72, m.value, { size: 44, weight: 800, fill: i % 2 ? C.mint : C.coral, ls: -1 });
    b += text(x + 24, 108, m.label, { size: 16, weight: 700 });
    b += para(x + 24, 138, m.desc, tw - 48, { size: 13.5, fill: C.muted }).svg;
  });
  files['metrics.svg'] = doc(W, h, b);
}

// ai: points on the left, retrieval bar chart on the right ---------------------
{
  files['h-ai.svg'] = heading(ai.title);
  const h = 300;
  let b = card(0, 0, W, h);
  let y = 58;
  ai.points.forEach((p) => {
    b += `<rect x="40" y="${y - 13}" width="6" height="6" rx="3" fill="${C.coral}"/>`;
    const r = para(60, y - 4, p, 430, { size: 15.5, lh: 1.5 });
    b += r.svg; y += r.h + 22;
  });
  const cx = 560, cw = W - cx - 40;
  b += card(cx, 28, cw, h - 56, C.card);
  b += text(cx + 28, 72, ai.chart.title, { size: 16, weight: 700 });
  const barW = cw - 56;
  ai.chart.bars.forEach((bar, i) => {
    const by = 106 + i * 56;
    b += text(cx + 28, by, bar.label, { size: 14, fill: C.muted });
    b += text(cx + 28 + barW, by, `${bar.value}%`, { size: 16, weight: 800, fill: bar.win ? C.mint : C.text, anchor: 'end' });
    b += `<rect x="${cx + 28}" y="${by + 12}" width="${barW}" height="14" rx="7" fill="${C.track}"/>`;
    b += `<rect x="${cx + 28}" y="${by + 12}" width="${(barW * bar.value / 100).toFixed(1)}" height="14" rx="7" fill="${bar.win ? C.mint : C.muted}"/>`;
  });
  b += para(cx + 28, 226, ai.chart.note, barW, { size: 13, fill: C.muted }).svg;
  files['ai.svg'] = doc(W, h, b);
}

// experience: horizontal timeline + highlights -------------------------------
{
  files['h-experience.svg'] = heading(experience.title);
  const ym = (s) => { const [y, m] = s.split('-').map(Number); return y * 12 + (m - 1); };
  const x0 = 40, x1 = W - 40, t0 = ym(experience.from), t1 = ym(experience.to);
  const X = (s) => x0 + ((ym(s) - t0) / (t1 - t0)) * (x1 - x0);
  const laneY = [70, 124];
  let b = card(0, 0, W, 0); // placeholder, height patched below
  for (let yr = 2022; yr <= 2026; yr++) {
    const x = X(`${yr}-01`);
    b += `<line x1="${x}" y1="36" x2="${x}" y2="190" stroke="${C.line}" stroke-dasharray="3 5"/>`;
    b += text(x + 8, 44, String(yr), { size: 13, fill: C.muted, weight: 700 });
  }
  experience.roles.forEach((r) => {
    const xa = X(r.start), xb = X(r.end ?? experience.now), y = laneY[r.lane];
    const cur = r.end === null;
    b += `<rect x="${xa + 2}" y="${y}" width="${Math.max(xb - xa - 4, 8)}" height="40" rx="12" fill="${cur ? C.coral : r.lane ? '#4a4fb3' : '#2b2e78'}"/>`;
    const fits = width(r.org, 13, 700) < xb - xa - 20;
    if (fits) b += text(xa + 14, y + 25, r.org, { size: 13, weight: 700, fill: cur ? C.ink : C.text });
    else b += text(xa + 2, y + 58, r.org, { size: 12, weight: 700, fill: C.muted });
    if (cur) b += `<circle cx="${xb + 10}" cy="${y + 20}" r="5" fill="${C.coral}"><animate attributeName="opacity" values="1;.25;1" dur="2s" repeatCount="indefinite"/></circle>`;
  });
  let y = 236;
  const colW = (W - 80 - 40) / 2;
  experience.highlights.forEach((hl, i) => {
    const x = 40 + (i % 2) * (colW + 40);
    if (i % 2 === 0 && i) y += 104;
    b += text(x, y, hl.org, { size: 15, weight: 700, fill: i === 0 ? C.coral : C.text });
    b += para(x, y + 24, hl.text, colW, { size: 13.5, fill: C.muted }).svg;
  });
  const h = y + 96;
  b = b.replace(card(0, 0, W, 0), card(0, 0, W, h));
  files['experience.svg'] = doc(W, h, b);
}

// stack: chips per group -----------------------------------------------------
{
  files['h-stack.svg'] = heading('Tools I reach for');
  let b = '', y = 44;
  stack.forEach((g) => {
    b += text(40, y + 4, g.group, { size: 14, weight: 700, fill: C.muted });
    let x = 170;
    g.items.forEach((it) => {
      const cw = width(it, 13.5) + 28;
      if (x + cw > W - 40) { x = 170; y += 40; }
      b += `<rect x="${x}" y="${y - 19}" width="${cw}" height="30" rx="15" fill="${C.card}"/>`;
      b += text(x + cw / 2, y + 1, it, { size: 13.5, anchor: 'middle' });
      x += cw + 8;
    });
    y += 48;
  });
  const h = y - 4;
  files['stack.svg'] = doc(W, h, card(0, 0, W, h) + b);
}

files['h-city.svg'] = heading('A year of commits');
files['footer.svg'] = doc(W, 70, text(W / 2, 40, footer, { size: 14, fill: '#8a8fc7', anchor: 'middle' }));

for (const [name, content] of Object.entries(files)) writeFileSync(join(out, name), content);

// README ---------------------------------------------------------------------
const img = (file, alt, w = '100%') => `<img src="${file.startsWith('./') ? file : `./assets/console/${file}`}" width="${w}" alt="${esc(alt)}">`;
const readme = [
  '<!-- Generated by scripts/console/render.mjs from scripts/console/content.mjs. Edit those, not this file. -->',
  '<p align="center">',
  img('hero.svg', `${profile.name}. ${profile.role} ${profile.pitch}`),
  links.map((l) => `<a href="${l.href}">${img(`link-${l.label.toLowerCase()}.svg`, `${l.label}: ${l.sub}`, '24%')}</a>`).join(''),
  img('h-metrics.svg', metrics.title),
  img('metrics.svg', metrics.items.map((m) => `${m.value} ${m.label}: ${m.desc}`).join(' ')),
  img('h-ai.svg', ai.title),
  img('ai.svg', `${ai.points.join(' ')} ${ai.chart.title}: ${ai.chart.bars.map((b) => `${b.label} ${b.value}%`).join(', ')}. ${ai.chart.note}`),
  img('h-experience.svg', experience.title),
  img('experience.svg', experience.roles.map((r) => `${r.role} at ${r.org}, ${r.start} to ${r.end ?? 'now'}`).join('. ')),
  img('h-stack.svg', 'Tools I reach for'),
  img('stack.svg', stack.map((g) => `${g.group}: ${g.items.join(', ')}`).join('. ')),
  img('h-city.svg', 'A year of commits'),
  img('./profile-3d-contrib/profile-night-view.svg', 'Contribution calendar in 3D for the last year'),
  img('footer.svg', footer),
  '</p>',
  '',
].join('\n');
writeFileSync(join(root, 'README.md'), readme);
console.log(`wrote README.md and ${Object.keys(files).length} svgs`);
