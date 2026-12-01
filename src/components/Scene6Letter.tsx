import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { LETTER_PARAGRAPHS } from '../data/storyData';

interface Scene6LetterProps {
  onOpenLetterSound: () => void;
  onComplete: () => void;
}

type LetterPhase = 'sealed' | 'opening' | 'reading';

export const Scene6Letter: React.FC<Scene6LetterProps> = ({
  onOpenLetterSound,
  onComplete,
}) => {
  const [phase, setPhase] = useState<LetterPhase>('sealed');
  const [visibleCount, setVisibleCount] = useState(0);

  const handleOpen = () => {
    if (phase !== 'sealed') return;
    onOpenLetterSound();
    setPhase('opening');
    window.setTimeout(() => {
      setPhase('reading');
    }, 1050);
  };

  useEffect(() => {
    if (phase !== 'reading') return;
    setVisibleCount(1);
    const interval = window.setInterval(() => {
      setVisibleCount((prev) => {
        if (prev >= LETTER_PARAGRAPHS.length) {
          window.clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 480);

    return () => window.clearInterval(interval);
  }, [phase]);

  const allShown = visibleCount >= LETTER_PARAGRAPHS.length;

  return (
    <section
      className={`film-scene scene-6 ${phase === 'reading' ? 'zoomed-letter' : ''}`}
      aria-label="Scene 6: My One Little Wish"
    >
      {/* Decorative soft pink SVG flowers around letter */}
      <div className="letter-flowers-halo" aria-hidden="true">
        {[1, 2, 3, 4].map((n) => (
          <svg
            key={n}
            viewBox="0 0 44 44"
            width="36"
            height="36"
            className={`letter-pink-flower lpf-${n}`}
          >
            {[0, 72, 144, 216, 288].map((deg) => (
              <ellipse
                key={deg}
                cx="22"
                cy="11"
                rx="5.5"
                ry="8.5"
                fill="#fbcfe8"
                opacity="0.82"
                transform={`rotate(${deg} 22 22)`}
              />
            ))}
            <circle cx="22" cy="22" r="5" fill="#fde68a" />
          </svg>
        ))}
      </div>

      {phase !== 'reading' ? (
        <div className={`sealed-envelope-stage ${phase === 'opening' ? 'is-opening' : ''}`}>
          <p className="letter-prelude">One last thing I want to tell you...</p>

          <div
            className="cream-gold-envelope"
            onClick={handleOpen}
            role="button"
            tabIndex={0}
            aria-label="Open my letter"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleOpen();
              }
            }}
          >
            <div className="cg-flap" />
            <div className="cg-fold" />
            <div className="cg-seal">❤️</div>
            <div className="cg-paper-peek" />
          </div>

          <button
            type="button"
            className="gold-glow-btn"
            onClick={handleOpen}
            disabled={phase !== 'sealed'}
          >
            <span>OPEN MY LETTER 💌</span>
          </button>
        </div>
      ) : (
        <div className="unfolded-letter-sheet">
          <div className="letter-gold-border" aria-hidden="true" />
          <div className="letter-lines-scroll">
            {LETTER_PARAGRAPHS.map((para, idx) => (
              <p
                key={idx}
                className={`letter-reveal-line ${idx < visibleCount ? 'shown' : ''} ${
                  idx === 11 ? 'highlight-line' : ''
                }`}
              >
                {para.split('\n').map((line, lIdx) => (
                  <React.Fragment key={lIdx}>
                    {line}
                    {lIdx < para.split('\n').length - 1 && <br />}
                  </React.Fragment>
                ))}
              </p>
            ))}
          </div>

          <div className={`letter-footer-action ${allShown ? 'visible' : ''}`}>
            <button type="button" className="gold-glow-btn" onClick={onComplete}>
              <span>Continue</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
