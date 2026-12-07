import { render, screen } from '@testing-library/react-native';

import { mockColorScheme } from '@/test-utils/colorScheme';
import { renderWithProviders, safeAreaMetrics } from '@/test-utils/render';
import { colors } from '@/theme';

import { Screen, ThemedText } from '..';

function renderScreen() {
  return renderWithProviders(
    <Screen testID="screen">
      <ThemedText variant="title">Xin chào</ThemedText>
    </Screen>,
  );
}

describe('Screen', () => {
  it('nền và chữ dùng bộ màu dark khi máy ở chế độ tối', async () => {
    mockColorScheme('dark');

    await renderScreen();

    expect(screen.getByTestId('screen')).toHaveStyle({ backgroundColor: colors.dark.background });
    expect(screen.getByText('Xin chào')).toHaveStyle({ color: colors.dark.text });
  });

  it('chừa khoảng an toàn phía trên theo tai thỏ', async () => {
    mockColorScheme('light');

    await renderScreen();

    expect(screen.getByTestId('screen')).toHaveStyle({
      backgroundColor: colors.light.background,
      paddingTop: safeAreaMetrics.insets.top,
    });
  });
});

describe('ThemedText', () => {
  it('chữ phụ dùng màu textMuted', async () => {
    mockColorScheme('light');

    await render(<ThemedText muted>Phụ</ThemedText>);

    expect(screen.getByText('Phụ')).toHaveStyle({ color: colors.light.textMuted });
  });
});
