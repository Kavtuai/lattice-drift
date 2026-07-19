import { useLayoutEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const chapters = [
  {
    number: '01',
    name: 'Gather',
    tag: 'Velocity',
    body: 'Input speed is softened before it reaches the scene. The result keeps its energy without copying every rough step from the wheel.',
    symbol: '✶',
  },
  {
    number: '02',
    name: 'Fold',
    tag: 'Horizontal travel',
    body: 'Vertical scrolling carries the editorial rail sideways. The document remains native while the composition changes direction.',
    symbol: '⋆˚꩜｡',
  },
  {
    number: '03',
    name: 'Orbit',
    tag: 'Pointer depth',
    body: 'Pointer position shifts the camera and geometry at different rates. Small offsets create depth without turning the page into a game.',
    symbol: '✮⋆˙',
  },
  {
    number: '04',
    name: 'Release',
    tag: 'Reading first',
    body: 'Pinned motion ends cleanly and hands control back to the document. No trapped scroll, hidden wheel input or decorative dead end.',
    symbol: '୨ৎ',
  },
];

export function ChapterRail() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const media = gsap.matchMedia();
    media.add('(min-width: 801px) and (prefers-reduced-motion: no-preference)', () => {
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${distance() + window.innerHeight * 0.75}`,
          pin: true,
          scrub: 1.1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      return () => tween.kill();
    });

    return () => media.revert();
  }, []);

  return (
    <section id="chapters" ref={sectionRef} className="chapter-rail" aria-labelledby="chapters-title">
      <div className="rail-heading section-shell">
        <div className="section-index">
          <span>02</span>
          <span>Chapters</span>
        </div>
        <h2 id="chapters-title">One wheel. Four changes of character.</h2>
        <ArrowRight size={28} aria-hidden="true" />
      </div>

      <div ref={trackRef} className="rail-track">
        {chapters.map((chapter, index) => (
          <article className={`rail-panel rail-panel-${index + 1}`} key={chapter.name}>
            <div className="rail-panel-top">
              <span>{chapter.number}</span>
              <span>{chapter.tag}</span>
            </div>
            <div className="rail-symbol" aria-hidden="true">{chapter.symbol}</div>
            <div className="rail-panel-copy">
              <h3>{chapter.name}</h3>
              <p>{chapter.body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
