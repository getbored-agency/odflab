/*
 * Motion layer: Lenis smooth scroll + deep parallax + footer reveal.
 *
 *   [data-parallax]           element moves with the scroll (default speed 0.3)
 *   [data-parallax-speed="x"] depth: 0.1 shallow … 0.5 very deep
 *   [data-footer-reveal]      footer content slides out from under <main>
 *
 * Respects prefers-reduced-motion and touch devices (native scroll there).
 */
import Lenis from 'lenis';

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarse = window.matchMedia('(pointer: coarse)').matches;

let lenis: Lenis | null = null;

if (!reduced) {
  lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // expo out, like esr
    smoothWheel: !coarse,
    wheelMultiplier: 1,
    touchMultiplier: 1.4,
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
    const open = document.querySelector('dialog[open]');
    if (open) lenis!.stop();
    else lenis!.start();
  }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] });
}

/* ---------- Parallax ---------- */
type Item = { el: HTMLElement; speed: number; box: HTMLElement };
const items: Item[] = [];

function collect() {
  items.length = 0;
  document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
    const speed = parseFloat(el.dataset.parallaxSpeed ?? '0.3');
    items.push({ el, speed, box: el.parentElement ?? el });
  });
}

const footer = document.querySelector<HTMLElement>('[data-footer-reveal]');
const footerInner = footer?.querySelector<HTMLElement>('[data-footer-reveal-inner]');

function frame() {
  if (reduced) return;
  const vh = window.innerHeight;

  for (const { el, speed, box } of items) {
    const r = box.getBoundingClientRect();
    if (r.bottom < -100 || r.top > vh + 100) continue;
    // -1 when the box enters from the bottom, +1 when it leaves at the top
    const progress = (vh - r.top) / (vh + r.height) * 2 - 1;
    const shift = progress * speed * r.height * 0.5;
    el.style.transform = `translate3d(0, ${shift.toFixed(2)}px, 0)`;
  }

  if (footer && footerInner) {
    const r = footer.getBoundingClientRect();
    const visible = Math.min(r.height, vh); // what can be on screen at once
    const p = Math.min(1, Math.max(0, (vh - r.top) / visible)); // 0 → 1 while revealing
    const shift = (1 - p) * visible * -0.45;
    footerInner.style.transform = `translate3d(0, ${shift.toFixed(2)}px, 0)`;
  }
}

collect();
window.addEventListener('resize', () => {
  collect();
  frame();
});

function raf(time: number) {
  lenis?.raf(time);
  frame();
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

export { lenis };

/* =========================================================
   Reveal: technical, simple (m-mode.cam style)
   - headings & labels type in char by char behind a block caret
   - body copy fades in
   - images open with a clip from the top
   - rules (dividers) draw left → right
   ========================================================= */
const TYPE_SEL = '.text-style-display, .heading-style-h1, .heading-style-h2, .heading-style-h3, .text-style-label, [data-type]';
const FADE_SEL = '.text-style-body, .text-style-emph, blockquote, [data-fade]';
const CLIP_SEL = '[data-reveal="clip"]';
const RULE_SEL = '[data-reveal="rule"]';
const SKIP = 'button, .g_button, nav, .global_navbar, dialog, [data-no-reveal], summary *';

function splitChars(el: HTMLElement) {
  const chars: HTMLElement[] = [];
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  for (const node of nodes) {
    const text = node.nodeValue ?? '';
    if (!text.trim()) continue;
    const frag = document.createDocumentFragment();
    // keep words unbreakable so the browser wraps exactly as before
    for (const part of text.split(/(\s+)/)) {
      if (!part) continue;
      if (/^\s+$/.test(part)) {
        frag.append(part);
        continue;
      }
      const word = document.createElement('span');
      word.className = 'm-word';
      for (const ch of part) {
        const s = document.createElement('span');
        s.className = 'm-char';
        s.textContent = ch;
        word.append(s);
        chars.push(s);
      }
      frag.append(word);
    }
    node.replaceWith(frag);
  }
  return chars;
}

function typeIn(el: HTMLElement) {
  const chars = splitChars(el);
  if (!chars.length) return el.classList.add('is-in');
  const caret = document.createElement('span');
  caret.className = 'm-caret';
  caret.setAttribute('aria-hidden', 'true');
  const step = Math.max(6, Math.min(28, 800 / chars.length));
  el.classList.add('is-typing');
  let i = 0;
  const tick = () => {
    const c = chars[i];
    c.classList.add('is-on');
    c.after(caret);
    i++;
    if (i < chars.length) setTimeout(tick, step);
    else
      setTimeout(() => {
        caret.remove();
        el.classList.remove('is-typing');
        el.classList.add('is-in');
      }, 420);
  };
  tick();
}

function initReveal() {
  const root = document.documentElement;
  if (reduced) {
    root.classList.remove('m-pending');
    return;
  }

  const typed = [...document.querySelectorAll<HTMLElement>(TYPE_SEL)].filter((el) => !el.closest(SKIP) && !el.querySelector(TYPE_SEL));
  const faded = [...document.querySelectorAll<HTMLElement>(FADE_SEL)].filter((el) => !el.closest(SKIP) && !el.closest(TYPE_SEL));
  const clips = [...document.querySelectorAll<HTMLElement>(CLIP_SEL)];
  const rules = [...document.querySelectorAll<HTMLElement>(RULE_SEL)];

  typed.forEach((el) => el.classList.add('m-type'));
  faded.forEach((el) => el.classList.add('m-fade'));
  clips.forEach((el) => el.classList.add('m-clip'));
  rules.forEach((el) => el.classList.add('m-rule'));
  root.classList.remove('m-pending');

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        io.unobserve(el);
        if (el.classList.contains('m-type')) typeIn(el);
        else el.classList.add('is-in');
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0 },
  );
  [...typed, ...faded, ...clips, ...rules].forEach((el) => io.observe(el));
}

initReveal();
