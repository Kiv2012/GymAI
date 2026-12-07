// Thiết lập chung cho mọi test. Matcher của RNTL (toBeOnTheScreen, ...) đã có sẵn từ v13.

// Chế độ sáng/tối của hệ điều hành: mặc định 'light'; đổi trong test bằng mockColorScheme().
jest.mock('react-native/Libraries/Utilities/useColorScheme', () => ({
  __esModule: true,
  default: jest.fn(() => 'light'),
}));

afterEach(() => {
  jest
    .requireMock<{ default: jest.Mock }>('react-native/Libraries/Utilities/useColorScheme')
    .default.mockImplementation(() => 'light');
});
