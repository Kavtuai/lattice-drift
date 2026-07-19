import { useEffect, useRef } from 'react';
import { motionState } from '../lib/motionState';

export function CursorHalo() {
  const haloRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const halo = haloRef.current;
    if (!halo || window.matchMedia('(pointer: coarse)').matches) return;

    let frame = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;

    const render = () => {
      x += (motionState.pointerClientX - x) * 0.16;
      y += (motionState.pointerClientY - y) * 0.16;
      halo.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      halo.dataset.visible = String(motionState.pointerActive);
      frame = requestAnimationFrame(render);
    };

    frame = requestAnimationFrame(render);
    return () => cancelAnimationFrame(frame);
  }, []);

  return <div ref={haloRef} className="cursor-halo" aria-hidden="true" />;
}
