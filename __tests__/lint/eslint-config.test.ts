/**
 * @jest-environment node
 */
// Test hồi quy cho eslint.config.js: nếu sửa cấu hình làm một luật mất tác dụng thì test này đỏ.
// Nội dung được lint qua lintText với filePath trỏ vào thư mục thật của repo (file không cần tồn tại).
import path from 'node:path';

import { ESLint, type Linter } from 'eslint';

const root = path.resolve(__dirname, '../..');
// Jest không chạy được dynamic import mà ESLint dùng để nạp file cấu hình,
// nên nạp eslint.config.js bằng require rồi truyền thẳng vào.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const config = require('../../eslint.config.js') as Linter.Config[];

// File Probe là file ảo, không có trên đĩa nên project service không thấy. Chỉ trong test này,
// cho chúng vào "default project" dùng chính tsconfig.json của repo. Luật vẫn lấy từ cấu hình thật.
const probeFiles = [
  'src/*/Probe.ts',
  'src/*/Probe.test.ts',
  'src/*/*/Probe.ts',
  'src/*/*/__tests__/Probe.test.tsx',
  'src/features/*/screens/Probe.ts',
  'app/probe.ts',
];
const probeProject: Linter.Config = {
  files: probeFiles,
  languageOptions: {
    parserOptions: {
      projectService: { allowDefaultProject: probeFiles, defaultProject: 'tsconfig.json' },
      tsconfigRootDir: root,
    },
  },
};

const eslint = new ESLint({
  cwd: root,
  overrideConfigFile: true,
  overrideConfig: [...config, probeProject],
});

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

describe('eslint.config.js: src/test-utils chỉ dành cho test', () => {
  const testUtilsMessage = 'Chỉ test mới được import src/test-utils';

  it('chặn màn hình import @/test-utils', async () => {
    const messages = await lint(
      'src/features/home/screens/Probe.ts',
      "import { safeAreaMetrics } from '@/test-utils/render';\nexport const probe = safeAreaMetrics;\n",
    );
    expect(messages.map((m) => m.message).join('\n')).toContain(testUtilsMessage);
  });

  it('chặn import test-utils bằng đường dẫn tương đối', async () => {
    const messages = await lint(
      'src/components/ui/Probe.ts',
      "import { safeAreaMetrics } from '../../test-utils/render';\nexport const probe = safeAreaMetrics;\n",
    );
    expect(messages.map((m) => m.message).join('\n')).toContain(testUtilsMessage);
  });

  it('chặn route trong app/ import test-utils', async () => {
    const messages = await lint(
      'app/probe.ts',
      "import { safeAreaMetrics } from '@/test-utils/render';\nexport const probe = safeAreaMetrics;\n",
    );
    expect(messages.map((m) => m.message).join('\n')).toContain(testUtilsMessage);
  });

  it.each(['src/components/ui/__tests__/Probe.test.tsx', 'src/theme/Probe.test.ts'])(
    'cho phép file test %s import test-utils',
    async (file) => {
      const ids = await ruleIds(
        file,
        "import { safeAreaMetrics } from '@/test-utils/render';\nexport const probe = safeAreaMetrics;\n",
      );
      expect(ids).not.toContain('no-restricted-imports');
    },
  );
});

describe('eslint.config.js: typed linting cho .ts/.tsx', () => {
  it('chặn kiểu any tường minh', async () => {
    const ids = await ruleIds('src/lib/Probe.ts', 'export const probe: any = 1;\n');
    expect(ids).toContain('@typescript-eslint/no-explicit-any');
  });

  it('chặn promise bị bỏ quên (quên await)', async () => {
    const ids = await ruleIds(
      'src/lib/Probe.ts',
      'async function load(): Promise<number> {\n  return 1;\n}\nexport function probe(): void {\n  load();\n}\n',
    );
    expect(ids).toContain('@typescript-eslint/no-floating-promises');
  });

  it('chặn hàm async truyền vào chỗ chờ hàm trả về void', async () => {
    const ids = await ruleIds(
      'src/lib/Probe.ts',
      'type Props = { onPress: () => void };\nexport const probe: Props = {\n  onPress: async () => {\n    await Promise.resolve();\n  },\n};\n',
    );
    expect(ids).toContain('@typescript-eslint/no-misused-promises');
  });

  it('chặn await một giá trị không phải promise', async () => {
    const ids = await ruleIds(
      'src/lib/Probe.ts',
      'export async function probe(): Promise<number> {\n  return await 1;\n}\n',
    );
    expect(ids).toContain('@typescript-eslint/await-thenable');
  });

  it('chặn quên await trong file test', async () => {
    const ids = await ruleIds(
      'src/components/ui/__tests__/Probe.test.tsx',
      "import { render } from '@testing-library/react-native';\nimport { Text } from 'react-native';\n\nit('probe', () => {\n  render(<Text>x</Text>);\n});\n",
    );
    expect(ids).toContain('@typescript-eslint/no-floating-promises');
  });

  it('không áp luật typed cho file .js', async () => {
    // Có promise bị bỏ quên: nếu luật typed lọt sang .js thì sẽ báo no-floating-promises,
    // hoặc báo lỗi fatal vì project service không biết file này.
    const messages = await lint(
      'probe.config.js',
      'async function load() {\n  return 1;\n}\nload();\nmodule.exports = load;\n',
    );
    const typedRules = [
      '@typescript-eslint/no-floating-promises',
      '@typescript-eslint/no-misused-promises',
      '@typescript-eslint/await-thenable',
    ];
    expect(messages.filter((m) => m.ruleId && typedRules.includes(m.ruleId))).toEqual([]);
    expect(messages.filter((m) => m.fatal)).toEqual([]);
  });
});
