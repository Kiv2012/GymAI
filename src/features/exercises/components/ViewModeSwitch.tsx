import { StyleSheet, View } from 'react-native';

import { spacing } from '@/theme';

import { Chip } from './ChipRow';

export type ViewModeSwitchOption<K extends string> = { key: K; label: string };

export type ViewModeSwitchProps<K extends string> = {
  label: string;
  options: readonly [ViewModeSwitchOption<K>, ViewModeSwitchOption<K>];
  value: K;
  onChange: (key: K) => void;
};

/**
 * Công tắc hai lựa chọn (YC-18, YC-21). Dùng `Chip` nên tự cao 48dp và báo
 * `accessibilityState.selected` cho trình đọc màn hình.
 */
export function ViewModeSwitch<K extends string>({
  label,
  options,
  value,
  onChange,
}: ViewModeSwitchProps<K>) {
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={label} style={styles.row}>
      {options.map((o) => (
        <Chip
          key={o.key}
          label={o.label}
          selected={value === o.key}
          onPress={() => onChange(o.key)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
});
