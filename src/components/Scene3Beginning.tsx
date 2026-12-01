import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ChildSilhouette } from './ChildSilhouettes';

interface Scene3BeginningProps {
  onComplete: () => void;
}

type BeginningBeat = 'enter-sister' | 'brother-walks' | 'hold-hands' | 'walk-home';

export const Scene3Beginning: React.FC<Scene3BeginningProps> = ({ onComplete }) => {
  const [beat, setBeat] = useState<BeginningBeat>('enter-sister');
  const [showFinalLine, setShowFinalLine] = useState(false);

  useEffect(() => {
    const t1 = window.setTimeout(() => setBeat('brother-walks'), 1600);
    const t2 = window.setTimeout(() => setBeat('hold-hands'), 3300);
    const t3 = window.setTimeout(() => setBeat('walk-home'), 4800);
    const t4 = window.setTimeout(() => setShowFinalLine(true), 5600);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, []);

  return (
    <section
      className={`film-scene scene-3 ${beat === 'walk-home' ? 'sunlight-swell' : ''}`}
      aria-label="Scene 3: A Different Beginning"
    >
      <div className="beginning-top-copy">
        <p className="warm-caption-sm">Imagine pannipaaru ma...</p>
        <h2 className="warm-headline">
          Nee en veetla enakku thangachiya porandhirundha...
        </h2>
      </div>

      {/* Warm Imaginary House & Garden Landscape */}
      <div className="garden-stage">
        <svg viewBox="0 0 800 380" className="garden-scenery-svg" aria-hidden="true">
          <defs>
            <linearGradient id="warmSkyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fde68a" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#fbcfe8" stopOpacity="0.15" />
            </linearGradient>
            <radialGradient id="sunHalo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff7d6" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Sun & Flying Birds */}
          <circle cx="150" cy="76" r="68" fill="url(#sunHalo)" />
          <circle cx="150" cy="76" r="24" fill="#fffbeb" opacity="0.9" />
          <path d="M260 66 Q268 58 276 66 Q284 58 292 66" stroke="#7c4a58" strokeWidth="2" fill="none" className="sky-bird b1" />
          <path d="M310 50 Q316 44 322 50 Q328 44 334 50" stroke="#7c4a58" strokeWidth="1.8" fill="none" className="sky-bird b2" />

          {/* Rolling Garden Hill */}
          <path d="M0 295 Q220 255 460 285 T800 280 L800 380 L0 380 Z" fill="#6b8f71" opacity="0.48" />
          <path d="M0 315 Q280 288 540 310 T800 305 L800 380 L0 380 Z" fill="#4f7356" opacity="0.65" />

          {/* Cozy Story House */}
          <g transform="translate(505, 130)">
            <rect x="20" y="70" width="180" height="115" rx="6" fill="#fff7ed" stroke="#d97706" strokeOpacity="0.35" strokeWidth="2" />
            <polygon points="8,75 110,12 212,75" fill="#d97757" />
            {/* Warm glowing front door */}
            <rect x="90" y="114" width="40" height="71" rx="20" fill="#fde68a" stroke="#92400e" strokeWidth="2" />
            <circle cx="122" cy="152" r="2.6" fill="#92400e" />
            {/* Windows */}
            <rect x="40" y="102" width="32" height="32" rx="4" fill="#fef3c7" stroke="#b45309" strokeWidth="1.6" />
            <rect x="148" y="102" width="32" height="32" rx="4" fill="#fef3c7" stroke="#b45309" strokeWidth="1.6" />
          </g>

          {/* Tree & Garden Swing on left */}
          <g transform="translate(65, 90)">
            <path d="M72 225 C70 170, 74 130, 82 95" stroke="#5c4033" strokeWidth="14" strokeLinecap="round" fill="none" />
            <path d="M78 135 Q125 118 158 132" stroke="#5c4033" strokeWidth="7" strokeLinecap="round" fill="none" />
            <circle cx="72" cy="84" r="52" fill="#5e8c61" opacity="0.88" />
            <circle cx="118" cy="96" r="40" fill="#6fa372" opacity="0.85" />
            <circle cx="38" cy="100" r="36" fill="#527d55" opacity="0.85" />
            {/* Empty garden swing gently swaying */}
            <g className="empty-swing-sway">
              <line x1="126" y1="128" x2="126" y2="205" stroke="#92400e" strokeWidth="1.8" />
              <line x1="150" y1="128" x2="150" y2="205" stroke="#92400e" strokeWidth="1.8" />
              <rect x="120" y="203" width="36" height="5" rx="2" fill="#78350f" />
            </g>
          </g>

          {/* Swaying Garden Flowers */}
          {[190, 230, 290, 360, 440, 730].map((fx, i) => (
            <g key={fx} transform={`translate(${fx}, ${314 + (i % 2) * 8})`}>
              <line x1="0" y1="0" x2="0" y2="18" stroke="#3f6212" strokeWidth="2" />
              <circle cx="0" cy="0" r="5" fill={i % 2 === 0 ? '#f472b6' : '#fbbf24'} />
            </g>
          ))}
        </svg>

        {/* Animated Child Silhouettes */}
        <div className={`beginning-characters beat-${beat}`}>
          <div className="char-sister">
            <ChildSilhouette
              role="sister"
              pose={beat === 'enter-sister' || beat === 'walk-home' ? 'walking' : 'standing'}
              scale={0.84}
            />
          </div>
          <div className="char-brother">
            <ChildSilhouette
              role="brother"
              pose={beat === 'brother-walks' || beat === 'walk-home' ? 'walking' : 'standing'}
              flipX={beat === 'brother-walks'}
              scale={0.96}
            />
          </div>
          {(beat === 'hold-hands' || beat === 'walk-home') && (
            <span className="holding-hands-sparkle" aria-hidden="true">
              ✨
            </span>
          )}
        </div>
      </div>

      <div className={`beginning-bottom-copy ${showFinalLine ? 'visible' : ''}`}>
        <p className="warm-emotional-line">
          Unakku birth-lendhe naan Annan-ah irundhiruppen la ma... 🥹
        </p>
        <button type="button" className="warm-next-btn" onClick={onComplete}>
          <span>See Our Childhood Moments</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </section>
  );
};
