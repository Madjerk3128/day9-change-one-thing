import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface SoundControllerProps {
  isMuted: boolean;
  hasStarted: boolean;
  onToggle: () => void;
}

export const SoundController: React.FC<SoundControllerProps> = ({
  isMuted,
  hasStarted,
  onToggle,
}) => {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isMuted ? 'Turn sound on' : 'Mute sound'}
      className="film-sound-pill"
    >
      {isMuted || !hasStarted ? (
        <>
          <VolumeX size={15} />
          <span>Sound: OFF</span>
        </>
      ) : (
        <>
          <Volume2 size={15} />
          <span>Sound: ON</span>
        </>
      )}
    </button>
  );
};
