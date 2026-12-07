# Báo cáo: Cổng chất lượng (trả nợ kỹ thuật trước Mốc 2)

> `/kiem-tra` ghi vào mục "Kiểm tra", `/danh-gia` ghi vào mục "Đánh giá". Lần chạy mới nằm trên cùng.

## Kiểm tra

```
BÁO CÁO KIỂM TRA: 2026-12-08 02:28, nhánh chore/cong-chat-luong, commit 07d9e50
Build      : ĐẠT  (npx expo export --platform android; entry .hbc 2.5MB, Exported)
Typecheck  : ĐẠT  (pnpm typecheck, 0 lỗi)
Lint       : ĐẠT  (eslint .: 0 lỗi, 0 cảnh báo; pnpm format:check đạt)
Test       : ĐẠT  (53/53, 11 suite; độ phủ dòng 100%, nhánh 92,85%, hàm 100%, câu lệnh 100%; ngưỡng 80%)
Bảo mật    : ĐẠT  (0 vấn đề: quét mẫu khoá/token/JWT/chuỗi kết nối trên diff main...HEAD (9 file): 0 kết quả;
                   không có .env/.pem/.key được git theo dõi; pre-commit (detect-private-key, detect-secrets) đạt ở 2 commit mới;
                   pnpm audit --audit-level high thoát 0, còn 5 lỗ hổng moderate có từ trước;
                   gitleaks không có trên máy, BỎ QUA, CI có chạy)
Sót debug  : ĐẠT  (0 chỗ console.log/debugger được thêm trong diff; quet-nhanh.sh: bao_mat=0 sot_debug=0)
Diff       : 9 file, +522/-3, trong phạm vi: có (thêm 1eeeb4b: comment eslint.config.js + làm chặt 1 ca test lint, theo đánh giá)
KẾT LUẬN   : SẴN SÀNG
Cần xử lý  : không có
```

```
BÁO CÁO KIỂM TRA: 2026-12-08 02:25, nhánh chore/cong-chat-luong, commit 26f16d7
Build      : ĐẠT  (npx expo export --platform android; entry .hbc 2.5MB, Exported)
Typecheck  : ĐẠT  (pnpm typecheck, 0 lỗi)
Lint       : ĐẠT  (eslint . với 4 luật typed mới: 0 lỗi, 0 cảnh báo; pnpm format:check đạt)
Test       : ĐẠT  (53/53, 11 suite; độ phủ dòng 100%, nhánh 92,85%, hàm 100%, câu lệnh 100%; ngưỡng 80%)
Bảo mật    : ĐẠT  (0 vấn đề: quét mẫu khoá/token/chuỗi kết nối trên 8 file đổi, không có .env/.pem/.key được theo dõi;
                   pre-commit trên origin/main..HEAD đạt cả detect-private-key và detect-secrets;
                   pnpm audit --audit-level high thoát 0, còn 5 lỗ hổng mức moderate có sẵn từ trước, không do thay đổi này;
                   gitleaks không có trên máy, BỎ QUA, CI có chạy)
Sót debug  : ĐẠT  (0 chỗ console.log/debugger trong file đổi; quet-nhanh.sh: bao_mat=0 sot_debug=0)
Diff       : 8 file, +471/-3, trong phạm vi: có (eslint.config.js, jest.setup.ts, __tests__/lint/*, 1 test ErrorFallback, docs của thay đổi; không có file nhị phân)
KẾT LUẬN   : SẴN SÀNG
Cần xử lý  : không có
```

## Đánh giá

```
ĐÁNH GIÁ: 2026-12-08, nhánh chore/cong-chat-luong, commit eea2ff7 (phiên khác với phiên thực hiện)
Chạy lại   : format:check, lint, typecheck đạt; test 53/53, 11 suite, độ phủ dòng 100%, nhánh 92,85%
Kiểm ngược : file tạm trong src/lib có import @/test-utils, promise bỏ quên và any → eslint báo đúng 3 lỗi
             (no-restricted-imports, no-floating-promises, no-explicit-any); file đã xoá
Đối chiếu  : 4 mục nợ kỹ thuật đều được xử lý; YC-08 có test; lệch kế hoạch #1–#4 hợp lý, đã ghi lại
NGHIÊM TRỌNG: 0   CAO: 0   TRUNG BÌNH: 0
THẤP       : 1. eslint.config.js:74 khối no-restricted-imports cho src/** và app/** sẽ bị ghi đè (không gộp)
                nếu sau này thêm một khối no-restricted-imports khác cho cùng file. Khi cần thêm mẫu cấm thì gộp vào khối này.
             2. __tests__/lint/eslint-config.test.ts:164 ca ".js không áp luật typed" chỉ kiểm no-floating-promises;
                chấp nhận được vì ca còn kiểm không có lỗi fatal (project service không bị gọi cho .js).
Việc ở /hoan-tat: bảng "Test tương ứng" trong dac-ta.md đổi YC-05 sang __tests__/lint/*, thêm YC-08.
KẾT LUẬN   : ĐẠT
Xử lý      : cả 2 mục THẤP đã sửa theo yêu cầu chủ dự án. #1 thêm comment cảnh báo ghi đè ở eslint.config.js.
             #2 ca .js nay có promise bị bỏ quên và kiểm cả 3 luật typed; kiểm ngược: cho luật typed áp .js
             thì ca này đỏ. Chạy lại: format, lint, typecheck đạt; test 53/53, độ phủ dòng 100%.
```
