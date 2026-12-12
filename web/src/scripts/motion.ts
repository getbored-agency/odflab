/*
 * Motion layer — GSAP + ScrollTrigger, smooth scroll by Lenis (driven by the GSAP ticker).
 *
 *   [data-parallax]            moves with the scroll (data-parallax-speed: 0.1 shallow … 0.5 deep)
 *   [data-footer-reveal]       footer content eases out from under <main>
 *   headings / labels          "scramble": letters cycle through glyphs and settle left → right
 *   body copy, [data-reveal="clip"]   fade up
 *   [data-reveal="rule"]       divider draws in (CSS, toggled here)
 *   svg[data-figure]           blueprint draws in (CSS, toggled here)
 *
 * Everything scroll-bound is a ScrollTrigger, created per page (onPage) and killed when the page
 * is left. Touch devices keep native scroll and only the fades (see `lite` in page.ts). Nothing runs with prefers-reduced-motion.
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { lite, onPage, onReady, reduced } from './page';

gsap.registerPlugin(ScrollTrigger);

const coarse = window.matchMedia('(pointer: coarse)').matches;

/* ---------- Smooth scroll (once for the whole session) ---------- */
let lenis: Lenis | null = null;

if (!reduced && !coarse) {
  lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
  document.documentElement.classList.add('is-smooth');
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis!.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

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

  // an open dialog (mobile menu) blocks page scroll
  new MutationObserver(() => {
    if (document.querySelector('dialog[open]')) lenis!.stop();
    else lenis!.start();
  }).observe(document.documentElement, { subtree: true, attributes: true, attributeFilter: ['open'] });

  // a new page starts at the top, without the eased scroll
  document.addEventListener('astro:after-swap', () => lenis!.scrollTo(0, { immediate: true, force: true }));
}


/** Smooth-scroll to a page offset, through Lenis when it is running. */
export function scrollToY(y: number) {
  if (lenis) lenis.scrollTo(y);
  else window.scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
}

/* ---------- Text scramble ---------- */
const GLYPHS = 'ABCDEFGHJKLMNPRSTUVXYZ0123456789/+=-_';
const WINDOW = 6; // letters scrambling at the front (they fade out towards the leading edge)
const SETTLE = 3; // letters just behind the front: already real, still dimmed — a soft hand-over
const glyph = (ch: string) => (/\s/.test(ch) ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0]);

function scramble(el: HTMLElement) {
  const text = el.textContent ?? '';
  if (!text.trim()) return el.classList.add('is-in');

  // resolved letters · dimmed letters · scrambling window · the rest.
  // The window and the rest hold the REAL letters (not painted); the random glyphs are an overlay
  // (::after reads data-g). So the layout is final from the first frame: nothing re-wraps.
  const done = document.createTextNode('');
  const span = (cls: string) => Object.assign(document.createElement('span'), { className: cls, ariaHidden: 'true' });
  const settle = span('m-scramble_settle');
  const front = span('m-scramble_front');
  const rest = span('m-scramble_rest');
  rest.textContent = text;
  el.setAttribute('aria-label', text.trim());
  el.replaceChildren(done, settle, front, rest);
  el.classList.add('is-run');

  const state = { p: 0, frame: 0 };
  gsap.fromTo(el, { autoAlpha: 0, y: '0.25em' }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out', clearProps: 'opacity,visibility,transform' });
  gsap.to(state, {
    p: 1,
    duration: gsap.utils.clamp(0.5, 1.2, text.length * 0.03),
    ease: 'power3.out', // brisk start, soft landing
    onUpdate() {
      const pos = Math.min(text.length, Math.floor(state.p * (text.length + SETTLE)));
      const end = Math.min(text.length, pos + WINDOW);
      const solid = Math.max(0, pos - SETTLE);
      const real = text.slice(pos, end);
      done.nodeValue = text.slice(0, solid);
      settle.textContent = text.slice(solid, pos);
      front.textContent = real;
      // new glyphs every third frame (~20 fps): a calm flicker rather than noise
      if (state.frame++ % 3 === 0) front.dataset.g = [...real].map(glyph).join('');
      rest.textContent = text.slice(end);
    },
    onComplete() {
      el.textContent = text; // back to the original single text node
      el.removeAttribute('aria-label');
      el.classList.remove('is-run');
      el.classList.add('is-in');
    },
  });
}

/* ---------- Per page ---------- */
const SCRAMBLE_SEL = '.text-style-display, .heading-style-h1, .heading-style-h2, .heading-style-h3, .text-style-label';
const FADE_SEL = '.text-style-body, .text-style-emph, blockquote, [data-reveal="clip"]';
const CLASS_SEL = '[data-reveal="rule"], svg[data-figure]'; // CSS-driven reveals: we only add .is-in
const SKIP = 'button, .g_button, nav, .global_navbar, dialog, [data-no-reveal], summary *';
const START = 'top 92%';

onPage(() => {
  const root = document.documentElement;
  if (reduced) return root.classList.remove('m-pending');

  /* parallax (desktop only: scrubbed transforms on big photos are what phones choke on) */
  if (!lite) document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
    const box = el.parentElement ?? el;
    const speed = parseFloat(el.dataset.parallaxSpeed ?? '0.3');
    const range = () => speed * box.offsetHeight * 0.5;
    gsap.fromTo(el, { y: () => -range() }, { y: () => range(), ease: 'none', scrollTrigger: { trigger: box, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true } });
  });

  /* footer: one constant rate over the whole way it travels, small amplitude so its top stays readable */
  const footer = document.querySelector<HTMLElement>('[data-footer-reveal]');
  const footerInner = footer?.querySelector<HTMLElement>('[data-footer-reveal-inner]');
  if (footer && footerInner && !lite) {
    gsap.fromTo(
      footerInner,
      { y: () => Math.min(footer.offsetHeight, window.innerHeight) * -0.12 },
      { y: 0, ease: 'none', scrollTrigger: { trigger: footer, start: 'top bottom', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true } },
    );
  }

  /* reveals */
  const candidates = [...document.querySelectorAll<HTMLElement>(SCRAMBLE_SEL)].filter((el) => !el.closest(SKIP));
  // scramble only plain-text elements (a single text node); anything with markup inside just fades
  // phones: no per-frame text work — everything just fades
  const scrambled = lite ? [] : candidates.filter((el) => el.childNodes.length === 1 && el.firstChild!.nodeType === Node.TEXT_NODE && !el.closest('[data-reveal="clip"]'));
  const plain = new Set(scrambled);
  const fadeSel = `${FADE_SEL}, ${SCRAMBLE_SEL}`;
  // outermost matches only, so nested text doesn't fade twice
  const faded = [...document.querySelectorAll<HTMLElement>(fadeSel)].filter((el) => !plain.has(el) && !el.closest(SKIP) && !el.parentElement?.closest(fadeSel));
  const toggled = [...document.querySelectorAll<HTMLElement>(CLASS_SEL)];

  scrambled.forEach((el) => el.classList.add('m-scramble'));
  toggled.forEach((el) => el.classList.add(el.matches('svg') ? 'm-figure' : 'm-rule'));
  gsap.set(faded, { autoAlpha: 0, y: 12 });
  root.classList.remove('m-pending');

  // start once the loader / page transition is out of the way
  onReady(() => {
    ScrollTrigger.batch(faded, {
      start: START,
      once: true,
      onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.05, clearProps: 'opacity,visibility,transform' }),
    });
    scrambled.forEach((el) => ScrollTrigger.create({ trigger: el, start: START, once: true, onEnter: () => scramble(el) }));
    toggled.forEach((el) => ScrollTrigger.create({ trigger: el, start: START, once: true, onEnter: () => el.classList.add('is-in') }));
    // triggers above (footer, reveals) were created before / after pinned sections in no fixed order:
    // sort them by position so the pin spacing is counted for everything below it
    requestAnimationFrame(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });
  });
});

// leaving the page: drop its triggers and tweens
document.addEventListener('astro:before-swap', () => {
  ScrollTrigger.getAll().forEach((t) => t.kill());
});

// layout changes after load (fonts, images) move the trigger positions
document.fonts?.ready.then(() => ScrollTrigger.refresh());
