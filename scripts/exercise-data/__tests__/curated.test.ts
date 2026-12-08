/**
 * @jest-environment node
 */
import { localizedTextSchema, stepSchema } from '../../../src/lib/exercise-catalog/schema.ts';
import { CURATED } from '../curated.ts';

describe('CURATED', () => {
  const entries = Object.entries(CURATED);

  it('có 41 bài của FitTrack và 5 bài bổ sung bước; 29 bài có nội dung hướng dẫn', () => {
    expect(entries).toHaveLength(46);
    expect(entries.filter(([, o]) => o.description)).toHaveLength(29);
  });

  it('5 bài mà nguồn không có bước nào đều có bước viết tay song ngữ', () => {
    for (const id of [
      'Iron_Cross',
      'One-Arm_Kettlebell_Swings',
      'Push_Press',
      'Side_Bridge',
      'Side_Jackknife',
    ]) {
      expect({ id, steps: CURATED[id]?.steps?.length ?? 0 }).toEqual({ id, steps: 4 });
    }
    expect(CURATED.One_Arm_Kettlebell_Swings).toBeUndefined();
    expect(CURATED['One-Arm_Kettlebell_Swings']?.name).toBe('Kettlebell Swing (one arm)');
  });

  it('Leverage_Deadlift: nguồn thiếu bước kéo tạ lên nên có 4 bước viết bổ sung, gồm bước nâng', () => {
    const steps = CURATED.Leverage_Deadlift?.steps ?? [];
    expect(steps).toHaveLength(4);
    expect(steps[1]?.text.en).toMatch(/lift the handles/);
    expect(steps[1]?.text.vi).toMatch(/nâng tay cầm lên/);
  });

  it('bench press ghi đè tên, dụng cụ và bước có tiêu đề song ngữ', () => {
    const bench = CURATED['Barbell_Bench_Press_-_Medium_Grip'];
    expect(bench?.name).toBe('Barbell Bench Press');
    expect(bench?.equipmentLabel).toEqual({ en: 'Barbell, bench', vi: 'Thanh đòn, ghế' });
    expect(bench?.steps?.[0]).toEqual({
      title: { en: 'Set up', vi: 'Chuẩn bị' },
      text: {
        en: 'Lie with eyes under the bar, feet flat, shoulder blades pulled back and down.',
        vi: 'Nằm sao cho mắt ở ngay dưới thanh đòn, bàn chân đặt phẳng, kéo bả vai ra sau và xuống dưới.',
      },
    });
    expect(bench?.recommendation).toEqual({
      recommended: '4 × 6–10',
      rest: '2–3 min',
      restSec: 150,
      reps: '6–8',
    });
  });

  it('mọi văn bản viết tay đều có đủ en và vi', () => {
    for (const [, o] of entries) {
      for (const text of [o.equipmentLabel, o.description, o.safety, o.breathing]) {
        if (text) expect(localizedTextSchema.safeParse(text).success).toBe(true);
      }
      for (const step of o.steps ?? []) expect(stepSchema.safeParse(step).success).toBe(true);
      for (const m of o.mistakes ?? []) expect(localizedTextSchema.safeParse(m).success).toBe(true);
    }
  });

  it('bài có nội dung thì có đủ bước, lỗi thường gặp và an toàn', () => {
    for (const [, o] of entries.filter(([, x]) => x.description)) {
      expect(o.steps?.length).toBeGreaterThan(0);
      expect(o.mistakes?.length).toBeGreaterThan(0);
      expect(o.safety).toBeDefined();
    }
  });
});
