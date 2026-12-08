import { Pressable, ScrollView, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/ui';
import { spacing, useTheme } from '@/theme';

export type ChipProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
};

/** Chip chọn: trạng thái chọn báo cho trình đọc màn hình và có viền, không chỉ đổi màu. */
export function Chip({ label, selected, onPress }: ChipProps) {
  const { colors } = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected }}
      onPress={onPress}
      hitSlop={{ top: 6, bottom: 6 }}
      style={({ pressed }) => [
        styles.chip,
        {
          backgroundColor: selected ? colors.primary : colors.surface,
          borderColor: selected ? colors.primary : colors.border,
          opacity: pressed ? 0.8 : 1,
        },
      ]}
    >
      <ThemedText
        variant="caption"
        style={[styles.label, { color: selected ? colors.onPrimary : colors.text }]}
      >
        {label}
      </ThemedText>
    </Pressable>
  );
}

export type ChipOption<K extends string> = { key: K; label: string };

export type ChipRowProps<K extends string> = {
  label: string;
  options: readonly ChipOption<K>[];
  isSelected: (key: K) => boolean;
  onSelect: (key: K) => void;
};

/** Hàng chip cuộn ngang. */
export function ChipRow<K extends string>({
  label,
  options,
  isSelected,
  onSelect,
}: ChipRowProps<K>) {
  return (
    <ScrollView
      horizontal
      accessibilityLabel={label}
      showsHorizontalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={styles.row}
    >
      {options.map((o) => (
        <Chip
          key={o.key}
          label={o.label}
          selected={isSelected(o.key)}
          onPress={() => onSelect(o.key)}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    gap: spacing.sm,
    paddingVertical: spacing.xs,
  },
  chip: {
    minHeight: 32,
    paddingHorizontal: spacing.md,
    borderRadius: 16,
    borderWidth: 1,
    justifyContent: 'center',
  },
  label: {
    fontWeight: '600',
  },
});
