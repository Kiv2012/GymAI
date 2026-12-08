# Đề xuất: Cổng chất lượng (trả nợ kỹ thuật trước Mốc 2)

- **Trạng thái:** Xong (xác nhận 2026-12-08)
  <!-- Nháp → Đã duyệt (ngày) → Đang làm → Đã làm → Xong (xác nhận ngày) -->
- **Loại:** thay đổi
- **Mức:** Vừa (sửa cấu hình lint áp cho toàn repo, đụng YC-05 của đặc tả)
- **Miền đặc tả:** `docs/dac-ta/khung-ung-dung/dac-ta.md`
- **Người đề xuất:** AI (Claude), ngày 2026-12-08
- **Liên quan:** [lo-trinh.md](../../../lo-trinh.md) mục Nợ kỹ thuật (3 dòng "Làm trong thay đổi Cổng chất lượng"); [Mốc 1, Lệch kế hoạch #11, #19](../2026-12-07-khung-du-an/nhiem-vu.md); [đề xuất Mốc 2](../../2026-12-08-du-lieu-bai-tap/de-xuat.md), mốc này phải xong trước

## Vì sao

Lúc review Mốc 1 có 4 việc bị dời sang nợ kỹ thuật:
- lint chưa chặn `any` và promise bị bỏ quên. RNTL v14 có API async, nên test quên `await` vẫn có thể xanh giả;
- luật chặn import chéo giữa các feature (YC-05) mới được kiểm tay một lần. Nếu sau này sửa `eslint.config.js` làm luật mất tác dụng thì CI vẫn xanh;
- code sản phẩm chưa bị cấm import `src/test-utils`;
- mock đường dẫn nội bộ của React Native trong `jest.setup.ts` chưa có ghi chú lý do và rủi ro.

Mốc 2 sắp thêm nhiều code mới (script dữ liệu, schema, API đọc). Làm thay đổi này trước thì code Mốc 2 được lint đầy đủ ngay từ đầu.

## Phạm vi

**Làm:**
- Bật 4 luật typed linting của `@typescript-eslint`: `no-explicit-any`, `no-floating-promises`, `no-misused-promises`, `await-thenable`.
  - Chỉ áp cho `**/*.ts` và `**/*.tsx`, kể cả file test.
  - Parser dùng `projectService`.
  - Không thêm thư viện: plugin và parser đã có sẵn và đã được đăng ký qua `eslint-config-expo`.
- Sửa các chỗ vi phạm trong code hiện có. Dự kiến chỉ có `ErrorFallback` (`retry` trả về `Promise` mà được truyền thẳng vào `onPress`). Sửa đúng hành vi, không tắt luật.
- Cấm code sản phẩm trong `src/` và `app/` import `src/test-utils`, trừ thư mục `__tests__/` và file `*.test.*`.
- Test hồi quy cho cấu hình lint bằng API `ESLint` (`lintText`), gồm import chéo feature, import `app/`, thư mục dùng chung import feature, import `test-utils`, `any`, promise bị bỏ quên. Thêm test kiểm `coverageThreshold` 80%.
- Ghi chú trong `jest.setup.ts`: vì sao phải mock đường dẫn nội bộ `react-native/Libraries/Utilities/useColorScheme`, và phải kiểm lại khi nâng React Native.

**Không làm** (để tránh làm lan):
- Preset `strictTypeChecked` và gói `typescript-eslint` (chủ dự án chọn 4 luật, ngày 2026-12-08).
- Luật typed cho file `.js` (cấu hình, script CommonJS).
- Đổi luật lint khác, sửa code ngoài các chỗ vi phạm.
- Sửa CI: CI đã chạy `pnpm lint` và `pnpm test:coverage`, nên luật và test mới tự có hiệu lực trên CI.
- Mọi phần của Mốc 2.

## Yêu cầu

So với `docs/dac-ta/khung-ung-dung/dac-ta.md`.

### THÊM

#### [YC-08] Yêu cầu: Lint có kiểu chặn `any` và promise sai cách
`pnpm lint` PHẢI báo lỗi (mức `error`) trong file `.ts`/`.tsx` khi:
- dùng kiểu `any` tường minh (`@typescript-eslint/no-explicit-any`);
- gọi một hàm trả về promise mà không `await`, không `.catch`, không `void` (`no-floating-promises`);
- truyền hàm trả về promise vào chỗ chờ hàm trả về `void`, ví dụ `onPress` (`no-misused-promises`);
- `await` một giá trị không phải promise (`await-thenable`).

- **Kịch bản: test quên `await`**
  - CHO một file test gọi `render(<X />)` của RNTL v14 mà không `await`
  - KHI chạy `pnpm lint`
  - THÌ lint báo lỗi `@typescript-eslint/no-floating-promises` ở dòng đó
- **Kịch bản: dùng `any`**
  - CHO một file `.ts` khai báo `const x: any = 1`
  - KHI chạy `pnpm lint`
  - THÌ lint báo lỗi `@typescript-eslint/no-explicit-any`
- **Kịch bản: code hiện có**
  - CHO toàn bộ code sau thay đổi này
  - KHI chạy `pnpm lint`
  - THÌ không có lỗi nào, và không có dòng `eslint-disable` nào cho 4 luật trên

#### [YC-09] Yêu cầu: Code sản phẩm không import helper test
`pnpm lint` PHẢI báo lỗi khi một file trong `src/` hoặc `app/` import `src/test-utils` (qua `@/test-utils/...` hoặc đường dẫn tương đối). File trong `__tests__/` và file `*.test.ts(x)` vẫn được import.

- **Kịch bản: màn hình import helper test**
  - CHO `src/features/home/screens/HomeScreen.tsx` import `@/test-utils/render`
  - KHI chạy `pnpm lint`
  - THÌ lint báo lỗi kèm thông báo "Chỉ test mới được import src/test-utils"
- **Kịch bản: test import helper test**
  - CHO `src/components/ui/__tests__/Screen.test.tsx` import `@/test-utils/render`
  - KHI chạy `pnpm lint`
  - THÌ không có lỗi

### SỬA

#### [YC-05] Yêu cầu: Cổng chất lượng trên máy
- **Cũ:** Dự án PHẢI có lệnh lint, format check, typecheck và test. Lệnh test PHẢI báo lỗi khi độ phủ dưới 80%. Lint PHẢI chặn feature import chéo nhau.
- **Mới:** như cũ, và các luật ranh giới import (feature ↔ feature, feature → `app/`, thư mục dùng chung → feature hoặc `app/`) cùng ngưỡng độ phủ 80% PHẢI có test hồi quy chạy trong `pnpm test`. Khi cấu hình làm một luật mất tác dụng, test PHẢI đỏ.
- **Đổi gì:** thêm test hồi quy, thay cho việc kiểm tay một lần ở Mốc 1.

- **Kịch bản: luật bị vô hiệu hoá**
  - CHO `eslint.config.js` bị sửa làm mất zone chặn import chéo giữa các feature
  - KHI chạy `pnpm test`
  - THÌ test hồi quy lint đỏ, chỉ ra kịch bản "feature import chéo"
- **Kịch bản: ngưỡng độ phủ bị hạ**
  - CHO `coverageThreshold.global.lines` trong `jest.config.js` bị hạ xuống dưới 80
  - KHI chạy `pnpm test`
  - THÌ test kiểm cấu hình đỏ

### BỎ

Không có.

## Phương án đã cân nhắc

| Phương án | Ưu | Nhược | Chi phí |
|---|---|---|---|
| A (khuyến nghị, đã chọn): bật 4 luật typed trên plugin có sẵn, chỉ cho `.ts`/`.tsx` | Không thêm thư viện, ít sửa code, bắt đúng lỗi quên `await` | Ít luật hơn mẫu của bộ chuẩn; phụ thuộc vào plugin mà `eslint-config-expo` mang theo | Thấp |
| B: chỉ 2 luật ghi trong nợ kỹ thuật | Gọn nhất | Bỏ sót promise truyền vào `onPress`, `await` thứ không phải promise | Thấp |
| C: preset `strictTypeChecked` | Đúng mẫu bộ chuẩn, nhiều luật | Thêm gói `typescript-eslint`; hàng chục luật, có thể phải sửa nhiều; lint chậm hơn | Trung bình |

Cách cấm `test-utils`, cũng đã cân nhắc:
- A (chọn): `no-restricted-imports` theo mẫu đường dẫn, trong một khối cấu hình có `files` là `src/**` và `app/**`, `ignores` là `__tests__/` và `*.test.*`.
- B: thêm zone vào `import/no-restricted-paths`. Luật này không loại trừ được file test theo mẫu tên.

## Tiêu chí chấp nhận

- [ ] KHI chạy `pnpm lint` trên code hiện có THÌ đạt, không có `eslint-disable` cho 4 luật mới (YC-08)
- [ ] KHI chạy `pnpm test` THÌ test hồi quy lint chạy và xanh, gồm 9 kịch bản: 3 ranh giới import, `test-utils` trong code sản phẩm, `test-utils` trong test, và 4 luật typed (`any`, promise bị bỏ quên, promise truyền vào chỗ chờ `void`, `await` thứ không phải promise) (YC-05, YC-08, YC-09)
- [ ] KHI tạm xoá zone import chéo trong `eslint.config.js` THÌ test hồi quy đỏ (thử tay rồi trả lại; YC-05)
- [ ] KHI tạm hạ `coverageThreshold` xuống 79 THÌ test kiểm cấu hình đỏ (thử tay rồi trả lại; YC-05)
- [ ] KHI chạm "Thử lại" ở màn hình lỗi THÌ hành vi giữ như cũ, test `ErrorFallback` và `error-boundary` vẫn xanh
- [ ] `jest.setup.ts` có ghi chú lý do mock và việc cần làm khi nâng React Native
- [ ] Toàn bộ test xanh, độ phủ ≥ 80%; CI `kiem-tra` xanh trên PR
- [ ] Tài liệu cập nhật ở `/hoan-tat`:
  - đặc tả `khung-ung-dung`: SỬA YC-05, THÊM YC-08, YC-09, bảng test;
  - `lo-trinh.md`: xoá 3 dòng nợ kỹ thuật đã trả;
  - `kien-truc.md`: mục "Chỗ dễ hiểu nhầm" trỏ tới ghi chú trong `jest.setup.ts`;
  - CHANGELOG.

## Thư viện hoặc dịch vụ mới

Không có. Plugin `@typescript-eslint/eslint-plugin` và parser (^8.59, MIT) đến từ `eslint-config-expo`, đã được đăng ký trong cấu hình. `eslint.config.js` chỉ bật thêm luật, không `require` gói này trực tiếp.

## Rủi ro và cách giảm

| Rủi ro | Khả năng | Ảnh hưởng | Cách giảm |
|---|---|---|---|
| `projectService` báo "file không thuộc project" với file `.js` hoặc file ngoài `tsconfig` | Trung bình | Lint lỗi hàng loạt | Khối cấu hình typed chỉ áp `**/*.ts(x)`; `tsconfig.json` đã include `**/*.ts(x)`. Kiểm ở nhiệm vụ 1 |
| Test hồi quy chạy typed lint trong Jest chậm, hoặc không chạy được ở môi trường `jest-expo` | Trung bình | Test chậm hoặc timeout | File test dùng `@jest-environment node`; tạo một `ESLint` dùng chung cho cả file; tăng timeout cho file này nếu cần. Nếu vẫn không chạy được thì chuyển thành script `pnpm lint:test` chạy trong CI, ghi vào "Lệch kế hoạch" |
| `lintText` với `filePath` ảo không khớp `projectService` | Trung bình | Không test được luật typed | Dùng `filePath` trỏ tới vị trí thật trong repo, đúng thư mục cần kiểm, nội dung truyền qua `lintText`. Nếu project service vẫn từ chối thì dùng fixture thật trong `__tests__/lint/fixtures/` và loại thư mục này khỏi `pnpm lint` |
| Nâng `eslint-config-expo` làm đổi tên hoặc bỏ đăng ký plugin | Thấp | Cấu hình lint hỏng | Test hồi quy sẽ đỏ, phát hiện ngay |
| Nhánh này và nhánh `feat/du-lieu-bai-tap` cùng sửa `docs/lo-trinh.md` | Cao | Xung đột khi merge | Xung đột nhỏ, chỉ trong bảng; giải quyết khi Mốc 2 merge `main` vào |

## Câu hỏi còn mở

Không có.
