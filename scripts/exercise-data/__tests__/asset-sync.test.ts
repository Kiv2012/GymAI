/**
 * @jest-environment node
 */
// File danh mục đã commit phải khớp với nội dung nguồn trong repo: bản dịch, bài viết tay, bài bổ sung.
// Không cần mạng. Đỏ nghĩa là đã sửa nội dung mà quên chạy `pnpm data:exercises`.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import type { Exercise, ExerciseCatalog } from '../../../src/lib/exercise-catalog/schema.ts';
import { CURATED } from '../curated.ts';
import { EXTRA_EXERCISES } from '../extras.ts';
import { readBatches } from '../translate.ts';

const root = join(__dirname, '../../..');
const catalog = JSON.parse(
  readFileSync(join(root, 'assets/data/exercises.json'), 'utf8'),
) as ExerciseCatalog;
const byId = new Map(catalog.exercises.map((e) => [e.id, e]));
const HINT = 'chạy `pnpm data:exercises` để sinh lại';

describe('assets/data/exercises.json khớp nội dung nguồn', () => {
  it('bước en/vi của mọi bài đã dịch khớp file lô', () => {
    const stale: string[] = [];
    for (const { file, data } of readBatches(join(root, 'scripts/exercise-data/ban-dich/vi'))) {
      for (const [id, batch] of Object.entries(
        data as Record<string, { en: string[]; vi: string[] }>,
      )) {
        const steps = byId.get(id)?.steps ?? [];
        const same =
          JSON.stringify(steps.map((s) => s.text.en)) === JSON.stringify(batch.en) &&
          JSON.stringify(steps.map((s) => s.text.vi)) === JSON.stringify(batch.vi);
        if (!same) stale.push(`${file}: ${id}`);
      }
    }
    expect({ stale, hint: HINT }).toEqual({ stale: [], hint: HINT });
  });

  it('mọi bài viết tay có trong danh mục, nội dung viết tay khớp curated.ts', () => {
    const fields = [
      'name',
      'groups',
      'equipmentLabel',
      'description',
      'steps',
      'mistakes',
      'safety',
      'breathing',
    ] as const;
    const stale: string[] = [];
    for (const [id, curated] of Object.entries(CURATED)) {
      const exercise = byId.get(id);
      if (!exercise) {
        stale.push(`${id}: không có trong danh mục`);
        continue;
      }
      for (const field of fields) {
        if (curated[field] === undefined) continue;
        if (JSON.stringify(curated[field]) !== JSON.stringify(exercise[field as keyof Exercise])) {
          stale.push(`${id}: ${field}`);
        }
      }
    }
    expect({ stale, hint: HINT }).toEqual({ stale: [], hint: HINT });
  });

  it('các bài bổ sung (cardio, mobility riêng) khớp extras.ts', () => {
    const stale = EXTRA_EXERCISES.filter(
      (e) => JSON.stringify(byId.get(e.id)) !== JSON.stringify(e),
    ).map((e) => e.id);
    expect({ stale, hint: HINT }).toEqual({ stale: [], hint: HINT });
  });
});
