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

/** Bài cần bản dịch: không viết tay bước, và nguồn còn ít nhất một bước khác rỗng. */
function needsTranslation(raw: RawExercise): boolean {
  return !hasCuratedSteps(raw.id) && sourceSteps(raw).length > 0;
}

/** Id các bài cần bản dịch mà chưa có. */
export function missingTranslations(source: readonly RawExercise[], stepsVi: StepsVi): string[] {
  return source.filter((r) => needsTranslation(r) && !stepsVi.has(r.id)).map((r) => r.id);
}

/**
 * Id các bài nguồn không còn bước nào sau khi bỏ bước rỗng, mà chưa có bước viết tay.
 * Không dịch được (lô yêu cầu ít nhất một bước), phải viết bước trong curated.ts.
 */
export function missingSteps(source: readonly RawExercise[]): string[] {
  return source
    .filter((r) => !hasCuratedSteps(r.id) && sourceSteps(r).length === 0)
    .map((r) => r.id);
}

/**
 * Các khoá ở cấp ngoài cùng của một object JSON, theo thứ tự xuất hiện, kể cả khoá trùng.
 * Cần vì JSON.parse âm thầm giữ bản sau cùng khi một id lặp lại, làm mất bản dịch đã duyệt.
 */
function topLevelKeys(text: string): string[] {
  const keys: string[] = [];
  let depth = 0;
  let start = -1;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (start >= 0) {
      if (ch === '\\') i++;
      else if (ch === '"') {
        const literal = text.slice(start, i + 1);
        if (depth === 1 && /^\s*:/.test(text.slice(i + 1)))
          keys.push(JSON.parse(literal) as string);
        start = -1;
      }
    } else if (ch === '"') start = i;
    else if (ch === '{' || ch === '[') depth++;
    else if (ch === '}' || ch === ']') depth--;
  }
  return keys;
}

function parseBatch(file: string, text: string): unknown {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch (error) {
    throw new Error(`${file}: JSON lỗi: ${error instanceof Error ? error.message : String(error)}`);
  }
  const counts = new Map<string, number>();
  for (const key of topLevelKeys(text)) counts.set(key, (counts.get(key) ?? 0) + 1);
  for (const [key, count] of counts) {
    if (count > 1) throw new Error(`${file}: id ${key} xuất hiện ${count} lần`);
  }
  return data;
}

/** Đọc mọi file lo-*.json trong thư mục, theo thứ tự tên. */
export function readBatches(dir: string): Batch[] {
  return readdirSync(dir)
    .filter((f) => /^lo-\d+\.json$/.test(f))
    .sort()
    .map((file) => ({ file, data: parseBatch(file, readFileSync(join(dir, file), 'utf8')) }));
}
