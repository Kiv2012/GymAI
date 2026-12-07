# Báo cáo: Khung dự án (Mốc 1)

> `/kiem-tra` ghi vào mục "Kiểm tra", `/danh-gia` ghi vào mục "Đánh giá". Lần chạy mới nằm trên cùng.

## Kiểm tra

```
BÁO CÁO KIỂM TRA: 2026-12-08 01:42, nhánh feat/khung-du-an, commit e6606ea
Build      : ĐẠT  (npx expo export --platform android: bundle Hermes 2.5 MB; EAS preview build bc8e1ba7 FINISHED, APK chạy trên Android thật)
Typecheck  : ĐẠT  (pnpm typecheck, 0 lỗi)
Lint       : ĐẠT  (pnpm lint, 0 lỗi, 0 cảnh báo; pnpm format:check đạt)
Test       : ĐẠT  (33/33, độ phủ dòng 100%, nhánh 92,85%, hàm 100%; ngưỡng 80%)
Bảo mật    : ĐẠT  (quet-nhanh: 0 vấn đề; quét mẫu khóa trên diff main...HEAD: 0 (1 khớp giả là URL Google Fonts); không có .env/.pem/.key/keystore bị theo dõi; gitleaks không có trên máy, CI chạy gitleaks xanh ở 98695c0; pnpm audit --audit-level high: 0 high/critical, 5 moderate trong glob/minimatch là phụ thuộc gián tiếp của công cụ dev)
Sót debug  : ĐẠT  (0 chỗ)
Diff       : 78 file, +12694/-22 (pnpm-lock.yaml chiếm phần lớn), trong phạm vi: có. Ngoài app/src: cấu hình dự án theo đề xuất; 5 file .claude/ và .env.example chỉ chuẩn hoá ký tự cuối file để CI pre-commit đạt; docs/thiet-ke/giao-dien-muc-tieu.html do chủ dự án duyệt commit
KẾT LUẬN   : SẴN SÀNG
Cần xử lý  : không. Theo dõi: 5 cảnh báo moderate của pnpm audit (glob, minimatch) khi nâng phụ thuộc.
```

```
BÁO CÁO KIỂM TRA: 2026-12-08 00:00, nhánh feat/khung-du-an, commit a9d28e7
Build      : ĐẠT  (expo export android: Hermes 2.5 MB; expo export web: đạt; EAS build chưa chạy, cần tài khoản Expo)
Typecheck  : ĐẠT  (pnpm typecheck, 0 lỗi)
Lint       : ĐẠT  (pnpm lint và npx eslint .: 0 lỗi, 0 cảnh báo, 41 file)
Test       : ĐẠT  (33/33; dòng 100%, nhánh 92.85%, hàm 100%, câu lệnh 100%)
Bảo mật    : ĐẠT  (0 bí mật trong 68 file của diff, không có .env/khóa bị git theo dõi; expo-doctor 20/20;
                   pnpm audit --audit-level high đạt; còn 5 moderate bắc cầu qua expo CLI/jest như lần trước)
Sót debug  : ĐẠT  (0 chỗ; không có .only/.skip, eslint-disable, ts-ignore)
Diff       : 68 file, +12315/-13 (bỏ pnpm-lock.yaml: 67 file, +1402/-13), trong phạm vi: có
KẾT LUẬN   : SẴN SÀNG
Cần xử lý  : không. Ghi chú: docs/thiet-ke/giao-dien-muc-tieu.html chưa được theo dõi, của chủ dự án, không nằm trong diff.
```

```
BÁO CÁO KIỂM TRA: 2026-12-07 23:45, nhánh feat/khung-du-an, commit 2cbaebc
Build      : ĐẠT  (npx expo export --platform android: bundle Hermes 2.5 MB; EAS build chưa chạy, cần tài khoản Expo)
Typecheck  : ĐẠT  (pnpm typecheck, 0 lỗi)
Lint       : ĐẠT  (pnpm lint: 0 lỗi, 0 cảnh báo; riêng `npx eslint .` báo 1 lỗi ở eslint.config.js, xem mục cần xử lý)
Test       : ĐẠT  (16/16, độ phủ dòng 100%, nhánh 90%, hàm 100%, câu lệnh 100%)
Bảo mật    : ĐẠT  (0 bí mật trong 65 file của diff, không có .env/khóa bị git theo dõi;
                   pnpm audit: 5 moderate ở glob/minimatch bắc cầu qua expo CLI và jest, chỉ dùng lúc build/test, không vào bundle app)
Sót debug  : ĐẠT  (0 chỗ; không có .only/.skip, eslint-disable, ts-ignore)
Diff       : 64 file, +12077/-13 (bỏ pnpm-lock.yaml: 63 file, +1171/-13), trong phạm vi: có
KẾT LUẬN   : SẴN SÀNG
Cần xử lý  : 1. eslint.config.js:8 `__dirname` bị no-undef khi chạy `eslint .` trực tiếp (editor, lint-staged); `expo lint` không báo. Nên khai báo globals node cho file cấu hình.
             2. (theo dõi) pnpm audit 5 moderate bắc cầu; nâng khi Expo/Jest phát hành bản dùng glob ≥ 14.0.6, minimatch ≥ 11.0.8.
```

## Đánh giá

ĐÁNH GIÁ: 2026-12-07 23:55, commit 5683a70, người review: AI (Claude, subagent `danh-gia` chỉ đọc)

**Kết luận:** ĐẠT (0 NGHIÊM TRỌNG, 0 CAO). Còn điều kiện: YC-06 và YC-07 chưa kiểm.

### Phát hiện

```
[TRUNG BÌNH] de-xuat.md:3, nhiem-vu.md (NV8, 9, 10): trạng thái "Đã làm" nhưng YC-06 (CI trên PR), YC-07 (APK EAS) và phần kiểm Expo Go chưa có bằng chứng.
  Tình huống gây lỗi: /hoan-tat chốt Xong dựa trên "Đã làm" → hai yêu cầu bị coi là đạt dù chưa kiểm.
  Đề xuất: ghi rõ "chưa kiểm" cho YC-06/YC-07; chỉ chốt Xong khi CI xanh và có link APK (hoặc chủ dự án tách YC-07).
  Đã xử lý: rồi: ghi "Chưa kiểm" trong de-xuat.md (commit cuối)

[TRUNG BÌNH] src/theme/tokens.ts:20-21: chữ trắng trên light.primary #E4572E chỉ đạt 3.68:1 (đã đo lại), dưới 4.5:1 mà react-native.md §2 yêu cầu; nút và nhãn tab đang chọn ở chế độ sáng bị ảnh hưởng. Bộ dark đạt khoảng 7.2:1.
  Tình huống gây lỗi: chế độ sáng, màn lỗi hoặc không tìm thấy → nút không đạt WCAG AA.
  Đề xuất: đổi light.primary sang #B8401C (5.54:1), thêm test tương phản cho các cặp token chính.
  Đã xử lý: rồi (commit 515ca60)

[TRUNG BÌNH] package.json, app.config.ts: còn giữ các gói của template không dùng và không có trong bảng thư viện: react-native-gesture-handler, react-native-reanimated, react-native-worklets, react-dom, react-native-web, expo-font, expo-system-ui; experiments.reactCompiler.
  Tình huống gây lỗi: APK mang module native không dùng, thư viện chưa được duyệt.
  Đề xuất: bỏ gói không cần (kiểm expo-system-ui bằng doctor), gói nào giữ lại thì ghi vào Lệch kế hoạch.
  Đã xử lý: rồi (commit 5f69ffd); giữ expo-system-ui, expo-splash-screen, chờ duyệt

[TRUNG BÌNH] eslint.config.js:8: `__dirname` bị no-undef khi chạy `eslint .` trực tiếp, còn `expo lint` không báo.
  Tình huống gây lỗi: editor hoặc lint-staged báo lỗi ở file cấu hình.
  Đề xuất: khai báo globals node cho `*.config.js`.
  Đã xử lý: rồi (commit d058ffd)

[THẤP] .github/workflows/kiem-tra.yml:40-46: thiếu `expo-doctor` và `pnpm audit --audit-level high` mà react-native.md §5 khuyến nghị chạy trong CI.
  Đã xử lý: rồi (commit 4bc9233)

[THẤP] app/(tabs)/_layout.tsx:29: nhãn "Tab X" lặp với vai trò "tab" mà TalkBack tự đọc.
  Đề xuất: bỏ tabBarAccessibilityLabel, test tìm bằng getByRole('tab', { name }).
  Đã xử lý: rồi (commit 1e252df)

[THẤP] app/_layout.tsx:13: theme navigation dùng DarkTheme/DefaultTheme, không dựng từ token, nên nền navigator khác nền Screen.
  Đã xử lý: rồi (commit 1e252df)

[THẤP] src/components/ui/ErrorFallback.tsx:9: `error` bị bỏ qua, chưa có chỗ móc logger/Sentry (sẽ làm ở mốc Sentry).
  Đã xử lý: chưa (để mốc Sentry)

[THẤP] tsconfig.json:10: `types: ["jest"]` biến global của jest thành hợp lệ cả trong code app.
  Đã xử lý: chưa (chấp nhận ở mốc này)

[THẤP] docs/kien-truc.md: chưa có feature `home` và chưa ghi quy ước test route đặt ở `__tests__/app/`; cập nhật ở /hoan-tat.
  Đã xử lý: chưa (làm ở /hoan-tat)
```

### Điểm làm tốt

- Route mỏng; ranh giới import được ép tự động theo từng feature và đã thử bằng file vi phạm.
- Test chạy ở mức app qua `renderRouter` thật (5 tab, not-found, ErrorBoundary, chế độ tối), sẽ đỏ khi code sai. Ngưỡng 80% đã được chứng minh có tác dụng.
- Không có bí mật; action ghim SHA; `permissions: contents: read`; màn lỗi không lộ nội dung lỗi.
