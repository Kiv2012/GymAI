// Bài tương tự (YC-15): cùng loại, có nhóm cơ chính của bài đang xem; xếp theo điểm rồi theo tên.
import type { Exercise } from '@/lib/exercise-catalog';

import { displayName } from './display';

export const MAX_SIMILAR = 6;

function score(current: Exercise, other: Exercise): number {
  return (
    (other.groups[0] === current.groups[0] ? 2 : 0) +
    (other.equipment === current.equipment ? 1 : 0) +
    (other.mechanic === current.mechanic ? 1 : 0) +
    (other.level === current.level ? 1 : 0)
  );
}

export function findSimilar(current: Exercise, exercises: readonly Exercise[]): Exercise[] {
  const mainGroup = current.groups[0];
  return exercises
    .filter(
      (e) =>
        e.id !== current.id &&
        e.kind === current.kind &&
        mainGroup !== undefined &&
        e.groups.includes(mainGroup),
    )
    .map((e) => ({ e, score: score(current, e), name: displayName(e) }))
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name, 'vi'))
    .slice(0, MAX_SIMILAR)
    .map(({ e }) => e);
}
