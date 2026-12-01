export type FilmScene =
  | 'scene1-question'
  | 'scene2-timetravel'
  | 'scene3-beginning'
  | 'scene4-montage'
  | 'scene5-reality'
  | 'scene6-letter'
  | 'scene7-universe'
  | 'scene8-completed';

export interface MontageMoment {
  id: 'playing' | 'fights' | 'peace' | 'swing';
  label: string;
  caption: string;
}

export interface PersistedFilmState {
  lastScene: FilmScene;
  completed: boolean;
  keptForever: boolean;
}
