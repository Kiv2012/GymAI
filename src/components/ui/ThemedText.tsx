import { Text, type TextProps } from 'react-native';

import { typography, useTheme } from '@/theme';

export type ThemedTextProps = TextProps & {
  variant?: keyof typeof typography;
  muted?: boolean;
};

export function ThemedText({ variant = 'body', muted = false, style, ...rest }: ThemedTextProps) {
  const { colors } = useTheme();

  return (
    <Text
      style={[typography[variant], { color: muted ? colors.textMuted : colors.text }, style]}
      {...rest}
    />
  );
}
