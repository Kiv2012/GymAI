import { fireEvent, renderRouter, screen, within } from 'expo-router/testing-library';
import { Platform, StyleSheet, type TextStyle } from 'react-native';

import { mockColorScheme } from '@/test-utils/colorScheme';
import { colors } from '@/theme';

/** Nút tab: React Navigation dùng role 'button' trên iOS (nhãn "Home, tab, 1 of 5") và 'tab' trên Android. */
function getTab(name: string) {
  return screen.getByRole(Platform.OS === 'ios' ? 'button' : 'tab', {
    name: new RegExp(`^${name}\\b`),
  });
}

// header: tiêu đề màn hình khi khác nhãn tab (thư viện bài tập đã Việt hoá, nhãn tab thì chưa).
const TABS = [
  { name: 'Home', header: 'Home', path: '/', icon: 'home' },
  { name: 'Workout', header: 'Workout', path: '/workout', icon: 'barbell' },
  { name: 'Exercises', header: 'Bài tập', path: '/exercises', icon: 'list' },
  { name: 'Progress', header: 'Progress', path: '/progress', icon: 'stats-chart' },
  { name: 'Profile', header: 'Profile', path: '/profile', icon: 'person' },
];

describe('điều hướng tab', () => {
  it('mở app thì vào Home và thanh tab có đủ 5 mục có nhãn', async () => {
    const router = await renderRouter('./app', { initialUrl: '/' });

    expect(router.getPathname()).toBe('/');
    expect(screen.getByRole('header', { name: 'Home' })).toBeOnTheScreen();
    for (const { name } of TABS) {
      expect(getTab(name)).toBeOnTheScreen();
    }
    expect(getTab('Home')).toBeSelected();
  });

  it.each(TABS.slice(1))(
    'chạm tab $name thì hiện màn hình $name và tab đó được chọn',
    async ({ name, header, path }) => {
      const router = await renderRouter('./app', { initialUrl: '/' });

      await fireEvent.press(getTab(name));

      expect(router.getPathname()).toBe(path);
      expect(await screen.findByRole('header', { name: header })).toBeOnTheScreen();
      expect(getTab(name)).toBeSelected();
      expect(getTab('Home')).not.toBeSelected();
    },
  );
});

describe('icon và nhãn tab', () => {
  it('mỗi tab có icon; tab đang chọn dùng icon đặc, các tab khác dùng icon outline', async () => {
    await renderRouter('./app', { initialUrl: '/' });

    for (const { name, icon } of TABS) {
      const expected = name === 'Home' ? icon : `${icon}-outline`;
      expect(within(getTab(name)).getByTestId(`tab-icon-${expected}`)).toBeOnTheScreen();
    }
  });

  it('chọn tab Workout thì icon Workout chuyển sang đặc, icon Home về outline', async () => {
    await renderRouter('./app', { initialUrl: '/' });

    await fireEvent.press(getTab('Workout'));

    expect(within(getTab('Workout')).getByTestId('tab-icon-barbell')).toBeOnTheScreen();
    expect(within(getTab('Home')).getByTestId('tab-icon-home-outline')).toBeOnTheScreen();
  });

  it('nhãn tab có lineHeight đủ chỗ cho chân chữ (không bị cắt)', async () => {
    await renderRouter('./app', { initialUrl: '/' });

    for (const { name } of TABS) {
      const style = StyleSheet.flatten(
        within(getTab(name)).getByText(name).props.style,
      ) as TextStyle;
      expect(style.fontSize).toBeGreaterThanOrEqual(12);
      expect(style.lineHeight).toBeGreaterThanOrEqual((style.fontSize ?? 0) * 1.3);
    }
  });
});

describe('theme ở mức app', () => {
  it('máy ở chế độ tối thì màn hình Home dùng bộ màu dark', async () => {
    mockColorScheme('dark');

    await renderRouter('./app', { initialUrl: '/' });

    expect(screen.getByRole('header', { name: 'Home' })).toHaveStyle({ color: colors.dark.text });
  });
});
