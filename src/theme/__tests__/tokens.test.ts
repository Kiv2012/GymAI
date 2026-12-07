import { colors } from '../tokens';

describe('theme tokens', () => {
  it('bộ màu light và dark có cùng tập khóa', () => {
    expect(Object.keys(colors.dark).sort()).toEqual(Object.keys(colors.light).sort());
  });
});
