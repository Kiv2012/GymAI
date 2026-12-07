import { Pressable, StyleSheet, type PressableProps } from 'react-native';

import { spacing, useTheme } from '@/theme';

import { ThemedText } from './ThemedText';

export type ButtonProps = Omit<PressableProps, 'children' | 'style'> & {
  label: string;
};

export function Button({ label, ...rest }: ButtonProps) {
  const { colors } = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: colors.primary, opacity: pressed ? 0.8 : 1 },
      ]}
      {...rest}
    >
      <ThemedText style={[styles.label, { color: colors.onPrimary }]}>{label}</ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    paddingHorizontal: spacing.lg,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  label: {
    fontWeight: '600',
  },
});
