import React from 'react';

interface ChildSilhouetteProps {
  role: 'brother' | 'sister';
  pose?: 'standing' | 'walking' | 'annoyed' | 'offering' | 'happy' | 'backview';
  flipX?: boolean;
  scale?: number;
  className?: string;
}

/**
 * Simple, warm-lit animated child silhouette without realistic facial features.
 */
export const ChildSilhouette: React.FC<ChildSilhouetteProps> = ({
  role,
  pose = 'standing',
  flipX = false,
  scale = 1,
  className = '',
}) => {
  const fill = role === 'brother' ? '#2c1e38' : '#3d2247';
  const rim = role === 'brother' ? '#fcd34d' : '#f9a8d4';
  const isSister = role === 'sister';

  return (
    <svg
      viewBox="0 0 80 120"
      width={72 * scale}
      height={108 * scale}
      className={`child-silhouette ${className}`}
      style={{
        transform: flipX ? 'scaleX(-1)' : undefined,
      }}
      aria-hidden="true"
    >
      {/* Subtle warm golden/pink rim light */}
      <g stroke={rim} strokeOpacity="0.45" strokeWidth="1.2" fill={fill}>
        {/* Head */}
        <circle cx="40" cy="24" r={isSister ? 11.5 : 13} />
        {/* Sister ponytail / hair bow silhouette */}
        {isSister && (
          <>
            <path d="M29 22 C22 25, 21 34, 26 37 C29 34, 30 28, 30 24 Z" />
            <circle cx="29" cy="21" r="3" fill="#f472b6" stroke="none" />
          </>
        )}

        {/* Body */}
        {isSister ? (
          /* Cute flared A-line dress silhouette */
          <path d="M32 37 L48 37 L54 78 L26 78 Z" strokeLinejoin="round" />
        ) : (
          /* Boy shirt & shorts silhouette */
          <path d="M29 37 L51 37 L50 72 L30 72 Z" strokeLinejoin="round" />
        )}

        {/* Arms depending on pose */}
        {pose === 'annoyed' && (
          /* Folded arms */
          <path d="M28 45 Q40 54 52 45" fill="none" stroke={fill} strokeWidth="6" strokeLinecap="round" />
        )}

        {pose === 'offering' && (
          <>
            <path d="M30 43 L22 62" stroke={fill} strokeWidth="6" strokeLinecap="round" />
            <path d="M49 43 L68 48" stroke={fill} strokeWidth="6" strokeLinecap="round" />
            {/* Small glowing flower offered */}
            <circle cx="71" cy="46" r="4.5" fill="#f472b6" stroke="#fde68a" strokeWidth="1.2" />
          </>
        )}

        {pose === 'happy' && (
          <>
            <path d="M30 42 L19 32" stroke={fill} strokeWidth="5.5" strokeLinecap="round" />
            <path d="M50 42 L61 32" stroke={fill} strokeWidth="5.5" strokeLinecap="round" />
          </>
        )}

        {(pose === 'standing' || pose === 'walking' || pose === 'backview') && (
          <>
            <path
              d="M30 42 L22 65"
              stroke={fill}
              strokeWidth="6"
              strokeLinecap="round"
              className={pose === 'walking' ? 'sil-arm-left' : ''}
            />
            <path
              d="M50 42 L58 65"
              stroke={fill}
              strokeWidth="6"
              strokeLinecap="round"
              className={pose === 'walking' ? 'sil-arm-right' : ''}
            />
          </>
        )}

        {/* Legs */}
        <path
          d={isSister ? 'M34 78 L32 106' : 'M34 72 L32 106'}
          stroke={fill}
          strokeWidth="6.5"
          strokeLinecap="round"
          className={pose === 'walking' ? 'sil-leg-left' : ''}
        />
        <path
          d={isSister ? 'M46 78 L48 106' : 'M46 72 L48 106'}
          stroke={fill}
          strokeWidth="6.5"
          strokeLinecap="round"
          className={pose === 'walking' ? 'sil-leg-right' : ''}
        />
      </g>
    </svg>
  );
};
