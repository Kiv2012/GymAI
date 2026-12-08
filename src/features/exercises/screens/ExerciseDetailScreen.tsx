import { useLocalSearchParams } from 'expo-router';

import { ComingSoon } from '@/components/ui';
import { getExerciseById } from '@/lib/exercise-catalog';

import { displayName } from '../logic/display';

// Tạm thời ở NV5; nội dung chi tiết làm ở NV8.
export function ExerciseDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const exercise = getExerciseById(id);
  return <ComingSoon title={exercise ? displayName(exercise) : id} />;
}
