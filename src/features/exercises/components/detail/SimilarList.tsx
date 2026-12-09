import type { Exercise } from '@/lib/exercise-catalog';

import { ExerciseRow } from '../ExerciseRow';

import { Section } from './Section';

export type SimilarListProps = {
  title: string;
  exercises: readonly Exercise[];
  onOpen: (exercise: Exercise) => void;
};

/** Mục "Bài tương tự" (YC-15); không có bài nào thì ẩn cả mục. */
export function SimilarList({ title, exercises, onOpen }: SimilarListProps) {
  if (exercises.length === 0) return null;

  return (
    <Section title={title} testID="similar-list">
      {exercises.map((e) => (
        <ExerciseRow key={e.id} exercise={e} onPress={onOpen} />
      ))}
    </Section>
  );
}
