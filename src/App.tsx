import { useCallback, useEffect, useState } from 'react';
import type { FilmScene, PersistedFilmState } from './types';
import { loadFilmState, saveFilmState } from './utils/storage';
import { soundEngine } from './utils/soundEngine';
import { CinematicBackdrop } from './components/CinematicBackdrop';
import { SoundController } from './components/SoundController';
import { Scene1Question } from './components/Scene1Question';
import { Scene2TimeTravel } from './components/Scene2TimeTravel';
import { Scene3Beginning } from './components/Scene3Beginning';
import { Scene4Montage } from './components/Scene4Montage';
import { Scene5Reality } from './components/Scene5Reality';
import { Scene6Letter } from './components/Scene6Letter';
import { Scene7AlternateUniverse } from './components/Scene7AlternateUniverse';
import { Scene8Completed } from './components/Scene8Completed';

export function App() {
  const [persisted, setPersisted] = useState<PersistedFilmState>(() => loadFilmState());
  const [scene, setScene] = useState<FilmScene>(() => {
    const saved = loadFilmState();
    return saved.completed ? 'scene8-completed' : 'scene1-question';
  });
  const [hasStartedAudio, setHasStartedAudio] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [burstTrigger, setBurstTrigger] = useState(0);

  useEffect(() => {
    saveFilmState(persisted);
  }, [persisted]);

  // Enable subtle clock ticking in Scene 1 & Scene 8 once audio has started
  useEffect(() => {
    if (!hasStartedAudio) return;
    const shouldTick = scene === 'scene1-question' || scene === 'scene8-completed';
    soundEngine.setClockTicking(shouldTick);
  }, [hasStartedAudio, scene]);

  const ensureAudio = useCallback(() => {
    if (!hasStartedAudio) {
      soundEngine.startAmbient();
      setHasStartedAudio(true);
    }
  }, [hasStartedAudio]);

  const handleToggleSound = () => {
    if (!hasStartedAudio) {
      soundEngine.setMuted(false);
      soundEngine.startAmbient();
      setHasStartedAudio(true);
      setIsMuted(false);
      return;
    }
    const next = !isMuted;
    soundEngine.setMuted(next);
    setIsMuted(next);
  };

  const goToScene = useCallback((next: FilmScene) => {
    setScene(next);
    setPersisted((prev) => ({
      ...prev,
      lastScene: next,
      completed: prev.completed || next === 'scene8-completed',
    }));
  }, []);

  const handleBeginRewind = () => {
    ensureAudio();
    soundEngine.setClockTicking(false);
    soundEngine.playRewindSweep();
  };

  const handleResume = () => {
    ensureAudio();
    soundEngine.playSceneChime();
    setScene(persisted.lastScene);
  };

  const handleKeepForever = () => {
    ensureAudio();
    soundEngine.playHeartBloom();
    setBurstTrigger((n) => n + 1);
    setPersisted({
      lastScene: 'scene8-completed',
      completed: true,
      keptForever: true,
    });
  };

  const handleReplay = () => {
    ensureAudio();
    soundEngine.playSceneChime();
    setPersisted({
      lastScene: 'scene1-question',
      completed: false,
      keptForever: false,
    });
    setScene('scene1-question');
  };

  const canResume =
    scene === 'scene1-question' &&
    persisted.lastScene !== 'scene1-question' &&
    !persisted.completed;

  return (
    <div className="film-shell">
      <CinematicBackdrop scene={scene} burstTrigger={burstTrigger} />

      <SoundController
        isMuted={isMuted}
        hasStarted={hasStartedAudio}
        onToggle={handleToggleSound}
      />

      <main className="film-main">
        {scene === 'scene1-question' && (
          <Scene1Question
            canResume={canResume}
            onResume={handleResume}
            onBeginRewind={handleBeginRewind}
            onComplete={() => goToScene('scene2-timetravel')}
          />
        )}

        {scene === 'scene2-timetravel' && (
          <Scene2TimeTravel
            onClockStopped={() => soundEngine.playSceneChime()}
            onComplete={() => goToScene('scene3-beginning')}
          />
        )}

        {scene === 'scene3-beginning' && (
          <Scene3Beginning
            onComplete={() => {
              soundEngine.playSceneChime();
              goToScene('scene4-montage');
            }}
          />
        )}

        {scene === 'scene4-montage' && (
          <Scene4Montage
            onComplete={() => {
              soundEngine.playSceneChime();
              goToScene('scene5-reality');
            }}
          />
        )}

        {scene === 'scene5-reality' && (
          <Scene5Reality
            onHighlightPeak={() => soundEngine.playHeartBloom()}
            onComplete={() => {
              soundEngine.playSceneChime();
              goToScene('scene6-letter');
            }}
          />
        )}

        {scene === 'scene6-letter' && (
          <Scene6Letter
            onOpenLetterSound={() => soundEngine.playSceneChime()}
            onComplete={() => {
              soundEngine.playSceneChime();
              goToScene('scene7-universe');
            }}
          />
        )}

        {scene === 'scene7-universe' && (
          <Scene7AlternateUniverse
            onComplete={() => {
              soundEngine.playSceneChime();
              goToScene('scene8-completed');
            }}
          />
        )}

        {scene === 'scene8-completed' && (
          <Scene8Completed
            initialKeptForever={persisted.keptForever}
            onKeepForever={handleKeepForever}
            onReplay={handleReplay}
          />
        )}
      </main>
    </div>
  );
}

export default App;
