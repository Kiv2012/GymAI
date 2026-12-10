// Test với thư viện thật: react-native-body-highlighter + react-native-svg phải render được
// trong Jest, và bảng SLUGS_BY_SIDE phải khớp tài sản của thư viện.
//
// Phải gọi jest.unmock: __mocks__/react-native-body-highlighter.tsx ở gốc repo được Jest áp
// TỰ ĐỘNG cho gói trong node_modules, không cần jest.mock. Thiếu dòng này thì file vẫn xanh
// nhưng chỉ kiểm cái mock, không kiểm thư viện thật.
// Tách khỏi BodyMapComponent.test.tsx vì mock áp cho cả file.
// Babel (babel-plugin-jest-hoist) đưa jest.unmock lên trước các import khi chạy.
import { renderWithProviders } from '@/test-utils/render';

import { BodyMap } from '../components/BodyMap';
import { SLUGS_BY_SIDE } from '../logic/bodyMap';

jest.unmock('react-native-body-highlighter');

describe('BodyMap với thư viện thật (YC-22)', () => {
  it('render được mặt trước, không lỗi', async () => {
    await renderWithProviders(<BodyMap side="front" regions={[{ slug: 'chest', intensity: 1 }]} />);
  });

  it('render được mặt sau, không lỗi', async () => {
    await renderWithProviders(
      <BodyMap
        side="back"
        regions={[{ slug: 'gluteal', intensity: 2 }]}
        onRegionPress={jest.fn()}
      />,
    );
  });
});

describe('SLUGS_BY_SIDE khớp tài sản của thư viện', () => {
  it('đúng danh sách vùng của bodyFront và bodyBack', () => {
    const { bodyFront } = jest.requireActual<{ bodyFront: { slug?: string }[] }>(
      'react-native-body-highlighter/dist/assets/bodyFront',
    );
    const { bodyBack } = jest.requireActual<{ bodyBack: { slug?: string }[] }>(
      'react-native-body-highlighter/dist/assets/bodyBack',
    );

    expect([...SLUGS_BY_SIDE.front].sort()).toEqual(bodyFront.map((p) => p.slug).sort());
    expect([...SLUGS_BY_SIDE.back].sort()).toEqual(bodyBack.map((p) => p.slug).sort());
  });
});
