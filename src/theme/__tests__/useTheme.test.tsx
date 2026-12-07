import { renderHook } from '@testing-library/react-native';

import { mockColorScheme } from '@/test-utils/colorScheme';

import { colors } from '../tokens';
import { useTheme } from '../useTheme';

describe('useTheme', () => {
  it('trả bộ màu dark khi hệ điều hành ở chế độ tối', async () => {
    mockColorScheme('dark');

    const { result } = await renderHook(() => useTheme());

    expect(result.current.scheme).toBe('dark');
    expect(result.current.colors).toEqual(colors.dark);
  });

  it('trả bộ màu light khi hệ điều hành ở chế độ sáng', async () => {
    mockColorScheme('light');

    const { result } = await renderHook(() => useTheme());

    expect(result.current.colors).toEqual(colors.light);
  });

  it('mặc định bộ màu light khi không biết chế độ', async () => {
    mockColorScheme(null);

    const { result } = await renderHook(() => useTheme());

    expect(result.current.scheme).toBe('light');
  });
});
