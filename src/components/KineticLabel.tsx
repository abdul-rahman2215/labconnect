import React, { useEffect, useState } from 'react';
import { useLabContext } from '../context/LabContext';

interface KineticLabelProps {
  text: string;
  className?: string;
}

const GLYPHS = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789-';

export function KineticLabel({ text, className = '' }: KineticLabelProps) {
  const { prefersReducedMotion, motionPaused } = useLabContext();
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (prefersReducedMotion || motionPaused) {
      setDisplay(text);
      return;
    }

    let frame = 0;
    const totalFrames = 10;
    let rafId = 0;

    const tick = () => {
      frame += 1;
      const progress = frame / totalFrames;
      const lockedCount = Math.floor(progress * text.length);
      const next = text
        .split('')
        .map((char, idx) => {
          if (char === ' ' || char === '-' || char === '.' || idx < lockedCount) {
            return char;
          }
          return GLYPHS[(frame + idx * 3) % GLYPHS.length];
        })
        .join('');

      setDisplay(next);
      if (frame < totalFrames) {
        rafId = window.setTimeout(tick, 24);
      } else {
        setDisplay(text);
      }
    };

    tick();
    return () => window.clearTimeout(rafId);
  }, [text, prefersReducedMotion, motionPaused]);

  return (
    <span className={`font-mono-tech tabular-nums ${className}`} aria-label={text}>
      {display}
    </span>
  );
}
