/**
 * @jest-environment node
 */
import { breathingOf, mistakesOf, safetyOf, type GuidanceInput } from '../guidance.ts';

function input(overrides: Partial<GuidanceInput> = {}): GuidanceInput {
  return {
    name: 'Probe',
    kind: 'strength',
    category: 'strength',
    force: 'push',
    mechanic: 'compound',
    equipment: 'barbell',
    groups: ['Chest'],
    ...overrides,
  };
}

const firstEn = (i: GuidanceInput) => mistakesOf(i)[0]?.en;

describe('mistakesOf', () => {
  it('mỗi bài có 3 lỗi, đủ en và vi', () => {
    const list = mistakesOf(input());
    expect(list).toHaveLength(3);
    for (const m of list) {
      expect(m.en).toBeTruthy();
      expect(m.vi).toBeTruthy();
    }
  });

  it.each<[string, Partial<GuidanceInput>, string]>([
    ['mobility', { kind: 'mobility', force: 'static' }, 'Bouncing into the stretch'],
    ['cardio', { kind: 'cardio' }, 'Starting too fast and fading early'],
    ['giữ tĩnh', { force: 'static' }, 'Letting the hips sag or pike'],
    ['tên deadlift', { name: 'Romanian Deadlift', force: 'pull' }, 'Rounding the back'],
    [
      'đùi sau, kéo, compound',
      { groups: ['Hamstrings'], force: 'pull', mechanic: 'compound' },
      'Rounding the back',
    ],
    ['plyometrics', { category: 'plyometrics' }, 'Landing with stiff, locked knees'],
    ['thân dưới compound', { groups: ['Quadriceps'] }, 'Knees caving inward'],
    ['isolation', { mechanic: 'isolation' }, 'Swinging the weight with momentum'],
    ['kéo', { force: 'pull', mechanic: null }, 'Using body swing or momentum'],
    ['đẩy', { force: 'push', mechanic: null }, 'Flaring the elbows excessively'],
    ['còn lại', { force: null, mechanic: null }, 'Using momentum instead of control'],
  ])('nhánh %s', (_name, overrides, expected) => {
    expect(firstEn(input(overrides))).toBe(expected);
  });

  it('có bản tiếng Việt của FitTrack', () => {
    expect(mistakesOf(input({ kind: 'mobility' }))[0]?.vi).toBe('Nhún nảy khi kéo giãn');
  });
});

describe('safetyOf', () => {
  it.each<[Partial<GuidanceInput>, string]>([
    [{ kind: 'mobility' }, 'Stretch to mild tension, never pain.'],
    [{ kind: 'cardio' }, 'Warm up for 5 minutes'],
    [{ equipment: 'barbell' }, 'Use collars'],
    [{ equipment: 'dumbbell' }, 'Control the dumbbells'],
    [{ equipment: 'machine' }, 'Adjust seat and pads'],
    [{ equipment: 'cable' }, 'Adjust seat and pads'],
    [{ equipment: 'kettlebells' }, 'Keep a firm grip'],
    [{ equipment: 'body only' }, 'Progress gradually'],
    [{ equipment: 'bands' }, 'Warm up first and use a load'],
    [{ equipment: null }, 'Warm up first and use a load'],
  ])('%j', (overrides, start) => {
    const s = safetyOf(input(overrides));
    expect(s.en.startsWith(start)).toBe(true);
    expect(s.vi).toBeTruthy();
  });
});

describe('breathingOf', () => {
  it('strength và mobility có cách thở, cardio thì không', () => {
    expect(breathingOf('strength')?.en).toBe(
      'Brace before each rep. Exhale through the hardest part of the lift, inhale on the easier phase.',
    );
    expect(breathingOf('mobility')?.vi).toBe(
      'Thở chậm và thả lỏng sâu hơn vào tư thế sau mỗi lần thở ra.',
    );
    expect(breathingOf('cardio')).toBeUndefined();
  });
});
