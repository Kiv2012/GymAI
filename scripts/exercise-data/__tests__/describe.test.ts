/**
 * @jest-environment node
 */
import { describeExercise, joinList, type DescribeInput } from '../describe.ts';

function input(overrides: Partial<DescribeInput> = {}): DescribeInput {
  return {
    kind: 'strength',
    level: 'Beginner',
    mechanic: 'compound',
    equipment: 'Barbell',
    primaryMuscles: ['chest'],
    secondaryMuscles: ['shoulders', 'triceps'],
    ...overrides,
  };
}

describe('joinList', () => {
  it('nối danh sách theo ngôn ngữ', () => {
    expect(joinList([], 'en')).toBe('');
    expect(joinList(['a'], 'en')).toBe('a');
    expect(joinList(['a', 'b'], 'en')).toBe('a and b');
    expect(joinList(['a', 'b', 'c'], 'vi')).toBe('a, b và c');
  });
});

describe('describeExercise', () => {
  it('strength có dụng cụ và cơ phụ', () => {
    expect(describeExercise(input())).toEqual({
      en: 'A beginner compound barbell exercise that targets the chest, with help from the shoulders and triceps.',
      vi: 'Bài tập đa khớp với thanh đòn mức cơ bản, tác động chính vào ngực với sự hỗ trợ của vai và tay sau.',
    });
  });

  it('strength: An cho intermediate/advanced, rút gọn tên cơ, bỏ "s" cuối dụng cụ', () => {
    const d = describeExercise(
      input({
        level: 'Intermediate',
        mechanic: 'isolation',
        equipment: 'Dumbbells',
        primaryMuscles: ['abdominals'],
        secondaryMuscles: ['quadriceps'],
      }),
    );
    expect(d.en).toBe(
      'An intermediate isolation dumbbell exercise that targets the abs, with help from the quads.',
    );
    expect(d.vi).toBe(
      'Bài tập đơn khớp với tạ đơn mức trung bình, tác động chính vào cơ bụng với sự hỗ trợ của đùi trước.',
    );
  });

  it('strength: bodyweight, không có cơ chế, dụng cụ Other/None không ghi', () => {
    expect(
      describeExercise(input({ mechanic: null, equipment: 'Bodyweight', secondaryMuscles: [] })).en,
    ).toBe('A beginner bodyweight exercise that targets the chest.');
    expect(
      describeExercise(input({ mechanic: null, equipment: 'Other', secondaryMuscles: [] })).en,
    ).toBe('A beginner exercise that targets the chest.');
    expect(
      describeExercise(input({ mechanic: null, equipment: 'None', secondaryMuscles: [] })).vi,
    ).toBe('Bài tập mức cơ bản, tác động chính vào ngực.');
  });

  it('chỉ lấy tối đa 3 cơ phụ không trùng cơ chính', () => {
    const d = describeExercise(
      input({
        mechanic: null,
        equipment: 'Other',
        primaryMuscles: ['quadriceps'],
        secondaryMuscles: ['quadriceps', 'glutes', 'hamstrings', 'calves', 'lower back'],
      }),
    );
    expect(d.en).toBe(
      'A beginner exercise that targets the quads, with help from the glutes, hamstrings and calves.',
    );
  });

  it('mobility', () => {
    expect(
      describeExercise(
        input({
          kind: 'mobility',
          level: 'Advanced',
          primaryMuscles: ['hamstrings'],
          secondaryMuscles: ['calves'],
        }),
      ),
    ).toEqual({
      en: 'An advanced stretch for the hamstrings, also reaching the calves. Move slowly and breathe into each position.',
      vi: 'Bài kéo giãn đùi sau mức nâng cao, đồng thời tác động đến bắp chân. Thực hiện chậm rãi và hít thở sâu ở mỗi tư thế.',
    });
  });

  it('cardio (giữ nguyên "A" như bản web)', () => {
    expect(
      describeExercise(
        input({
          kind: 'cardio',
          level: 'Intermediate',
          primaryMuscles: ['quadriceps'],
          secondaryMuscles: [],
        }),
      ),
    ).toEqual({
      en: 'A intermediate cardio exercise that trains endurance, with emphasis on the quads.',
      vi: 'Bài cardio mức trung bình giúp rèn luyện sức bền, tập trung vào đùi trước.',
    });
    expect(
      describeExercise(input({ kind: 'cardio', primaryMuscles: [], secondaryMuscles: [] })).vi,
    ).toBe('Bài cardio mức cơ bản giúp rèn luyện sức bền.');
  });
});
