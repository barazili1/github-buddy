import { PLATFORMS } from './platforms';

// Preload the same hosted image URLs used by the screens.
import { melbetLogoImg as melbetLogo } from './images';
import { logoAppleImg as logoApple } from './images';
import { logoCrashImg as logoCrash } from './images';
import { neonPromoImg as neonPromo } from './images';
import { neonDepositImg as neonDeposit } from './images';
import { neonTelegramImg as neonTelegram } from './images';
import { neonVerifyImg as neonVerify } from './images';
import { appleGoodImg as appleGood } from './images';
import { appleBadImg as appleBad } from './images';

export const REMOTE_IMAGES: string[] = [appleGood.url, appleBad.url];

export const ALL_IMAGES: string[] = [...new Set([
  melbetLogo.url,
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
