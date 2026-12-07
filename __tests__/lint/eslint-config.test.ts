/**
 * @jest-environment node
 */
// Test hồi quy cho eslint.config.js: nếu sửa cấu hình làm một luật mất tác dụng thì test này đỏ.
// Nội dung được lint qua lintText với filePath trỏ vào thư mục thật của repo (file không cần tồn tại).
import path from 'node:path';

import { ESLint } from 'eslint';

const root = path.resolve(__dirname, '../..');
// Jest không chạy được dynamic import mà ESLint dùng để nạp file cấu hình,
// nên nạp eslint.config.js bằng require rồi truyền thẳng vào.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const config = require('../../eslint.config.js') as ESLint.Options['overrideConfig'];
const eslint = new ESLint({ cwd: root, overrideConfigFile: true, overrideConfig: config });

async function lint(relativePath: string, code: string) {
  const [result] = await eslint.lintText(code, { filePath: path.join(root, relativePath) });
  return result?.messages ?? [];
}

async function ruleIds(relativePath: string, code: string) {
  return (await lint(relativePath, code)).map((m) => m.ruleId);
}

jest.setTimeout(30_000);

describe('eslint.config.js: ranh giới import', () => {
  it('chặn feature import feature khác', async () => {
    const ids = await ruleIds(
      'src/features/workout/screens/Probe.ts',
      "import { ExercisesScreen } from '@/features/exercises/screens/ExercisesScreen';\nexport const probe = ExercisesScreen;\n",
    );
    expect(ids).toContain('import/no-restricted-paths');
  });

  it('cho phép import trong chính feature của mình (đối chứng)', async () => {
    const ids = await ruleIds(
      'src/features/exercises/screens/Probe.ts',
      "import { ExercisesScreen } from '@/features/exercises/screens/ExercisesScreen';\nexport const probe = ExercisesScreen;\n",
    );
    expect(ids).not.toContain('import/no-restricted-paths');
  });

  it('chặn feature import route trong app/', async () => {
    const ids = await ruleIds(
      'src/features/home/screens/Probe.ts',
      "import NotFound from '../../../../app/+not-found';\nexport const probe = NotFound;\n",
    );
    expect(ids).toContain('import/no-restricted-paths');
  });

  it('chặn code dùng chung import feature', async () => {
    const ids = await ruleIds(
      'src/components/ui/Probe.ts',
      "import { HomeScreen } from '@/features/home/screens/HomeScreen';\nexport const probe = HomeScreen;\n",
    );
    expect(ids).toContain('import/no-restricted-paths');
  });
});
