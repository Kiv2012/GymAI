import { Pressable, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/ui';
import { MUSCLE_GROUP_LABELS, type Exercise } from '@/lib/exercise-catalog';
import { spacing, useTheme } from '@/theme';

import { displayName, equipmentText } from '../logic/display';

export type ExerciseRowProps = {
  exercise: Exercise;
  onPress: (exercise: Exercise) => void;
};

export function ExerciseRow({ exercise, onPress }: ExerciseRowProps) {
  const { colors } = useTheme();
  const name = displayName(exercise);
  const groups = exercise.groups.map((g) => MUSCLE_GROUP_LABELS[g].vi).join(', ');
  const detail = `${groups} · ${equipmentText(exercise)}`;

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
      <ThemedText numberOfLines={2}>{name}</ThemedText>
      <ThemedText variant="caption" muted numberOfLines={1}>
        {detail}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 56,
    paddingVertical: spacing.sm,
    justifyContent: 'center',
    gap: 2,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
});
