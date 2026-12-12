/*
 * Page lifecycle for the client router (pages are swapped without a reload, see scripts/transition.ts).
 *
 *   onPage(init)   run `init` now and again after every page swap. `init` gets an AbortSignal that
 *                  fires when the page is left — pass it to window / document listeners
 *                  ({ signal }) so they do not pile up from page to page.
 *   lite           true on phones / touch devices: only light animations run there.
 *   onReady(fn)    run `fn` when the new page is ready to animate: after the intro loader on the
 *                  first visit, after the page transition on every later one.
 */
export const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* phones / touch: keep the cheap fades, drop everything scroll-bound or per-frame (see motion.ts, transition.ts) */
export const lite = window.matchMedia('(pointer: coarse), (max-width: 767px)').matches;

export function onPage(init: (signal: AbortSignal) => void) {
  const run = () => {
    const controller = new AbortController();
    document.addEventListener('astro:before-swap', () => controller.abort(), { once: true });
    init(controller.signal);
  };
  run();
  document.addEventListener('astro:after-swap', run);
}

/* ready = no loader on screen and no transition running */
let busy = document.documentElement.classList.contains('is-loading');
const waiting: (() => void)[] = [];

export function setBusy(value: boolean) {
  busy = value;
  if (!busy) waiting.splice(0).forEach((fn) => fn());
}

export function onReady(fn: () => void) {
  if (busy) waiting.push(fn);
  else fn();
}

if (busy) document.addEventListener('odf:loaded', () => setTimeout(() => setBusy(false), 350), { once: true });
