import { ArrowDownRight, MoveDown } from 'lucide-react';

export function Hero() {
  return (
    <section id="top" className="hero section-shell" aria-labelledby="hero-title">
      <div className="hero-kicker" data-reveal>
        <span>Scroll study / 01</span>
        <span>React · WebGL · GSAP</span>
      </div>

      <div className="hero-copy">
        <h1 id="hero-title" className="hero-title">
          <span data-reveal>A page that</span>
          <span className="hero-title-indent" data-reveal>moves like it</span>
          <span className="hero-title-accent" data-reveal>has weight.</span>
        </h1>

        <p className="hero-summary" data-reveal>
          Lattice Drift turns wheel, touch and pointer input into depth, direction and measured momentum—without making the page difficult to read.
        </p>
      </div>

      <div className="hero-footer" data-reveal>
        <a className="text-link" href="#approach">
          Enter the study
          <ArrowDownRight size={19} />
        </a>
        <div className="wheel-note">
          <MoveDown size={18} />
          <span>Move slowly, then try a quick flick.</span>
        </div>
      </div>

      <div className="hero-orbit hero-orbit-a" data-drift="18" aria-hidden="true" />
      <div className="hero-orbit hero-orbit-b" data-drift="9" aria-hidden="true" />
    </section>
  );
}
