/*
 * Page transition (GSAP): a curtain.
 *
 *   1. click      two flat layers (accent, then dark with the logo) rise and cover the screen,
 *                 while the router fetches the next page;
 *   2. covered    the document is swapped behind the curtain; we wait until the new page is ready
 *                 to be looked at (fonts in, first-screen images decoded);
 *   3. ready      the layers leave upwards and the page reveals start (see onReady in page.ts).
 *
 * Only the curtain moves — two flat layers on the compositor — never a whole page, so it stays
 * smooth on any device. The curtain lives on <html>, outside <body>, so a swap never touches it.
 */
import gsap from 'gsap';
import { swapFunctions } from 'astro:transitions/client';
import { reduced, setBusy } from './page';

const IN = { duration: 0.65, ease: 'power3.inOut' };
const OUT = { duration: 0.8, ease: 'power3.inOut' };
const STAGGER = 0.12; // second layer follows the first
const MAX_WAIT = 1500; // a slow image never holds the navigation hostage

/* ---------- Curtain ---------- */
const curtain = document.createElement('div');
curtain.className = 'global_curtain';
curtain.setAttribute('aria-hidden', 'true');
const accent = Object.assign(document.createElement('div'), { className: 'global_curtain_accent' });
const panel = Object.assign(document.createElement('div'), { className: 'global_curtain_panel' });
const logo = document.querySelector('.global_navbar_logo svg')?.cloneNode(true);
if (logo) panel.append(logo);
curtain.append(accent, panel);
if (!reduced) document.documentElement.append(curtain);
gsap.set([accent, panel], { yPercent: 100 });

let covering: Promise<unknown> | null = null;

function cover() {
  curtain.classList.add('is-active');
  return gsap
    .timeline({ defaults: IN })
    .fromTo(accent, { yPercent: 100 }, { yPercent: 0 }, 0)
    .fromTo(panel, { yPercent: 100 }, { yPercent: 0 }, STAGGER)
    .then();
}

function uncover() {
  return gsap
    .timeline({ defaults: OUT, onComplete: () => curtain.classList.remove('is-active') })
    .to(panel, { yPercent: -100 }, 0)
    .to(accent, { yPercent: -100 }, STAGGER);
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
