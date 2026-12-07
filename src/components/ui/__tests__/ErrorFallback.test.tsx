import { fireEvent, screen } from '@testing-library/react-native';

import { renderWithProviders } from '@/test-utils/render';

import { ErrorFallback } from '../ErrorFallback';

describe('ErrorFallback', () => {
  it('hiển thị thông báo lỗi và chạm "Thử lại" thì gọi retry', async () => {
    const retry = jest.fn();

    await renderWithProviders(<ErrorFallback error={new Error('hỏng')} retry={retry} />);

    expect(screen.getByRole('header', { name: 'Đã có lỗi xảy ra' })).toBeOnTheScreen();
    expect(screen.queryByText('hỏng')).not.toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Thử lại' }));
    expect(retry).toHaveBeenCalledTimes(1);
  });

  it('chạm "Thử lại" vẫn gọi retry khi retry trả về promise', async () => {
    const retry = jest.fn<Promise<void>, []>().mockResolvedValue(undefined);

    await renderWithProviders(<ErrorFallback error={new Error('hỏng')} retry={retry} />);

    await fireEvent.press(screen.getByRole('button', { name: 'Thử lại' }));
    expect(retry).toHaveBeenCalledTimes(1);
  });
});
