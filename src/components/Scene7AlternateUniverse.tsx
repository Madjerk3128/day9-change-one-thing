import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ChildSilhouette } from './ChildSilhouettes';

interface Scene7AlternateUniverseProps {
  onComplete: () => void;
}

export const Scene7AlternateUniverse: React.FC<Scene7AlternateUniverseProps> = ({
  onComplete,
}) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const t1 = window.setTimeout(() => setStep(1), 2200);
    const t2 = window.setTimeout(() => setStep(2), 4200);
    const t3 = window.setTimeout(() => setStep(3), 6200);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, []);

  return (
    <section
      className={`film-scene scene-7 ${step >= 2 ? 'fade-to-message' : ''}`}
      aria-label="Scene 7: The Final Alternate Universe"
    >
      {/* Starry Moonlit Pathway & Glowing House */}
      <div className="alt-universe-stage" aria-hidden="true">
        <svg viewBox="0 0 800 420" className="alt-universe-svg">
          <defs>
            <radialGradient id="moonLight" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fffbeb" />
              <stop offset="100%" stopColor="#fde68a" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="glowPathGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fde68a" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#f9a8d4" stopOpacity="0.2" />
            </linearGradient>
          </defs>

          {/* Glowing Moon */}
          <circle cx="620" cy="84" r="68" fill="url(#moonLight)" opacity="0.55" />
          <circle cx="620" cy="84" r="28" fill="#fffbeb" />

          {/* Glowing Horizon House */}
          <g transform="translate(348, 178)">
            <rect x="14" y="28" width="76" height="46" rx="3" fill="#fef3c7" opacity="0.88" />
            <polygon points="4,30 52,2 100,30" fill="#f59e0b" opacity="0.82" />
            <rect x="43" y="46" width="18" height="28" rx="9" fill="#fbbf24" />
          </g>

          {/* Glowing Pathway */}
          <polygon
            points="382,252 418,252 570,420 230,420"
            fill="url(#glowPathGrad)"
            opacity="0.72"
          />
        </svg>

        {/* Two silhouettes walking hand-in-hand from behind towards the house */}
        <div className="alt-walking-pair">
          <div className="alt-pair-aura" />
          <ChildSilhouette role="brother" pose="walking" scale={0.95} />
          <ChildSilhouette role="sister" pose="walking" scale={0.82} />
        </div>

        {/* Glowing fireflies */}
        {[1, 2, 3, 4, 5, 6].map((f) => (
          <span key={f} className={`firefly ff-dot-${f}`} />
        ))}
      </div>

      {/* Final Alternate Universe Message */}
      <div className={`alt-message-overlay ${step >= 1 ? 'visible' : ''}`}>
        <p className="alt-soft-line">
          Maybe we didn&apos;t get the same beginning I imagined...
        </p>

        <p className={`alt-soft-line delay ${step >= 2 ? 'visible' : ''}`}>
          But I&apos;m happy that life gave me you.
        </p>

        <div className={`alt-highlight-block ${step >= 3 ? 'visible' : ''}`}>
          <h1 className="alt-highlight-title">
            IN ANOTHER BEGINNING,
            <br />
            YOU WOULD HAVE BEEN MY LITTLE SISTER FROM DAY ONE.
          </h1>
          <p className="alt-own-sub">MY OWN THANGACHI. ❤️</p>

          <button type="button" className="gold-glow-btn" onClick={onComplete}>
            <span>Continue ❤️</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
};
