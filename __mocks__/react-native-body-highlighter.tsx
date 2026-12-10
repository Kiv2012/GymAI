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
          // Thứ tự như thư viện thật: styles.fill thắng intensity, intensity thắng defaultFill.
          const fill =
            part?.styles?.fill ??
            (intensity === undefined ? defaultFill : (colors[intensity - 1] ?? defaultFill));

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
