import { useLayoutEffect, type PropsWithChildren } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function PageMotion({ children }: PropsWithChildren) {
  useLayoutEffect(() => {
    const media = gsap.matchMedia();

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const revealItems = gsap.utils.toArray<HTMLElement>('[data-reveal]');
      const rules = gsap.utils.toArray<HTMLElement>('[data-rule]');
      const driftItems = gsap.utils.toArray<HTMLElement>('[data-drift]');

      revealItems.forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 48, rotateX: 5 },
          {
            autoAlpha: 1,
            y: 0,
            rotateX: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 86%',
              once: true,
            },
          },
        );
      });

      rules.forEach((element) => {
        gsap.fromTo(
          element,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: element,
              start: 'top 92%',
              end: 'top 58%',
              scrub: true,
            },
          },
        );
      });

      driftItems.forEach((element) => {
        const distance = Number(element.dataset.drift ?? 12);
        gsap.fromTo(
          element,
          { yPercent: -distance },
          {
            yPercent: distance,
            ease: 'none',
            scrollTrigger: {
              trigger: element.closest('section') ?? element,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.2,
            },
          },
        );
      });
    });

    ScrollTrigger.refresh();
    return () => media.revert();
  }, []);

  return children;
}
