import { renderRouter, screen } from 'expo-router/testing-library';

function Boom(): never {
  throw new Error('nổ khi render');
}

describe('ErrorBoundary ở gốc', () => {
  beforeEach(() => jest.spyOn(console, 'error').mockImplementation(() => {}));
  afterEach(() => jest.restoreAllMocks());

  it('màn hình ném lỗi lúc render thì hiện màn hình lỗi có nút Thử lại', async () => {
    await renderRouter(
      { appDir: './app', overrides: { 'boom.tsx': Boom } },
      { initialUrl: '/boom' },
    );

    expect(screen.getByRole('header', { name: 'Đã có lỗi xảy ra' })).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'Thử lại' })).toBeOnTheScreen();
  });
});
