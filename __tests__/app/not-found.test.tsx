import { fireEvent, renderRouter, screen } from 'expo-router/testing-library';

describe('route không tồn tại', () => {
  it('hiện màn hình Không tìm thấy, chạm "Về trang chủ" thì về Home', async () => {
    const router = await renderRouter('./app', { initialUrl: '/khong-ton-tai' });

    expect(screen.getByRole('header', { name: 'Không tìm thấy' })).toBeOnTheScreen();

    await fireEvent.press(screen.getByRole('button', { name: 'Về trang chủ' }));

    expect(router.getPathname()).toBe('/');
    expect(await screen.findByRole('header', { name: 'Home' })).toBeOnTheScreen();
  });
});
