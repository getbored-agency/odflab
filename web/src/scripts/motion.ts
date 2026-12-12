/*
 * Motion layer: Lenis smooth scroll + deep parallax + footer reveal + reveals.
 *
 *   [data-parallax]           element moves with the scroll (default speed 0.3)
 *   [data-parallax-speed="x"] depth: 0.1 shallow … 0.5 very deep
 *   [data-footer-reveal]      footer content slides out from under <main>
 *
 * Performance notes
 *   - geometry is measured once (load / resize / layout change), never inside the frame loop:
 *     each frame only reads scrollY and writes transforms → no forced layout
 *   - frame work runs only when the scroll position changed, and only for items near the viewport
 *   - touch devices keep native scroll (no Lenis)
 *   - text scramble writes three text nodes per element on one shared rAF ticker (no per-letter spans)
 *
 * Everything is off with prefers-reduced-motion.
 */
import Lenis from 'lenis';

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarse = window.matchMedia('(pointer: coarse)').matches;

let lenis: Lenis | null = null;

if (!reduced && !coarse) {
  lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // expo out
    wheelMultiplier: 1,
  });
  document.documentElement.classList.add('is-smooth');

  // anchor links go through Lenis
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href')!;
    const target = id === '#top' ? 0 : document.querySelector<HTMLElement>(id);
    if (target === null) return;
    e.preventDefault();
    lenis!.scrollTo(target as HTMLElement | number, { offset: 0 });
  });

  // let dialogs (menu) block page scroll
  new MutationObserver(() => {
    if (document.querySelector('dialog[open]')) lenis!.stop();
    else lenis!.start();
  }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] });
}

export { lenis };

/** Smooth-scroll to a page offset, through Lenis when it is running. */
export function scrollToY(y: number) {
  if (lenis) lenis.scrollTo(y);
  else window.scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
}

/* =========================================================
   Parallax + footer reveal
   ========================================================= */
type Item = { el: HTMLElement; box: HTMLElement; speed: number; top: number; height: number; near: boolean };
const items: Item[] = [];

const footer = document.querySelector<HTMLElement>('[data-footer-reveal]');
const footerInner = footer?.querySelector<HTMLElement>('[data-footer-reveal-inner]');
let footerTop = 0;
let footerHeight = 0;

let vh = window.innerHeight;
let lastY = -1;
let dirty = true;

function measure() {
  vh = window.innerHeight;
  const y = window.scrollY;
  // boxes (parents) and the footer itself are never transformed, so their rects are the real layout
  for (const it of items) {
    const r = it.box.getBoundingClientRect();
    it.top = r.top + y;
    it.height = r.height;
  }
  if (footer) {
    const r = footer.getBoundingClientRect();
    footerTop = r.top + y;
    footerHeight = r.height;
  }
  dirty = true;
}

function render() {
  const y = window.scrollY;
  if (!dirty && y === lastY) return;
  lastY = y;
  dirty = false;

  for (const it of items) {
    if (!it.near) continue;
    const top = it.top - y;
    // -1 when the box enters from the bottom, +1 when it leaves at the top
    const progress = ((vh - top) / (vh + it.height)) * 2 - 1;
    const shift = progress * it.speed * it.height * 0.5;
    it.el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
  }

  if (footerInner) {
    const top = footerTop - y;
    const visible = Math.min(footerHeight, vh); // what can be on screen at once
    // 0 → 1 over the WHOLE way the footer travels (from its top entering the screen to the page end).
    // One constant rate, so the content never changes speed half-way — on a footer taller than the
    // screen the old "0 → 1 over one screen" made the scroll feel like it sped up once <main> had left.
    const p = Math.min(1, Math.max(0, (vh - top) / footerHeight));
    // small amplitude: the label and title at the top of the footer must be readable as soon as they enter
    const shift = (1 - p) * visible * -0.12;
    footerInner.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
  }
}

if (!reduced) {
  document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
    items.push({
      el,
      box: el.parentElement ?? el,
      speed: parseFloat(el.dataset.parallaxSpeed ?? '0.3'),
      top: 0,
      height: 0,
      near: false,
    });
  });

  // only items around the viewport get per-frame work
  const nearIO = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        for (const it of items) if (it.box === e.target) it.near = e.isIntersecting;
      }
      dirty = true;
    },
    { rootMargin: '25% 0px' },
  );
  items.forEach((it) => nearIO.observe(it.box));

  measure();

  // re-measure when the layout changes (images loading, accordions, fonts, resize)
  let measureQueued = false;
  const queueMeasure = () => {
    if (measureQueued) return;
    measureQueued = true;
    requestAnimationFrame(() => {
      measureQueued = false;
      measure();
      if (!lenis) render();
    });
  };
  new ResizeObserver(queueMeasure).observe(document.body);
  window.addEventListener('resize', queueMeasure);
  window.addEventListener('load', queueMeasure);
  document.fonts?.ready.then(queueMeasure);

  if (lenis) {
    // one loop: Lenis + our transforms (render() exits early when nothing moved)
    const raf = (time: number) => {
      lenis!.raf(time);
      render();
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  } else {
    // native scroll: work only on scroll
    let queued = false;
    window.addEventListener(
      'scroll',
      () => {
        if (queued) return;
        queued = true;
        requestAnimationFrame(() => {
          queued = false;
          render();
        });
      },
      { passive: true },
    );
    render();
  }
}

/* =========================================================
   Reveal
   - headings and labels: "scramble" — letters cycle through random glyphs and settle left → right
   - body copy and images: quiet fade with a small rise
   - rules (dividers) draw left → right
   ========================================================= */
const SCRAMBLE_SEL = '.text-style-display, .heading-style-h1, .heading-style-h2, .heading-style-h3, .text-style-label, [data-type]';
const FADE_SEL = '.text-style-body, .text-style-emph, blockquote, [data-fade], [data-reveal="clip"]';
const RULE_SEL = '[data-reveal="rule"]';
const FIGURE_SEL = 'svg[data-figure]';
const SKIP = 'button, .g_button, nav, .global_navbar, dialog, [data-no-reveal], summary *';

const GLYPHS = 'ABCDEFGHJKLMNPRSTUVXYZ0123456789/+=-_';
const WINDOW = 6; // letters scrambling at the front (they fade out towards the leading edge)
const SETTLE = 3; // letters just behind the front: already real, still dimmed — a soft hand-over
const glyph = (ch: string) => (/\s/.test(ch) ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0]);

/* One shared ticker for every text that is scrambling right now. */
type Job = { el: HTMLElement; text: string; done: Text; settle: HTMLElement; front: HTMLElement; rest: HTMLElement; start: number; duration: number; frame: number };
const jobs = new Set<Job>();

function tick(now: number) {
  for (const job of jobs) {
    const { text } = job;
    const p = Math.min(1, (now - job.start) / job.duration);
    if (p >= 1) {
      // back to the original single text node
      job.el.textContent = text;
      job.el.removeAttribute('aria-label');
      job.el.classList.remove('is-run');
      job.el.classList.add('is-in');
      jobs.delete(job);
      continue;
    }
    // ease-out: starts briskly, lands softly — the front runs past the end so the tail settles too
    const eased = 1 - Math.pow(1 - p, 3);
    const pos = Math.min(text.length, Math.floor(eased * (text.length + SETTLE)));
    const end = Math.min(text.length, pos + WINDOW);
    const solid = Math.max(0, pos - SETTLE);
    job.done.nodeValue = text.slice(0, solid);
    job.settle.textContent = text.slice(solid, pos);
    // new random glyphs every other frame (~30 fps) — reads as a flicker, not as noise
    // The window keeps the REAL letters in the flow (invisible) and shows the random glyphs as an
    // overlay (::after reads data-g), so the layout is the final one from the first frame:
    // no re-wrapping, no change of the page height while it runs.
    const real = text.slice(pos, end);
    if (job.front.firstChild) (job.front.firstChild as Text).nodeValue = real;
    else job.front.textContent = real;
    // new glyphs every third frame (~20 fps): a calm flicker rather than noise
    if (job.frame++ % 3 === 0) job.front.dataset.g = [...real].map(glyph).join('');
    job.rest.textContent = text.slice(end);
  }
  if (jobs.size) requestAnimationFrame(tick);
}

function scramble(el: HTMLElement) {
  const text = el.textContent ?? '';
  if (!text.trim()) {
    el.classList.add('is-in');
    return;
  }
  // resolved letters · scrambling window · the rest — all three hold the real text, so nothing reflows
  const done = document.createTextNode('');
  const settle = document.createElement('span');
  settle.className = 'm-scramble_settle';
  const front = document.createElement('span');
  front.className = 'm-scramble_front';
  const rest = document.createElement('span');
  rest.className = 'm-scramble_rest';
  rest.textContent = text;
  el.setAttribute('aria-label', text.trim());
  front.setAttribute('aria-hidden', 'true');
  rest.setAttribute('aria-hidden', 'true');
  el.replaceChildren(done, settle, front, rest);
  el.classList.add('is-run');
  // short labels resolve fast, long headings take a little longer
  const duration = Math.max(500, Math.min(1200, text.length * 30));
  if (!jobs.size) requestAnimationFrame(tick);
  jobs.add({ el, text, done, settle, front, rest, start: performance.now(), duration, frame: 0 });
}

function initReveal() {
  const root = document.documentElement;
  if (reduced) {
    root.classList.remove('m-pending');
    return;
  }

  // scramble only plain-text elements (a single text node); anything with markup inside just fades
  const candidates = [...document.querySelectorAll<HTMLElement>(SCRAMBLE_SEL)].filter((el) => !el.closest(SKIP));
  const scrambled = candidates.filter((el) => el.childNodes.length === 1 && el.firstChild!.nodeType === Node.TEXT_NODE && !el.closest('[data-reveal="clip"]'));
  const plain = new Set(scrambled);
  // outermost matches only, so nested text doesn't fade twice
  const fadeSel = `${FADE_SEL}, ${SCRAMBLE_SEL}`;
  // the page-transition hero arrives through the morph — it must not fade in again afterwards
  const faded = [...document.querySelectorAll<HTMLElement>(fadeSel)].filter((el) => !plain.has(el) && !el.closest(SKIP) && !el.parentElement?.closest(fadeSel) && !el.matches('[data-vt-hero]'));
  const rules = [...document.querySelectorAll<HTMLElement>(RULE_SEL)];

  scrambled.forEach((el) => el.classList.add('m-scramble'));
  faded.forEach((el) => el.classList.add('m-fade'));
  const figs = [...document.querySelectorAll<HTMLElement>(FIGURE_SEL)];
  rules.forEach((el) => el.classList.add('m-rule'));
  figs.forEach((el) => el.classList.add('m-figure'));
  root.classList.remove('m-pending');

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        io.unobserve(el);
        if (plain.has(el)) scramble(el);
        else el.classList.add('is-in');
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0 },
  );
  [...scrambled, ...faded, ...rules, ...figs].forEach((el) => io.observe(el));
}

// with the intro loader on screen, start the reveals when it opens
if (document.documentElement.classList.contains('is-loading') && !document.documentElement.classList.contains('is-loaded')) {
  document.addEventListener('odf:loaded', () => setTimeout(initReveal, 350), { once: true });
} else {
  initReveal();
}
