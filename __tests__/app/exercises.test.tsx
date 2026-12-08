import { fireEvent, renderRouter, screen } from 'expo-router/testing-library';

import { getExercises } from '@/lib/exercise-catalog';

const TOTAL = getExercises().length;

async function openLibrary() {
  return renderRouter('./app', { initialUrl: '/exercises' });
}

describe('thư viện bài tập: danh sách (YC-11)', () => {
  it('có tiêu đề "Bài tập", số bài và dòng đầu tiên theo tên', async () => {
    await openLibrary();

    expect(screen.getByRole('header', { name: 'Bài tập' })).toBeOnTheScreen();
    expect(screen.getByText(`${TOTAL} bài`)).toBeOnTheScreen();
    expect(screen.getAllByRole('button', { name: /^3\/4 Sit-Up/ })[0]).toBeOnTheScreen();
  });

  it('mỗi dòng là một nút có nhãn bắt đầu bằng tên bài', async () => {
    await openLibrary();

    expect(screen.getByRole('button', { name: /^90\/90 Hamstring/ })).toBeOnTheScreen();
  });

  it('chạm một bài thì mở trang chi tiết của bài đó', async () => {
    const router = await openLibrary();

    await fireEvent.press(screen.getByRole('button', { name: /^3\/4 Sit-Up/ }));

    expect(router.getPathname()).toBe('/exercise/3_4_Sit-Up');
  });
});
