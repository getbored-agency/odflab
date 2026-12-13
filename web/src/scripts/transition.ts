/*
 * Page transition (GSAP): a curtain of vertical strips.
 *
 *   1. click      the strips rise one after another, a little out of step, and cover the screen
 *                 while the router fetches the next page; the logo shows once it is closed;
 *   2. covered    the document is swapped behind the strips; we wait until the new page is ready
 *                 to be looked at (fonts in, first-screen images decoded);
 *   3. ready      the strips leave upwards, again unevenly, and the page reveals start.
 *
 * Only the strips move — flat layers on the compositor — never a whole page, so it stays smooth
 * on any device. The curtain lives on <html>, outside <body>, so a swap never touches it.
 */
import gsap from 'gsap';
import { swapFunctions } from 'astro:transitions/client';
import { reduced, setBusy } from './page';

const COUNT = window.matchMedia('(max-width: 767px)').matches ? 4 : 7;
const IN = { duration: 0.55, ease: 'power3.inOut' };
const OUT = { duration: 0.65, ease: 'power3.inOut' };
const SPREAD = 0.28; // how far apart the strips start — the uneven edge
const MAX_WAIT = 1500; // a slow image never holds the navigation hostage

/* ---------- Curtain ---------- */
const curtain = document.createElement('div');
curtain.className = 'global_curtain';
curtain.setAttribute('aria-hidden', 'true');
const strips = Array.from({ length: COUNT }, () => {
  const strip = document.createElement('div');
  strip.className = 'global_curtain_strip';
  curtain.append(strip);
  return strip;
});
const mark = Object.assign(document.createElement('div'), { className: 'global_curtain_logo' });
const logo = document.querySelector('.global_navbar_logo svg')?.cloneNode(true);
if (logo) mark.append(logo);
curtain.append(mark);
if (!reduced) document.documentElement.append(curtain);
gsap.set(strips, { yPercent: 101 });
gsap.set(mark, { autoAlpha: 0 });

/* a fresh, uneven order every time: start times spread over SPREAD, never two neighbours in sync */
const offsets = () => {
  const out = strips.map((_, i) => (i / (COUNT - 1)) * SPREAD * 0.5 + Math.random() * SPREAD * 0.5);
  return out;
};

let covering: Promise<unknown> | null = null;

function cover() {
  curtain.classList.add('is-active');
  const at = offsets();
  const tl = gsap.timeline({ defaults: IN });
  strips.forEach((s, i) => tl.fromTo(s, { yPercent: 101 }, { yPercent: 0 }, at[i]));
  tl.to(mark, { autoAlpha: 1, duration: 0.25, ease: 'power1.out' }, '>-0.1');
  return tl.then();
}

function uncover() {
  const at = offsets();
  const tl = gsap.timeline({ defaults: OUT, onComplete: () => curtain.classList.remove('is-active') });
  tl.to(mark, { autoAlpha: 0, duration: 0.2, ease: 'power1.in' }, 0);
  strips.forEach((s, i) => tl.to(s, { yPercent: -101 }, 0.1 + at[i]));
  return tl;
}

/* fonts + the images of the first screen, loaded and decoded */
function settled() {
  const vh = window.innerHeight;
  const images = [...document.querySelectorAll<HTMLImageElement>('.main-wrapper img')].filter((img) => {
    const r = img.getBoundingClientRect();
    return r.width > 0 && r.bottom > 0 && r.top < vh * 1.25;
  });
  const decoded = images.map((img) => {
    img.loading = 'eager';
    return img.decode().catch(() => {});
  });
  const cap = new Promise((resolve) => setTimeout(resolve, MAX_WAIT));
  // two frames on top: style and layout of the new DOM are done before the curtain moves
  const frames = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  return Promise.race([Promise.all([document.fonts?.ready, ...decoded]), cap]).then(frames);
}

/* 1. close the curtain while the next page is being fetched; the swap waits for both */
document.addEventListener('astro:before-preparation', (event) => {
  if (reduced) return;
  const e = event as Event & { loader: () => Promise<void> };
  const load = e.loader;
  covering = cover();
  e.loader = async () => {
    await Promise.all([load(), covering]);
  };
});

/* 2. swap behind the curtain (html classes such as Lenis' stay untouched; only lang changes) */
document.addEventListener('astro:before-swap', (event) => {
  const e = event as Event & { newDocument: Document; swap: () => void };
  // from here until the curtain opens, page reveals wait (see onReady)
  setBusy(true);
  e.swap = () => {
    const doc = e.newDocument;
    swapFunctions.deselectScripts(doc);
    document.documentElement.lang = doc.documentElement.lang;
    swapFunctions.swapHeadElements(doc);
    const restoreFocus = swapFunctions.saveFocus();
    swapFunctions.swapBodyElement(doc.body, document.body);
    restoreFocus();
  };
});

/* 3. open it once the new page is ready */
document.addEventListener('astro:after-swap', () => {
  if (!covering) return requestAnimationFrame(() => setBusy(false));
  covering = null;
  settled().then(() => {
    uncover();
    // texts and photos start to appear while the curtain is still leaving — one continuous move
    gsap.delayedCall(0.3, () => setBusy(false));
  });
});
