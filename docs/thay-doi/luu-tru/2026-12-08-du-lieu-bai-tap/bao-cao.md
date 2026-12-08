# Báo cáo: Dữ liệu bài tập (Mốc 2)

> `/kiem-tra` ghi vào mục "Kiểm tra", `/danh-gia` ghi vào mục "Đánh giá". Lần chạy mới nằm trên cùng.

## Kiểm tra

```
BÁO CÁO KIỂM TRA: 2026-12-08 14:26, nhánh feat/du-lieu-bai-tap, commit 17404fc (sau khi sửa mục 16 và 5 THẤP của đánh giá lại)
Build      : ĐẠT  (npx expo export --platform android, thoát 0; bundle Hermes 2,5 MB)
Typecheck  : ĐẠT  (pnpm typecheck, 0 lỗi)
Lint       : ĐẠT  (pnpm lint: 0 lỗi, 0 cảnh báo; pnpm format:check đạt)
Test       : ĐẠT  (pnpm test:coverage: 228/228, 26 bộ; độ phủ 99,75% dòng, 95,89% nhánh, 100% hàm; ngưỡng 80%)
Bảo mật    : ĐẠT  (0 vấn đề: quét mẫu khoá/token/JWT/chuỗi kết nối trên diff main...HEAD (trừ file dữ liệu): 0 kết quả;
                   không có .env/*.pem/*.key bị git theo dõi; pre-commit đạt ở các commit mới;
                   pnpm audit --audit-level high thoát 0; gitleaks không có trên máy, CI có chạy)
Sót debug  : ĐẠT  (console.log duy nhất ở scripts/exercise-data/build.ts là thông báo có chủ đích của script)
Diff       : 51 file, +100067/-5 so với main, trong phạm vi: có. Không có file nhị phân.
             Sinh dữ liệu lần hai cho file giống hệt (YC-10)
KẾT LUẬN   : SẴN SÀNG
Cần xử lý  : không có. Còn để sau: source.ts:106-107 (THẤP, lượt đánh giá đầu)
```

```
BÁO CÁO KIỂM TRA: 2026-12-08 14:13, nhánh feat/du-lieu-bai-tap, commit fdf88bc (chạy lại sau khi sửa theo đánh giá)
Build      : ĐẠT  (npx expo export --platform android, thoát 0; bundle Hermes 2,53 MB)
Typecheck  : ĐẠT  (pnpm typecheck, thoát 0, 0 lỗi)
Lint       : ĐẠT  (pnpm lint thoát 0: 0 lỗi, 0 cảnh báo; pnpm format:check thoát 0)
Test       : ĐẠT  (pnpm test:coverage thoát 0: 26/26 bộ, 220/220 test; độ phủ 99,75% dòng, 95,8% nhánh, 100% hàm.
             Jest in cảnh báo "worker process failed to exit gracefully", có từ trước các sửa đổi này)
Bảo mật    : ĐẠT  (0 vấn đề do nhánh này. Không có gitleaks: quét mẫu khoá trên các file của diff, không thấy bí mật;
             không có .env/*.pem/*.key bị theo dõi. pnpm audit --audit-level high thoát 0; còn 5 moderate
             glob/minimatch qua jest, có từ trước)
Sót debug  : ĐẠT  (0 chỗ; console.log ở scripts/exercise-data/build.ts:14 là thông báo có chủ đích của script)
Diff       : 51 file, +99803/-5 so với main, trong phạm vi: có. Ngoài thư mục chính chỉ có .gitignore (*.tmp, theo
             đánh giá), jest.config.js, package.json, pnpm-lock.yaml, tsconfig.json (đã có trong đề xuất/Lệch kế
             hoạch). Không có file nhị phân
KẾT LUẬN   : SẴN SÀNG
Cần xử lý  : không có mục chặn. Còn mở: mục 16 Lệch kế hoạch (chủ dự án chốt nội dung dịch), 5 bài tự viết
             trong curated.ts, 2 mục THẤP của đánh giá để sau
```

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

ĐÁNH GIÁ: 2026-12-08, commit 7bfb095, người review: subagent danh-gia (Claude, chỉ đọc, phiên độc lập, đánh giá lại sau khi sửa)

**Kết luận:** ĐẠT (0 NGHIÊM TRỌNG, 0 CAO, 0 TRUNG BÌNH; 5 THẤP mới)

Phiên chính chạy lại trên 7bfb095: format, lint, typecheck đạt; test 220/220 (26 bộ), độ phủ 99,75% dòng, 95,8% nhánh.

- **Xác minh lượt 4076f7b:** cả 4 mục TRUNG BÌNH và 4 mục THẤP ghi "rồi" đều sửa đúng, mỗi chỗ có test sẽ đỏ nếu sửa sai.
- **Chỉ đạo NV11:** đã làm cả hai. Câu "ba thế đứng" đã đổi ở lo-01.json (3 bài), exercises.json và thuat-ngu.md. Ở translate.ts:57-61, thông báo khi `en` lệch nay in số bước `en` và có test riêng (translate.test.ts:61-68).
- **Spec-Verify:** YC-01..10 đều có code và test. Các mục Lệch kế hoạch hợp lý và không vượt phạm vi. App chưa import danh mục; `index.ts` chỉ đọc JSON tĩnh; zod không vào bundle.
- **Phạm vi người review đã đọc:** `src/lib/exercise-catalog/*`, `scripts/exercise-data/*.ts` cùng test, tài liệu thay đổi, `package.json`, `jest.config.js`, `.gitignore`. Dữ liệu lớn chỉ được kiểm bằng test và lấy mẫu.

### Phát hiện mới

```
[THẤP] scripts/exercise-data/__tests__/asset-sync.test.ts:38-71: không phát hiện file sinh cũ khi đổi quy tắc
  (classify/guidance/describe/recommend) hoặc recommendation viết tay; chỉ kiểm chiều lô → danh mục
  Tình huống gây lỗi: sửa quy tắc mà quên `pnpm data:exercises`, hoặc xoá một bài khỏi lô → test vẫn xanh
  Đề xuất: so recommendation của bài viết tay; thêm kiểm chiều ngược (mọi bài không viết tay phải có trong một lô);
    phần quy tắc thì ghi chú giới hạn ở đầu test
  Đã xử lý: rồi (commit a08b613)
[THẤP] scripts/exercise-data/__tests__/translate.test.ts:155-162: bỏ xử lý ký tự thoát ở translate.ts:94 mà test vẫn xanh
  Đề xuất: thêm ca khoá cấp 1 chứa \" và ca chuỗi chứa "{"/"}"
  Đã xử lý: rồi (commit 69820e9)
[THẤP] scripts/exercise-data/generate.ts:26-29: bài nguồn có 0 bước (không viết tay) bị báo "chưa có bản dịch"
  thay vì "cần viết bước trong curated.ts"
  Tình huống gây lỗi: đổi commit ghim, nguồn mới có bài rỗng bước → thông báo dẫn người sửa đi dịch
  Đề xuất: tách riêng các bài này trong missingTranslations, gợi ý curated.ts
  Đã xử lý: rồi (commit 69820e9)
[THẤP] scripts/exercise-data/curated.ts:3: comment ghi "41 bài", CURATED có 45 mục
  Đề xuất: ghi "45 mục: 41 bài của FitTrack + 4 bài chỉ có bước viết bổ sung"
  Đã xử lý: rồi (commit 0aac386)
[THẤP] src/lib/exercise-catalog/__tests__/index.test.ts:50-52: kiểm "không gọi mạng" bằng regex trên mã nguồn
  Đề xuất: theo hành vi: global.fetch = jest.fn(), nạp module, gọi hai API, kỳ vọng fetch không được gọi
  Đã xử lý: rồi (commit a08b613)
```

Còn mở từ lượt trước: source.ts:106-107 (SHA tính trên chuỗi, fetch không có timeout); mục 16 Lệch kế hoạch và `Leverage_Deadlift` đã xử lý (commit 0aac386, xem Lệch kế hoạch 22); tài liệu cập nhật ở `/hoan-tat`.

**Điểm làm tốt:** mọi sửa đổi theo đánh giá đều có test sẽ đỏ khi sửa sai, và `nhiem-vu.md` mục 21 nói rõ chỗ test không bắt được. `generate.ts` kiểm hết rồi mới ghi, không nuốt lỗi. Ranh giới module sạch, bản dịch được khoá bằng cách so bản `en` với nguồn.

---

ĐÁNH GIÁ: 2026-12-08 14:08, commit 4076f7b, người review: subagent danh-gia (Claude, chỉ đọc, phiên độc lập)

**Kết luận:** ĐẠT (0 NGHIÊM TRỌNG, 0 CAO; 4 TRUNG BÌNH, 7 THẤP)

Truy vết đủ 10/10 YC, mỗi YC có test. Các chỗ làm khác kế hoạch đều có trong "Lệch kế hoạch" và không vượt phạm vi. Người review đã thử bác bỏ các nghi ngờ lớn (giữ file cũ khi lỗi, `renameSync` đè file trên Windows, thứ tự sắp ổn định, `zod` không vào bundle) và code đứng vững.

### Phát hiện

```
[TRUNG BÌNH] scripts/exercise-data/generate.ts:29-31: không dọn file .tmp khi ghi/đổi tên lỗi; .gitignore chưa có *.tmp
  Tình huống gây lỗi: Windows giữ khoá exercises.json (Metro, antivirus) → renameSync ném EPERM → file cũ nguyên
    nhưng exercises.json.tmp (~3,3 MB) bị bỏ lại, có thể lọt vào commit
  Đề xuất: try/catch, unlinkSync(tmp) khi lỗi rồi ném lại; thêm *.tmp vào .gitignore; test giả lập rename lỗi
  Đã xử lý: rồi (commit 041dc70)

[TRUNG BÌNH] src/lib/exercise-catalog/__tests__/index.test.ts:35-38: kiểm "không kéo zod" bằng regex trên mã nguồn index.ts
  Tình huống gây lỗi: labels.ts đổi sang import giá trị, hoặc index.ts `export * from './schema'` → zod vào bundle, test vẫn xanh
  Đề xuất: kiểm theo hành vi: jest.isolateModules + jest.doMock('zod', () => { throw … }) rồi require('..')
  Đã xử lý: rồi (commit 29ffc17)

[TRUNG BÌNH] src/lib/exercise-catalog/__tests__/asset.test.ts: không có test offline phát hiện exercises.json lệch với
  curated.ts hoặc ban-dich/vi/lo-*.json
  Tình huống gây lỗi: sửa bản dịch hoặc curated.ts mà quên `pnpm data:exercises` → test xanh, app chở nội dung cũ
  Đề xuất: test so bước en/vi của từng id trong các lô, và trường của bài viết tay, với file JSON đã commit
  Đã xử lý: rồi (commit ef7adba, test mới scripts/exercise-data/__tests__/asset-sync.test.ts)

[TRUNG BÌNH] scripts/exercise-data/translate.ts:84-89: khoá trùng trong cùng một file lô bị JSON.parse giữ bản sau, không báo
  Tình huống gây lỗi: một id xuất hiện hai lần trong lo-05.json → bản đã duyệt mất âm thầm (hiện chưa xảy ra: 842 khoá)
  Đề xuất: readBatches yêu cầu dạng chuẩn hoặc đếm khoá cấp 1; thêm test
  Đã xử lý: rồi (commit 62d548f)

[THẤP] scripts/exercise-data/translate.ts:88: JSON lỗi không kèm tên file → bọc try/catch, ném "<file>: JSON lỗi: …". Đã xử lý: rồi (commit 62d548f)
[THẤP] scripts/exercise-data/translate.ts:79: missingTranslations không được luồng sinh dùng; thiếu nhiều bài chỉ báo 1 id → gọi trong generate.ts. Đã xử lý: rồi (commit 041dc70)
[THẤP] scripts/exercise-data/source.ts:106-107: SHA-256 tính trên chuỗi đã giải mã, không trên byte; fetch không có timeout. Đã xử lý: chưa, để sau (rủi ro thấp; cần mở rộng kiểu FetchLike)
[THẤP] scripts/exercise-data/catalog.ts:94: chỉ hiện 20 lỗi đầu, không báo tổng số. Đã xử lý: rồi (commit 71919bf)
[THẤP] src/lib/exercise-catalog/index.ts:3,9: ép kiểu `as unknown as` và đường dẫn tương đối thay vì alias `@/` (tiêu chuẩn react-native.md §1, §3); ép kiểu chấp nhận được với tài sản tĩnh đã kiểm, nên ghi comment "vì sao" tại chỗ. Đã xử lý: một phần (commit 29ffc17): thêm comment lý do ép kiểu; giữ đường dẫn tương đối vì Jest chưa ánh xạ alias @/assets
[THẤP] src/lib/exercise-catalog/__tests__/asset.test.ts:8: test trong src import scripts/exercise-data/curated (phụ thuộc ngược, chỉ ở test); chấp nhận được. Đã xử lý: rồi (commit ef7adba, chuyển sang asset-sync.test.ts)
[THẤP] Nội dung: Leverage_Deadlift thiếu bước kéo (mục 16 Lệch kế hoạch); tài liệu kien-truc.md dòng 86-87, 98 còn nhắc ảnh và
  /data/exercises.json của bản web → sửa ở /hoan-tat cùng đặc tả, san-pham.md, CHANGELOG. Đã xử lý: chưa (chủ dự án chốt mục 16; tài liệu sửa ở /hoan-tat)
```

### Điểm làm tốt

- `generate.ts` kiểm hết rồi mới ghi, qua file tạm và đổi tên; SHA-256 kiểm trước `JSON.parse`; `fetch` truyền qua tham số nên test được ca hash sai mà không cần mạng.
- `mergeTranslations` giữ bản `en` trong lô và so từng ký tự với nguồn; thông báo lỗi luôn có file, id, số bước, mỗi nhánh có test.
- Schema chặt (`strictObject`, chuỗi không rỗng, `illustration` chỉ trong `assets/`, kiểm id trùng); `validateCatalog` báo theo id bài.
