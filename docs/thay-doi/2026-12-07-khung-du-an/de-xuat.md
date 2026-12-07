# Đề xuất: Khung dự án (Mốc 1)

- **Trạng thái:** Đã làm (2026-12-07). **Chưa kiểm:** YC-06 (CI trên PR, chờ push), YC-07 (APK EAS, chờ tài khoản Expo), kiểm thủ công bằng Expo Go.
  <!-- Nháp → Đã duyệt (ngày) → Đang làm → Đã làm → Xong (xác nhận ngày) -->
- **Loại:** tính năng mới
- **Mức:** Vừa
- **Miền đặc tả:** không có (chưa có `docs/dac-ta/`; mốc này chỉ dựng nền, chưa có hành vi nghiệp vụ)
- **Người đề xuất:** AI (Claude), ngày 2026-12-07
- **Liên quan:** [ADR 0002](../../quyet-dinh/0002-chon-stack.md), [kien-truc.md](../../kien-truc.md), [lo-trinh.md](../../lo-trinh.md) mốc 1, `docs/quy-trinh/tieu-chuan/react-native.md`

## Vì sao

Repo chưa có code. Mọi mốc sau đều cần một nền chung:
- app Expo chạy được;
- cấu trúc thư mục đúng kiến trúc;
- cổng chất lượng (lint, typecheck, test ≥ 80%) chạy cả trên máy lẫn trên CI;
- đường build APK để thử trên điện thoại.

Máy hiện tại không có Java và Android SDK, nên APK được build trên cloud bằng EAS.

## Phạm vi

**Làm:**
- Khởi tạo app Expo:
  - Expo SDK ổn định mới nhất, TypeScript `strict`, Expo Router, alias `@/`;
  - quản lý gói bằng pnpm, khóa phiên bản qua `packageManager` (corepack);
  - `.npmrc` đặt `node-linker=hoisted` để tránh lỗi Metro với pnpm.
- `app.config.ts`:
  - tên GymAI, slug `gymai`, Android package `vn.gymai.app`;
  - scheme `gymai`, `userInterfaceStyle: automatic`.
- Điều hướng:
  - 5 tab giữ chỗ: Home, Workout, Exercises, Progress, Profile. Mỗi tab chỉ hiển thị tiêu đề và trạng thái "sắp có";
  - route `+not-found`;
  - `ErrorBoundary` ở gốc.
- Cấu trúc thư mục theo `kien-truc.md`:
  - `src/features/<feature>/` (các thư mục rỗng giữ chỗ có `.gitkeep`);
  - `src/components/ui/` (`Screen`, `ThemedText`);
  - `src/theme/` (token màu sáng/tối, spacing, typography; hook `useTheme`).
- Cổng chất lượng:
  - ESLint (`eslint-config-expo`, thêm luật `import/no-restricted-paths` chặn feature import chéo nhau);
  - Prettier;
  - `tsc --noEmit`;
  - Jest (`jest-expo`) + React Native Testing Library, `coverageThreshold` 80%.
- Script trong `package.json`: `lint`, `format`, `format:check`, `typecheck`, `test`, `test:coverage`.
- CI: bỏ comment bước "Kiểm tra dự án" trong `.github/workflows/kiem-tra.yml`, cài pnpm và Node (action ghim SHA), chạy `format:check`, `lint`, `typecheck`, `test:coverage`.
- `eas.json` với 3 profile:
  - `development`: dev client;
  - `preview`: APK để cài thử;
  - `production`: AAB lên Play.
- Sửa AGENTS.md §2 và `docs/cau-hinh.yaml` theo những lệnh đã chạy thật.

**Không làm** (để tránh làm lan):
- Supabase, đăng nhập, SQLite/Drizzle, đồng bộ (thuộc mốc 5–6).
- Dữ liệu bài tập, giao diện thật của từng tab (mốc 2 trở đi).
- i18n, Sentry, thông báo, icon và splash hoàn chỉnh (chỉ dùng icon mặc định của Expo).
- E2E Maestro (dựng khi có luồng thật để kiểm).
- Phát hành lên Google Play.

## Yêu cầu

### THÊM

#### [YC-01] Yêu cầu: App khởi chạy với 5 tab
App PHẢI khởi chạy vào tab Home và có thanh tab dưới gồm Home, Workout, Exercises, Progress, Profile. Mỗi tab có nhãn đọc được bởi trình đọc màn hình.

- **Kịch bản: mở app**
  - CHO app vừa cài
  - KHI mở app
  - THÌ thấy màn hình Home và thanh tab có đủ 5 mục
- **Kịch bản: chuyển tab**
  - CHO đang ở Home
  - KHI chạm tab "Exercises"
  - THÌ màn hình Exercises hiển thị, tab Exercises ở trạng thái được chọn

#### [YC-02] Yêu cầu: Route không tồn tại
App PHẢI hiển thị màn hình "Không tìm thấy" có nút về Home khi mở một đường dẫn không khớp route nào.

- **Kịch bản: deep link sai**
  - CHO app đang chạy
  - KHI mở `gymai://khong-ton-tai`
  - THÌ thấy màn hình "Không tìm thấy"; chạm "Về trang chủ" thì quay lại Home

#### [YC-03] Yêu cầu: Theme sáng/tối theo hệ thống
App PHẢI lấy màu từ token theme và đổi theo chế độ sáng/tối của hệ điều hành.

- **Kịch bản: máy để chế độ tối**
  - CHO hệ điều hành đang ở chế độ tối
  - KHI render `Screen`/`ThemedText`
  - THÌ nền và chữ dùng bộ màu `dark`

#### [YC-04] Yêu cầu: Lỗi render được bắt ở gốc
App PHẢI hiển thị màn hình lỗi có nút "Thử lại" khi một màn hình ném lỗi lúc render, thay vì crash trắng.

- **Kịch bản: màn hình ném lỗi**
  - CHO một component con ném lỗi khi render
  - KHI màn hình đó được hiển thị
  - THÌ thấy thông báo lỗi và nút "Thử lại"; chạm nút thì gọi hàm retry

#### [YC-05] Yêu cầu: Cổng chất lượng trên máy
Dự án PHẢI có lệnh lint, format check, typecheck và test. Lệnh test PHẢI báo lỗi khi độ phủ dưới 80%.

- **Kịch bản: độ phủ thấp**
  - CHO ngưỡng `coverageThreshold` là 80%
  - KHI độ phủ dòng thấp hơn 80%
  - THÌ `pnpm test:coverage` thoát với mã khác 0
- **Kịch bản: feature import chéo**
  - CHO file trong `src/features/workout` import từ `src/features/exercises`
  - KHI chạy `pnpm lint`
  - THÌ lint báo lỗi `import/no-restricted-paths`

#### [YC-06] Yêu cầu: CI chạy cổng chất lượng
Workflow `kiem-tra` PHẢI chạy format check, lint, typecheck và test có độ phủ cho mỗi push lên `main` và mỗi PR.

- **Kịch bản: push nhánh có PR**
  - CHO một PR vào `main`
  - KHI GitHub Actions chạy
  - THÌ job `kiem-tra` chạy đủ 4 bước và báo xanh khi code đạt

#### [YC-07] Yêu cầu: Build APK thử nghiệm
Dự án PHẢI build được APK cài lên Android qua `eas build -p android --profile preview`, với tên app "GymAI" và package `vn.gymai.app`.

- **Kịch bản: build preview**
  - CHO tài khoản Expo đã đăng nhập (`eas login`)
  - KHI chạy lệnh build preview
  - THÌ EAS trả về link tải APK; cài lên điện thoại thì thấy app "GymAI" mở vào Home

## Phương án đã cân nhắc

| Phương án | Ưu | Nhược | Chi phí |
|---|---|---|---|
| A (khuyến nghị): `create-expo-app` template `default` rồi dọn bớt | Có sẵn Expo Router, TS, cấu hình mới nhất do Expo duy trì | Phải xóa code mẫu thừa | Thấp |
| B: template `blank-typescript` rồi tự thêm Router | Gọn từ đầu | Tự cấu hình Router, dễ sai so với hướng dẫn chính thức | Trung bình |
| C: Ignite hoặc boilerplate cộng đồng | Có sẵn nhiều thứ | Kéo theo thư viện và quy ước không chọn, lệch tiêu chuẩn | Cao (dọn dẹp) |

**Chọn:** A, vì bám sát cấu hình chính thức của Expo, ít thư viện ngoài ý muốn nhất và dễ nâng SDK về sau.

## Tiêu chí chấp nhận

- [ ] KHI chạy `pnpm install --frozen-lockfile` trên máy sạch THÌ cài thành công
- [ ] KHI chạy `npx expo start` và mở bằng Expo Go trên điện thoại THÌ thấy 5 tab chuyển qua lại được (YC-01)
- [ ] KHI chạy `pnpm format:check`, `pnpm lint`, `pnpm typecheck`, `pnpm test:coverage` THÌ cả 4 đều đạt, độ phủ ≥ 80%
- [ ] KHI push nhánh và mở PR THÌ CI `kiem-tra` xanh
- [ ] KHI chạy `npx expo-doctor` THÌ không có lỗi
- [ ] KHI chạy EAS preview build THÌ có APK cài được (chủ dự án đăng nhập Expo và tự kiểm trên máy thật)
- [ ] Toàn bộ test xanh, độ phủ code mới ≥ 80%
- [ ] Tài liệu cập nhật ở `/hoan-tat`: `kien-truc.md` (cấu trúc thật, phiên bản), AGENTS.md §2, `cau-hinh.yaml`, CHANGELOG

## Thư viện hoặc dịch vụ mới

Mọi phiên bản cài bằng `npx expo install` cho khớp SDK.

| Thư viện / dịch vụ | Giấy phép | Lý do |
|---|---|---|
| `expo`, `react`, `react-native`, `expo-router`, `react-native-screens`, `react-native-safe-area-context`, `expo-status-bar`, `expo-linking`, `expo-constants` | MIT | Lõi app và điều hướng theo ADR 0002 |
| `typescript`, `@types/react` | Apache-2.0 / MIT | TypeScript strict |
| `eslint`, `eslint-config-expo`, `eslint-plugin-import` (kèm theo config) | MIT | Lint, chặn import chéo giữa feature |
| `prettier`, `eslint-config-prettier` | MIT | Format thống nhất |
| `jest`, `jest-expo`, `@testing-library/react-native`, `@types/jest` | MIT | Test và đo độ phủ |
| `eas-cli` (chạy qua `npx`, không thêm vào dependencies) | MIT | Build trên cloud |
| Dịch vụ Expo EAS (gói free) | — | Build APK/AAB khi máy không có Android SDK. Chủ dự án tạo tài khoản expo.dev |

## Rủi ro và cách giảm

| Rủi ro | Khả năng | Ảnh hưởng | Cách giảm |
|---|---|---|---|
| pnpm với Metro/Expo gặp lỗi resolve module | Trung bình | Không chạy được app | `.npmrc` `node-linker=hoisted`; kiểm bằng `npx expo-doctor` |
| Node 26 mới hơn bản Expo CLI đã thử nghiệm | Trung bình | Lệnh CLI lỗi | CI ghim Node LTS (`.nvmrc`); nếu máy lỗi thì dùng Node LTS qua `fnm`/`nvm` và ghi vào "Lệch kế hoạch" |
| Gói EAS free phải xếp hàng build lâu | Cao | Chậm kiểm YC-07 | Chấp nhận; YC-01..06 kiểm được bằng Expo Go và CI |
| Độ phủ 80% khó đạt với file cấu hình hoặc route | Thấp | Test đỏ | `collectCoverageFrom` chỉ tính `src/**` và `app/**`; loại trừ file cấu hình và `*.d.ts` |
| Code mẫu của template sót lại | Trung bình | Rác trong repo | Nhiệm vụ riêng dọn template; review ở `/danh-gia` |

## Câu hỏi còn mở

- Chủ dự án chưa có tài khoản Expo; cần tạo trước nhiệm vụ build EAS (nhiệm vụ 9). Nếu chưa có, YC-07 để "chưa kiểm" và nêu ở `/hoan-tat`.
