/**
 * @jest-environment node
 */
import { localizeUnits, recommendationOf, type RecommendInput } from '../recommend.ts';

function input(overrides: Partial<RecommendInput> = {}): RecommendInput {
  return {
    kind: 'strength',
    category: 'strength',
    force: 'push',
    mechanic: 'isolation',
    ...overrides,
  };
}

describe('recommendationOf', () => {
  it('mobility: 2–3 × 30–60 s, nghỉ 30 s', () => {
    expect(recommendationOf(input({ kind: 'mobility', category: 'stretching' }))).toEqual({
      text: { en: '2–3 × 30–60 s', vi: '2–3 × 30–60 giây' },
      rest: { en: '30 s', vi: '30 giây' },
      reps: { en: '45 s', vi: '45 giây' },
      restSec: 30,
    });
  });

  it('cardio: 10–30 min, nghỉ "—"', () => {
    expect(recommendationOf(input({ kind: 'cardio', category: 'cardio' }))).toEqual({
      text: { en: '10–30 min', vi: '10–30 phút' },
      rest: { en: '—', vi: '—' },
      reps: { en: '10 min', vi: '10 phút' },
      restSec: 60,
    });
  });

  it.each(['powerlifting', 'olympic weightlifting', 'strongman'] as const)(
    '%s: 5 × 3–5, nghỉ 3 phút',
    (category) => {
      const r = recommendationOf(input({ category }));
      expect(r.text.en).toBe('5 × 3–5');
      expect(r.rest).toEqual({ en: '3 min', vi: '3 phút' });
      expect(r.restSec).toBe(180);
      expect(r.reps.en).toBe('3–5');
    },
  );

  it('plyometrics: 4 × 5–8, nghỉ 90 s', () => {
    const r = recommendationOf(input({ category: 'plyometrics', mechanic: 'compound' }));
    expect([r.text.en, r.rest.en, r.restSec, r.reps.en]).toEqual(['4 × 5–8', '90 s', 90, '6']);
  });

  it('giữ tĩnh: 3 × 30–60 s', () => {
    const r = recommendationOf(input({ force: 'static', mechanic: 'compound' }));
    expect([r.text.en, r.rest.en, r.restSec, r.reps.en]).toEqual([
      '3 × 30–60 s',
      '60 s',
      60,
      '30 s',
    ]);
  });

  it('compound: 4 × 6–10, nghỉ 2–3 phút', () => {
    const r = recommendationOf(input({ mechanic: 'compound' }));
    expect([r.text.en, r.rest.vi, r.restSec, r.reps.en]).toEqual([
      '4 × 6–10',
      '2–3 phút',
      150,
      '8–10',
    ]);
  });

  it('còn lại: 3 × 10–15, nghỉ 60–90 s', () => {
    const r = recommendationOf(input({ mechanic: null }));
    expect([r.text.en, r.rest.vi, r.restSec, r.reps.en]).toEqual([
      '3 × 10–15',
      '60–90 giây',
      75,
      '10–12',
    ]);
  });

  it('dùng giá trị viết tay khi có', () => {
    const r = recommendationOf(input({ mechanic: 'compound' }), {
      recommended: '3 × 8–12',
      rest: '2 min',
      restSec: 120,
      reps: '8–10',
    });
    expect(r).toEqual({
      text: { en: '3 × 8–12', vi: '3 × 8–12' },
      rest: { en: '2 min', vi: '2 phút' },
      reps: { en: '8–10', vi: '8–10' },
      restSec: 120,
    });
  });
});

describe('localizeUnits', () => {
  it.each([
    ['45 s', '45 giây'],
    ['10 min', '10 phút'],
    ['2 × 30 s / side', '2 × 30 giây / bên'],
    ['3 × 10 / leg', '3 × 10 / chân'],
    ['10 switches', '10 lần đổi'],
    ['3 × 8–12', '3 × 8–12'],
    ['sets', 'sets'],
  ])('%s → %s', (en, vi) => {
    expect(localizeUnits(en)).toBe(vi);
  });
});
