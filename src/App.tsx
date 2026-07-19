import { lazy, Suspense } from 'react';
import { ApproachSection } from './components/ApproachSection';
import { BuildSection } from './components/BuildSection';
import { ChapterRail } from './components/ChapterRail';
import { CursorHalo } from './components/CursorHalo';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navigation } from './components/Navigation';
import { PageMotion } from './components/PageMotion';
import { SmoothScroll } from './components/SmoothScroll';
import { SourceSection } from './components/SourceSection';

const SceneCanvas = lazy(() =>
  import('./components/SceneCanvas').then((module) => ({ default: module.SceneCanvas })),
);

export default function App() {
  return (
    <SmoothScroll>
      <PageMotion>
        <div className="app-shell">
          <a className="skip-link" href="#approach">Skip to content</a>
          <Suspense fallback={null}>
            <SceneCanvas />
          </Suspense>
          <CursorHalo />
          <Navigation />
          <div className="scroll-progress" aria-hidden="true"><span /></div>

          <main>
            <Hero />
            <ApproachSection />
            <ChapterRail />
            <BuildSection />
            <SourceSection />
          </main>

          <Footer />
        </div>
      </PageMotion>
    </SmoothScroll>
  );
}
