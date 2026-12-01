import React, { useEffect, useState } from 'react';
import { Heart, Mail, RotateCcw, X } from 'lucide-react';
import { SPECIAL_DAY9_LETTER_PARAGRAPHS } from '../data/storyData';
import { AntiqueClock } from './AntiqueClock';

interface Scene8CompletedProps {
  initialKeptForever: boolean;
  onKeepForever: () => void;
  onReplay: () => void;
}

export const Scene8Completed: React.FC<Scene8CompletedProps> = ({
  initialKeptForever,
  onKeepForever,
  onReplay,
}) => {
  const [kept, setKept] = useState(initialKeptForever);
  const [showSpecialLetter, setShowSpecialLetter] = useState(false);
  const [visibleLines, setVisibleLines] = useState(0);

  const handleKeep = () => {
    setKept(true);
    onKeepForever();
  };

  useEffect(() => {
    if (!showSpecialLetter) {
      setVisibleLines(0);
      return;
    }
    setVisibleLines(1);
    const interval = window.setInterval(() => {
      setVisibleLines((prev) => {
        if (prev >= SPECIAL_DAY9_LETTER_PARAGRAPHS.length) {
          window.clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 320);
    return () => window.clearInterval(interval);
  }, [showSpecialLetter]);

  return (
    <section
      className={`film-scene scene-8 ${kept ? 'wish-kept' : ''}`}
      aria-label="Scene 8: Day 9 Completed"
    >
      {/* Floating small pink flowers */}
      <div className="final-flowers-drift" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((n) => (
          <svg
            key={n}
            viewBox="0 0 40 40"
            width="28"
            height="28"
            className={`final-pink-flower fpf-${n}`}
          >
            {[0, 72, 144, 216, 288].map((deg) => (
              <ellipse
                key={deg}
                cx="20"
                cy="10"
                rx="5"
                ry="8"
                fill="#f9a8d4"
                opacity="0.85"
                transform={`rotate(${deg} 20 20)`}
              />
            ))}
            <circle cx="20" cy="20" r="4.5" fill="#fde68a" />
          </svg>
        ))}
      </div>

      {/* Antique clock moving forward normally + glowing golden heart */}
      <div className="final-clock-heart-duo">
        <AntiqueClock mode="forward" glowing size={156} />

        <div className={`final-golden-heart ${kept ? 'expanded' : ''}`} aria-hidden="true">
          <svg viewBox="0 0 120 110" width="110" height="100">
            <defs>
              <radialGradient id="goldHeartGrad" cx="42%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#fff7d6" />
                <stop offset="55%" stopColor="#fbbf24" />
                <stop offset="100%" stopColor="#f43f5e" />
              </radialGradient>
            </defs>
            <path
              d="M60 100 C60 100, 10 68, 10 34 C10 16, 26 4, 42 10 C51 13, 57 20, 60 26 C63 20, 69 13, 78 10 C94 4, 110 16, 110 34 C110 68, 60 100, 60 100 Z"
              fill="url(#goldHeartGrad)"
            />
          </svg>
        </div>
      </div>

      <div className="completed-copy">
        <p className="completed-quote">Some wishes cannot change the past...</p>
        <p className="completed-quote">Some bonds don&apos;t need the same beginning.</p>

        <div className="completed-badge">DAY 9 – COMPLETED ❤️</div>

        {!kept ? (
          <button type="button" className="gold-glow-btn" onClick={handleKeep}>
            <Heart size={17} fill="currentColor" />
            <span>KEEP THIS WISH FOREVER 🫂</span>
          </button>
        ) : (
          <div className="kept-forever-reveal">
            <h1 className="kept-final-text">Love you ma, en kutty chellam. 💗</h1>
            <div className="final-action-row">
              <button
                type="button"
                className="gold-glow-btn"
                onClick={() => setShowSpecialLetter(true)}
              >
                <Mail size={17} />
                <span>OPEN SPECIAL DAY 9 LETTER 💌</span>
              </button>
              <button type="button" className="replay-film-btn" onClick={onReplay}>
                <RotateCcw size={15} />
                <span>Replay Experience</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Special Day 9 Letter Modal */}
      {showSpecialLetter && (
        <div
          className="special-letter-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Day 9 Special Letter"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowSpecialLetter(false);
          }}
        >
          <div className="unfolded-letter-sheet special-letter-sheet">
            <button
              type="button"
              className="special-close-btn"
              onClick={() => setShowSpecialLetter(false)}
              aria-label="Close special letter"
            >
              <X size={18} />
            </button>

            <div className="special-letter-header">
              <span className="special-letter-tag">DAY 9 SPECIAL LETTER 💌</span>
              <h2 className="special-letter-heading">For My Thangha Poovey 💗</h2>
            </div>

            <div className="letter-lines-scroll">
              {SPECIAL_DAY9_LETTER_PARAGRAPHS.map((item, idx) => (
                <p
                  key={idx}
                  className={`letter-reveal-line ${idx < visibleLines ? 'shown' : ''} ${
                    item.bold ? 'highlight-line special-bold-line' : ''
                  }`}
                >
                  {item.text.split('\n').map((line, lIdx) => (
                    <React.Fragment key={lIdx}>
                      {line}
                      {lIdx < item.text.split('\n').length - 1 && <br />}
                    </React.Fragment>
                  ))}
                </p>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
