import { ArrowUpRight } from 'lucide-react';

const principles = [
  {
    number: '01',
    title: 'Direction has meaning',
    body: 'Downward motion opens the composition. Reversing direction gathers it again, so the page never feels detached from the gesture.',
  },
  {
    number: '02',
    title: 'Speed changes density',
    body: 'A gentle wheel movement keeps the field calm. Faster input tightens the orbit, adds displacement and briefly increases visual pressure.',
  },
  {
    number: '03',
    title: 'Content stays in charge',
    body: 'The scene sits behind the document, pointer events pass through it, and reduced-motion settings remove the heavy transitions.',
  },
];

export function ApproachSection() {
  return (
    <section id="approach" className="approach section-shell section-space" aria-labelledby="approach-title">
      <div className="section-index" data-reveal>
        <span>01</span>
        <span>Approach</span>
      </div>

      <div className="approach-lead">
        <p className="eyebrow" data-reveal>Not another stack of floating cards.</p>
        <h2 id="approach-title" className="display-heading" data-reveal>
          Movement belongs to the layout, not on top of it.
        </h2>
      </div>

      <div className="approach-grid">
        <p className="approach-note" data-reveal>
          The page uses one continuous visual field. Typography, rules and geometry share the same rhythm, which keeps the experience coherent from the first turn of the wheel to the footer.
        </p>

        <div className="principle-list">
          {principles.map((principle) => (
            <article className="principle" key={principle.number} data-reveal>
              <div className="principle-rule" data-rule />
              <div className="principle-heading">
                <span>{principle.number}</span>
                <h3>{principle.title}</h3>
                <ArrowUpRight size={19} aria-hidden="true" />
              </div>
              <p>{principle.body}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="approach-symbol" data-drift="20" aria-hidden="true">꩜</div>
    </section>
  );
}
