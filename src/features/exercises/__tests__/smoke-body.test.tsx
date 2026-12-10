// Nháp của nhiệm vụ 1: xác nhận react-native-body-highlighter + react-native-svg render được
// trong Jest (CJS, không cần transformIgnorePatterns). Test thật chuyển sang BodyMap.test.tsx ở nhiệm vụ 4.
import Body from 'react-native-body-highlighter';

import { renderWithProviders } from '../../../test-utils/render';

describe('react-native-body-highlighter trong Jest', () => {
  it('render được mặt trước', () => {
    expect(() => renderWithProviders(<Body data={[]} side="front" gender="male" />)).not.toThrow();
  });

  it('render được mặt sau', () => {
    expect(() => renderWithProviders(<Body data={[]} side="back" gender="male" />)).not.toThrow();
  });
});
