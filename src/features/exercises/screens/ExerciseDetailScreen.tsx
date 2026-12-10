import Ionicons from '@expo/vector-icons/Ionicons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { MessageScreen, Screen, ThemedText } from '@/components/ui';
import {
  getExerciseById,
  getExercises,
  KIND_LABELS,
  LEVEL_LABELS,
  MUSCLE_GROUP_LABELS,
  MUSCLE_LABELS,
  type Exercise,
} from '@/lib/exercise-catalog';
import { spacing, useTheme } from '@/theme';

import { IllustrationPlaceholder } from '../components/detail/IllustrationPlaceholder';
import { MuscleMap } from '../components/detail/MuscleMap';
import { Section } from '../components/detail/Section';
import { SimilarList } from '../components/detail/SimilarList';
import { TagList } from '../components/detail/TagList';
import { exerciseRegions } from '../logic/bodyMap';
import { displayName, equipmentText } from '../logic/display';
import { findSimilar } from '../logic/similar';
import { strings } from '../strings';

// Dữ liệu ghi "—" khi không có thời gian nghỉ (ví dụ cardio): khi đó ẩn dòng "Nghỉ".
const NO_REST = '—';

export function ExerciseDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const exercise = getExerciseById(id);
  const router = useRouter();
  const goBack = () => (router.canGoBack() ? router.back() : router.replace('/exercises'));

  if (!exercise) {
    return (
      <MessageScreen
        title={strings.notFoundTitle}
        message={strings.notFoundMessage}
        actionLabel={strings.backToLibrary}
        onAction={() => router.replace('/exercises')}
      />
    );
  }

  return (
    <Screen>
      <BackButton onPress={goBack} />
      <ExerciseDetail
        exercise={exercise}
        onOpen={(other) => router.push({ pathname: '/exercise/[id]', params: { id: other.id } })}
      />
    </Screen>
  );
}

function BackButton({ onPress }: { onPress: () => void }) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={strings.back}
      onPress={onPress}
      hitSlop={8}
      style={({ pressed }) => [styles.back, { opacity: pressed ? 0.6 : 1 }]}
    >
      <Ionicons name="chevron-back" size={24} color={colors.primary} />
      <ThemedText style={{ color: colors.primary }}>{strings.back}</ThemedText>
    </Pressable>
  );
}

function ExerciseDetail({
  exercise: e,
  onOpen,
}: {
  exercise: Exercise;
  onOpen: (exercise: Exercise) => void;
}) {
  const { colors } = useTheme();
  const tags = [
    ...e.groups.map((g) => MUSCLE_GROUP_LABELS[g].vi),
    KIND_LABELS[e.kind].vi,
    LEVEL_LABELS[e.level].vi,
    equipmentText(e),
    ...(e.mechanic === 'Compound' ? [strings.compound] : []),
  ];
  const muscles = (list: Exercise['primaryMuscles']) =>
    list.map((m) => MUSCLE_LABELS[m].vi).join(', ');
  const rest = e.recommendation.rest.vi;
  // Bài chỉ có cơ không ánh xạ được (cardio thuần) thì ẩn cả mục (YC-20).
  const regions = exerciseRegions(e);

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <IllustrationPlaceholder label={strings.noIllustration} />
      <ThemedText variant="title" accessibilityRole="header">
        {displayName(e)}
      </ThemedText>
      <TagList tags={tags} />
      <View style={[styles.recommendation, { backgroundColor: colors.surface }]}>
        <ThemedText variant="subtitle">{e.recommendation.text.vi}</ThemedText>
        {rest !== NO_REST && <ThemedText muted>{strings.rest(rest)}</ThemedText>}
      </View>
      <Section title={strings.description}>
        <ThemedText>{e.description.vi}</ThemedText>
      </Section>
      {e.primaryMuscles.length > 0 && (
        <Section title={strings.primaryMuscles}>
          <ThemedText>{muscles(e.primaryMuscles)}</ThemedText>
        </Section>
      )}
      {e.secondaryMuscles.length > 0 && (
        <Section title={strings.secondaryMuscles}>
          <ThemedText>{muscles(e.secondaryMuscles)}</ThemedText>
        </Section>
      )}
      {regions.length > 0 && (
        <Section title={strings.muscleMap}>
          <MuscleMap regions={regions} />
        </Section>
      )}
      <Section title={strings.steps}>
        {/* Key theo vị trí: danh sách tĩnh, không thêm, xoá hay đổi thứ tự (ngoại lệ có chủ đích của react-native.md §8). */}
        {e.steps.map((step, i) => (
          <View key={i} style={styles.step}>
            {step.title ? (
              <ThemedText style={styles.stepTitle}>
                {strings.stepTitle(i + 1, step.title.vi)}
              </ThemedText>
            ) : null}
            <ThemedText>{step.title ? step.text.vi : `${i + 1}. ${step.text.vi}`}</ThemedText>
          </View>
        ))}
      </Section>
      {e.breathing && (
        <Section title={strings.breathing}>
          <ThemedText>{e.breathing.vi}</ThemedText>
        </Section>
      )}
      <Section title={strings.mistakes}>
        {e.mistakes.map((m, i) => (
          <ThemedText key={i}>{`• ${m.vi}`}</ThemedText>
        ))}
      </Section>
      <Section title={strings.safety}>
        <ThemedText>{e.safety.vi}</ThemedText>
      </Section>
      <SimilarList
        title={strings.similar}
        exercises={findSimilar(e, getExercises())}
        onOpen={onOpen}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  back: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    minHeight: 44,
    marginLeft: -spacing.xs,
  },
  content: {
    gap: spacing.md,
    paddingBottom: spacing.xl,
  },
  recommendation: {
    padding: spacing.md,
    borderRadius: 12,
    gap: spacing.xs,
  },
  step: {
    gap: spacing.xs,
  },
  stepTitle: {
    fontWeight: '600',
  },
});
