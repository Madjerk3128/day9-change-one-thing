import React, { useEffect, useState } from 'react';
import { RotateCw } from 'lucide-react';
import { AntiqueClock } from './AntiqueClock';

interface Scene1QuestionProps {
  canResume: boolean;
  onResume: () => void;
  onBeginRewind: () => void;
  onComplete: () => void;
}

export const Scene1Question: React.FC<Scene1QuestionProps> = ({
  canResume,
  onResume,
  onBeginRewind,
  onComplete,
}) => {
  const [revealStep, setRevealStep] = useState(1);
  const [rewinding, setRewinding] = useState(false);

  useEffect(() => {
    const t1 = window.setTimeout(() => setRevealStep(2), 1500);
    const t2 = window.setTimeout(() => setRevealStep(3), 3100);
    const t3 = window.setTimeout(() => setRevealStep(4), 4200);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, []);

  const handleKnowWish = () => {
    if (rewinding) return;
    setRewinding(true);
    onBeginRewind();
    window.setTimeout(() => {
      onComplete();
    }, 1750);
  };

  return (
    <section
      className={`film-scene scene-1 ${rewinding ? 'zoom-into-clock' : ''}`}
      aria-label="Scene 1: A Little Question"
    >
      {/* Floating antique calendar pages */}
      <div className={`floating-calendars ${rewinding ? 'fly-backward' : ''}`} aria-hidden="true">
        {['DAY 01', 'NOV', 'MAY', '1999', 'TIME'].map((label, idx) => (
          <div key={label} className={`calendar-leaf cl-${idx + 1}`}>
            <span className="cal-top-bar" />
            <span className="cal-text">{label}</span>
          </div>
        ))}
      </div>

      <div className="clock-centerpiece">
        <AntiqueClock
          mode={rewinding ? 'rewind' : 'forward'}
          glowing={rewinding}
          size={215}
        />
      </div>

      <div className={`scene1-dialogue ${rewinding ? 'fade-away' : ''}`}>
        <p className="dialogue-line line-1 visible">Neetra ma...</p>

        <p className={`dialogue-line line-2 ${revealStep >= 2 ? 'visible' : ''}`}>
          Unkitta oru vishayam sollanum...
        </p>

        <h1 className={`dialogue-question ${revealStep >= 3 ? 'visible' : ''}`}>
          Un life-la oru vishayatha change panna enakku oru chance kidaicha... naan enna
          change pannuven theriyuma?
        </h1>

        <div className={`scene1-actions ${revealStep >= 4 ? 'visible' : ''}`}>
          <button
            type="button"
            className="gold-glow-btn"
            onClick={handleKnowWish}
            disabled={rewinding}
          >
            <span>KNOW MY ONE WISH ❤️</span>
          </button>

          {canResume && (
            <button type="button" className="resume-pill-btn" onClick={onResume}>
              <RotateCw size={13} />
              <span>Continue from where you paused</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
