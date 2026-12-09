
export type ViewState = 'splash' | 'settings' | 'apple_game' | 'crash_game' | 'info';

export type SelectedGame = 'apple' | 'crash';

export type Platform = 'melbet';

export type Language = 'en' | 'ar';

export enum GameState {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  PREDICTED = 'PREDICTED'
}

export interface PredictionResult {
  path: number[];
  confidence: number;
  analysis: string;
  id: string;
  timestamp: number;
  gridData?: boolean[][];
}

export interface AccessKey {
  key: string;
  expiresAt: number;
}
