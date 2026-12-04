import { describe, expect, it } from 'vitest';
import { calculateCompatibility, formatVND } from './compatibility';
import { FEATURED_TOURS } from '../data/tours';
import { HERITAGE_ITINERARIES } from '../data/itineraries';

describe('calculateCompatibility', () => {
  it('returns maximum score (99) when all four expectations match identically', () => {
    const prefs = {
      pace: 'vua-phai' as const,
      schedule: 'nghi-trua' as const,
      budget: 'vua-phai' as const,
      chatLevel: 'vua' as const,
    };
    expect(calculateCompatibility(prefs, prefs)).toBe(99);
  });

  it('returns lower score within bounds [55, 99] when expectations differ sharply', () => {
    const a = {
      pace: 'thong-tha' as const,
      schedule: 'nghi-trua' as const,
      budget: 'tiet-kiem' as const,
      chatLevel: 'it' as const,
    };
    const b = {
      pace: 'day-hoat-dong' as const,
      schedule: 'linh-hoat' as const,
      budget: 'thoai-mai' as const,
      chatLevel: 'nhieu' as const,
    };
    const score = calculateCompatibility(a, b);
    expect(score).toBeGreaterThanOrEqual(55);
    expect(score).toBeLessThan(70);
  });
});

describe('formatVND', () => {
  it('formats Vietnamese currency cleanly', () => {
    expect(formatVND(1800000)).toMatch(/1[.,]800[.,]000đ/);
  });
});

describe('PDF specification data integrity', () => {
  it('contains all 5 featured trips with required slugs', () => {
    const slugs = FEATURED_TOURS.map((t) => t.slug);
    expect(slugs).toEqual([
      'ta-xua',
      'ha-giang',
      'phu-quoc',
      'da-nang-hoi-an',
      'da-lat',
    ]);
  });

  it('contains 15 heritage itineraries across North (7), Central (4), South (4)', () => {
    expect(HERITAGE_ITINERARIES).toHaveLength(15);
    expect(
      HERITAGE_ITINERARIES.filter((i) => i.region === 'Miền Bắc'),
    ).toHaveLength(7);
    expect(
      HERITAGE_ITINERARIES.filter((i) => i.region === 'Miền Trung'),
    ).toHaveLength(4);
    expect(
      HERITAGE_ITINERARIES.filter((i) => i.region === 'Miền Nam'),
    ).toHaveLength(4);
  });
});
