# Bài học: Đừng import giá trị từ `schema.ts` trong code app

- **Ngày:** 2026-12-08
- **Từ:** Mốc 3 "Thư viện bài tập", NV6 (mục 5 của Lệch kế hoạch), test `src/features/exercises/__tests__/bundle.test.ts`
- **Thẻ:** bundle, hiệu năng, zod, test

## Chuyện gì đã xảy ra

Màn thư viện cần danh sách loại bài và nhóm cơ, nên import hằng `KINDS` và `MUSCLE_GROUPS` từ `src/lib/exercise-catalog/schema.ts`. File này import `zod` ở đầu, nên cả zod bị kéo vào bundle app. Typecheck, lint và mọi test đều xanh. Test canh zod đã có (`exercise-catalog/__tests__/index.test.ts`), nhưng nó chỉ nạp module `exercise-catalog`, không nạp các màn hình.

## Nguyên nhân gốc

Vì quy ước "app chỉ `import type` từ schema" chỉ được canh ở module danh mục, còn mỗi feature mới dùng danh mục lại là một đường import mới không có test nào canh.

## Cách đúng

- Trong code app, lấy danh sách khoá từ bảng nhãn, vì `labels.ts` không import zod:
  ```ts
  const KINDS = Object.keys(KIND_LABELS) as ExerciseKind[];
  ```
- Kiểu thì vẫn import từ schema bằng `import type`.

## Cách phát hiện sớm

- Mỗi feature dùng danh mục bài tập có một test nạp màn hình trong `jest.isolateModules` với `jest.doMock('zod', () => { throw ... })`. Mẫu: `src/features/exercises/__tests__/bundle.test.ts`.
- Có thể thêm rule ESLint `no-restricted-imports` chặn import giá trị (không phải `import type`) từ `@/lib/exercise-catalog/schema` ngoài `scripts/` và test. Đề xuất làm trong một thay đổi riêng.

- [ ] Đã thêm thành luật trong AGENTS.md §9 (nếu áp dụng cho AI)
