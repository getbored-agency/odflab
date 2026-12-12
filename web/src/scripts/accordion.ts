/*
 * Smooth accordions (GSAP).
 *   detailsAccordion(list)        a group of <details>: one open at a time, height animates;
 *                                 an item carries .is-closing while it collapses (CSS fades its content)
 *   tweenHeight(el, from, to, done?)   animate the height of `el` between two measured values
 */
import gsap from 'gsap';
import { reduced } from './page';

export function tweenHeight(el: HTMLElement, from: number, to: number, done?: () => void) {
  gsap.killTweensOf(el);
  if (reduced || from === to) {
    gsap.set(el, { clearProps: 'height,overflow' });
    return done?.();
  }
  gsap.fromTo(el, { height: from, overflow: 'hidden' }, { height: to, duration: 0.4, ease: 'power3.out', clearProps: 'height,overflow', onComplete: done });
}

export function detailsAccordion(list: HTMLElement) {
  if (reduced) return;
  const items = [...list.querySelectorAll<HTMLDetailsElement>('details')];
  // the native name="" group closes siblings instantly — we close them ourselves, animated
  items.forEach((d) => d.removeAttribute('name'));

  const set = (d: HTMLDetailsElement, open: boolean) => {
    const from = d.offsetHeight; // mid-tween this is the current, partly open height
    gsap.killTweensOf(d);
    gsap.set(d, { clearProps: 'height' }); // measure the target without the running tween's inline height
    d.open = open;
    // measure the closed height, then keep the content rendered while it collapses
    const to = d.offsetHeight;
    if (!open) d.open = true;
    d.classList.toggle('is-closing', !open);
    tweenHeight(d, from, to, () => {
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
