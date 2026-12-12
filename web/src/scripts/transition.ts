/*
 * Page transition (GSAP): the new page slides in from the top and pushes the old one down,
 * the old page dims on its way out. The fixed header stays where it is.
 *
 * Astro's client router fetches the next page; we replace its default swap so the old <main> and
 * footer stay on screen as a "ghost" layer while GSAP moves both pages.
 */
import gsap from 'gsap';
import { swapFunctions } from 'astro:transitions/client';
import { lite, reduced, setBusy } from './page';

const DURATION = 0.9;
const EASE = 'power3.inOut';

let ghost: HTMLElement | null = null;
let stale: Element[] = [];

/* Head swap that keeps the old page's stylesheets alive until the ghost is gone. */
function swapHead(doc: Document) {
  const isStyle = (el: Element) => el.matches('link[rel="stylesheet"], style');
  const current = [...document.head.children];
  const incoming = [...doc.head.children];
  const same = (a: Element, b: Element) => a.isEqualNode(b);

  for (const el of current) {
    if (incoming.some((n) => same(n, el))) continue; // shared with the new page: keep
    if (isStyle(el)) stale.push(el); // old page only: drop after the animation
    else el.remove();
  }
  for (const el of incoming) {
    if (!current.some((c) => same(c, el))) document.head.append(el);
  }
}

document.addEventListener('astro:before-swap', (event) => {
  const e = event as Event & { newDocument: Document; swap: () => void };
  // from here until the transition has finished, page reveals wait (see onReady) — set before the
  // swap, so it does not depend on the order in which modules registered their after-swap listeners
  setBusy(true);
  e.swap = () => {
    const doc = e.newDocument;

    // 1. keep the old page on screen exactly where it is scrolled to
    if (!reduced && !lite) {
      const scrollY = window.scrollY;
      ghost = document.createElement('div');
      ghost.className = 'global_page-ghost';
      ghost.setAttribute('aria-hidden', 'true');
      const inner = document.createElement('div');
      inner.className = 'global_page-ghost_inner';
      inner.style.transform = `translate3d(0, ${-scrollY}px, 0)`;
      document.querySelectorAll('.main-wrapper, .global_footer').forEach((el) => inner.append(el));
      const shade = document.createElement('div');
      shade.className = 'global_page-ghost_shade';
      ghost.append(inner, shade);
    }

    // 2. swap the document (html classes such as Lenis' stay untouched; only lang changes)
    swapFunctions.deselectScripts(doc);
    document.documentElement.lang = doc.documentElement.lang;
    swapHead(doc);
    const restoreFocus = swapFunctions.saveFocus();
    swapFunctions.swapBodyElement(doc.body, document.body);
    restoreFocus();
    if (ghost) document.body.append(ghost);
  };
});

/*
 * The new page is shown only when it is ready to be looked at: fonts in, the images of its first
 * screen loaded and decoded. Until then the old page stays on screen (it is the ghost). Capped, so a
 * slow image never holds the navigation hostage.
 */
const MAX_WAIT = 1500;

function settled(page: Element[]) {
  const vh = window.innerHeight;
  const images = page
    .flatMap((el) => [...el.querySelectorAll('img')])
    .filter((img) => {
      const r = img.getBoundingClientRect();
      return r.width > 0 && r.bottom > 0 && r.top < vh * 1.25;
    });
  const decoded = images.map((img) => {
    img.loading = 'eager';
    return img.decode().catch(() => {});
  });
  const all = Promise.all([document.fonts?.ready, ...decoded]);
  const cap = new Promise((resolve) => setTimeout(resolve, MAX_WAIT));
  // two frames on top: style and layout of the new DOM are done before anything starts to move
  const frames = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  return Promise.race([all, cap]).then(frames);
}

document.addEventListener('astro:after-swap', () => {
  const cleanup = () => {
    ghost?.remove();
    ghost = null;
    stale.splice(0).forEach((el) => el.remove());
    // next frame: the page is back in its natural place (no transform), so scroll triggers measure correctly
    requestAnimationFrame(() => setBusy(false));
  };
  if (reduced) return cleanup();

  // the new page only — the old <main> and footer now live inside the ghost
  const page = [...document.querySelectorAll('.main-wrapper, .global_footer')].filter((el) => !ghost?.contains(el));

  // phones: a plain fade — no second full-page layer to composite
  if (!ghost) {
    gsap.set(page, { autoAlpha: 0 });
    settled(page).then(() => gsap.to(page, { autoAlpha: 1, duration: 0.35, ease: 'power2.out', clearProps: 'opacity,visibility', onComplete: cleanup }));
    return;
  }

  // desktop: the new page waits, laid out, under the ghost; then both move
  const current = ghost;
  settled(page).then(() => {
    gsap.set([page, current], { willChange: 'transform' });
    gsap
      .timeline({ defaults: { duration: DURATION, ease: EASE }, onComplete: cleanup })
      .fromTo(page, { y: () => -window.innerHeight }, { y: 0, clearProps: 'transform,willChange' }, 0)
      .to(current, { y: () => window.innerHeight }, 0)
      .to(current.querySelector('.global_page-ghost_shade'), { opacity: 0.6 }, 0);
  });
});
