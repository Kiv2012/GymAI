/** @type {import('jest').Config} */
module.exports = {
  preset: 'jest-expo',
  // Mẫu của jest-expo, thêm @shopify/flash-list: thư viện này phát hành dạng ESM nên Jest phải biên dịch.
  transformIgnorePatterns: [
    '/node_modules/(?!(.pnpm|react-native|@react-native|@react-native-community|expo|@expo|@expo-google-fonts|react-navigation|@react-navigation|@sentry/react-native|native-base|standard-navigation|@shopify/flash-list))',
    '/node_modules/react-native-reanimated/plugin/',
    '/node_modules/@react-native/babel-preset/',
  ],
  // jestSetup.js của FlashList giả kích thước layout, để danh sách render được dòng trong Jest.
  setupFiles: ['@shopify/flash-list/jestSetup'],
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
