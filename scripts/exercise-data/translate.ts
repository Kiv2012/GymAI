// Ghép bản dịch tiếng Việt các bước thực hiện (YC-06).
// Mỗi lô là một file ban-dich/vi/lo-XX.json: { "<id>": { "en": [...], "vi": [...] } }.
// "en" chép nguyên các bước khác rỗng của nguồn, để người duyệt đọc song song và để phát hiện nguồn đổi.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { z } from 'zod';

import type { StepsVi } from './catalog.ts';
import { CURATED } from './curated.ts';
import type { RawExercise } from './source.ts';

const nonBlank = z.string().refine((s) => s.trim().length > 0, 'chuỗi rỗng');

const batchSchema = z.record(
  z.string(),
  z.object({ en: z.array(nonBlank).min(1), vi: z.array(nonBlank).min(1) }).strict(),
);

export type Batch = { file: string; data: unknown };

/** Các bước khác rỗng của nguồn: đúng những bước cần dịch. */
function sourceSteps(raw: RawExercise): string[] {
  return raw.instructions.filter((s) => s.trim());
}

function hasCuratedSteps(id: string): boolean {
  return Boolean(CURATED[id]?.steps);
}

/** Kiểm và gộp các lô thành bản đồ id → các bước tiếng Việt. */
export function mergeTranslations(
  batches: readonly Batch[],
  source: readonly RawExercise[],
): StepsVi {
  const byId = new Map(source.map((r) => [r.id, r]));
  const seenIn = new Map<string, string>();
  const stepsVi = new Map<string, readonly string[]>();

  for (const { file, data } of batches) {
    const parsed = batchSchema.safeParse(data);
    if (!parsed.success) {
      const fields = parsed.error.issues.map((i) => i.path.join('.')).join(', ');
      throw new Error(`${file} sai cấu trúc ở: ${fields}`);
    }
    for (const [id, { en, vi }] of Object.entries(parsed.data)) {
      const where = `${file}, ${id}`;
      const raw = byId.get(id);
      if (!raw) throw new Error(`${where}: id không có trong nguồn`);
      if (hasCuratedSteps(id)) {
        throw new Error(`${where}: bài viết tay đã có bản Việt, không dịch đè`);
      }
      const earlier = seenIn.get(id);
      if (earlier) throw new Error(`${where}: đã dịch ở ${earlier}`);

      const original = sourceSteps(raw);
      if (en.length !== original.length) {
        throw new Error(
          `${where}: bản en trong lô có ${en.length} bước, nguồn có ${original.length} bước (nguồn đã đổi?)`,
        );
      }
      if (vi.length !== original.length) {
        throw new Error(
          `${where}: bản dịch có ${vi.length} bước, bản gốc có ${original.length} bước`,
        );
      }
      const changed = original.findIndex((step, i) => step !== en[i]);
      if (changed >= 0) {
        throw new Error(`${where}: bước ${changed + 1} tiếng Anh khác nguồn`);
      }
      seenIn.set(id, file);
      stepsVi.set(id, vi);
    }
  }
  return stepsVi;
}

/** Id các bài cần bản dịch mà chưa có (bài viết tay đã có bước song ngữ thì bỏ qua). */
export function missingTranslations(source: readonly RawExercise[], stepsVi: StepsVi): string[] {
  return source.filter((r) => !hasCuratedSteps(r.id) && !stepsVi.has(r.id)).map((r) => r.id);
}

/** Đọc mọi file lo-*.json trong thư mục, theo thứ tự tên. */
export function readBatches(dir: string): Batch[] {
  return readdirSync(dir)
    .filter((f) => /^lo-\d+\.json$/.test(f))
    .sort()
    .map((file) => ({ file, data: JSON.parse(readFileSync(join(dir, file), 'utf8')) as unknown }));
}
