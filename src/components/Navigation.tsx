import { GitFork, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const repositoryUrl = import.meta.env.VITE_REPOSITORY_URL ?? 'https://github.com/kavtuai/lattice-drift';

export function Navigation() {
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Lattice Drift home" onClick={close}>
        <span className="brand-mark" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>Lattice Drift</span>
      </a>

      <button
        className="menu-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="site-navigation"
        aria-label={open ? 'Close navigation' : 'Open navigation'}
        onClick={() => setOpen((current) => !current)}
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      <nav id="site-navigation" className="site-nav" data-open={open} aria-label="Primary navigation">
        <a href="#approach" onClick={close}>Approach</a>
        <a href="#chapters" onClick={close}>Chapters</a>
        <a href="#build" onClick={close}>Build</a>
        <a className="repository-link" href={repositoryUrl} target="_blank" rel="noreferrer">
          <GitFork size={17} />
          Repository
        </a>
      </nav>
    </header>
  );
}
