import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AntiqueClock } from './AntiqueClock';

interface Scene2TimeTravelProps {
  onClockStopped: () => void;
  onComplete: () => void;
}

const YEAR_STEPS = [2026, 2024, 2021, 2018, 2014, 2010, 2006, 2002];

export const Scene2TimeTravel: React.FC<Scene2TimeTravelProps> = ({
  onClockStopped,
  onComplete,
}) => {
  const [captionIndex, setCaptionIndex] = useState(0);
  const [yearIndex, setYearIndex] = useState(0);
  const [clockStopped, setClockStopped] = useState(false);

  useEffect(() => {
    const yearInterval = window.setInterval(() => {
      setYearIndex((prev) => {
        if (prev >= YEAR_STEPS.length - 1) {
          window.clearInterval(yearInterval);
          return prev;
        }
        return prev + 1;
      });
    }, 620);

    const t1 = window.setTimeout(() => setCaptionIndex(1), 1700);
    const t2 = window.setTimeout(() => setCaptionIndex(2), 3400);
    const t3 = window.setTimeout(() => {
      setClockStopped(true);
      setCaptionIndex(3);
      onClockStopped();
    }, 5100);
    const t4 = window.setTimeout(() => {
      onComplete();
    }, 7600);

    return () => {
      window.clearInterval(yearInterval);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [onClockStopped, onComplete]);

  return (
    <section className="film-scene scene-2" aria-label="Scene 2: Turning Back Time">
      {/* Golden Time Tunnel */}
      <div className={`time-tunnel ${clockStopped ? 'tunnel-calm' : ''}`} aria-hidden="true">
        <div className="tunnel-ring tr-1" />
        <div className="tunnel-ring tr-2" />
        <div className="tunnel-ring tr-3" />
        <div className="tunnel-ring tr-4" />
        <div className="circular-particles">
          {Array.from({ length: 12 }, (_, i) => (
            <span
              key={i}
              className="cp-dot"
              style={{ '--cp-angle': `${i * 30}deg` } as React.CSSProperties}
            />
          ))}
        </div>
      </div>

      {/* Reverse-flying calendar pages */}
      {!clockStopped && (
        <div className="reverse-pages" aria-hidden="true">
          {[1, 2, 3, 4, 5, 6].map((p) => (
            <div key={p} className={`rev-page rp-${p}`} />
          ))}
        </div>
      )}

      <div className="timetravel-center">
        <div className="year-rewind-readout" aria-live="polite">
          {clockStopped ? 'A NEW BEGINNING' : YEAR_STEPS[yearIndex]}
        </div>

        <AntiqueClock
          mode={clockStopped ? 'stopped' : 'rewind'}
          glowing
          size={205}
        />

        <div className="timetravel-captions">
          {captionIndex === 0 && (
            <p key="c0" className="tt-caption">
              What if I could go back...
            </p>
          )}
          {captionIndex === 1 && (
            <p key="c1" className="tt-caption">
              What if I could change just one thing...
            </p>
          )}
          {captionIndex === 2 && (
            <p key="c2" className="tt-caption">
              What if I could give us a different beginning...
            </p>
          )}
          {captionIndex === 3 && (
            <h2 key="c3" className="tt-final-heading">
              LET&apos;S IMAGINE A DIFFERENT BEGINNING...
            </h2>
          )}
        </div>

        {clockStopped && (
          <button type="button" className="subtle-continue-btn" onClick={onComplete}>
            <span>Step Inside</span>
            <ArrowRight size={15} />
          </button>
        )}
      </div>
    </section>
  );
};
