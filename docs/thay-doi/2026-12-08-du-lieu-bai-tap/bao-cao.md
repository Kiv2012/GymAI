# Báo cáo: Dữ liệu bài tập (Mốc 2)

> `/kiem-tra` ghi vào mục "Kiểm tra", `/danh-gia` ghi vào mục "Đánh giá". Lần chạy mới nằm trên cùng.

## Kiểm tra

```
BÁO CÁO KIỂM TRA: 2026-12-08 13:54, nhánh feat/du-lieu-bai-tap, commit 6503484
Build      : ĐẠT  (npx expo export --platform android, thoát 0; bundle Hermes 2,53 MB, chưa màn hình nào import danh mục)
Typecheck  : ĐẠT  (pnpm typecheck, 0 lỗi)
Lint       : ĐẠT  (pnpm lint: 0 lỗi, 0 cảnh báo; pnpm format:check: mọi file đúng Prettier)
Test       : ĐẠT  (pnpm test:coverage: 213/213, 25 bộ; độ phủ 99,72% dòng, 95,7% nhánh, 100% hàm;
             scripts/exercise-data 99,59% dòng, src/lib/exercise-catalog 100%)
Bảo mật    : ĐẠT  (0 vấn đề do thay đổi này. Không có gitleaks: quét bằng mẫu khoá trên 48 file của diff,
             không thấy bí mật; không có .env/*.pem/*.key bị git theo dõi.
             pnpm audit --audit-level high thoát 0; còn 5 mức moderate ở glob/minimatch, đi qua jest,
             không do nhánh này thêm)
Sót debug  : ĐẠT  (0 chỗ. console.log duy nhất ở scripts/exercise-data/build.ts:14 là thông báo kết quả
             của script CLI, có chủ đích)
Diff       : 48 file, +99538/-5 so với main, trong phạm vi: có. Phần lớn là dữ liệu:
             assets/data/exercises.json 80.391 dòng, 10 file ban-dich/vi/lo-XX.json, curated.ts/extras.ts.
             Không có file nhị phân. Thay đổi ngoài thư mục chính đều có trong đề xuất hoặc Lệch kế hoạch:
             package.json (zod, data:exercises), pnpm-lock.yaml, jest.config.js (bỏ build.ts khỏi độ phủ),
             tsconfig.json (allowImportingTsExtensions)
KẾT LUẬN   : SẴN SÀNG
Cần xử lý  : không có mục chặn. Ghi chú:
             1. Diff vượt xa mức 400 dòng/PR vì dữ liệu dịch (đã dự kiến trong đề xuất, mục Rủi ro): review code
                kỹ, dữ liệu review bằng test và lấy mẫu.
             2. Chủ dự án còn phải chốt mục 16 Lệch kế hoạch (nội dung bản dịch) và đọc lại 5 bài tự viết trong
                curated.ts; không ảnh hưởng code.
             3. 5 lỗ hổng moderate của glob/minimatch (qua jest) có từ trước, ngoài phạm vi; nên theo dõi riêng.
```

## Đánh giá
