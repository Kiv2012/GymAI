/**
 * @jest-environment node
 */
import { exerciseSchema } from '../../../src/lib/exercise-catalog/schema.ts';
import { EXTRA_EXERCISES } from '../extras.ts';

describe('EXTRA_EXERCISES', () => {
  const cardio = EXTRA_EXERCISES.filter((e) => e.id.startsWith('cardio:'));
  const mobility = EXTRA_EXERCISES.filter((e) => e.id.startsWith('ft-'));

  it('có 10 hoạt động cardio và 3 bài mobility riêng, không có gì khác', () => {
    expect(cardio).toHaveLength(10);
    expect(mobility).toHaveLength(3);
    expect(EXTRA_EXERCISES).toHaveLength(13);
  });

  it('mọi bài đều qua schema', () => {
    for (const e of EXTRA_EXERCISES) {
      const result = exerciseSchema.safeParse(e);
      expect({ id: e.id, ok: result.success }).toEqual({ id: e.id, ok: true });
    }
  });

  it('cardio có tên tiếng Việt, mobility riêng thì không', () => {
    expect(cardio.find((e) => e.id === 'cardio:run')).toMatchObject({
      name: 'Running',
      nameVi: 'Chạy bộ',
      kind: 'cardio',
      groups: ['Full Body'],
      primaryMuscles: ['cardiovascular system'],
    });
    for (const e of cardio) expect(e.nameVi).toBeTruthy();
    for (const e of mobility) expect(e.nameVi).toBeUndefined();
  });

  it('cardio không có cách thở; mobility riêng có cách thở và đổi đơn vị sang tiếng Việt', () => {
    for (const e of cardio) expect(e.breathing).toBeUndefined();
    const couch = mobility.find((e) => e.id === 'ft-couch-stretch');
    expect(couch?.breathing).toBeDefined();
    expect(couch?.recommendation.text).toEqual({
      en: '2 × 60 s / side',
      vi: '2 × 60 giây / bên',
    });
  });
});
