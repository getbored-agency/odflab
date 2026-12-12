/*
 * Smooth accordions.
 *   detailsAccordion(list) — a group of <details>: height animates on open / close, one item open at a time
 *                            (items get .is-closing while they collapse, so CSS can fade their content)
 *   animateHeights(els, mutate) — measure, change the DOM/classes in `mutate`, animate every element
 *                            from its old height to the new one
 * Nothing animates with prefers-reduced-motion.
 */
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
const DURATION = 380;
const running = new WeakMap<HTMLElement, Animation>();

function run(el: HTMLElement, from: number, to: number, done?: () => void) {
  running.get(el)?.cancel();
  if (reduced || from === to) return done?.();
  el.style.overflow = 'hidden';
  const a = el.animate({ height: [`${from}px`, `${to}px`] }, { duration: DURATION, easing: EASE });
  running.set(el, a);
  a.onfinish = () => {
    el.style.overflow = '';
    done?.();
  };
}

export function animateHeights(els: HTMLElement[], mutate: () => void, done?: (el: HTMLElement) => void) {
  const from = els.map((el) => el.offsetHeight); // read all…
  mutate(); // …write…
  const to = els.map((el) => el.offsetHeight); // …read again: one layout pass
  els.forEach((el, i) => run(el, from[i], to[i], () => done?.(el)));
}

export function detailsAccordion(list: HTMLElement) {
  const items = [...list.querySelectorAll<HTMLDetailsElement>('details')];
  if (reduced) return;
  // the native name="" group closes siblings instantly — we close them ourselves, animated
  items.forEach((d) => d.removeAttribute('name'));

  const set = (d: HTMLDetailsElement, open: boolean) => {
    running.get(d)?.cancel();
    const from = d.offsetHeight;
    d.open = open;
    const to = d.offsetHeight;
    if (!open) d.open = true; // keep the content rendered while it collapses
    d.classList.toggle('is-closing', !open);
    run(d, from, to, () => {
      d.open = open;
      d.classList.remove('is-closing');
    });
  };

  items.forEach((d) =>
    d.querySelector('summary')?.addEventListener('click', (e) => {
      e.preventDefault();
      const opening = !d.open || d.classList.contains('is-closing');
      if (opening) items.forEach((o) => o !== d && o.open && !o.classList.contains('is-closing') && set(o, false));
      set(d, opening);
    }),
  );
}
