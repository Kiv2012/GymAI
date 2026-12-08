/**
 * @jest-environment node
 */
// Kiểm file danh mục đã commit (YC-02, YC-03, YC-06, YC-07, YC-08). File sinh bằng `pnpm data:exercises`.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { CURATED } from '../../../../scripts/exercise-data/curated';
import {
  EQUIPMENT_LABELS,
  KIND_LABELS,
  LEVEL_LABELS,
  MECHANIC_LABELS,
  MUSCLE_GROUP_LABELS,
  MUSCLE_LABELS,
  SUB_GROUP_LABELS,
} from '../labels';
import { exerciseCatalogSchema, type LocalizedText } from '../schema';

const text = readFileSync(join(__dirname, '../../../../assets/data/exercises.json'), 'utf8');
const catalog = exerciseCatalogSchema.parse(JSON.parse(text));
const { exercises } = catalog;

/** Mọi chuỗi tiếng Việt trong một giá trị bất kỳ (đi qua mọi object có cặp en/vi). */
function viStrings(value: unknown, path = ''): { path: string; vi: unknown }[] {
  if (Array.isArray(value)) return value.flatMap((v, i) => viStrings(v, `${path}[${i}]`));
  if (value && typeof value === 'object') {
    const record = value as Record<string, unknown>;
    const own = 'en' in record && 'vi' in record ? [{ path, vi: record.vi }] : [];
    return [
      ...own,
      ...Object.entries(record).flatMap(([k, v]) => viStrings(v, path ? `${path}.${k}` : k)),
    ];
  }
  return [];
}

describe('assets/data/exercises.json', () => {
  it('qua schema ExerciseCatalog, có nguồn và giấy phép', () => {
    expect(catalog.schemaVersion).toBe(1);
    expect(catalog.source).toEqual({
      name: 'free-exercise-db',
      url: 'https://github.com/yuhonas/free-exercise-db',
      license: 'Unlicense',
      commit: 'f00c92c7dcf1216a928a52c3706c7ce8e2f71ed5',
    });
  });

  it('có đúng 889 bài: 876 nguồn, 10 cardio, 3 mobility riêng; id duy nhất, sắp theo tên', () => {
    expect(exercises).toHaveLength(889);
    const cardio = exercises.filter((e) => e.id.startsWith('cardio:'));
    const ft = exercises.filter((e) => e.id.startsWith('ft-'));
    expect(cardio).toHaveLength(10);
    expect(ft).toHaveLength(3);
    expect(exercises.length - cardio.length - ft.length).toBe(876);
    expect(new Set(exercises.map((e) => e.id)).size).toBe(889);
    const names = exercises.map((e) => e.name);
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b, 'en')));
  });

  it('mọi bài viết tay đều có trong danh mục (id khớp nguồn)', () => {
    const ids = new Set(exercises.map((e) => e.id));
    const missing = Object.keys(CURATED).filter((id) => !ids.has(id));
    expect(missing).toEqual([]);
  });

  it('không có trường vi nào rỗng; số bước vi bằng số bước en', () => {
    const empty = exercises.flatMap((e) =>
      viStrings(e)
        .filter(({ vi }) => typeof vi !== 'string' || !vi.trim())
        .map(({ path }) => `${e.id}: ${path}`),
    );
    expect(empty).toEqual([]);
    for (const e of exercises) {
      for (const step of e.steps) expect(step.text.vi.trim()).not.toBe('');
    }
  });

  it('không chứa đường dẫn hay URL ảnh của free-exercise-db', () => {
    expect(text).not.toMatch(/raw\.githubusercontent|\.jpe?g|"images"/i);
  });

  it('mọi mã xuất hiện trong dữ liệu đều có nhãn vi', () => {
    const missing: string[] = [];
    const check = (table: Record<string, LocalizedText>, code: string | null, kind: string) => {
      if (code !== null && !table[code]?.vi.trim()) missing.push(`${kind}: ${code}`);
    };
    for (const e of exercises) {
      check(KIND_LABELS, e.kind, 'kind');
      e.groups.forEach((g) => check(MUSCLE_GROUP_LABELS, g, 'nhóm cơ'));
      e.subGroups?.forEach((g) => check(SUB_GROUP_LABELS, g, 'nhóm cơ con'));
      [...e.primaryMuscles, ...e.secondaryMuscles].forEach((m) => check(MUSCLE_LABELS, m, 'cơ'));
      check(EQUIPMENT_LABELS, e.equipment, 'dụng cụ');
      check(LEVEL_LABELS, e.level, 'độ khó');
      check(MECHANIC_LABELS, e.mechanic, 'cơ chế');
    }
    expect(missing).toEqual([]);
  });
});
