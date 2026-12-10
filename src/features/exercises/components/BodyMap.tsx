import { View } from 'react-native';
import Body from 'react-native-body-highlighter';

import { useTheme } from '@/theme';

import {
  DISABLED_SLUGS,
  SLUGS_BY_SIDE,
  type BodySide,
  type BodySlug,
  type RegionHighlight,
} from '../logic/bodyMap';
import { strings } from '../strings';

export type BodyMapProps = {
  side: BodySide;
  /** Vùng cần tô và mức tô (1 đậm, 2 nhạt). Xem `exerciseRegions` và `filterRegions`. */
  regions: readonly RegionHighlight[];
  /** Bỏ trống thì hình chỉ để xem: chạm vùng không làm gì. */
  onRegionPress?: (slug: BodySlug, side: BodySide) => void;
  /** Phóng to hoặc thu nhỏ hình; mặc định 1. */
  scale?: number;
  /** Bỏ nhãn đọc được, dùng khi mục xung quanh đã nói đủ bằng chữ (YC-20). */
  decorative?: boolean;
};

/**
 * Hình người có vùng cơ tô màu (YC-19, YC-21). Bọc react-native-body-highlighter để:
 * màu lấy từ token theme, vùng không ứng với nhóm cơ nào thì không chạm được,
 * và cả hình có một nhãn tiếng Việt thay vì nhãn của thư viện.
 *
 * Không dùng `disabledParts` của thư viện: nó tô vùng bị khoá bằng màu cứng `#EBEBE4`,
 * không theo theme (xem "Lệch kế hoạch", nhiệm vụ 4). Thay vào đó vùng bị khoá nhận
 * màu `border` từ theme, và chạm vào thì không gọi `onRegionPress`.
 *
 * Cũng không dựa vào `defaultFill`: mỗi vùng trong assets của thư viện tự khai `color: '#3f3f3f'`,
 * mà `getColorToFill` ưu tiên màu đó trước `defaultFill`, nên `defaultFill` không có tác dụng.
 * Vì vậy `data` phải có một mục cho MỌI vùng của mặt đang xem (xem "Lệch kế hoạch", nhiệm vụ 8).
 */
export function BodyMap({
  side,
  regions,
  onRegionPress,
  scale = 1,
  decorative = false,
}: BodyMapProps) {
  const { colors } = useTheme();

  // intensity 1 là đậm, 2 là nhạt. Màu nhạt là primary pha trong suốt, nên hợp cả nền sáng lẫn tối.
  const fillColors = [colors.primary, `${colors.primary}59`] as const;

  const intensityBySlug = new Map(regions.map((r) => [r.slug, r.intensity]));
  const data = SLUGS_BY_SIDE[side].map((slug) => {
    const intensity = intensityBySlug.get(slug);
    if (intensity !== undefined) return { slug, intensity };
    // Vùng không chạm được: màu viền, để thấy rõ là phần trơ. Vùng còn lại: màu nền.
    const fill = DISABLED_SLUGS.includes(slug) ? colors.border : colors.surface;
    return { slug, styles: { fill } };
  });

  const label = decorative
    ? {}
    : {
        accessible: true,
        accessibilityRole: 'image' as const,
        accessibilityLabel: strings.bodyMapLabel(side),
      };

  return (
    <View {...label}>
      {/*
        Thư viện tự đặt accessible={true} và nhãn tiếng Anh ("male-body-front") lên thẻ Svg,
        các đường viền bên trong cũng accessible. Luôn giấu cả cây đó khỏi trình đọc màn hình,
        rồi tự đặt nhãn tiếng Việt ở View ngoài (YC-21). Giấu khỏi trình đọc màn hình không chặn
        chạm; người dùng trình đọc màn hình chọn nhóm cơ bằng hàng chip ở chế độ Danh sách.
      */}
      {/* aria-hidden: RN map sang accessibilityElementsHidden + importantForAccessibility trên
          native, và sang aria-hidden trên web, nên một prop đủ cho cả ba nền tảng. */}
      <View aria-hidden>
        <Body
          data={data}
          side={side}
          gender="male"
          scale={scale}
          colors={fillColors}
          border={colors.border}
          defaultFill={colors.surface}
          defaultStroke={colors.border}
          defaultStrokeWidth={0.5}
          onBodyPartPress={
            onRegionPress === undefined
              ? undefined
              : (part) => {
                  const slug = part.slug as BodySlug | undefined;
                  if (slug === undefined || DISABLED_SLUGS.includes(slug)) return;
                  onRegionPress(slug, side);
                }
          }
        />
      </View>
    </View>
  );
}
