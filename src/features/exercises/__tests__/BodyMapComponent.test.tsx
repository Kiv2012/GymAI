import { fireEvent, screen } from '@testing-library/react-native';

import { mockColorScheme } from '@/test-utils/colorScheme';
import { renderWithProviders } from '@/test-utils/render';
import { colors } from '@/theme';

import { BodyMap } from '../components/BodyMap';
import { DISABLED_SLUGS, SLUGS_BY_SIDE, type BodySide } from '../logic/bodyMap';

jest.mock('react-native-body-highlighter');

/**
 * Vùng trên hình. Cả cây hình bị giấu khỏi trình đọc màn hình (YC-21), nên phải
 * `includeHiddenElements` mới tìm thấy; chạm thì vẫn chạm được.
 */
const part = (side: BodySide, slug: string) =>
  screen.getByTestId(`body-${side}-${slug}`, { includeHiddenElements: true });

/** Mức tô và màu mà mock ghi vào accessibilityValue.text. */
function partInfo(side: BodySide, slug: string) {
  const text = part(side, slug).props.accessibilityValue.text as string;
  const m = /^intensity:(\d+) fill:(\S+) disabled:(\S+)$/.exec(text);
  if (m?.[1] === undefined || m[2] === undefined) throw new Error(`accessibilityValue lạ: ${text}`);
  return { intensity: Number(m[1]), fill: m[2], disabled: m[3] === 'true' };
}

describe('BodyMap (YC-21)', () => {
  it('có nhãn đọc được cho mặt trước', async () => {
    await renderWithProviders(<BodyMap side="front" regions={[]} />);
    expect(screen.getByLabelText('Bản đồ cơ, mặt trước')).toBeOnTheScreen();
  });

  it('có nhãn đọc được cho mặt sau', async () => {
    await renderWithProviders(<BodyMap side="back" regions={[]} />);
    expect(screen.getByLabelText('Bản đồ cơ, mặt sau')).toBeOnTheScreen();
  });

  it('chạm vùng gọi onRegionPress với vùng và mặt', async () => {
    const onRegionPress = jest.fn();
    await renderWithProviders(<BodyMap side="back" regions={[]} onRegionPress={onRegionPress} />);

    await fireEvent.press(part('back', 'deltoids'));

    expect(onRegionPress).toHaveBeenCalledWith('deltoids', 'back');
  });

  it('vùng bị khoá thì không gọi onRegionPress và tô bằng màu viền của theme', async () => {
    const onRegionPress = jest.fn();
    await renderWithProviders(<BodyMap side="front" regions={[]} onRegionPress={onRegionPress} />);

    for (const slug of DISABLED_SLUGS) {
      if (!SLUGS_BY_SIDE.front.includes(slug)) continue;
      expect(partInfo('front', slug).fill).toBe(colors.light.border);
      await fireEvent.press(part('front', slug));
    }

    expect(onRegionPress).not.toHaveBeenCalled();
  });

  it('không truyền onRegionPress thì chạm không lỗi (chế độ chỉ xem)', async () => {
    await renderWithProviders(<BodyMap side="front" regions={[]} />);
    await expect(fireEvent.press(part('front', 'chest'))).resolves.not.toThrow();
  });

  it('tô vùng theo mức: mức 1 màu primary, mức 2 nhạt hơn, vùng khác dùng màu nền', async () => {
    await renderWithProviders(
      <BodyMap
        side="front"
        regions={[
          { slug: 'chest', intensity: 1 },
          { slug: 'triceps', intensity: 2 },
        ]}
      />,
    );

    expect(partInfo('front', 'chest').fill).toBe(colors.light.primary);
    expect(partInfo('front', 'triceps').fill).not.toBe(colors.light.primary);
    expect(partInfo('front', 'triceps').fill).not.toBe(colors.light.surface);
    expect(partInfo('front', 'abs').fill).toBe(colors.light.surface);
  });

  it('màu tô lấy từ theme tối khi hệ điều hành ở chế độ tối', async () => {
    mockColorScheme('dark');
    await renderWithProviders(<BodyMap side="front" regions={[{ slug: 'chest', intensity: 1 }]} />);

    expect(partInfo('front', 'chest').fill).toBe(colors.dark.primary);
    expect(partInfo('front', 'abs').fill).toBe(colors.dark.surface);
  });

  it('cây hình bị giấu khỏi trình đọc màn hình, chỉ còn nhãn tiếng Việt ở ngoài', async () => {
    await renderWithProviders(<BodyMap side="front" regions={[]} />);

    expect(screen.queryByTestId('body-front-chest')).toBeNull();
    expect(
      screen.getByTestId('body-front-chest', { includeHiddenElements: true }),
    ).toBeOnTheScreen();
    expect(screen.getByLabelText('Bản đồ cơ, mặt trước')).toBeOnTheScreen();
  });

  it('decorative: không có nhãn nào cho trình đọc màn hình (YC-20)', async () => {
    await renderWithProviders(<BodyMap side="front" regions={[]} decorative />);

    expect(screen.queryByLabelText('Bản đồ cơ, mặt trước')).toBeNull();
    expect(screen.queryByTestId('body-front-chest')).toBeNull();
  });

  it.each(['light', 'dark'] as const)(
    'mọi vùng trên hình đều lấy màu từ theme %s, không vùng nào giữ màu cứng của thư viện',
    async (scheme) => {
      mockColorScheme(scheme);
      await renderWithProviders(
        <BodyMap side="front" regions={[{ slug: 'chest', intensity: 1 }]} />,
      );

      const theme = new Set(Object.values(colors[scheme]));
      for (const slug of SLUGS_BY_SIDE.front) {
        const { fill } = partInfo('front', slug);
        expect({ slug, fill, tuTheme: theme.has(fill) }).toEqual({ slug, fill, tuTheme: true });
      }
    },
  );

  it('vùng không được tô có mức 0', async () => {
    await renderWithProviders(<BodyMap side="front" regions={[{ slug: 'chest', intensity: 1 }]} />);

    expect(partInfo('front', 'chest').intensity).toBe(1);
    expect(partInfo('front', 'abs').intensity).toBe(0);
  });
});
