import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/ui';
import { spacing, useTheme } from '@/theme';

/** Nhãn chỉ để đọc (không bấm được), khác với chip lọc. */
export function TagList({ tags }: { tags: readonly string[] }) {
  const { colors } = useTheme();

  return (
    <View style={styles.wrap}>
      {tags.map((tag) => (
        <View key={tag} style={[styles.tag, { backgroundColor: colors.surface }]}>
          <ThemedText variant="caption">{tag}</ThemedText>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  tag: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 8,
  },
});
