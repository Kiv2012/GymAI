import { StyleSheet, View } from 'react-native';

import { spacing } from '@/theme';

import { BODY_SIDES, type RegionHighlight } from '../../logic/bodyMap';
import { BodyMap } from '../BodyMap';

export type MuscleMapProps = {
  /** Vùng cần tô, từ `exerciseRegions`. Rỗng thì không nên dựng component này. */
  regions: readonly RegionHighlight[];
};

/**
 * Hình trước và sau cỡ nhỏ ở trang chi tiết, chỉ để xem (YC-20).
 * Hình ẩn với trình đọc màn hình vì mục "Cơ chính" và "Cơ phụ" đã đọc bằng chữ.
 */
export function MuscleMap({ regions }: MuscleMapProps) {
  return (
    <View style={styles.row}>
      {BODY_SIDES.map((side) => (
        <BodyMap key={side} side={side} regions={regions} scale={0.7} decorative />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.md,
  },
});
