import { Platform, SelectedGame, ViewState } from '../types';
import dbbetLogo from '../assets/dbbet-logo.jpg.asset.json';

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
  dbbet: {
    id: 'dbbet',
    name: 'DBBET',
    mono: 'DB',
    downloadUrl: 'https://refpa96317.com/L?tag=d_5108633m_11213c_&site=5108633&ad=11213&r=registration',
    img: dbbetLogo.url,
    tagline: 'استقرار ممتاز · تغطية إقليمية',
    accuracy: '٩٦٪',
    latency: '18ms',
  },
};

export const getPlatform = (p: Platform): PlatformConfig =>
  PLATFORMS[p] ?? PLATFORMS.dbbet;

export const getPromoCode = (game: SelectedGame): string =>
  game === 'crash' ? 'B500' : 'BNS15';

export const getGameView = (game: SelectedGame): ViewState =>
  game === 'crash' ? 'crash_game' : 'apple_game';
