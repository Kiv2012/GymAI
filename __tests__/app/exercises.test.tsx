import { fireEvent, renderRouter, screen, within } from 'expo-router/testing-library';
import { StyleSheet, type ViewStyle } from 'react-native';

import {
  EMPTY_FILTERS,
  filterExercises,
  type ExerciseFilters,
} from '@/features/exercises/logic/filter';
import { buildSearchIndex } from '@/features/exercises/logic/search';
import { getExercises } from '@/lib/exercise-catalog';

const ALL = getExercises();
const TOTAL = ALL.length;
const INDEX = buildSearchIndex(ALL);
const countFor = (filters: Partial<ExerciseFilters>) =>
  filterExercises(ALL, INDEX, { ...EMPTY_FILTERS, ...filters }).length;

const chip = (name: string) => screen.getByRole('button', { name });
const searchBox = () => screen.getByLabelText('Tìm bài tập');

async function openLibrary() {
  return renderRouter('./app', { initialUrl: '/exercises' });
}

describe('thư viện bài tập: danh sách (YC-11)', () => {
  it('có tiêu đề "Bài tập", số bài và dòng đầu tiên theo tên', async () => {
    await openLibrary();

    expect(screen.getByRole('header', { name: 'Bài tập' })).toBeOnTheScreen();
    expect(screen.getByText(`${TOTAL} bài`)).toBeOnTheScreen();
    expect(screen.getAllByRole('button', { name: /^3\/4 Sit-Up/ })[0]).toBeOnTheScreen();
  });

  it('mỗi dòng là một nút có nhãn bắt đầu bằng tên bài', async () => {
    await openLibrary();

    expect(screen.getByRole('button', { name: /^90\/90 Hamstring/ })).toBeOnTheScreen();
  });

  it('chạm một bài thì mở trang chi tiết của bài đó', async () => {
    const router = await openLibrary();

    await fireEvent.press(screen.getByRole('button', { name: /^3\/4 Sit-Up/ }));

    expect(router.getPathname()).toBe('/exercise/3_4_Sit-Up');
  });
});

describe('thư viện bài tập: tìm kiếm và chip lọc (YC-12, YC-13)', () => {
  it('mặc định chip "Tất cả" được chọn và không có nút "Xoá lọc"', async () => {
    await openLibrary();

    expect(chip('Tất cả')).toBeSelected();
    expect(screen.queryByRole('button', { name: 'Xoá lọc' })).toBeNull();
  });

  it('gõ "nguc" thì số đếm giảm theo kết quả tìm và còn bài bench press', async () => {
    await openLibrary();

    await fireEvent.changeText(searchBox(), 'nguc');

    const expected = countFor({ query: 'nguc' });
    expect(expected).toBeLessThan(TOTAL);
    expect(screen.getByText(`${expected} bài`)).toBeOnTheScreen();
    await fireEvent.changeText(searchBox(), 'nguc bench');
    expect(screen.getByRole('button', { name: /^Barbell Bench Press,/ })).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'Xoá lọc' })).toBeOnTheScreen();
  });

  it('chọn loại bài thì chỉ chip đó được chọn và số đếm theo loại', async () => {
    await openLibrary();

    await fireEvent.press(chip('Giãn cơ'));

    expect(chip('Giãn cơ')).toBeSelected();
    expect(chip('Tất cả')).not.toBeSelected();
    expect(screen.getByText(`${countFor({ kind: 'mobility' })} bài`)).toBeOnTheScreen();
  });

  it('chọn nhóm Ngực thì hiện "Toàn bộ" và "Ngực trên"; đổi sang Tay trước thì hàng nhóm con ẩn', async () => {
    await openLibrary();
    expect(screen.queryByRole('button', { name: 'Toàn bộ' })).toBeNull();

    await fireEvent.press(chip('Ngực'));

    expect(chip('Ngực')).toBeSelected();
    expect(chip('Toàn bộ')).toBeSelected();
    expect(chip('Ngực trên')).toBeOnTheScreen();
    expect(screen.getByText(`${countFor({ group: 'Chest' })} bài`)).toBeOnTheScreen();

    await fireEvent.press(chip('Tay trước'));

    expect(chip('Ngực')).not.toBeSelected();
    expect(screen.queryByRole('button', { name: 'Toàn bộ' })).toBeNull();
  });

  it('chạm lại nhóm đang chọn thì bỏ chọn', async () => {
    await openLibrary();

    await fireEvent.press(chip('Ngực'));
    await fireEvent.press(chip('Ngực'));

    expect(chip('Ngực')).not.toBeSelected();
    expect(screen.getByText(`${TOTAL} bài`)).toBeOnTheScreen();
  });

  it('chọn nhóm con rồi đổi nhóm thì nhóm con về "Toàn bộ"', async () => {
    await openLibrary();

    await fireEvent.press(chip('Vai'));
    await fireEvent.press(chip('Vai sau'));
    expect(chip('Vai sau')).toBeSelected();
    expect(
      screen.getByText(`${countFor({ group: 'Shoulders', subGroup: 'Rear delts' })} bài`),
    ).toBeOnTheScreen();

    await fireEvent.press(chip('Lưng'));

    expect(chip('Toàn bộ')).toBeSelected();
    expect(screen.getByText(`${countFor({ group: 'Back' })} bài`)).toBeOnTheScreen();
  });

  it('bật Compound thì chip được chọn và số đếm chỉ tính bài Compound', async () => {
    await openLibrary();

    await fireEvent.press(chip('Compound'));

    expect(chip('Compound')).toBeSelected();
    expect(screen.getByText(`${countFor({ compoundOnly: true })} bài`)).toBeOnTheScreen();
  });

  it('không khớp bài nào thì báo "Không có bài phù hợp"; "Xoá lọc" trả về đủ danh sách', async () => {
    await openLibrary();

    await fireEvent.press(chip('Ngực'));
    await fireEvent.changeText(searchBox(), 'zzzz khong co');

    expect(screen.getByText('Không có bài phù hợp')).toBeOnTheScreen();
    expect(screen.getByText('0 bài')).toBeOnTheScreen();

    await fireEvent.press(chip('Xoá lọc'));

    expect(screen.getByText(`${TOTAL} bài`)).toBeOnTheScreen();
    expect(searchBox()).toHaveDisplayValue('');
    expect(chip('Ngực')).not.toBeSelected();
    expect(screen.queryByRole('button', { name: 'Xoá lọc' })).toBeNull();
  });
});

describe('thư viện bài tập: bảng lọc dụng cụ và độ khó (YC-13)', () => {
  const openSheet = () => fireEvent.press(screen.getByRole('button', { name: /^Bộ lọc/ }));

  it('chọn Tạ đơn và Người mới rồi "Áp dụng" thì chỉ còn bài khớp, nút hiện số bộ lọc', async () => {
    await openLibrary();
    expect(screen.getByRole('button', { name: 'Bộ lọc' })).toBeOnTheScreen();

    await openSheet();
    await fireEvent.press(chip('Tạ đơn'));
    await fireEvent.press(chip('Người mới'));
    expect(chip('Tạ đơn')).toBeSelected();
    await fireEvent.press(chip('Áp dụng'));

    const expected = countFor({ equipment: ['Dumbbells'], levels: ['Beginner'] });
    expect(screen.getByText(`${expected} bài`)).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'Bộ lọc (2)' })).toBeOnTheScreen();
    expect(screen.queryByRole('button', { name: 'Áp dụng' })).toBeNull();
  });

  it('chọn nhiều dụng cụ thì kết hợp theo OR', async () => {
    await openLibrary();

    await openSheet();
    await fireEvent.press(chip('Tạ đơn'));
    await fireEvent.press(chip('Thanh đòn'));
    await fireEvent.press(chip('Áp dụng'));

    const expected = countFor({ equipment: ['Dumbbells', 'Barbell'] });
    expect(screen.getByText(`${expected} bài`)).toBeOnTheScreen();
  });

  it('"Xoá" trong bảng bỏ bộ lọc dụng cụ và độ khó', async () => {
    await openLibrary();
    await openSheet();
    await fireEvent.press(chip('Tạ đơn'));
    await fireEvent.press(chip('Áp dụng'));

    await openSheet();
    expect(chip('Tạ đơn')).toBeSelected();
    await fireEvent.press(chip('Xoá'));

    expect(screen.getByText(`${TOTAL} bài`)).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'Bộ lọc' })).toBeOnTheScreen();
  });

  it('đóng bảng mà không áp dụng thì giữ bộ lọc cũ', async () => {
    await openLibrary();
    await openSheet();
    await fireEvent.press(chip('Tạ đơn'));
    await fireEvent.press(chip('Áp dụng'));

    await openSheet();
    await fireEvent.press(chip('Nâng cao'));
    await fireEvent.press(chip('Đóng'));

    expect(screen.getByText(`${countFor({ equipment: ['Dumbbells'] })} bài`)).toBeOnTheScreen();
    await openSheet();
    expect(chip('Nâng cao')).not.toBeSelected();
  });

  it('"Xoá lọc" ngoài màn hình cũng bỏ bộ lọc trong bảng', async () => {
    await openLibrary();
    await openSheet();
    await fireEvent.press(chip('Cáp'));
    await fireEvent.press(chip('Áp dụng'));

    await fireEvent.press(chip('Xoá lọc'));

    expect(screen.getByText(`${TOTAL} bài`)).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'Bộ lọc' })).toBeOnTheScreen();
  });
});

describe('sửa theo review', () => {
  it('mỗi dòng có ảnh nhỏ giữ chỗ, dụng cụ và độ khó (YC-11)', async () => {
    await openLibrary();

    const row = screen.getAllByRole('button', { name: /^3\/4 Sit-Up,/ })[0]!;
    expect(row).toHaveAccessibleName('3/4 Sit-Up, Trọng lượng cơ thể · Người mới');
    expect(
      within(row).getByTestId('exercise-row-thumb', { includeHiddenElements: true }),
    ).toBeOnTheScreen();
    // Ô ảnh ẩn với trình đọc màn hình: nhãn đã nằm trên cả dòng.
    expect(within(row).queryByTestId('exercise-row-thumb')).toBeNull();
  });

  it('hàng nhóm con chỉ tính bài thuộc loại đang chọn', async () => {
    await openLibrary();

    await fireEvent.press(chip('Giãn cơ'));
    await fireEvent.press(chip('Ngực'));

    expect(screen.queryByRole('button', { name: 'Ngực trên' })).toBeNull();

    await fireEvent.press(chip('Sức mạnh'));

    expect(chip('Ngực trên')).toBeOnTheScreen();
  });

  it('đổi loại bài làm nhóm con đang chọn không còn bài thì nhóm con về "Toàn bộ"', async () => {
    await openLibrary();
    await fireEvent.press(chip('Ngực'));
    await fireEvent.press(chip('Ngực trên'));
    // Điều kiện để test có nghĩa: nếu không reset nhóm con thì sẽ ra 0 bài, khác số mong đợi.
    expect(countFor({ kind: 'mobility', group: 'Chest' })).toBeGreaterThan(0);

    await fireEvent.press(chip('Giãn cơ'));

    expect(
      screen.getByText(`${countFor({ kind: 'mobility', group: 'Chest' })} bài`),
    ).toBeOnTheScreen();
  });

  it('"Xoá lọc" là nút hành động, không có trạng thái chọn', async () => {
    await openLibrary();
    await fireEvent.changeText(searchBox(), 'bench');

    expect(chip('Xoá lọc').props.accessibilityState?.selected).toBeUndefined();
  });

  it('mọi chip (cả ngoài hàng chip và trong bảng lọc) tự cao tối thiểu 48dp, không dựa vào hitSlop', async () => {
    await openLibrary();
    await fireEvent.changeText(searchBox(), 'bench');
    const names = ['Ngực', 'Compound', 'Bộ lọc', 'Xoá lọc'];
    await fireEvent.press(screen.getByRole('button', { name: /^Bộ lọc/ }));
    names.push('Tạ đơn', 'Người mới');

    for (const name of names) {
      const style = StyleSheet.flatten(chip(name).props.style) as ViewStyle;
      expect({ name, minHeight: Number(style.minHeight) >= 48 }).toEqual({ name, minHeight: true });
    }
  });

  it('chạm vùng tối ngoài bảng lọc thì đóng mà không áp dụng', async () => {
    await openLibrary();
    await fireEvent.press(screen.getByRole('button', { name: /^Bộ lọc/ }));
    await fireEvent.press(chip('Tạ đơn'));

    await fireEvent.press(screen.getByTestId('filter-backdrop'));

    expect(screen.queryByRole('button', { name: 'Áp dụng' })).toBeNull();
    expect(screen.getByText(`${TOTAL} bài`)).toBeOnTheScreen();
  });

  it('bấm bài có id chứa ":" thì mở đúng trang chi tiết', async () => {
    const router = await openLibrary();
    await fireEvent.changeText(searchBox(), 'chay bo');

    await fireEvent.press(screen.getByRole('button', { name: /^Chạy bộ,/ }));

    expect(router.getPathname()).toBe('/exercise/cardio:run');
    expect(await screen.findByRole('header', { name: 'Chạy bộ' })).toBeOnTheScreen();
  });
});

describe('bố cục: danh sách có đủ chỗ khi bàn phím mở', () => {
  it('các hàng chip cuộn theo danh sách, còn ô tìm và dòng đếm đứng yên', async () => {
    await openLibrary();

    const list = within(screen.getByTestId('exercise-list'));
    for (const name of ['Tất cả', 'Ngực', 'Compound']) {
      expect(list.getByRole('button', { name })).toBeOnTheScreen();
    }
    expect(list.queryByLabelText('Tìm bài tập')).toBeNull();
    expect(list.queryByText(`${TOTAL} bài`)).toBeNull();
  });

  it('chip vẫn hoạt động khi danh sách rỗng', async () => {
    await openLibrary();
    await fireEvent.changeText(searchBox(), 'zzzz khong co');

    expect(screen.getByText('Không có bài phù hợp')).toBeOnTheScreen();
    await fireEvent.press(chip('Ngực'));
    expect(chip('Ngực')).toBeSelected();
  });
});
