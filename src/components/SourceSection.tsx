import { ArrowUpRight, GitFork } from 'lucide-react';

const repositoryUrl = import.meta.env.VITE_REPOSITORY_URL ?? 'https://github.com/kavtuai/lattice-drift;

export function SourceSection() {
  return (
    <section className="source-section section-shell section-space" aria-labelledby="source-title">
      <div className="source-rule" data-rule />
      <div className="source-grid">
        <div>
          <p className="eyebrow" data-reveal>Open source / MIT</p>
          <h2 id="source-title" data-reveal>
            Take the system apart. Keep the pieces that fit.
          </h2>
        </div>

        <div className="source-copy" data-reveal>
          <p>
            The repository includes a production build, a small static server, responsive fallbacks and notes for replacing the copy, palette and repository link.
          </p>
          <a className="source-button" href={repositoryUrl} target="_blank" rel="noreferrer">
            <GitFork size={20} />
            Open repository
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
      <div className="source-decoration" data-drift="16" aria-hidden="true">────୨ৎ────</div>
    </section>
  );
}
