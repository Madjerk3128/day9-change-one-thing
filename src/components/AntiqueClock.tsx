import React, { useEffect, useId, useState } from 'react';

interface AntiqueClockProps {
  mode: 'forward' | 'rewind' | 'stopped';
  glowing?: boolean;
  size?: number;
  className?: string;
}

export const AntiqueClock: React.FC<AntiqueClockProps> = ({
  mode,
  glowing = false,
  size = 240,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const [angles, setAngles] = useState(() => {
    const now = new Date();
    const sec = now.getSeconds() + now.getMilliseconds() / 1000;
    const min = now.getMinutes() + sec / 60;
    const hr = (now.getHours() % 12) + min / 60;
    return {
      sec: sec * 6,
      min: min * 6,
      hr: hr * 30,
    };
  });

  useEffect(() => {
    if (mode === 'stopped') return;
    let rafId = 0;
    let last = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      setAngles((prev) => {
        if (mode === 'forward') {
          return {
            sec: prev.sec + dt * 6,
            min: prev.min + dt * 0.1,
            hr: prev.hr + dt * (0.1 / 12),
          };
        }
        // Rewind mode: rapid counter-clockwise sweep
        return {
          sec: prev.sec - dt * 420,
          min: prev.min - dt * 150,
          hr: prev.hr - dt * 36,
        };
      });

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [mode]);

  return (
    <div
      className={`antique-clock-wrap ${glowing ? 'is-glowing' : ''} ${
        mode === 'rewind' ? 'is-rewinding' : ''
      } ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <div className="clock-back-halo" />
      <svg viewBox="0 0 240 240" width={size} height={size} className="antique-clock-svg">
        <defs>
          <linearGradient id={`goldBezel-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fff3c4" />
            <stop offset="35%" stopColor="#eab308" />
            <stop offset="70%" stopColor="#b45309" />
            <stop offset="100%" stopColor="#fde68a" />
          </linearGradient>
          <radialGradient id={`dialFace-${uid}`} cx="45%" cy="40%" r="65%">
            <stop offset="0%" stopColor="#fffaf0" />
            <stop offset="68%" stopColor="#f5e6c8" />
            <stop offset="100%" stopColor="#dcc192" />
          </radialGradient>
          <filter id={`clockGlow-${uid}`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Pocket watch crown & loop */}
        <circle cx="120" cy="14" r="9" fill="none" stroke={`url(#goldBezel-${uid})`} strokeWidth="4" />
        <rect x="112" y="19" width="16" height="11" rx="3" fill={`url(#goldBezel-${uid})`} />

        {/* Outer antique golden bezel */}
        <circle
          cx="120"
          cy="128"
          r="98"
          fill={`url(#goldBezel-${uid})`}
          filter={glowing ? `url(#clockGlow-${uid})` : undefined}
        />
        <circle cx="120" cy="128" r="89" fill="#3a230b" />
        <circle cx="120" cy="128" r="86" fill={`url(#dialFace-${uid})`} />

        {/* Inner ornate filigree ring */}
        <circle
          cx="120"
          cy="128"
          r="58"
          fill="none"
          stroke="rgba(161, 98, 7, 0.3)"
          strokeWidth="1.2"
          strokeDasharray="3 4"
        />

        {/* 12 Hour Markers */}
        {Array.from({ length: 12 }, (_, i) => (
          <g key={i} transform={`rotate(${i * 30} 120 128)`}>
            <line
              x1="120"
              y1="48"
              x2="120"
              y2={i % 3 === 0 ? '59' : '54'}
              stroke="#5c3510"
              strokeWidth={i % 3 === 0 ? '3.2' : '1.8'}
              strokeLinecap="round"
            />
          </g>
        ))}

        {/* 60 Subtle Minute Ticks */}
        {Array.from({ length: 60 }, (_, i) =>
          i % 5 !== 0 ? (
            <line
              key={i}
              x1="120"
              y1="46"
              x2="120"
              y2="49"
              stroke="rgba(92, 53, 16, 0.45)"
              strokeWidth="1"
              transform={`rotate(${i * 6} 120 128)`}
            />
          ) : null
        )}

        {/* Hour Hand */}
        <g transform={`rotate(${angles.hr} 120 128)`}>
          <path
            d="M117 132 L118 84 L120 77 L122 84 L123 132 Z"
            fill="#3a2007"
          />
        </g>

        {/* Minute Hand */}
        <g transform={`rotate(${angles.min} 120 128)`}>
          <path
            d="M118 134 L118.8 66 L120 57 L121.2 66 L122 134 Z"
            fill="#4d2b0a"
          />
        </g>

        {/* Sweeping Golden Second Hand */}
        <g transform={`rotate(${angles.sec} 120 128)`}>
          <line
            x1="120"
            y1="144"
            x2="120"
            y2="54"
            stroke="#b45309"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </g>

        {/* Center Cap */}
        <circle cx="120" cy="128" r="6" fill={`url(#goldBezel-${uid})`} stroke="#4d2b0a" strokeWidth="1.5" />
      </svg>
    </div>
  );
};
