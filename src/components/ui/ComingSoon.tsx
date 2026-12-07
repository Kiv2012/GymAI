import { StyleSheet, View } from 'react-native';

import { spacing } from '@/theme';

import { Screen } from './Screen';
import { ThemedText } from './ThemedText';

export type ComingSoonProps = {
  title: string;
};

/** Màn hình giữ chỗ cho tính năng chưa làm. */
export function ComingSoon({ title }: ComingSoonProps) {
  return (
    <Screen>
      <View style={styles.content}>
        <ThemedText variant="title" accessibilityRole="header">
          {title}
        </ThemedText>
        <ThemedText muted>Sắp có</ThemedText>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: spacing.lg,
    gap: spacing.sm,
  },
});
