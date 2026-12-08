import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/ui';
import { LEVEL_LABELS, type Exercise } from '@/lib/exercise-catalog';
import { spacing, useTheme } from '@/theme';

import { displayName, equipmentText } from '../logic/display';

export type ExerciseRowProps = {
  exercise: Exercise;
  onPress: (exercise: Exercise) => void;
};

export function ExerciseRow({ exercise, onPress }: ExerciseRowProps) {
  const { colors } = useTheme();
  const name = displayName(exercise);
  const detail = `${equipmentText(exercise)} · ${LEVEL_LABELS[exercise.level].vi}`;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${name}, ${detail}`}
      onPress={() => onPress(exercise)}
      style={({ pressed }) => [
        styles.row,
        { borderBottomColor: colors.border, opacity: pressed ? 0.7 : 1 },
      ]}
    >
      {/* Ảnh nhỏ giữ chỗ (YC-11): nhãn đã nằm trên cả dòng nên ẩn với trình đọc màn hình. */}
      <View
        testID="exercise-row-thumb"
        importantForAccessibility="no-hide-descendants"
        accessibilityElementsHidden
        style={[styles.thumb, { backgroundColor: colors.surface }]}
      >
        <Ionicons name="barbell-outline" size={20} color={colors.textMuted} />
      </View>
      <View style={styles.text}>
        <ThemedText numberOfLines={2}>{name}</ThemedText>
        <ThemedText variant="caption" muted numberOfLines={1}>
          {detail}
        </ThemedText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 56,
    paddingVertical: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  thumb: {
    width: 40,
    height: 40,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    flex: 1,
    gap: 2,
  },
});
