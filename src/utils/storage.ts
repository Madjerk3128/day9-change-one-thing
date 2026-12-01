import type { FilmScene, PersistedFilmState } from '../types';

const STORAGE_KEY = 'day9_different_beginning_v1';

const VALID_SCENES: FilmScene[] = [
  'scene1-question',
  'scene2-timetravel',
  'scene3-beginning',
  'scene4-montage',
  'scene5-reality',
  'scene6-letter',
  'scene7-universe',
  'scene8-completed',
];

const DEFAULT_STATE: PersistedFilmState = {
  lastScene: 'scene1-question',
  completed: false,
  keptForever: false,
};

export function loadFilmState(): PersistedFilmState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedFilmState>;
    const lastScene =
      typeof parsed.lastScene === 'string' &&
      (VALID_SCENES as string[]).includes(parsed.lastScene)
        ? (parsed.lastScene as FilmScene)
        : 'scene1-question';
    return {
      lastScene,
      completed: Boolean(parsed.completed),
      keptForever: Boolean(parsed.keptForever),
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function saveFilmState(state: PersistedFilmState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}
