import { fireEvent, renderRouter, screen } from 'expo-router/testing-library';

const BENCH = '/exercise/Barbell_Bench_Press_-_Medium_Grip';

describe('trang chi tiết bài tập (YC-14)', () => {
  it('bài viết tay: tên, chip, gợi ý, bước có tiêu đề, cơ, cách thở, an toàn, khung ảnh', async () => {
    await renderRouter('./app', { initialUrl: BENCH });

    expect(screen.getByRole('header', { name: 'Barbell Bench Press' })).toBeOnTheScreen();
    expect(screen.getByLabelText('Chưa có ảnh minh hoạ')).toBeOnTheScreen();
    for (const tag of ['Thanh đòn, ghế', 'Compound', 'Sức mạnh', 'Người mới']) {
      expect(screen.getByText(tag)).toBeOnTheScreen();
    }
    expect(screen.getByText('4 × 6–10')).toBeOnTheScreen();
    expect(screen.getByText('Nghỉ 2–3 phút')).toBeOnTheScreen();
    expect(screen.getByText(/^Bài đẩy ngang nền tảng/)).toBeOnTheScreen();
    expect(screen.getByText('Vai, Tay sau')).toBeOnTheScreen();
    expect(screen.getByText('1. Chuẩn bị')).toBeOnTheScreen();
    expect(screen.getByText(/^Nằm sao cho mắt/)).toBeOnTheScreen();
    expect(screen.getByText(/Nảy thanh đòn khỏi ngực$/)).toBeOnTheScreen();
    for (const section of [
      'Mô tả',
      'Cơ chính',
      'Cơ phụ',
      'Các bước',
      'Cách thở',
      'Lỗi thường gặp',
      'An toàn',
    ]) {
      expect(screen.getByRole('header', { name: section })).toBeOnTheScreen();
    }
  });

  it('cardio: tên tiếng Việt, không có mục "Cách thở" hay "Cơ phụ", không có chip Compound', async () => {
    await renderRouter('./app', { initialUrl: '/exercise/cardio:run' });

    expect(screen.getByRole('header', { name: 'Chạy bộ' })).toBeOnTheScreen();
    expect(screen.queryByRole('header', { name: 'Cách thở' })).toBeNull();
    expect(screen.queryByRole('header', { name: 'Cơ phụ' })).toBeNull();
    expect(screen.queryByText('Compound')).toBeNull();
    expect(screen.getByText('30 phút')).toBeOnTheScreen();
  });

  it('nút quay lại đưa về danh sách', async () => {
    const router = await renderRouter('./app', { initialUrl: '/exercises' });
    await fireEvent.press(screen.getAllByRole('button', { name: /^3\/4 Sit-Up,/ })[0]!);
    expect(router.getPathname()).toBe('/exercise/3_4_Sit-Up');

    await fireEvent.press(screen.getByRole('button', { name: 'Quay lại' }));

    expect(router.getPathname()).toBe('/exercises');
  });

  it('mở thẳng bằng đường dẫn (không có lịch sử) thì nút quay lại vẫn về thư viện', async () => {
    const router = await renderRouter('./app', { initialUrl: BENCH });

    await fireEvent.press(screen.getByRole('button', { name: 'Quay lại' }));

    expect(router.getPathname()).toBe('/exercises');
  });
});
