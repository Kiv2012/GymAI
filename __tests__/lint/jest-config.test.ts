/**
 * @jest-environment node
 */
// Test hồi quy cho jest.config.js: ngưỡng độ phủ không được hạ dưới 80% (AGENTS.md §2).
import type { Config } from 'jest';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const config = require('../../jest.config.js') as Config;

describe('jest.config.js: ngưỡng độ phủ', () => {
  it.each(['lines', 'branches', 'functions', 'statements'] as const)(
    '%s toàn cục từ 80% trở lên',
    (metric) => {
      expect(config.coverageThreshold?.global?.[metric]).toBeGreaterThanOrEqual(80);
    },
  );
});
