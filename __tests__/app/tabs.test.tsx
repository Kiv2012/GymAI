import { fireEvent, renderRouter, screen } from 'expo-router/testing-library';

import { mockColorScheme } from '@/test-utils/colorScheme';
import { colors } from '@/theme';

const TABS = [
  { name: 'Home', path: '/' },
  { name: 'Workout', path: '/workout' },
  { name: 'Exercises', path: '/exercises' },
  { name: 'Progress', path: '/progress' },
  { name: 'Profile', path: '/profile' },
];

describe('điều hướng tab', () => {
  it('mở app thì vào Home và thanh tab có đủ 5 mục có nhãn', async () => {
    const router = await renderRouter('./app', { initialUrl: '/' });

    expect(router.getPathname()).toBe('/');
    expect(screen.getByRole('header', { name: 'Home' })).toBeOnTheScreen();
    for (const { name } of TABS) {
      expect(screen.getByLabelText(`Tab ${name}`)).toBeOnTheScreen();
    }
    expect(screen.getByLabelText('Tab Home')).toBeSelected();
  });

  it.each(TABS.slice(1))(
    'chạm tab $name thì hiện màn hình $name và tab đó được chọn',
    async ({ name, path }) => {
      const router = await renderRouter('./app', { initialUrl: '/' });

      await fireEvent.press(screen.getByLabelText(`Tab ${name}`));

      expect(router.getPathname()).toBe(path);
      expect(await screen.findByRole('header', { name })).toBeOnTheScreen();
      expect(screen.getByLabelText(`Tab ${name}`)).toBeSelected();
      expect(screen.getByLabelText('Tab Home')).not.toBeSelected();
    },
  );
});

describe('theme ở mức app', () => {
  it('máy ở chế độ tối thì màn hình Home dùng bộ màu dark', async () => {
    mockColorScheme('dark');

    await renderRouter('./app', { initialUrl: '/' });

    expect(screen.getByRole('header', { name: 'Home' })).toHaveStyle({ color: colors.dark.text });
  });
});
