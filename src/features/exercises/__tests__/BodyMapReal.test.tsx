// Test với thư viện thật (không mock): react-native-body-highlighter + react-native-svg
// phải render được trong Jest, và bảng SLUGS_BY_SIDE phải khớp tài sản của thư viện.
// Tách khỏi BodyMap.test.tsx vì file đó mock thư viện cho cả file.
import { renderWithProviders } from '@/test-utils/render';

import { BodyMap } from '../components/BodyMap';
import { SLUGS_BY_SIDE } from '../logic/bodyMap';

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
