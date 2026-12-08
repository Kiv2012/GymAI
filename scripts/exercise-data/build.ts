// Điểm vào `pnpm data:exercises`: sinh assets/data/exercises.json. Logic nằm ở generate.ts.
import { fileURLToPath } from 'node:url';

import { generateCatalogFile } from './generate.ts';

const root = fileURLToPath(new URL('../../', import.meta.url));

try {
  const count = await generateCatalogFile({
    fetch,
    translationsDir: `${root}scripts/exercise-data/ban-dich/vi`,
    outFile: `${root}assets/data/exercises.json`,
  });
  console.log(`Đã ghi assets/data/exercises.json: ${count} bài.`);
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
