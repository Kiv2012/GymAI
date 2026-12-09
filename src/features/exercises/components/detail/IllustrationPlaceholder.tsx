import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/ui';
import { spacing, useTheme } from '@/theme';

/** Khung giữ chỗ cho ảnh minh hoạ: ảnh tự vẽ sẽ thay vào sau (xem Nợ kỹ thuật). */
export function IllustrationPlaceholder({ label }: { label: string }) {
  const { colors } = useTheme();

  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={label}
      style={[styles.box, { backgroundColor: colors.surface, borderColor: colors.border }]}
    >
      <Ionicons name="barbell-outline" size={40} color={colors.textMuted} />
      <ThemedText variant="caption" muted>
        {label}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    aspectRatio: 16 / 9,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
});
