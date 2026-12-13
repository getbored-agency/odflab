/*
 * Isometric blueprint figures, drawn from simple solids (boxes, cylinders, planes).
 * Output: one SVG per figure, painter's order, every shape = fill tone + 1px line.
 * Tones (CSS classes in Figure.astro): t0 white, t1 faint, t2 light, t3 mid, t4 accent.
 */
import fs from 'node:fs';

const C = Math.cos(Math.PI / 6), S = Math.sin(Math.PI / 6);
const P = ([x, y, z]) => [(x - y) * C, (x + y) * S - z];
const f = (n) => +n.toFixed(2);
const pts = (a) => a.map(P).map(([x, y]) => `${f(x)},${f(y)}`).join(' ');

class Fig {
  constructor() { this.items = []; this.all = []; }
  track(p3) { for (const p of p3) this.all.push(P(p)); }
  poly(p3, tone = 't0', cls = '') { this.track(p3); this.items.push(`<polygon class="${tone} ${cls}" points="${pts(p3)}"/>`); return this; }
  line(p3, cls = 'l') { this.track(p3); this.items.push(`<polyline class="${cls}" points="${pts(p3)}"/>`); return this; }
  guide(a, b) { return this.line([a, b], 'g'); } // dashed leader
  dot(p) { this.track([p]); const [x, y] = P(p); this.items.push(`<circle class="d" cx="${f(x)}" cy="${f(y)}" r="2.5"/>`); return this; }
  // axis-aligned box: visible faces are top, front-left (y max) and front-right (x max)
  box(x, y, z, w, d, h, tones = ['t0', 't1', 't2']) {
    const [top, left, right] = tones;
    this.poly([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]], right);
    this.poly([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]], left);
    this.poly([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], top);
    return this;
  }
  // circle points in a plane; axis 'z' (horizontal disc), 'x' or 'y' (upright disc)
  ring(c, r, axis, n = 64) {
    const out = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, u = Math.cos(a) * r, v = Math.sin(a) * r;
      out.push(axis === 'z' ? [c[0] + u, c[1] + v, c[2]] : axis === 'x' ? [c[0], c[1] + u, c[2] + v] : [c[0] + u, c[1], c[2] + v]);
    }
    return out;
  }
  // cylinder from c along axis by length l; side = 2D hull of both caps, then the near cap
  cyl(c, r, l, axis = 'z', tones = ['t0', 't1']) {
    const d = axis === 'z' ? [0, 0, l] : axis === 'x' ? [l, 0, 0] : [0, l, 0];
    const c2 = [c[0] + d[0], c[1] + d[1], c[2] + d[2]];
    const a = this.ring(c, r, axis), b = this.ring(c2, r, axis);
    const hull = hull2d([...a, ...b].map((p) => ({ p, q: P(p) })));
    this.track([...a, ...b]);
    this.items.push(`<polygon class="${tones[1]}" points="${hull.map(({ q }) => `${f(q[0])},${f(q[1])}`).join(' ')}"/>`);
    const near = axis === 'z' ? b : b; // top cap (z) / far end (+x,+y) faces the viewer
    this.poly(near, tones[0]);
    return this;
  }
  svg(pad = 24) {
    const xs = this.all.map((p) => p[0]), ys = this.all.map((p) => p[1]);
    const x0 = Math.min(...xs) - pad, y0 = Math.min(...ys) - pad, w = Math.max(...xs) - x0 + pad, h = Math.max(...ys) - y0 + pad;
    return { w: Math.round(w), h: Math.round(h), body: `<g transform="translate(${f(-x0)} ${f(-y0)})">${this.items.join('')}</g>` };
  }
}

function hull2d(arr) {
  const s = [...arr].sort((a, b) => a.q[0] - b.q[0] || a.q[1] - b.q[1]);
  const cross = (o, a, b) => (a.q[0] - o.q[0]) * (b.q[1] - o.q[1]) - (a.q[1] - o.q[1]) * (b.q[0] - o.q[0]);
  const lo = [], up = [];
  for (const p of s) { while (lo.length >= 2 && cross(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
  for (const p of s.reverse()) { while (up.length >= 2 && cross(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
  return lo.slice(0, -1).concat(up.slice(0, -1));
}

const figs = {};

/* screen-printing carousel: base, column, four arms with platens, one screen frame lifted */
figs['eq-press'] = (() => {
  const g = new Fig();
  g.cyl([0, 0, 0], 70, 14, 'z', ['t1', 't2']);
  g.cyl([0, 0, 14], 14, 150, 'z', ['t1', 't2']);
  const arm = (dx, dy) => {
    const L = 150, T = 12;
    if (dx) g.box(dx > 0 ? 0 : -L, -T / 2, 120, L, T, 10, ['t0', 't1', 't2']);
    else g.box(-T / 2, dy > 0 ? 0 : -L, 120, T, L, 10, ['t0', 't1', 't2']);
    const cx = dx * (L + 10), cy = dy * (L + 10);
    g.box(cx - 40, cy - 55, 130, 80, 110, 8, ['t0', 't1', 't2']);
  };
  arm(0, -1); arm(-1, 0);
  g.cyl([0, 0, 164], 26, 12, 'z', ['t0', 't1']);
  arm(1, 0); arm(0, 1);
  // lifted screen over the front platen: frame + mesh + squeegee
  const cx = 0, cy = 160, z = 230;
  g.guide([cx - 40, cy - 55, 138], [cx - 40, cy - 55, z]); g.guide([cx + 40, cy + 55, 138], [cx + 40, cy + 55, z]);
  g.box(cx - 50, cy - 65, z, 100, 130, 8, ['t0', 't1', 't2']);
  g.poly([[cx - 40, cy - 55, z + 8], [cx + 40, cy - 55, z + 8], [cx + 40, cy + 55, z + 8], [cx - 40, cy + 55, z + 8]], 't3');
  g.poly([[cx - 18, cy - 15, z + 8.5], [cx + 22, cy - 15, z + 8.5], [cx + 22, cy + 25, z + 8.5], [cx - 18, cy + 25, z + 8.5]], 't4');
  g.box(cx - 46, cy + 30, z + 8, 92, 6, 18, ['t0', 't1', 't2']);
  return g;
})();

/* embroidery unit: cabinet, arm with two heads, hoop frame, thread cones */
figs['eq-embro'] = (() => {
  const g = new Fig();
  g.box(0, 0, 0, 240, 120, 90, ['t0', 't1', 't2']);           // cabinet
  g.box(0, 0, 90, 240, 20, 120, ['t0', 't1', 't2']);          // back column
  for (let i = 0; i < 5; i++) g.cyl([20 + i * 48, 8, 210], 9, 34, 'z', ['t0', i % 2 ? 't3' : 't4']); // cones
  g.box(0, 20, 170, 240, 70, 40, ['t0', 't1', 't2']);         // arm
  g.box(10, 70, 90, 220, 50, 6, ['t1', 't1', 't2']);           // table
  // hoop with fabric
  g.box(40, 76, 96, 160, 38, 4, ['t0', 't1', 't2']);
  g.poly([[60, 82, 100.5], [180, 82, 100.5], [180, 108, 100.5], [60, 108, 100.5]], 't3');
  g.poly([[100, 88, 101], [140, 88, 101], [140, 102, 101], [100, 102, 101]], 't4');
  for (const x of [60, 150]) {                                  // heads + needles
    g.box(x, 70, 130, 36, 24, 40, ['t0', 't1', 't2']);
    g.box(x + 16, 86, 104, 4, 4, 26, ['t2', 't2', 't3']);
  }
  return g;
})();

/* lockstitch machine: bed, pillar, arm, head, needle, handwheel */
figs['eq-sewing'] = (() => {
  const g = new Fig();
  g.box(0, 0, 0, 260, 110, 24, ['t0', 't1', 't2']);           // bed
  g.poly([[30, 40, 24.5], [110, 40, 24.5], [110, 80, 24.5], [30, 80, 24.5]], 't3'); // fabric
  g.box(190, 20, 24, 60, 60, 120, ['t0', 't1', 't2']);       // pillar
  g.box(40, 30, 144, 210, 40, 40, ['t0', 't1', 't2']);       // arm
  g.box(30, 25, 80, 50, 50, 104, ['t0', 't1', 't2']);        // head
  g.box(52, 48, 30, 4, 4, 52, ['t2', 't2', 't3']);           // needle bar
  g.box(48, 44, 24, 14, 14, 4, ['t3', 't3', 't4']);          // presser foot
  g.cyl([250, 50, 150], 34, 12, 'x', ['t0', 't1']);          // handwheel
  g.cyl([262, 50, 150], 10, 6, 'x', ['t3', 't3']);
  g.cyl([215, 45, 184], 8, 30, 'z', ['t0', 't4']);           // spool
  return g;
})();

/* heat press: base, lower platen with garment, column, upper platen open, handle */
figs['eq-heat'] = (() => {
  const g = new Fig();
  g.box(0, 0, 0, 200, 220, 20, ['t0', 't1', 't2']);
  g.box(80, 0, 20, 40, 40, 200, ['t0', 't1', 't2']);         // column
  g.box(20, 50, 20, 160, 160, 18, ['t0', 't1', 't2']);       // lower platen
  g.poly([[40, 70, 38.5], [160, 70, 38.5], [160, 190, 38.5], [40, 190, 38.5]], 't3'); // garment
  g.poly([[70, 100, 39], [130, 100, 39], [130, 150, 39], [70, 150, 39]], 't4');        // transfer
  g.guide([20, 210, 38], [20, 210, 160]); g.guide([180, 210, 38], [180, 210, 160]);
  g.box(60, 0, 200, 80, 60, 24, ['t0', 't1', 't2']);         // head
  g.box(20, 50, 160, 160, 160, 22, ['t0', 't1', 't2']);      // upper platen (lifted)
  g.box(90, 210, 176, 20, 80, 8, ['t0', 't1', 't2']);        // handle
  return g;
})();

/* DTF printer: body, lid, film roll, printed film running out */
figs['eq-dtf'] = (() => {
  const g = new Fig();
  g.cyl([-10, 10, 70], 18, 300, 'x', ['t0', 't2']);          // supply roll behind
  g.box(0, 30, 0, 280, 90, 70, ['t0', 't1', 't2']);
  g.box(0, 30, 70, 280, 60, 30, ['t0', 't1', 't2']);         // lid
  g.box(30, 90, 70, 60, 30, 12, ['t1', 't1', 't2']);         // control panel
  g.poly([[20, 120, 40], [260, 120, 40], [260, 260, 0], [20, 260, 0]], 't0'); // film
  for (let i = 0; i < 3; i++) {
    const y0 = 140 + i * 40, z0 = 40 - (y0 - 120) * (40 / 140), y1 = y0 + 28, z1 = 40 - (y1 - 120) * (40 / 140);
    g.poly([[50, y0, z0 + 0.5], [130, y0, z0 + 0.5], [130, y1, z1 + 0.5], [50, y1, z1 + 0.5]], i === 1 ? 't4' : 't3');
    g.poly([[150, y0, z0 + 0.5], [230, y0, z0 + 0.5], [230, y1, z1 + 0.5], [150, y1, z1 + 0.5]], i === 1 ? 't3' : 't2');
  }
  return g;
})();

/* fabric rolls: three rolls stacked, cloth running out of the front one */
figs['eq-fabric'] = (() => {
  const g = new Fig();
  const r = 42;
  g.poly([[0, 2 * r + 30, 0], [220, 2 * r + 30, 0], [220, 2 * r + 260, 0], [0, 2 * r + 260, 0]], 't3'); // unrolled cloth
  g.cyl([0, r, r], r, 220, 'x', ['t0', 't2']);
  g.cyl([0, 3 * r + 6, r], r, 220, 'x', ['t0', 't4']);
  g.cyl([0, 2 * r + 3, 2 * r * 0.87 + r], r, 220, 'x', ['t0', 't1']);
  for (const [y, z] of [[r, r], [3 * r + 6, r], [2 * r + 3, 2 * r * 0.87 + r]]) g.cyl([220, y, z], 10, 4, 'x', ['t3', 't3']);
  return g;
})();

/* woven labels: a stack, one label lifted above it, a ribbon spool */
figs['eq-labels'] = (() => {
  const g = new Fig();
  g.cyl([-120, 40, 0], 48, 40, 'z', ['t0', 't2']);
  g.cyl([-120, 40, 40], 16, 2, 'z', ['t3', 't3']);
  for (let i = 0; i < 6; i++) g.box(i * 3, i * 2, i * 6, 140, 60, 6, ['t0', 't1', 't2']);
  const z = 120;
  g.guide([15, 10, 36], [15, 10, z]); g.guide([155, 70, 36], [155, 70, z]);
  g.box(15, 10, z, 140, 60, 6, ['t0', 't1', 't2']);
  g.poly([[30, 22, z + 6.5], [140, 22, z + 6.5], [140, 58, z + 6.5], [30, 58, z + 6.5]], 't3');
  g.poly([[45, 30, z + 7], [95, 30, z + 7], [95, 50, z + 7], [45, 50, z + 7]], 't4');
  return g;
})();

/* packaging: box base, folded garment, lid lifted above (exploded view) */
figs['eq-box'] = (() => {
  const g = new Fig();
  const W = 220, D = 160, H = 70, T = 6;
  // base: inner floor first, then the two far walls' inner faces, then the near walls
  g.poly([[0, 0, H], [W, 0, H], [W, D, H], [0, D, H]], 't2');
  g.poly([[T, T, T], [W - T, T, T], [W - T, D - T, T], [T, D - T, T]], 't2');
  g.box(T + 20, T + 18, T, W - 2 * T - 40, D - 2 * T - 36, 26, ['t3', 't3', 't4']); // folded garment
  g.box(T + 50, T + 40, T + 26, 60, 50, 3, ['t0', 't1', 't1']);                    // card
  g.box(0, D - T, 0, W, T, H, ['t0', 't1', 't2']);
  g.box(W - T, 0, 0, T, D, H, ['t0', 't1', 't2']);
  // lid
  const z = 200;
  g.guide([0, D, H], [0, D, z]); g.guide([W, D, H], [W, D, z]); g.guide([W, 0, H], [W, 0, z]);
  g.box(-6, -6, z, W + 12, D + 12, 30, ['t0', 't1', 't2']);
  g.poly([[W / 2 - 40, D / 2 - 30, z + 30.5], [W / 2 + 40, D / 2 - 30, z + 30.5], [W / 2 + 40, D / 2 + 30, z + 30.5], [W / 2 - 40, D / 2 + 30, z + 30.5]], 't4');
  return g;
})();

const outDir = process.argv[2];
fs.mkdirSync(outDir, { recursive: true });
const sizes = {};
for (const [name, g] of Object.entries(figs)) {
  const { w, h, body } = g.svg();
  sizes[name] = [w, h];
  fs.writeFileSync(`${outDir}/${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${body}</svg>`);
}

/* hoodie tech flat (front), drawn on a 600×620 board */
const flat = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 620"><g>
<path class="t0" d="M300 38C350 40 385 90 370 150L450 175L522 470L528 520L488 528L482 478L425 250L422 520L422 572L178 572L178 520L175 250L118 478L112 528L72 520L78 470L150 175L230 150C215 90 250 40 300 38Z"/>
<path class="t1" d="M255 150C255 100 275 74 300 74C325 74 345 100 345 150L300 182Z"/>
<path class="t1" d="M178 520L422 520L422 572L178 572Z"/><path class="t1" d="M78 470L118 478L112 528L72 520Z"/><path class="t1" d="M522 470L482 478L488 528L528 520Z"/>
<path class="t2" d="M212 392L388 392L412 500L188 500Z"/><path class="t3" d="M212 392L236 392L214 500L188 500Z"/><path class="t3" d="M388 392L364 392L386 500L412 500Z"/>
<path class="g" d="M300 40V74M450 175Q428 212 425 250M150 175Q172 212 175 250M300 182V520"/>
<path class="l" d="M255 150L300 182L345 150M286 168L281 252M314 168L319 252"/>
<path class="t4" d="M277 252h8v16h-8zM315 252h8v16h-8z"/>
<path class="l" d="M190 530v34M214 530v34M238 530v34M262 530v34M286 530v34M314 530v34M338 530v34M362 530v34M386 530v34M410 530v34M86 486l-4 32M100 488l-4 32M500 488l4 32M514 486l4 32"/>
</g></svg>`;
fs.writeFileSync(`${outDir}/fig-flat.svg`, flat);
sizes['fig-flat'] = [600, 620];
fs.writeFileSync(`${outDir}/sizes.json`, JSON.stringify(sizes));
console.log(sizes);
