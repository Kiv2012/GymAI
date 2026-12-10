import { fireEvent, renderRouter, screen, within } from 'expo-router/testing-library';

import { displayName } from '@/features/exercises/logic/display';
import { findSimilar } from '@/features/exercises/logic/similar';
import { getExerciseById, getExercises } from '@/lib/exercise-catalog';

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
    // Dữ liệu ghi rest là "—": không hiện "Nghỉ —".
    expect(screen.queryByText(/^Nghỉ/)).toBeNull();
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

describe('bài tương tự (YC-15)', () => {
  const bench = getExerciseById('Barbell_Bench_Press_-_Medium_Grip')!;
  const similar = findSimilar(bench, getExercises());

  it('bench press có mục "Bài tương tự" với đúng các bài đã chọn, không có chính nó', async () => {
    await renderRouter('./app', { initialUrl: BENCH });

    const list = within(screen.getByTestId('similar-list'));
    expect(screen.getByRole('header', { name: 'Bài tương tự' })).toBeOnTheScreen();
    const rows = list.getAllByRole('button');
    expect(rows).toHaveLength(similar.length);
    similar.forEach((e, i) => {
      expect(rows[i]).toHaveAccessibleName(new RegExp(`^${escape(displayName(e))},`));
    });
    expect(list.queryByRole('button', { name: /^Barbell Bench Press,/ })).toBeNull();
  });

  it('chạm một bài tương tự thì mở bài đó; quay lại thì về bench press', async () => {
    const router = await renderRouter('./app', { initialUrl: BENCH });
    const target = similar[0]!;

    await fireEvent.press(within(screen.getByTestId('similar-list')).getAllByRole('button')[0]!);

    expect(router.getPathname()).toBe(`/exercise/${target.id}`);
    expect(await screen.findByRole('header', { name: displayName(target) })).toBeOnTheScreen();

    await fireEvent.press(screen.getByRole('button', { name: 'Quay lại' }));

    expect(router.getPathname()).toBe(BENCH);
    expect(screen.getByRole('header', { name: 'Barbell Bench Press' })).toBeOnTheScreen();
  });
});

describe('id không tồn tại (YC-16)', () => {
  it('hiện "Không tìm thấy bài tập"; chạm nút thì về thư viện', async () => {
    const router = await renderRouter('./app', { initialUrl: '/exercise/khong-ton-tai' });

    expect(screen.getByRole('header', { name: 'Không tìm thấy bài tập' })).toBeOnTheScreen();

    await fireEvent.press(screen.getByRole('button', { name: 'Về thư viện' }));

    expect(router.getPathname()).toBe('/exercises');
    expect(screen.getByRole('header', { name: 'Bài tập' })).toBeOnTheScreen();
  });
});

function escape(text: string) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

describe('trang chi tiết: mục "Vùng cơ" (YC-20)', () => {
  /** Vùng trên hình. Hình ẩn với trình đọc màn hình (YC-20) nên phải tìm cả phần ẩn. */
  const region = (side: 'front' | 'back', slug: string) =>
    screen.getByTestId(`body-${side}-${slug}`, { includeHiddenElements: true });

  const intensity = (side: 'front' | 'back', slug: string) => {
    const text = region(side, slug).props.accessibilityValue.text as string;
    const m = /^intensity:(\d+)/.exec(text);
    if (m === null) throw new Error(`accessibilityValue lạ: ${text}`);
    return Number(m[1]);
  };

  it('bench press: có mục "Vùng cơ" với hình trước và sau', async () => {
    await renderRouter('./app', { initialUrl: BENCH });

    expect(screen.getByRole('header', { name: 'Vùng cơ' })).toBeOnTheScreen();
    expect(screen.getByTestId('body-front', { includeHiddenElements: true })).toBeOnTheScreen();
    expect(screen.getByTestId('body-back', { includeHiddenElements: true })).toBeOnTheScreen();
  });

  it('bench press: chest tô đậm (mức 1); deltoids và triceps tô nhạt (mức 2)', async () => {
    await renderRouter('./app', { initialUrl: BENCH });

    expect(intensity('front', 'chest')).toBe(1);
    expect(intensity('front', 'deltoids')).toBe(2);
    expect(intensity('front', 'triceps')).toBe(2);
    // Mặt sau cũng tô các vùng có ở mặt đó.
    expect(intensity('back', 'deltoids')).toBe(2);
    expect(intensity('back', 'triceps')).toBe(2);
    // Vùng không liên quan thì không tô.
    expect(intensity('front', 'quadriceps')).toBe(0);
    expect(intensity('back', 'hamstring')).toBe(0);
  });

  it('hình ẩn với trình đọc màn hình, vì "Cơ chính" và "Cơ phụ" đã đọc bằng chữ', async () => {
    await renderRouter('./app', { initialUrl: BENCH });

    expect(screen.queryByLabelText('Bản đồ cơ, mặt trước')).toBeNull();
    expect(screen.queryByLabelText('Bản đồ cơ, mặt sau')).toBeNull();
    expect(screen.queryByTestId('body-front')).toBeNull();
    expect(screen.getByText('Vai, Tay sau')).toBeOnTheScreen();
  });

  it('chạm vùng cơ trên trang chi tiết không điều hướng đi đâu (chỉ để xem)', async () => {
    const router = await renderRouter('./app', { initialUrl: BENCH });

    await fireEvent.press(region('front', 'chest'));

    expect(router.getPathname()).toBe('/exercise/Barbell_Bench_Press_-_Medium_Grip');
  });

  it('cardio:run không có mục "Vùng cơ" vì không ánh xạ được cơ nào', async () => {
    await renderRouter('./app', { initialUrl: '/exercise/cardio:run' });

    expect(screen.queryByRole('header', { name: 'Vùng cơ' })).toBeNull();
    expect(screen.queryByTestId('body-front', { includeHiddenElements: true })).toBeNull();
  });

  it('mục "Vùng cơ" nằm ngay sau mục "Cơ phụ"', async () => {
    await renderRouter('./app', { initialUrl: BENCH });

    const headers = screen
      .getAllByRole('header')
      .map((h) => h.props.children as string)
      .filter((t) => typeof t === 'string');

    expect(headers.indexOf('Vùng cơ')).toBe(headers.indexOf('Cơ phụ') + 1);
  });

  it('không có cơ phụ thì mục "Vùng cơ" nằm ngay sau "Cơ chính"', async () => {
    await renderRouter('./app', { initialUrl: '/exercise/3_4_Sit-Up' });

    const headers = screen
      .getAllByRole('header')
      .map((h) => h.props.children as string)
      .filter((t) => typeof t === 'string');

    expect(headers).not.toContain('Cơ phụ');
    expect(headers.indexOf('Vùng cơ')).toBe(headers.indexOf('Cơ chính') + 1);
    expect(intensity('front', 'abs')).toBe(1);
    expect(intensity('front', 'chest')).toBe(0);
  });
});
