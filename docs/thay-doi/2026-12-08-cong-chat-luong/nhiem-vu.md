# Nhiệm vụ: Cổng chất lượng (trả nợ kỹ thuật trước Mốc 2)

> Đề xuất: [de-xuat.md](de-xuat.md). Mỗi nhiệm vụ làm trong khoảng 15–60 phút, có test và lệnh kiểm tra riêng.
> AI tick `[x]` khi đã làm xong và lệnh kiểm tra đã đạt. Chỉ chủ dự án mới đánh dấu cả thay đổi là "Xong".
> Nhánh `chore/cong-chat-luong`, tạo từ `main`.

## Giai đoạn 1: Test hồi quy cho luật đang có

Viết test trước, vì luật ranh giới import đã có. Test phải xanh ngay, và đỏ khi thử tắt luật.

- [x] **1. Khung test lint và 3 kịch bản ranh giới import**
  - File: `__tests__/lint/eslint-config.test.ts`
  - Test (YC-05):
    - `src/features/workout/...` import `@/features/exercises/...` → `import/no-restricted-paths`;
    - `src/features/home/...` import từ `app/` → lỗi;
    - `src/components/ui/...` import feature → lỗi;
    - cùng nội dung nhưng import trong chính feature của mình → không lỗi (đối chứng).
  - Cách làm: `@jest-environment node`, tạo một `ESLint` dùng chung, `lintText` với `filePath` trỏ vào thư mục thật
  - Kiểm tra: `pnpm test __tests__/lint`. Mong đợi: passed. Tạm xoá zone feature trong `eslint.config.js` thì test đỏ (thử tay rồi trả lại)
  - Commit: `test(lint): test hồi quy cho luật ranh giới import`

- [x] **2. Test kiểm ngưỡng độ phủ**
  - File: `__tests__/lint/jest-config.test.ts`
  - Test (YC-05): `coverageThreshold.global` có `lines`, `branches`, `functions`, `statements` đều ≥ 80
  - Kiểm tra: `pnpm test __tests__/lint`. Mong đợi: passed. Tạm hạ `lines` xuống 79 thì đỏ (thử tay rồi trả lại)
  - Commit: `test(lint): kiểm ngưỡng độ phủ 80%`

## Giai đoạn 2: Luật mới

- [x] **3. Cấm code sản phẩm import `src/test-utils`**
  - File: `eslint.config.js`, `__tests__/lint/eslint-config.test.ts`
  - Test (YC-09), viết test đỏ trước:
    - màn hình import `@/test-utils/render` → lỗi kèm thông báo "Chỉ test mới được import src/test-utils";
    - import tương đối `../../test-utils/render` → lỗi;
    - file trong `__tests__/` → không lỗi.
  - Kiểm tra: `pnpm test __tests__/lint && pnpm lint`. Mong đợi: passed, lint đạt
  - Commit: `chore(lint): cấm code sản phẩm import src/test-utils`

- [x] **4. Bật 4 luật typed linting**
  - File: `eslint.config.js`, `__tests__/lint/eslint-config.test.ts`
  - Test (YC-08), viết test đỏ trước:
    - `const x: any` → `no-explicit-any`;
    - gọi hàm async không `await` → `no-floating-promises`;
    - truyền hàm async vào prop `onPress` → `no-misused-promises`;
    - `await 1` → `await-thenable`;
    - file `.js` không bị áp luật typed.
  - Cách làm: khối cấu hình riêng cho `**/*.{ts,tsx}`, `parserOptions.projectService: true`, `tsconfigRootDir`
  - Kiểm tra: `pnpm test __tests__/lint`. Mong đợi: passed. `pnpm lint` lúc này có thể đỏ ở code cũ (sửa ở nhiệm vụ 5)
  - Commit: gộp với nhiệm vụ 5 để `main` luôn lint xanh

- [x] **5. Sửa chỗ vi phạm trong code hiện có**
  - File: dự kiến `src/components/ui/ErrorFallback.tsx` (`retry` trả về `Promise` truyền vào `onPress`), cùng các file test mà lint báo
  - Test (YC-08): `ErrorFallback.test.tsx` thêm ca `retry` trả về promise, chạm "Thử lại" thì `retry` được gọi và không có unhandled rejection; `error-boundary.test.tsx` giữ xanh
  - Kiểm tra: `pnpm lint && pnpm test`. Mong đợi: lint đạt, `grep -rn "eslint-disable" src app __tests__` không có dòng nào cho 4 luật mới
  - Commit: `chore(lint): bật typed linting (no-explicit-any, no-floating-promises, no-misused-promises, await-thenable)`

## Giai đoạn 3: Ghi chú

- [x] **6. Ghi chú mock RN trong `jest.setup.ts`**
  - File: `jest.setup.ts`
  - Nội dung: vì sao mock đường dẫn nội bộ (`useColorScheme` của RN 0.88 đọc thẳng `getColorScheme`, không spy được qua `Appearance`), rủi ro khi nâng RN, và cách kiểm lại (chạy `useTheme.test.tsx` và `tabs.test.tsx` chế độ tối)
  - Test: không có hành vi mới; các test hiện có giữ xanh
  - Kiểm tra: `pnpm test`. Mong đợi: passed
  - Commit: `docs(test): ghi chú lý do mock useColorScheme nội bộ RN`

## Giai đoạn cuối: Hoàn thiện

- [ ] **7. Chạy kiểm tra toàn bộ**
  - Kiểm tra: `pnpm format:check`, `pnpm lint`, `pnpm typecheck`, `pnpm test:coverage`, `npx expo export --platform android`. Mong đợi: tất cả ĐẠT, độ phủ ≥ 80%. Ghi thời gian chạy `pnpm lint` trước và sau vào "Lệch kế hoạch"
  - Tài liệu (đặc tả `khung-ung-dung`, `lo-trinh.md` xoá 3 dòng nợ, `kien-truc.md`, CHANGELOG) không cập nhật ở đây mà ở `/hoan-tat`, sau Cổng 2.

## Bảng đối chiếu

| Mã yêu cầu / kịch bản (`YC-xx`) | Nhiệm vụ | Test |
|---|---|---|
| `YC-05` ranh giới import có test hồi quy | 1 | `__tests__/lint/eslint-config.test.ts` (3 kịch bản và 1 đối chứng) |
| `YC-05` ngưỡng độ phủ có test hồi quy | 2 | `__tests__/lint/jest-config.test.ts` |
| `YC-08` 4 luật typed | 4 | `__tests__/lint/eslint-config.test.ts` (4 kịch bản, kèm `.js` không bị áp) |
| `YC-08` code hiện có lint sạch, không `eslint-disable` | 5 | `pnpm lint`; `src/components/ui/__tests__/ErrorFallback.test.tsx`, `__tests__/app/error-boundary.test.tsx` |
| `YC-09` cấm import `test-utils` | 3 | `__tests__/lint/eslint-config.test.ts` (3 kịch bản) |

## Lệch kế hoạch

<!-- Ghi trong lúc làm: nhiệm vụ sai, thiếu, phát sinh, và cách xử lý. Đổi phạm vi thì phải quay lại Cổng 1. -->

1. **NV1, ESLint trong Jest:** `new ESLint()` nạp `eslint.config.js` bằng dynamic import, Jest báo "A dynamic import callback was invoked without --experimental-vm-modules". Test nạp cấu hình bằng `require` rồi truyền qua `overrideConfig` với `overrideConfigFile: true`. Test vẫn kiểm đúng mảng cấu hình thật.
2. **NV4, file ảo và project service (rủi ro đã ghi ở đề xuất):** `lintText` với file không có trên đĩa thì project service báo "was not found by the project service", làm hỏng cả các test không dùng luật typed. Chỉ trong test, thêm một khối cho các file `Probe` ảo dùng `projectService.allowDefaultProject` với `defaultProject: 'tsconfig.json'`; luật vẫn lấy từ cấu hình thật. Đã kiểm ngược: đổi 4 luật sang `off` thì đúng 5 ca typed đỏ; tạo tạm một file thật trong `src/lib/` có promise bỏ quên và `any` thì `pnpm lint` báo 2 lỗi (đã xoá file).
3. **NV5, không có vi phạm:** sau khi bật 4 luật, `pnpm lint` không báo lỗi nào trong code hiện có. `ErrorFallback` đã dùng `onAction={() => void retry()}` từ Mốc 1, nên không sửa code sản phẩm. Vẫn thêm ca test "retry trả về promise" theo kế hoạch.
4. **Thời gian lint:** `pnpm lint` từ khoảng 2,6 giây lên khoảng 4,4 giây sau khi bật typed linting (đo trên máy dev).
