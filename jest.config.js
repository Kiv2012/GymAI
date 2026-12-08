/** @type {import('jest').Config} */
module.exports = {
  preset: 'jest-expo',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    'app/**/*.{ts,tsx}',
    'scripts/**/*.ts',
    '!**/*.d.ts',
    '!**/__tests__/**',
    '!src/test-utils/**',
    // Điểm vào script chỉ đọc/ghi file và gọi mạng; logic nằm ở các module được test.
    '!scripts/**/build.ts',
  ],
  coverageThreshold: {
    global: { lines: 80, branches: 80, functions: 80, statements: 80 },
  },
};
