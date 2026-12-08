// Sinh file danh mục: tải nguồn ghim, ghép bản dịch, làm giàu, kiểm schema, rồi mới ghi (YC-01, YC-10).
// Mọi bước kiểm chạy trước khi ghi, và ghi qua file tạm rồi đổi tên, nên lỗi ở đâu thì file cũ vẫn giữ nguyên.
import { mkdirSync, renameSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

import { buildCatalog, serializeCatalog } from './catalog.ts';
import { fetchRawExercises, SOURCE } from './source.ts';
import { mergeTranslations, readBatches } from './translate.ts';

type Options = {
  fetch: Parameters<typeof fetchRawExercises>[0]['fetch'];
  translationsDir: string;
  outFile: string;
  expectedSha256?: string;
};

/** Trả về số bài đã ghi. */
export async function generateCatalogFile({
  fetch,
  translationsDir,
  outFile,
  expectedSha256 = SOURCE.sha256,
}: Options): Promise<number> {
  const raw = await fetchRawExercises({ fetch, expectedSha256 });
  const stepsVi = mergeTranslations(readBatches(translationsDir), raw);
  const catalog = buildCatalog(raw, stepsVi);

  mkdirSync(dirname(outFile), { recursive: true });
  const tmp = `${outFile}.tmp`;
  writeFileSync(tmp, serializeCatalog(catalog));
  renameSync(tmp, outFile);
  return catalog.exercises.length;
}
