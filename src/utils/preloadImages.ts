import { PLATFORMS } from './platforms';

// Preload the same hosted image URLs used by the screens.
import dbbetLogo from '../assets/dbbet-logo.jpg.asset.json';
import logoApple from '../assets/logo-apple.png.asset.json';
import logoCrash from '../assets/logo-crash.png.asset.json';
import neonPromo from '../assets/neon-promo.png.asset.json';
import neonDeposit from '../assets/neon-deposit.png.asset.json';
import neonTelegram from '../assets/neon-telegram.png.asset.json';
import neonVerify from '../assets/neon-verify.png.asset.json';
import appleGood from '../assets/apple-good.png.asset.json';
import appleBad from '../assets/apple-bad.png.asset.json';

export const REMOTE_IMAGES: string[] = [appleGood.url, appleBad.url];

export const ALL_IMAGES: string[] = [...new Set([
  dbbetLogo.url,
  logoApple.url,
  logoCrash.url,
  neonPromo.url,
  neonDeposit.url,
  neonTelegram.url,
  neonVerify.url,
  ...REMOTE_IMAGES,
  ...Object.values(PLATFORMS).map((platform) => platform.img),
])];

// Keep strong references so the browser never evicts the decoded images.
const cache: HTMLImageElement[] = [];

const loadOne = (src: string) =>
  new Promise<void>((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.src = src;
    cache.push(img);
    if (img.complete) {
      resolve();
      return;
    }
    img.onload = () => resolve();
    img.onerror = () => resolve();
  });

let started: Promise<void> | null = null;

export const preloadAllImages = (): Promise<void> => {
  if (typeof window === 'undefined') return Promise.resolve();
  if (!started) {
    started = Promise.all(ALL_IMAGES.map(loadOne)).then(() => undefined);
  }
  return started;
};

export const getCachedImages = () => cache;
