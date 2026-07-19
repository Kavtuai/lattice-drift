import { ArrowUp, GitFork } from 'lucide-react';

const repositoryUrl = import.meta.env.VITE_REPOSITORY_URL ?? 'https://github.com/kavtuai/lattice-drift';

export function Footer() {
  return (
    <footer className="site-footer section-shell">
      <div className="footer-top">
        <a className="brand footer-brand" href="#top" aria-label="Back to the top">
          <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
          <span>Lattice Drift</span>
        </a>
        <p>A scroll-reactive geometry study for the open web.</p>
      </div>

      <div className="footer-bottom">
        <span>MIT licensed · {new Date().getFullYear()}</span>
        <a href={repositoryUrl} target="_blank" rel="noreferrer"><GitFork size={16} /> GitHub</a>
        <a href="#top">Back to top <ArrowUp size={16} /></a>
      </div>
    </footer>
  );
}
