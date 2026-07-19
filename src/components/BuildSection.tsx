import { Accessibility, Gauge, Layers3, MousePointer2 } from 'lucide-react';

const buildNotes = [
  {
    icon: MousePointer2,
    title: 'Input is sampled once',
    body: 'Scroll and pointer values live in a small mutable signal object. The WebGL loop reads it directly, so React does not re-render on every frame.',
  },
  {
    icon: Layers3,
    title: 'Geometry is instanced',
    body: 'The field uses one geometry and one material for dozens of shards. Their transforms change in place instead of mounting new objects while scrolling.',
  },
  {
    icon: Gauge,
    title: 'Density has a ceiling',
    body: 'Device pixel ratio is capped, antialiasing is disabled for the transparent canvas, and the scene can reduce its render cost under pressure.',
  },
  {
    icon: Accessibility,
    title: 'Motion can step aside',
    body: 'Reduced-motion preference removes smooth scrolling, pinned travel and heavy reveals while preserving every section and link.',
  },
];

export function BuildSection() {
  return (
    <section id="build" className="build-section section-shell section-space" aria-labelledby="build-title">
      <div className="section-index" data-reveal>
        <span>03</span>
        <span>Build notes</span>
      </div>

      <div className="build-heading">
        <h2 id="build-title" className="display-heading" data-reveal>
          Elaborate motion, ordinary maintenance.
        </h2>
        <p data-reveal>
          The structure stays familiar: React components for the document, GSAP for timelines, Lenis for measured wheel movement and a compact Three.js scene for depth.
        </p>
      </div>

      <div className="build-list">
        {buildNotes.map((note, index) => {
          const Icon = note.icon;
          return (
            <article className="build-note" key={note.title} data-reveal>
              <div className="build-note-number">0{index + 1}</div>
              <Icon size={24} strokeWidth={1.6} aria-hidden="true" />
              <h3>{note.title}</h3>
              <p>{note.body}</p>
            </article>
          );
        })}
      </div>

      <div className="build-marquee" aria-hidden="true">
        <span>React 19</span><i>✶</i><span>GSAP</span><i>✶</i><span>Lenis</span><i>✶</i><span>Three.js</span><i>✶</i><span>TypeScript</span>
      </div>
    </section>
  );
}
