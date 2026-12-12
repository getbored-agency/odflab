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
 *   - reveals are plain CSS transitions toggled by one IntersectionObserver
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
let footerNear = false;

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

  if (footerInner && footerNear) {
    const top = footerTop - y;
    const visible = Math.min(footerHeight, vh); // what can be on screen at once
    const p = Math.min(1, Math.max(0, (vh - top) / visible)); // 0 → 1 while revealing
    const shift = (1 - p) * visible * -0.45;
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
        if (e.target === footer) footerNear = e.isIntersecting;
        for (const it of items) if (it.box === e.target) it.near = e.isIntersecting;
      }
      dirty = true;
    },
    { rootMargin: '25% 0px' },
  );
  items.forEach((it) => nearIO.observe(it.box));
  if (footer) nearIO.observe(footer);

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
   Reveal: one quiet fade for everything
   - headings, labels, body copy and images fade in (with a small rise) as they enter the viewport
   - rules (dividers) draw left → right
   ========================================================= */
const FADE_SEL =
  '.text-style-display, .heading-style-h1, .heading-style-h2, .heading-style-h3, .text-style-label, [data-type], .text-style-body, .text-style-emph, blockquote, [data-fade], [data-reveal="clip"]';
const RULE_SEL = '[data-reveal="rule"]';
const SKIP = 'button, .g_button, nav, .global_navbar, dialog, [data-no-reveal], summary *';

function initReveal() {
  const root = document.documentElement;
  if (reduced) {
    root.classList.remove('m-pending');
    return;
  }

  // outermost matches only, so nested text doesn't fade twice
  const faded = [...document.querySelectorAll<HTMLElement>(FADE_SEL)].filter((el) => !el.closest(SKIP) && !el.parentElement?.closest(FADE_SEL));
  const rules = [...document.querySelectorAll<HTMLElement>(RULE_SEL)];

  faded.forEach((el) => el.classList.add('m-fade'));
  rules.forEach((el) => el.classList.add('m-rule'));
  root.classList.remove('m-pending');

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        e.target.classList.add('is-in');
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0 },
  );
  [...faded, ...rules].forEach((el) => io.observe(el));
}

initReveal();
