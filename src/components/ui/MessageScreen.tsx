import { StyleSheet, View } from 'react-native';

import { spacing } from '@/theme';

import { Button } from './Button';
import { Screen } from './Screen';
import { ThemedText } from './ThemedText';

export type MessageScreenProps = {
  title: string;
  message: string;
  actionLabel: string;
  onAction: () => void;
};

/** Màn hình thông báo có một nút hành động (lỗi, không tìm thấy). */
export function MessageScreen({ title, message, actionLabel, onAction }: MessageScreenProps) {
  return (
    <Screen>
      <View style={styles.content}>
        <ThemedText variant="title" accessibilityRole="header">
          {title}
        </ThemedText>
        <ThemedText muted>{message}</ThemedText>
        <Button label={actionLabel} onPress={onAction} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: spacing.lg,
    gap: spacing.md,
  },
});
