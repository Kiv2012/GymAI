import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/ui';
import { spacing } from '@/theme';

export type SectionProps = {
  title: string;
  children: ReactNode;
  testID?: string;
};

export function Section({ title, children, testID }: SectionProps) {
  return (
    <View style={styles.section} testID={testID}>
      <ThemedText variant="subtitle" accessibilityRole="header">
        {title}
      </ThemedText>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: spacing.sm,
  },
});
