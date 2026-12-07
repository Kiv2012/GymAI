# Nhiệm vụ: Khung dự án (Mốc 1)

> Đề xuất: [de-xuat.md](de-xuat.md). Mỗi nhiệm vụ làm trong khoảng 15–60 phút, có test và lệnh kiểm tra riêng.
> AI tick `[x]` khi đã làm xong và lệnh kiểm tra đã đạt. Chỉ chủ dự án mới đánh dấu cả thay đổi là "Xong".
> Nhánh: `feat/khung-du-an`.

## Giai đoạn 1: Chuẩn bị

- [x] **1. Khởi tạo app Expo bằng pnpm**
  - File:
    - `package.json` (có `packageManager`), `pnpm-lock.yaml`, `.npmrc` (`node-linker=hoisted`), `.nvmrc` (Node LTS);
    - `tsconfig.json` (`strict`, alias `@/*` → `src/*`), `app/`.
  - Cách làm: `corepack enable`, chạy `create-expo-app` template `default` vào thư mục tạm rồi chép vào repo. Không ghi đè `.gitignore` và `.editorconfig` của bộ chuẩn; phần cần thiết của template thì gộp vào.
  - Test: chưa có (nhiệm vụ hạ tầng).
  - Kiểm tra: `pnpm install --frozen-lockfile` và `npx expo-doctor`. Mong đợi: cài xong, doctor không lỗi.
  - Commit: `chore(app): khởi tạo Expo + TypeScript + Expo Router bằng pnpm`

- [x] **2. Dọn code mẫu và cấu hình app**
  - File: `app.config.ts` (thay `app.json`: tên GymAI, slug `gymai`, package `vn.gymai.app`, scheme `gymai`, `userInterfaceStyle: automatic`). Xóa màn hình, component và hook mẫu của template.
  - Test: chưa có.
  - Kiểm tra: `npx expo config --type public`. Mong đợi: `android.package` là `vn.gymai.app`, `name` là `GymAI`.
  - Commit: `chore(app): cấu hình GymAI và bỏ code mẫu`

## Giai đoạn 2: Cổng chất lượng (YC-05)

- [x] **3. Prettier + ESLint, chặn import chéo feature**
  - File: `eslint.config.js` (`eslint-config-expo` + `import/no-restricted-paths` cho từng zone `src/features/*`; shared không import features; features không import `app/`), `.prettierrc`, `.prettierignore`, script `lint`, `format`, `format:check`.
  - Test: tạo tạm một file vi phạm `src/features/workout/__lint_probe__.ts` import từ `src/features/exercises`, chạy lint để thấy lỗi, rồi xóa file. Ghi kết quả vào báo cáo.
  - Kiểm tra: `pnpm lint` và `pnpm format:check`. Mong đợi: 0 lỗi (sau khi xóa file thử).
  - Commit: `chore(lint): ESLint, Prettier và ranh giới import giữa feature`

- [x] **4. Jest + RNTL với ngưỡng độ phủ 80%**
  - File: `jest.config.js` (preset `jest-expo`, `coverageThreshold.global` lines/branches/functions/statements 80, `collectCoverageFrom` gồm `src/**/*.{ts,tsx}` và `app/**/*.{ts,tsx}`), `jest.setup.ts`, script `typecheck`, `test`, `test:coverage`.
  - Test: `src/theme/__tests__/tokens.test.ts`: bộ `light` và `dark` có cùng khóa token.
  - Kiểm tra: `pnpm typecheck` và `pnpm test:coverage`. Mong đợi: pass. Thử hạ độ phủ (tạm bỏ test) thì lệnh thoát với mã khác 0.
  - Commit: `test: cấu hình Jest + RNTL, ngưỡng độ phủ 80%`

## Giai đoạn 3: Khung giao diện

- [x] **5. Theme token + `useTheme` + UI dùng chung (YC-03)**
  - File: `src/theme/{tokens.ts,useTheme.ts,index.ts}`, `src/components/ui/{Screen.tsx,ThemedText.tsx,index.ts}`.
  - Test: `src/theme/__tests__/useTheme.test.tsx` (mock `useColorScheme` trả `dark` thì nhận bộ màu `dark`, trả `light` hoặc `null` thì nhận `light`); `src/components/ui/__tests__/Screen.test.tsx` (nền lấy theo theme, áp dụng safe area).
  - Kiểm tra: `pnpm test:coverage`. Mong đợi: pass, ≥ 80%.
  - Commit: `feat(theme): token sáng/tối và thành phần UI dùng chung`

- [x] **6. Điều hướng 5 tab + màn hình giữ chỗ (YC-01)**
  - File:
    - `app/_layout.tsx`, `app/(tabs)/_layout.tsx`;
    - `app/(tabs)/{index,workout,exercises,progress,profile}.tsx` (route mỏng);
    - `src/features/{home,workout,exercises,progress,profile}/screens/*Screen.tsx`;
    - `.gitkeep` cho `src/features/auth`, `src/db`, `src/sync`, `src/lib`.
  - Test: `app/__tests__/tabs.test.tsx` (dùng `renderRouter` từ `expo-router/testing-library`): mở `/` thấy Home và đủ 5 tab có `accessibilityLabel`; chạm "Exercises" thì thấy màn hình Exercises.
  - Kiểm tra: `pnpm test:coverage`. Mong đợi: pass.
  - Commit: `feat(nav): điều hướng 5 tab với màn hình giữ chỗ`

- [x] **7. Not-found + ErrorBoundary gốc (YC-02, YC-04)** `[song song với 6 sau khi có _layout]`
  - File: `app/+not-found.tsx`, `src/components/ui/ErrorFallback.tsx`, export `ErrorBoundary` trong `app/_layout.tsx`.
  - Test: `app/__tests__/not-found.test.tsx` (route `/khong-ton-tai` thì thấy "Không tìm thấy"; chạm "Về trang chủ" thì về Home); `src/components/ui/__tests__/ErrorFallback.test.tsx` (hiển thị thông báo, chạm "Thử lại" thì gọi `retry`).
  - Kiểm tra: `pnpm test:coverage`. Mong đợi: pass.
  - Commit: `feat(nav): màn hình không tìm thấy và ErrorBoundary gốc`

## Giai đoạn 4: CI và build

- [x] **8. Bật bước kiểm tra trên CI (YC-06)**
  - File: `.github/workflows/kiem-tra.yml`: thêm `pnpm/action-setup` và `actions/setup-node` (ghim SHA, `node-version-file: .nvmrc`, cache pnpm), bỏ comment bước "Kiểm tra dự án" (`pnpm install --frozen-lockfile`, `format:check`, `lint`, `typecheck`, `test:coverage`).
  - Test: chính workflow.
  - Kiểm tra: push nhánh `feat/khung-du-an` và mở PR (xin phép trước khi push). Mong đợi: job `kiem-tra` xanh.
  - Commit: `ci: chạy lint, typecheck, test có độ phủ trên GitHub Actions`

- [x] **9. Cấu hình EAS và build APK preview (YC-07)**
  - File: `eas.json` (profile `development` với dev client, `preview` ra APK có `distribution: internal`, `production` ra AAB).
  - Cần chủ dự án: tạo tài khoản expo.dev và tự chạy `npx eas-cli login` (AI không nhập mật khẩu). Sau đó `npx eas-cli init` sẽ gắn `projectId` vào `app.config.ts`.
  - Test: kiểm thủ công trên máy thật.
  - Kiểm tra: `npx eas-cli build -p android --profile preview`. Mong đợi: có link APK; cài lên điện thoại thì app "GymAI" mở vào Home.
  - Commit: `chore(build): cấu hình EAS build`

## Giai đoạn cuối: Hoàn thiện

- [x] **10. Chạy kiểm tra toàn bộ và chốt lệnh**
  - Kiểm tra: `pnpm install --frozen-lockfile`, `pnpm format:check`, `pnpm lint`, `pnpm typecheck`, `pnpm test:coverage`, `npx expo-doctor`. Mong đợi: tất cả đạt.
  - Kiểm thủ công: `npx expo start` và mở bằng Expo Go, chuyển đủ 5 tab, đổi máy sang chế độ tối.
  - Tài liệu (AGENTS.md §2, `cau-hinh.yaml`, `kien-truc.md`, CHANGELOG) không cập nhật ở đây mà ở `/hoan-tat`, sau Cổng 2.

## Bảng đối chiếu

| Mã yêu cầu / kịch bản (`YC-xx`) | Nhiệm vụ | Test |
|---|---|---|
| `YC-01` mở app, chuyển tab | 6 | `app/__tests__/tabs.test.tsx` |
| `YC-02` deep link sai | 7 | `app/__tests__/not-found.test.tsx` |
| `YC-03` theme tối | 5 | `src/theme/__tests__/useTheme.test.tsx`, `src/components/ui/__tests__/Screen.test.tsx`, `src/theme/__tests__/tokens.test.ts` |
| `YC-04` lỗi render | 7 | `src/components/ui/__tests__/ErrorFallback.test.tsx` |
| `YC-05` độ phủ thấp | 4 | Chạy `pnpm test:coverage` khi đã tạm bỏ test, mong đợi exit ≠ 0 (ghi trong báo cáo) |
| `YC-05` import chéo | 3 | File thử `__lint_probe__.ts`, chạy `pnpm lint` thấy lỗi (ghi trong báo cáo) |
| `YC-06` CI | 8 | Job `kiem-tra` trên PR |
| `YC-07` APK preview | 9 | Kiểm thủ công trên máy thật |

## Lệch kế hoạch

<!-- Ghi trong lúc làm: nhiệm vụ sai, thiếu, phát sinh, và cách xử lý. Đổi phạm vi thì phải quay lại Cổng 1. -->

1. **NV1, corepack:** Node 26 không còn kèm corepack. Đã cài `npm i -g corepack` rồi `corepack use pnpm@latest` (pnpm 12.26.0). `.nvmrc` ghim `26` vì Node 26 đã là LTS và Expo SDK 58 hỗ trợ (`^26.0.0`).
2. **NV1, vị trí route:** template SDK 58 đặt route ở `src/app/`; đã chuyển về `app/` ở gốc theo kế hoạch và tiêu chuẩn.
3. **NV2, web:** đổi `web.output` từ `server` sang `static` để không cần `expo-server`. Bỏ các gói chỉ code mẫu dùng: `@expo/ui`, `expo-device`, `expo-glass-effect`, `expo-image`, `expo-symbols`, `expo-web-browser`.
4. **NV3, phiên bản ESLint:** `expo install` kéo `eslint` 10 nhưng `eslint-plugin-import`/`eslint-plugin-react` chỉ hỗ trợ tới 9; đã ghim `eslint@^9`.
5. **NV3, Prettier:** `.prettierignore` bỏ qua `docs/`, `*.md`, `.github/`, `.pre-commit-config.yaml`, `assets/` vì đây là file của bộ chuẩn hoặc asset, không định dạng lại.
6. **NV4, pnpm 12 chặn build script:** `pnpm install` lỗi `ERR_PNPM_IGNORED_BUILDS` với `@parcel/watcher`. Đã từ chối build script của gói này (`allowBuilds` trong `pnpm-workspace.yaml`, gói dùng binary dựng sẵn).
7. **NV4, test route:** Expo Router coi mọi file `.tsx` trong `app/` là route, nên test route đặt ở `__tests__/app/` (gốc repo) thay vì `app/__tests__/`. Thêm smoke test `__tests__/app/root.test.tsx` để route gốc có độ phủ; NV6 thay bằng test tab.
8. **NV4, tsconfig:** TypeScript 6 không tự nạp `@types/jest`; thêm `"types": ["jest"]`. Thêm `noUncheckedIndexedAccess` theo mẫu `tham-khao/cau-hinh-linter-mau.md`.
9. **NV4, kiểm YC-05 độ phủ thấp:** trước khi có smoke test, độ phủ là 60% và `pnpm test:coverage` thoát mã 1 với thông báo "Coverage for lines (60%) does not meet global threshold (80%)".
10. **NV3, kiểm YC-05 import chéo:** file thử trong `src/features/workout` import `src/features/exercises` (cả đường tương đối và alias `@/`), cùng một file trong `src/components/ui` import feature, đều bị `import/no-restricted-paths` báo lỗi; lint thoát mã 1. Đã xóa file thử.
11. **NV5, mock chế độ màu:** `useColorScheme` của RN 0.88 đọc thẳng `getColorScheme` nên không spy được qua `Appearance`. `jest.setup.ts` mock module `react-native/Libraries/Utilities/useColorScheme` (mặc định `light`); test đổi bằng helper `src/test-utils/colorScheme.ts` (loại khỏi độ phủ). RNTL v14 có `render`/`renderHook` dạng async nên test dùng `await`.
12. **NV6, điều hướng:** dùng `Tabs` từ `expo-router/js-tabs` (bản export từ `expo-router` đã deprecated) thay cho `NativeTabs` của template, để test được bằng RNTL. Tab chưa có icon (cần `@expo/vector-icons` hoặc asset riêng, ngoài phạm vi), chỉ có nhãn. Thêm `src/components/ui/ComingSoon.tsx` dùng chung cho 5 màn hình giữ chỗ. Test tab dùng `it.each` để mở đủ 5 tab.
13. **NV7, thành phần phát sinh:** thêm `Button` và `MessageScreen` trong `src/components/ui/` để `ErrorFallback` và `+not-found` dùng chung. `ErrorFallback` không hiển thị nội dung lỗi cho người dùng. Thêm test tích hợp `__tests__/app/error-boundary.test.tsx` (route ném lỗi thì `ErrorBoundary` ở `_layout` hiện màn hình lỗi), test chế độ tối ở mức app trong `tabs.test.tsx`, và helper `src/test-utils/render.tsx` (bọc `SafeAreaProvider`).
14. **NV8, chưa kiểm trên GitHub:** workflow đã sửa và commit (`pnpm/action-setup` v6.1.1 ghim commit `73e4699`, `actions/setup-node` v7.2.0 ghim `8fccf15`), nhưng chưa push nên chưa thấy job `kiem-tra` chạy. Chưa tick, chờ chủ dự án cho phép push và mở PR. `assets/images/icon.png` của template nặng 799 KB, vượt ngưỡng 500 KB của `check-added-large-files`; hook chỉ kiểm file đang stage nên CI không chặn, nhưng nên thay icon nhẹ hơn khi làm icon thật.
15. **NV9, chưa build:** đã viết `eas.json` (`development` APK dev client, `preview` APK internal, `production` AAB, `appVersionSource: remote`). Chưa chạy `eas init`/`eas build` vì cần chủ dự án đăng nhập Expo. Profile `development` cần thêm gói `expo-dev-client` (chưa có trong bảng thư viện của đề xuất), nên chưa cài; chỉ cài khi cần dev build và được duyệt.
16. **NV10, phần tự động đã đạt** (2026-12-07): `pnpm install --frozen-lockfile`, `pnpm format:check`, `pnpm lint`, `pnpm typecheck`, `pnpm test:coverage` (16 test; dòng 100%, nhánh 90%, hàm 100%), `pnpm dlx expo-doctor` (20/20), `npx expo install --check`, và thêm `npx expo export --platform android` (bundle Hermes 2.5 MB) thay cho build EAS. Chưa tick vì còn phần kiểm thủ công bằng Expo Go (5 tab, chế độ tối), chủ dự án cần tự làm. Nên dùng `pnpm dlx expo-doctor` thay `npx expo-doctor` để tránh cảnh báo `node-linker` của npm.
17. **Sau /danh-gia, gói của template:** đã bỏ thêm `react-native-gesture-handler`, `react-native-reanimated`, `react-native-worklets`, `react-dom`, `react-native-web`, `expo-font`, cùng khối `web` trong `app.config.ts` và `favicon.png` (app chỉ làm Android). Giữ 2 gói ngoài bảng thư viện của đề xuất, cần chủ dự án duyệt: `expo-system-ui` (Android cần để `userInterfaceStyle: automatic` hoạt động) và `expo-splash-screen` (plugin màn hình chờ mặc định). Giữ `experiments.reactCompiler` và `typedRoutes` theo mặc định của template SDK 58 (tính năng của `babel-preset-expo`, không thêm gói).
18. **Lỗi giao diện chủ dự án báo (web 393×852):**
    - **Nhãn tab bị cắt chân chữ:** nhãn mặc định cỡ 10px, không có `lineHeight`, ô chữ cao 10px và `overflow: hidden`. Đã đặt `tabBarLabelStyle` 12/16 và thanh tab cao `60 + insets.bottom`. Đo bằng Playwright: ô nhãn cao 16px ở cả chế độ sáng và tối, ảnh chụp hiện đủ chữ. Test chỉ kiểm được `fontSize`/`lineHeight`, còn bố cục thật phải kiểm bằng ảnh. Android chưa kiểm trên máy thật.
    - **Icon tab:** thêm `@expo/vector-icons` (Ionicons: home, barbell, list, stats-chart, person; dạng đặc khi đang chọn, outline khi không), chủ dự án đã đồng ý. Gói này cần `expo-font` làm peer (expo-doctor báo thiếu), nên đã cài lại `expo-font`.
    - **Khôi phục web:** chủ dự án kiểm trên bản web, nên khôi phục `react-dom`, `react-native-web`, khối `web` trong `app.config.ts` và `favicon.png`. Như vậy mục 17 chỉ còn bỏ `react-native-gesture-handler`, `react-native-reanimated`, `react-native-worklets`.
19. **Duyệt thư viện phát sinh (2026-12-08):** chủ dự án duyệt 4 gói ngoài bảng thư viện của đề xuất: `@expo/vector-icons`, `expo-font`, `expo-system-ui`, `expo-splash-screen`. Ba mục review còn lại (lint `no-explicit-any`/`no-floating-promises`, test hồi quy YC-05, cấm import `src/test-utils` và comment mock RN) chuyển sang Nợ kỹ thuật trong `docs/lo-trinh.md`.
20. **Kiểm chứng YC-06, YC-07 và thủ công (2026-12-08):**
    - YC-06: PR #1 (https://github.com/Kiv2012/GymAI/pull/1). Lần chạy đầu đỏ ở bước pre-commit (`end-of-file-fixer` trên 10 file của bộ chuẩn và template); đã chuẩn hoá cuối file. Lần chạy 47880186264 xanh (1 phút 26 giây).
    - YC-07: EAS build `bc8e1ba7-7081-422e-ad9b-36bfa8975149` (preview, APK 1.0.0, versionCode 1), project `@kiv2012/gymai`, keystore lưu trên server Expo. Chủ dự án cài lên điện thoại Android thật: app chạy ổn.
    - Kiểm thủ công trên máy thật thay cho Expo Go: chủ dự án xác nhận app chạy ổn.
