import { describe, expect, it } from 'vitest';
import { getGameView, getPromoCode } from '../utils/platforms';

describe('Selected game rules', () => {
  it('uses EGY404 for the airplane game', () => {
    expect(getPromoCode('crash')).toBe('EGY404');
  });
  it('uses EGY404 for the apple game', () => {
    expect(getPromoCode('apple')).toBe('EGY404');
  });
  it('opens the airplane game directly', () => {
    expect(getGameView('crash')).toBe('crash_game');
  });
  it('opens the apple game directly', () => {
    expect(getGameView('apple')).toBe('apple_game');
  });
});
