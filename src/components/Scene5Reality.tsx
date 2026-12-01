import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface Scene5RealityProps {
  onHighlightPeak: () => void;
  onComplete: () => void;
}

export const Scene5Reality: React.FC<Scene5RealityProps> = ({
  onHighlightPeak,
  onComplete,
}) => {
  const [step, setStep] = useState(1);

  useEffect(() => {
    const t1 = window.setTimeout(() => setStep(2), 1800);
    const t2 = window.setTimeout(() => setStep(3), 4000);
    // Wait 2 seconds after "Nee Deepi-oda thangachiya irukkalaam..."
    const t3 = window.setTimeout(() => {
      setStep(4);
      onHighlightPeak();
    }, 6000);
    const t4 = window.setTimeout(() => setStep(5), 8800);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [onHighlightPeak]);

  return (
    <section className="film-scene scene-5" aria-label="Scene 5: The Reality">
      {/* Single glowing heart in the centre */}
      <div className={`reality-heart-bg ${step >= 4 ? 'peak-pulse' : ''}`} aria-hidden="true">
        <svg viewBox="0 0 160 148" width="220" height="204" className="reality-heart-svg">
          <defs>
            <radialGradient id="realityHeartGrad" cx="45%" cy="40%" r="65%">
              <stop offset="0%" stopColor="#fde68a" stopOpacity="0.85" />
              <stop offset="48%" stopColor="#fb7185" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#be123c" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path
            d="M80 136 C80 136, 14 96, 14 48 C14 22, 36 8, 56 16 C68 20, 76 29, 80 37 C84 29, 92 20, 104 16 C124 8, 146 22, 146 48 C146 96, 80 136, 80 136 Z"
            fill="url(#realityHeartGrad)"
          />
        </svg>
      </div>

      <div className="reality-dialogue">
        <p className="reality-line rl-1 visible">Aana enna panradhu ma...</p>

        <p className={`reality-line rl-2 ${step >= 2 ? 'visible' : ''}`}>
          Life namakku ellathayum namma nenacha madhiri kudukkuradhu illa.
        </p>

        <p className={`reality-deepi-line ${step >= 3 ? 'visible' : ''}`}>
          Nee Deepi-oda thangachiya irukkalaam...
        </p>

        <div className={`reality-own-reveal ${step >= 4 ? 'visible' : ''}`}>
          <p className="own-prefix">Aana en manasula nee en</p>
          <h1 className="own-thangachi-hero">
            <span className="word-own">OWN</span>{' '}
            <span className="word-thangachi">THANGACHI</span>{' '}
            <span className="word-dhaan">dhaan. 🥹❤️</span>
          </h1>
        </div>

        <div className={`reality-next-wrap ${step >= 5 ? 'visible' : ''}`}>
          <button type="button" className="gold-glow-btn" onClick={onComplete}>
            <span>Read My One Wish 💌</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
};
