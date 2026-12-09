import { Platform, SelectedGame, ViewState } from '../types';
import { melbetLogoImg as melbetLogo } from './images';

export interface PlatformConfig {
  id: Platform;
  name: string;
  mono: string;
  downloadUrl: string;
  img: string;
  tagline: string;
  accuracy: string;
  latency: string;
}

export const PLATFORMS: Record<Platform, PlatformConfig> = {
  melbet: {
    id: 'melbet',
    name: 'MELBET',
    mono: 'DB',
    downloadUrl: 'https://refpa3665.com/L?tag=d_5298543m_66335c_&site=5298543&ad=66335',
    img: melbetLogo.url,
    tagline: 'استقرار ممتاز · تغطية إقليمية',
    accuracy: '٩٦٪',
    latency: '18ms',
  },
};

export const getPlatform = (p: Platform): PlatformConfig =>
  PLATFORMS[p] ?? PLATFORMS.melbet;

export const getPromoCode = (_game: SelectedGame): string =>
  'EGY404';

export const getGameView = (game: SelectedGame): ViewState =>
  game === 'crash' ? 'crash_game' : 'apple_game';
