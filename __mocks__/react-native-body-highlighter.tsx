// Mock của react-native-body-highlighter cho test giao diện.
//
// Vì sao mock: thư viện thật vẽ bằng <Path> của react-native-svg, không có vai trò hay nhãn nào
// để RNTL tìm, nên không khẳng định được "vùng nào đang tô" hay "chạm vùng nào".
// Mock dựng mỗi vùng thành một Pressable có testID `body-<side>-<slug>`, kèm mức tô và màu trong
// accessibilityValue.text, để test đọc được. Test với thư viện thật nằm ở BodyMapReal.test.tsx.
//
// Mock này KHÔNG chép tay danh sách vùng hay bảng màu: nó đọc thẳng assets thật của thư viện.
// Lý do: nâng thư viện lên bản thêm vùng mới hoặc đổi màu assets thì mock phải đổi theo, nếu không
// test sẽ xanh giả trong khi app thật đã sai (đúng kiểu lỗi đã phát hiện ở "Lệch kế hoạch" NV8 mục 1).
import { Pressable, View } from 'react-native';

type Slug = string;
type Side = 'front' | 'back';
type AssetPart = { slug?: Slug; color?: string };
type ExtendedBodyPart = { slug?: Slug; intensity?: number; styles?: { fill?: string } };

type BodyProps = {
  colors?: readonly string[];
  data: readonly ExtendedBodyPart[];
  scale?: number;
  side?: Side;
  gender?: 'male' | 'female';
  onBodyPartPress?: (part: ExtendedBodyPart) => void;
  border?: string;
  defaultFill?: string;
  defaultStroke?: string;
  defaultStrokeWidth?: number;
};

// Đọc thẳng assets thật, nên danh sách vùng và màu của chúng luôn khớp thư viện đang cài.
const { bodyFront } = jest.requireActual<{ bodyFront: AssetPart[] }>(
  'react-native-body-highlighter/dist/assets/bodyFront',
);
const { bodyBack } = jest.requireActual<{ bodyBack: AssetPart[] }>(
  'react-native-body-highlighter/dist/assets/bodyBack',
);

const ASSETS: Record<Side, readonly AssetPart[]> = { front: bodyFront, back: bodyBack };

/**
 * Mô phỏng `getColorToFill` của thư viện (dist/index.js).
 * Thứ tự ưu tiên có một cái bẫy: với vùng KHÔNG có mục trong `data`, thư viện giữ `color` mà chính
 * assets khai (thường `#3f3f3f`), nên `defaultFill` hoàn toàn vô tác dụng. Mock phải giữ đúng bẫy đó.
 */
function fillFor(
  part: ExtendedBodyPart | undefined,
  asset: AssetPart,
  colors: readonly string[],
  defaultFill: string | undefined,
): string | undefined {
  if (part === undefined) return asset.color;
  if (part.styles?.fill !== undefined) return part.styles.fill;
  if (part.intensity === undefined) return defaultFill;
  return colors[part.intensity - 1] ?? defaultFill;
}

export default function Body({
  colors = [],
  data,
  side = 'front',
  gender = 'male',
  onBodyPartPress,
  defaultFill,
}: BodyProps) {
  const bySlug = new Map(data.filter((p) => p.slug !== undefined).map((p) => [p.slug, p]));

  return (
    <View testID={`body-${side}`} accessibilityValue={{ text: `gender:${gender}` }}>
      {ASSETS[side].map((asset) => {
        const slug = asset.slug ?? '';
        const part = bySlug.get(slug);
        const intensity = part?.intensity;
        const fill = fillFor(part, asset, colors, defaultFill);

        return (
          <Pressable
            key={slug}
            testID={`body-${side}-${slug}`}
            accessibilityValue={{ text: `intensity:${intensity ?? 0} fill:${fill ?? 'none'}` }}
            onPress={() => onBodyPartPress?.({ slug, intensity })}
          />
        );
      })}
    </View>
  );
}
