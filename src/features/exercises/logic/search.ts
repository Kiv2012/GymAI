// Chỉ mục tìm kiếm không dấu (YC-12, YC-17): chuẩn hoá chữ của mỗi bài đúng một lần.
import {
  EQUIPMENT_LABELS,
  MUSCLE_GROUP_LABELS,
  SUB_GROUP_LABELS,
  type Exercise,
  type LocalizedText,
} from '@/lib/exercise-catalog';

import { normalizeText } from './normalize';

/** Chữ đã chuẩn hoá của từng bài, theo id. */
export type SearchIndex = ReadonlyMap<string, string>;

const both = (label: LocalizedText) => [label.en, label.vi];

function searchableText(e: Exercise): string {
  return [
    e.name,
    e.nameVi ?? '',
    ...e.groups.flatMap((g) => both(MUSCLE_GROUP_LABELS[g])),
    ...e.subGroups.flatMap((s) => both(SUB_GROUP_LABELS[s])),
    ...both(EQUIPMENT_LABELS[e.equipment]),
    ...(e.equipmentLabel ? both(e.equipmentLabel) : []),
  ].join(' ');
}

/** Dựng chỉ mục một lần cho cả danh mục. */
export function buildSearchIndex(exercises: readonly Exercise[]): SearchIndex {
  return new Map(exercises.map((e) => [e.id, normalizeText(searchableText(e))]));
}

/** Tách chữ tìm thành các từ đã chuẩn hoá; chuỗi rỗng cho mảng rỗng. */
export function queryWords(query: string): string[] {
  const normalized = normalizeText(query);
  return normalized === '' ? [] : normalized.split(' ');
}

/** Bài khớp khi chữ của nó chứa đủ mọi từ. */
export function matchesWords(index: SearchIndex, id: string, words: readonly string[]): boolean {
  const text = index.get(id) ?? '';
  return words.every((w) => text.includes(w));
}
