import type { ColorSchemeName } from 'react-native';

/** Giả lập chế độ sáng/tối của hệ điều hành cho test hiện tại (xem jest.setup.ts). */
export function mockColorScheme(scheme: ColorSchemeName | null) {
  jest
    .requireMock<{ default: jest.Mock }>('react-native/Libraries/Utilities/useColorScheme')
    .default.mockImplementation(() => scheme);
}
