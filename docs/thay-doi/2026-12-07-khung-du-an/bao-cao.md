# Báo cáo: Khung dự án (Mốc 1)

> `/kiem-tra` ghi vào mục "Kiểm tra", `/danh-gia` ghi vào mục "Đánh giá". Lần chạy mới nằm trên cùng.

## Kiểm tra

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
