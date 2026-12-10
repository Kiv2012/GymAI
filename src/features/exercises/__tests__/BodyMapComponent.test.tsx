import { fireEvent, screen } from '@testing-library/react-native';

import { mockColorScheme } from '@/test-utils/colorScheme';
import { renderWithProviders } from '@/test-utils/render';
import { colors } from '@/theme';

import { BodyMap } from '../components/BodyMap';
import { BODY_SIDES, DISABLED_SLUGS, SLUGS_BY_SIDE, type BodySide } from '../logic/bodyMap';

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
  const m = /^intensity:(\d+) fill:(\S+)$/.exec(text);
  if (m?.[1] === undefined || m[2] === undefined) throw new Error(`accessibilityValue lạ: ${text}`);
  return { intensity: Number(m[1]), fill: m[2] };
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
    // Chốt thẳng giá trị: nếu chỉ khẳng định "khác primary" thì hạ alpha xuống mức gần như vô hình
    // (ví dụ 0F) vẫn xanh, mà YC-21 đòi vùng tô phải phân biệt được với nền.
    expect(partInfo('front', 'triceps').fill).toBe(`${colors.light.primary}59`);
    expect(partInfo('front', 'abs').fill).toBe(colors.light.surface);
  });

  it('alpha của màu nhạt đủ đậm để phân biệt với nền (YC-21)', async () => {
    await renderWithProviders(
      <BodyMap side="front" regions={[{ slug: 'triceps', intensity: 2 }]} />,
    );

    const { fill } = partInfo('front', 'triceps');
    const alpha = Number.parseInt(fill.slice(7, 9), 16);
    expect({ fill, trongKhoang: alpha >= 0x40 && alpha <= 0xa0 }).toEqual({
      fill,
      trongKhoang: true,
    });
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

  // Duyệt cả hai mặt: bốn vùng chỉ có ở mặt sau (upper-back, lower-back, gluteal, hamstring)
  // phải được khẳng định luôn, nếu không một thay đổi bỏ sót nhánh mặt sau vẫn xanh.
  it.each(
    BODY_SIDES.flatMap((side) => (['light', 'dark'] as const).map((scheme) => [side, scheme])),
  )(
    'mặt %s, theme %s: mọi vùng đều lấy màu từ theme, không vùng nào giữ màu cứng của thư viện',
    async (side, scheme) => {
      mockColorScheme(scheme as 'light' | 'dark');
      await renderWithProviders(
        <BodyMap side={side as BodySide} regions={[{ slug: 'triceps', intensity: 1 }]} />,
      );

      const theme = new Set<string>(Object.values(colors[scheme as 'light' | 'dark']));
      for (const slug of SLUGS_BY_SIDE[side as BodySide]) {
        const { fill } = partInfo(side as BodySide, slug);
        expect({ side, slug, fill, tuTheme: theme.has(fill) }).toEqual({
          side,
          slug,
          fill,
          tuTheme: true,
        });
      }
    },
  );

  it('vùng không được tô có mức 0', async () => {
    await renderWithProviders(<BodyMap side="front" regions={[{ slug: 'chest', intensity: 1 }]} />);

    expect(partInfo('front', 'chest').intensity).toBe(1);
    expect(partInfo('front', 'abs').intensity).toBe(0);
  });
});
