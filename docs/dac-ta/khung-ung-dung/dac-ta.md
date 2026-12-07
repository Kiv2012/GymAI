# Đặc tả: Khung ứng dụng

> Mô tả hệ thống **đang hoạt động thế nào**, không phải sẽ làm gì.
> Cập nhật lần cuối: 2026-12-08, từ đề xuất `docs/thay-doi/luu-tru/2026-12-07-khung-du-an/`.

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
Dự án PHẢI có lệnh lint, format check, typecheck và test. Lệnh test PHẢI báo lỗi khi độ phủ dưới 80%. Lint PHẢI chặn feature import chéo nhau.

- **Kịch bản: độ phủ thấp**
  - CHO ngưỡng `coverageThreshold` là 80%
  - KHI độ phủ dòng thấp hơn 80%
  - THÌ `pnpm test:coverage` thoát với mã khác 0
- **Kịch bản: feature import chéo**
  - CHO file trong `src/features/workout` import từ `src/features/exercises`
  - KHI chạy `pnpm lint`
  - THÌ lint báo lỗi `import/no-restricted-paths`

### [YC-06] Yêu cầu: CI chạy cổng chất lượng
Workflow `kiem-tra` PHẢI chạy pre-commit, gitleaks, format check, lint, typecheck, test có độ phủ, expo-doctor và `pnpm audit --audit-level high` cho mỗi push lên `main` và mỗi PR.

### [YC-07] Yêu cầu: Build APK thử nghiệm
Dự án PHẢI build được APK cài lên Android qua `npx eas-cli build -p android --profile preview`, với tên app "GymAI" và package `vn.gymai.app`.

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
| `YC-05` | Kiểm tay (xem Lệch kế hoạch #9, #10); test hồi quy là nợ kỹ thuật |
| `YC-06` | Job `kiem-tra` trên PR #1 |
| `YC-07` | EAS build `bc8e1ba7`, cài trên Android thật |
