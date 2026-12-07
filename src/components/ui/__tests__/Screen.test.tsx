import { render, screen } from '@testing-library/react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { mockColorScheme } from '@/test-utils/colorScheme';
import { colors } from '@/theme';

import { Screen, ThemedText } from '..';

const metrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 47, left: 0, right: 0, bottom: 34 },
};

async function renderScreen() {
  return render(
    <SafeAreaProvider initialMetrics={metrics}>
      <Screen testID="screen">
        <ThemedText variant="title">Xin chào</ThemedText>
      </Screen>
    </SafeAreaProvider>,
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
      paddingTop: metrics.insets.top,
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
