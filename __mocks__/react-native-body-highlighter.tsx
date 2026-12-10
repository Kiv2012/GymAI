// Mock của react-native-body-highlighter cho test giao diện.
//
// Vì sao mock: thư viện thật vẽ bằng <Path> của react-native-svg, không có vai trò hay nhãn nào
// để RNTL tìm, nên không khẳng định được "vùng nào đang tô" hay "chạm vùng nào".
// Mock dựng mỗi vùng thành một Pressable có testID `body-<side>-<slug>`, kèm mức tô trong
// accessibilityValue.text, để test đọc được. Test render với thư viện thật nằm ở BodyMap.test.tsx.
import { Pressable, View } from 'react-native';

type Slug = string;
type Side = 'front' | 'back';
type ExtendedBodyPart = { slug?: Slug; intensity?: number; styles?: { fill?: string } };

type BodyProps = {
  colors?: readonly string[];
  data: readonly ExtendedBodyPart[];
  scale?: number;
  side?: Side;
  gender?: 'male' | 'female';
  onBodyPartPress?: (part: ExtendedBodyPart) => void;
  border?: string;
  disabledParts?: Slug[];
  hiddenParts?: Slug[];
  defaultFill?: string;
  defaultStroke?: string;
  defaultStrokeWidth?: number;
};

/** Vùng của từng mặt, chép từ assets/bodyFront.js và assets/bodyBack.js của thư viện 3.2.0. */
const SLUGS: Record<Side, readonly Slug[]> = {
  front: [
    'chest',
    'obliques',
    'abs',
    'biceps',
    'triceps',
    'neck',
    'trapezius',
    'deltoids',
    'adductors',
    'quadriceps',
    'knees',
    'tibialis',
    'calves',
    'forearm',
    'hands',
    'ankles',
    'feet',
    'head',
    'hair',
  ],
  back: [
    'neck',
    'trapezius',
    'deltoids',
    'upper-back',
    'triceps',
    'lower-back',
    'forearm',
    'gluteal',
    'adductors',
    'hamstring',
    'calves',
    'ankles',
    'feet',
    'hands',
    'head',
    'hair',
  ],
};

/**
 * Màu mà chính assets của thư viện khai cho từng vùng (bodyFront.js, bodyBack.js).
 * Quan trọng: `getColorToFill` của thư viện ưu tiên màu này TRƯỚC `defaultFill`, nên vùng nào
 * không có mục trong `data` sẽ giữ màu cứng này và `defaultFill` không có tác dụng.
 * Mock phải giữ đúng thứ tự đó, nếu không sẽ bỏ sót lỗi màu không theo theme.
 */
const ASSET_COLORS: Record<string, string> = {
  abs: '#3f3f3f',
  adductors: '#3f3f3f',
  ankles: '#3f3f3f',
  biceps: '#3f3f3f',
  calves: '#3f3f3f',
  chest: '#3f3f3f',
  deltoids: '#3f3f3f',
  feet: '#3f3f3f',
  forearm: '#3f3f3f',
  gluteal: '#3f3f3f',
  hair: '#3f3f3f',
  hamstring: '#3f3f3f',
  hands: '#3f3f3f',
  head: '#bebebe',
  knees: '#3f3f3f',
  'lower-back': '#3f3f3f',
  neck: '#3f3f3f',
  obliques: '#3f3f3f',
  quadriceps: '#3f3f3f',
  tibialis: '#3f3f3f',
  trapezius: '#3f3f3f',
  triceps: '#3f3f3f',
  'upper-back': '#3f3f3f',
};

export default function Body({
  colors = [],
  data,
  side = 'front',
  gender = 'male',
  onBodyPartPress,
  disabledParts = [],
  hiddenParts = [],
  defaultFill,
}: BodyProps) {
  const bySlug = new Map(data.filter((p) => p.slug !== undefined).map((p) => [p.slug, p]));

  return (
    <View testID={`body-${side}`} accessibilityValue={{ text: `gender:${gender}` }}>
      {SLUGS[side]
        .filter((slug) => !hiddenParts.includes(slug))
        .map((slug) => {
          const part = bySlug.get(slug);
          const disabled = disabledParts.includes(slug);
          const intensity = part?.intensity;
          // Thứ tự đúng như getColorToFill của thư viện:
          // - vùng CÓ mục trong `data`: styles.fill → màu theo intensity → defaultFill
          //   (merge của thư viện ghi `color: userPart.color`, nên màu của assets bị xoá);
          // - vùng KHÔNG có mục trong `data`: giữ màu cứng của assets, defaultFill vô tác dụng.
          const fill =
            part === undefined
              ? ASSET_COLORS[slug]
              : (part.styles?.fill ??
                (intensity === undefined ? defaultFill : (colors[intensity - 1] ?? defaultFill)));

          return (
            <Pressable
              key={slug}
              testID={`body-${side}-${slug}`}
              disabled={disabled}
              accessibilityValue={{
                text: `intensity:${intensity ?? 0} fill:${fill ?? 'none'} disabled:${disabled}`,
              }}
              onPress={disabled ? undefined : () => onBodyPartPress?.({ slug, intensity })}
            />
          );
        })}
    </View>
  );
}
