// https://docs.expo.dev/guides/using-eslint/
const fs = require('node:fs');
const path = require('node:path');
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const prettierConfig = require('eslint-config-prettier/flat');

const featuresDir = path.join(__dirname, 'src/features');
const features = fs.existsSync(featuresDir)
  ? fs
      .readdirSync(featuresDir, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => d.name)
  : [];

// Ranh giới import (docs/quy-trinh/tieu-chuan/react-native.md §1):
// shared → features → app; feature không import feature khác.
const sharedDirs = ['./src/components', './src/theme', './src/lib', './src/db', './src/sync'];

module.exports = defineConfig([
  expoConfig,
  prettierConfig,
  {
    // File cấu hình chạy trên Node (CommonJS).
    files: ['*.config.js'],
    languageOptions: { globals: { __dirname: 'readonly' } },
  },
  {
    ignores: ['dist/*', 'coverage/*', '.expo/*', 'android/*', 'ios/*'],
  },
  {
    rules: {
      'import/no-restricted-paths': [
        'error',
        {
          zones: [
            ...features.map((f) => ({
              target: `./src/features/${f}`,
              from: './src/features',
              except: [`./${f}`],
              message:
                'Feature không được import feature khác; đưa phần dùng chung vào src/components hoặc src/lib.',
            })),
            {
              target: './src/features',
              from: './app',
              message: 'Feature không được import route trong app/.',
            },
            {
              target: sharedDirs,
              from: ['./src/features', './app'],
              message: 'Code dùng chung không được import features hay app/.',
            },
          ],
        },
      ],
    },
  },
  {
    // Typed linting: plugin và parser @typescript-eslint đã được eslint-config-expo đăng ký.
    // Chỉ áp cho TS (kể cả test) vì project service chỉ biết các file trong tsconfig.json.
    files: ['**/*.ts', '**/*.tsx'],
    languageOptions: {
      parserOptions: { projectService: true, tsconfigRootDir: __dirname },
    },
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/no-misused-promises': 'error',
      '@typescript-eslint/await-thenable': 'error',
    },
  },
  {
    // Helper test không được lọt vào code sản phẩm (và bundle app).
    // Luật trong flat config không gộp: khối sau đặt no-restricted-imports cho cùng file sẽ ghi đè khối này.
    // Cần cấm thêm mẫu import nào thì thêm vào patterns ở đây.
    files: ['src/**', 'app/**'],
    ignores: ['**/__tests__/**', '**/*.test.{ts,tsx}', 'src/test-utils/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@/test-utils', '@/test-utils/*', '**/test-utils', '**/test-utils/*'],
              message: 'Chỉ test mới được import src/test-utils.',
            },
          ],
        },
      ],
    },
  },
]);
