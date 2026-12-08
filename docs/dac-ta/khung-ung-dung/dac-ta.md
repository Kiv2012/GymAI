# Đặc tả: Khung ứng dụng

> Mô tả hệ thống **đang hoạt động thế nào**, không phải sẽ làm gì.
> Cập nhật lần cuối: 2026-12-08, từ đề xuất `docs/thay-doi/luu-tru/2026-12-08-cong-chat-luong/`.

## Mục đích

Miền này lo phần khung chung của app GymAI:
- điều hướng giữa các tab, route không tồn tại;
- theme sáng/tối, bắt lỗi render;
- các cổng chất lượng và cách build mà mọi tính năng khác dựa vào.

## Yêu cầu

### [YC-01] Yêu cầu: App khởi chạy với 5 tab
App PHẢI khởi chạy vào tab Home và có thanh tab dưới gồm Home, Workout, Exercises, Progress, Profile. Mỗi tab có nhãn đọc được bởi trình đọc màn hình và có icon: dạng đặc khi đang chọn, dạng viền khi không chọn.

- **Kịch bản: mở app**
  - CHO app vừa cài
  - KHI mở app
  - THÌ thấy màn hình Home và thanh tab có đủ 5 mục
- **Kịch bản: chuyển tab**
  - CHO đang ở Home
  - KHI chạm tab "Exercises"
  - THÌ màn hình Exercises hiển thị, tab Exercises ở trạng thái được chọn

### [YC-02] Yêu cầu: Route không tồn tại
App PHẢI hiển thị màn hình "Không tìm thấy" có nút về Home khi mở một đường dẫn không khớp route nào.

- **Kịch bản: deep link sai**
  - CHO app đang chạy
  - KHI mở `gymai://khong-ton-tai`
  - THÌ thấy màn hình "Không tìm thấy"; chạm "Về trang chủ" thì quay lại Home

### [YC-03] Yêu cầu: Theme sáng/tối theo hệ thống
App PHẢI lấy màu từ token theme (gồm cả theme của navigator) và đổi theo chế độ sáng/tối của hệ điều hành. Cặp màu chữ/nền và màu nhấn/nền PHẢI đạt tương phản ≥ 4,5:1.

- **Kịch bản: máy để chế độ tối**
  - CHO hệ điều hành đang ở chế độ tối
  - KHI render màn hình
  - THÌ nền và chữ dùng bộ màu `dark`

### [YC-04] Yêu cầu: Lỗi render được bắt ở gốc
App PHẢI hiển thị màn hình lỗi có nút "Thử lại" khi một màn hình ném lỗi lúc render, thay vì crash trắng. App KHÔNG ĐƯỢC hiển thị nội dung lỗi kỹ thuật cho người dùng.

- **Kịch bản: màn hình ném lỗi**
  - CHO một component con ném lỗi khi render
  - KHI màn hình đó được hiển thị
  - THÌ thấy thông báo lỗi và nút "Thử lại"; chạm nút thì gọi hàm retry

### [YC-05] Yêu cầu: Cổng chất lượng trên máy
Dự án PHẢI có lệnh lint, format check, typecheck và test. Lệnh test PHẢI báo lỗi khi độ phủ dưới 80%. Lint PHẢI chặn feature import chéo nhau. Các luật ranh giới import (feature ↔ feature, feature → `app/`, thư mục dùng chung → feature hoặc `app/`) cùng ngưỡng độ phủ 80% PHẢI có test hồi quy chạy trong `pnpm test`. Khi cấu hình làm một luật mất tác dụng, test PHẢI đỏ.

- **Kịch bản: độ phủ thấp**
  - CHO ngưỡng `coverageThreshold` là 80%
  - KHI độ phủ dòng thấp hơn 80%
  - THÌ `pnpm test:coverage` thoát với mã khác 0
- **Kịch bản: feature import chéo**
  - CHO file trong `src/features/workout` import từ `src/features/exercises`
  - KHI chạy `pnpm lint`
  - THÌ lint báo lỗi `import/no-restricted-paths`
- **Kịch bản: luật bị vô hiệu hoá**
  - CHO `eslint.config.js` bị sửa làm mất zone chặn import chéo giữa các feature
  - KHI chạy `pnpm test`
  - THÌ test hồi quy lint đỏ, chỉ ra kịch bản "feature import chéo"
- **Kịch bản: ngưỡng độ phủ bị hạ**
  - CHO `coverageThreshold.global.lines` trong `jest.config.js` bị hạ xuống dưới 80
  - KHI chạy `pnpm test`
  - THÌ test kiểm cấu hình đỏ

### [YC-06] Yêu cầu: CI chạy cổng chất lượng
Workflow `kiem-tra` PHẢI chạy pre-commit, gitleaks, format check, lint, typecheck, test có độ phủ, expo-doctor và `pnpm audit --audit-level high` cho mỗi push lên `main` và mỗi PR.

### [YC-07] Yêu cầu: Build APK thử nghiệm
Dự án PHẢI build được APK cài lên Android qua `npx eas-cli build -p android --profile preview`, với tên app "GymAI" và package `vn.gymai.app`.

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

## Ràng buộc và bất biến

- Android package `vn.gymai.app` là cố định vĩnh viễn sau khi lên Google Play.
- Keystore ký app do EAS quản lý trên server Expo (project `@kiv2012/gymai`), không nằm trong repo.
- Route trong `app/` chỉ re-export screen từ `src/features/*`; feature không import feature khác.

## Test tương ứng

| Mã yêu cầu | Test |
|---|---|
| `YC-01` | `__tests__/app/tabs.test.tsx` |
| `YC-02` | `__tests__/app/not-found.test.tsx` |
| `YC-03` | `src/theme/__tests__/{tokens,contrast,useTheme,navigationTheme}.test.*`, `src/components/ui/__tests__/Screen.test.tsx`, chế độ tối trong `__tests__/app/tabs.test.tsx` |
| `YC-04` | `src/components/ui/__tests__/ErrorFallback.test.tsx`, `__tests__/app/error-boundary.test.tsx` |
| `YC-05` | `__tests__/lint/eslint-config.test.ts` (ranh giới import), `__tests__/lint/jest-config.test.ts` (ngưỡng độ phủ) |
| `YC-06` | Job `kiem-tra` trên PR #1 |
| `YC-07` | EAS build `bc8e1ba7`, cài trên Android thật |
| `YC-08` | `__tests__/lint/eslint-config.test.ts` (typed linting), `src/components/ui/__tests__/ErrorFallback.test.tsx` |
| `YC-09` | `__tests__/lint/eslint-config.test.ts` (src/test-utils chỉ dành cho test) |
