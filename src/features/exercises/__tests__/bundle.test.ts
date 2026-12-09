/* eslint-disable @typescript-eslint/no-require-imports -- phải require trong isolateModules để nạp lại module sau khi mock zod */
// Màn hình thư viện nằm trong bundle app: không được kéo zod (chỉ dùng ở script và test) vào lúc chạy.
describe('màn thư viện bài tập', () => {
  it.each([
    ['ExercisesScreen', () => require('../screens/ExercisesScreen')],
    ['ExerciseDetailScreen', () => require('../screens/ExerciseDetailScreen')],
  ])('nạp %s mà không nạp zod', (_name, load) => {
    jest.isolateModules(() => {
      jest.doMock('zod', () => {
        throw new Error('zod bị nạp lúc chạy');
      });
      expect(load).not.toThrow();
    });
  });
});
