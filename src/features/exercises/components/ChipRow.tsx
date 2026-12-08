import { Pressable, ScrollView, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/ui';
import { spacing, useTheme } from '@/theme';

export type ChipProps = {
  label: string;
  /** Bỏ trống với chip hành động (ví dụ "Xoá lọc"): khi đó không báo trạng thái chọn. */
  selected?: boolean;
  onPress: () => void;
};

/** Chip chọn: trạng thái chọn báo cho trình đọc màn hình và có viền, không chỉ đổi màu.
 * Vùng chạm 40 + hitSlop 4×2 = 48dp theo tiêu chuẩn Android. */
export function Chip({ label, selected, onPress }: ChipProps) {
  const active = selected === true;
  const { colors } = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={selected === undefined ? undefined : { selected }}
      onPress={onPress}
      hitSlop={{ top: HIT_SLOP, bottom: HIT_SLOP }}
      style={({ pressed }) => [
        styles.chip,
        {
          backgroundColor: active ? colors.primary : colors.surface,
          borderColor: active ? colors.primary : colors.border,
          opacity: pressed ? 0.8 : 1,
        },
      ]}
    >
      <ThemedText
        variant="caption"
        style={[styles.label, { color: active ? colors.onPrimary : colors.text }]}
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

const HIT_SLOP = 4;

const styles = StyleSheet.create({
  row: {
    gap: spacing.sm,
    // Đủ chỗ cho hitSlop: trên Android vùng chạm ngoài view cha không nhận chạm.
    paddingVertical: HIT_SLOP,
  },
  chip: {
    minHeight: 40,
    paddingHorizontal: spacing.md,
    borderRadius: 16,
    borderWidth: 1,
    justifyContent: 'center',
  },
  label: {
    fontWeight: '600',
  },
});
