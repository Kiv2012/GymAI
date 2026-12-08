import { FlashList } from '@shopify/flash-list';
import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Screen, ThemedText } from '@/components/ui';
import { getExercises, type Exercise } from '@/lib/exercise-catalog';
import { spacing } from '@/theme';

import { ExerciseRow } from '../components/ExerciseRow';
import { strings } from '../strings';

const exercises = getExercises();

export function ExercisesScreen() {
  const router = useRouter();
  const openExercise = (exercise: Exercise) =>
    router.push({ pathname: '/exercise/[id]', params: { id: exercise.id } });

  return (
    <Screen>
      <View style={styles.header}>
        <ThemedText variant="title" accessibilityRole="header">
          {strings.title}
        </ThemedText>
        <ThemedText muted>{strings.count(exercises.length)}</ThemedText>
      </View>
      <FlashList
        data={exercises}
        keyExtractor={(e) => e.id}
        renderItem={({ item }) => <ExerciseRow exercise={item} onPress={openExercise} />}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
    gap: spacing.xs,
  },
});
