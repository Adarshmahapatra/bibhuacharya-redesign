import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let initialized = false;

export function initMotionSystem(): void {
  if (initialized) return;
  initialized = true;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealNodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
  const counterNodes = Array.from(document.querySelectorAll<HTMLElement>('[data-counter]'));

  if (prefersReducedMotion) {
    revealNodes.forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    counterNodes.forEach((el) => {
      const target = el.dataset.counterTarget;
      if (target) el.textContent = target;
    });
    return;
  }

  // Group staggered siblings by [data-reveal-group] and cap stagger <= 6 items (Part 1.3)
  const groups = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal-group]'));
  groups.forEach((group) => {
    const children = Array.from(group.querySelectorAll<HTMLElement>('[data-reveal]')).slice(0, 6);
    if (children.length === 0) return;

    gsap.fromTo(
      children,
      { opacity: 0, y: 18 },
      {
        opacity: 1,
        y: 0,
        duration: 0.52,
        stagger: 0.075,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: group,
          start: 'top 86%',
          once: true,
        },
      }
    );
  });

  // Standalone [data-reveal] items outside a [data-reveal-group]
  revealNodes
    .filter((el) => !el.closest('[data-reveal-group]'))
    .forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        }
      );
    });

  // Numeral counters ("counter" — numerals count up when scrolled into view)
  counterNodes.forEach((el) => {
    const rawTarget = el.dataset.counterTarget ?? el.textContent ?? '0';
    const numeric = Number.parseInt(rawTarget, 10);
    if (Number.isNaN(numeric)) return;
    const padLength = rawTarget.length;
    const state = { val: 0 };

    gsap.to(state, {
      val: numeric,
      duration: 0.58,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 90%',
        once: true,
      },
      onUpdate: () => {
        const rounded = Math.round(state.val);
        el.textContent = String(rounded).padStart(padLength, '0');
      },
    });
  });
}
