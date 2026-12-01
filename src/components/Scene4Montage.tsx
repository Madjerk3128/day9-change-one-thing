import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { MONTAGE_MOMENTS } from '../data/storyData';
import { ChildSilhouette } from './ChildSilhouettes';

interface Scene4MontageProps {
  onComplete: () => void;
}

export const Scene4Montage: React.FC<Scene4MontageProps> = ({ onComplete }) => {
  const [index, setIndex] = useState(0);
  const current = MONTAGE_MOMENTS[index];
  const isLast = index === MONTAGE_MOMENTS.length - 1;

  const handleNext = () => {
    if (isLast) {
      onComplete();
    } else {
      setIndex((i) => i + 1);
    }
  };

  return (
    <section
      className={`film-scene scene-4 moment-${current.id}`}
      aria-label="Scene 4: The Childhood I Wish We Had"
    >
      <div className="montage-header">
        <span className="montage-eyebrow">{current.label}</span>
        <div className="montage-dots" role="tablist" aria-label="Childhood moments">
          {MONTAGE_MOMENTS.map((m, i) => (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={m.label}
              className={`m-dot ${i === index ? 'active' : i < index ? 'done' : ''}`}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </div>

      {/* Animated Moment Stage */}
      <div className={`montage-stage moment-stage-${current.id}`}>
        <div className="montage-sun-glow" aria-hidden="true" />
        <div className="montage-grass" aria-hidden="true" />

        {current.id === 'playing' && (
          <div className="moment-scene play-scene">
            <div className="play-runner runner-sister">
              <ChildSilhouette role="sister" pose="happy" scale={0.9} />
            </div>
            <div className="play-runner runner-brother">
              <ChildSilhouette role="brother" pose="walking" scale={1.02} />
            </div>
            <span className="laugh-mote lm-1" aria-hidden="true">✨</span>
            <span className="laugh-mote lm-2" aria-hidden="true">🌻</span>
            <span className="laugh-mote lm-3" aria-hidden="true">💛</span>
          </div>
        )}

        {current.id === 'fights' && (
          <div className="moment-scene fight-scene">
            <div className="fight-sister">
              <ChildSilhouette role="sister" pose="annoyed" flipX scale={0.92} />
              <span className="grumpy-puff" aria-hidden="true">💢</span>
            </div>
            <div className="fight-brother">
              <ChildSilhouette role="brother" pose="happy" flipX scale={1.04} />
              <span className="tease-spark" aria-hidden="true">😂</span>
            </div>
          </div>
        )}

        {current.id === 'peace' && (
          <div className="moment-scene peace-scene">
            <div className="peace-brother">
              <ChildSilhouette role="brother" pose="offering" scale={1.04} />
            </div>
            <div className="peace-sister">
              <ChildSilhouette role="sister" pose="happy" flipX scale={0.92} />
            </div>
            <span className="peace-heart" aria-hidden="true">🫂</span>
          </div>
        )}

        {current.id === 'swing' && (
          <div className="moment-scene swing-scene">
            <svg viewBox="0 0 320 220" className="swing-frame-svg" aria-hidden="true">
              <path d="M50 205 L110 28 L210 28 L270 205" stroke="#5c4033" strokeWidth="9" strokeLinecap="round" fill="none" />
              <line x1="95" y1="28" x2="225" y2="28" stroke="#4a3228" strokeWidth="10" strokeLinecap="round" />
            </svg>
            <div className="swinging-pair">
              <div className="swing-ropes-group">
                <span className="s-rope sr-l" />
                <span className="s-rope sr-r" />
                <div className="swing-seat-sister">
                  <ChildSilhouette role="sister" pose="happy" scale={0.78} />
                </div>
              </div>
            </div>
            <div className="pushing-brother">
              <ChildSilhouette role="brother" pose="offering" scale={0.98} />
            </div>
          </div>
        )}
      </div>

      <div className="montage-caption-box">
        <p className="montage-caption-text">{current.caption}</p>
        <button type="button" className="warm-next-btn" onClick={handleNext}>
          <span>{isLast ? 'Continue' : 'Next Moment'}</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </section>
  );
};
