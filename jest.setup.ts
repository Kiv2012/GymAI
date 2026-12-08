// Thiết lập chung cho mọi test. Matcher của RNTL (toBeOnTheScreen, ...) đã có sẵn từ v13.

// Chế độ sáng/tối của hệ điều hành: mặc định 'light'; đổi trong test bằng mockColorScheme().
//
// Vì sao mock đường dẫn nội bộ của React Native:
// từ RN 0.88, hook useColorScheme đọc thẳng getColorScheme của module native, không đi qua
// Appearance, nên jest.spyOn(Appearance, 'getColorScheme') không còn tác dụng.
// Rủi ro: đây không phải API công khai. Khi nâng React Native, đường dẫn hoặc cách export có thể đổi;
// lúc đó jest.mock vẫn chạy nhưng không còn tác dụng, hoặc làm test sập.
// Khi nâng RN, kiểm lại bằng: pnpm test src/theme/__tests__/useTheme.test.tsx __tests__/app/tabs.test.tsx
// (các ca chế độ tối phải xanh). Nếu đỏ thì tìm lại nơi RN đọc chế độ màu và sửa mock ở đây.
jest.mock('react-native/Libraries/Utilities/useColorScheme', () => ({
  __esModule: true,
  default: jest.fn(() => 'light'),
}));

afterEach(() => {
  jest
    .requireMock<{ default: jest.Mock }>('react-native/Libraries/Utilities/useColorScheme')
    .default.mockImplementation(() => 'light');
});
