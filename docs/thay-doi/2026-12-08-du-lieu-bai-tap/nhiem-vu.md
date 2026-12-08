# Nhiệm vụ: Dữ liệu bài tập (Mốc 2)

> Đề xuất: [de-xuat.md](de-xuat.md). Mỗi nhiệm vụ làm trong khoảng 15–60 phút, có test và lệnh kiểm tra riêng.
> AI tick `[x]` khi đã làm xong và lệnh kiểm tra đã đạt. Chỉ chủ dự án mới đánh dấu cả thay đổi là "Xong".
> Điều kiện bắt đầu: thay đổi `chore/cong-chat-luong` đã merge vào `main`.

Bố cục file dự kiến:
- `src/lib/exercise-catalog/`: `schema.ts` (Zod, chỉ import `zod`), `labels.ts` (nhãn en/vi cho mã), `index.ts` (API đọc), `__tests__/`.
- `scripts/exercise-data/`:
  - `build.ts` (điểm vào mỏng);
  - `source.ts`, `classify.ts`, `recommend.ts`, `guidance.ts`, `curated.ts`, `extras.ts`, `translate.ts`, `catalog.ts`;
  - `ban-dich/thuat-ngu.md`, `ban-dich/vi/lo-NN.json`;
  - `__tests__/`.
- `assets/data/exercises.json`: file sinh ra, có commit.

## Giai đoạn 1: Chuẩn bị

- [x] **1. Nhánh, thư viện và cấu hình chạy script**
  - File: `package.json` (thêm `zod`, script `data:exercises`), `tsconfig.json` (`allowImportingTsExtensions`), `jest.config.js` (`collectCoverageFrom` thêm `scripts/**/*.ts`, loại trừ `scripts/**/build.ts`), `pnpm-lock.yaml`
  - Test: một file `.ts` nháp trong `scripts/exercise-data/` import `zod` bằng đường dẫn tương đối có đuôi `.ts`, chạy được bằng `node`; xoá file nháp sau khi thử
  - Kiểm tra: `pnpm typecheck && pnpm lint && pnpm test`. Mong đợi: đều đạt, không có test nào bị ảnh hưởng
  - Commit: `chore(du-lieu): thêm zod và cấu hình chạy script dữ liệu`

- [x] **2. Schema `ExerciseCatalog` và kiểu `Exercise`**
  - File: `src/lib/exercise-catalog/schema.ts`, `src/lib/exercise-catalog/__tests__/schema.test.ts`
  - Test (YC-02, YC-06, YC-07, YC-08):
    - một bài mẫu đầy đủ thì qua;
    - thiếu `safety` thì lỗi có đường dẫn trường;
    - `vi` rỗng thì lỗi;
    - số bước `vi` khác số bước `en` thì lỗi;
    - `illustration` là URL `http` thì lỗi;
    - thiếu `source.license` thì lỗi.
  - Kiểm tra: `pnpm test src/lib/exercise-catalog`. Mong đợi: tất cả passed
  - Commit: `feat(du-lieu): schema Zod cho danh mục bài tập`

## Giai đoạn 2: Nguồn dữ liệu

- [x] **3. Tải nguồn và kiểm SHA-256**
  - File: `scripts/exercise-data/source.ts`, `scripts/exercise-data/__tests__/source.test.ts`
  - Test (YC-01): hàm nhận `fetch` qua tham số;
    - khi hash khớp thì trả về dữ liệu thô đã qua schema thô;
    - khi hash lệch thì ném lỗi "SHA-256 không khớp";
    - khi HTTP khác 200 thì ném lỗi;
    - khi dữ liệu thô sai cấu trúc thì ném lỗi kèm id.
  - Kiểm tra: `pnpm test scripts/exercise-data`. Mong đợi: passed
  - Commit: `feat(du-lieu): tải free-exercise-db ghim commit, kiểm SHA-256`

## Giai đoạn 3: Chuyển quy tắc và nội dung FitTrack

Nguồn: `assets/index-BVq7BJYt.js` của bản web. Chuyển thành code dễ đọc, không chép nguyên code minify. Bắt đầu giai đoạn này trước khi dịch, vì bundle có thể mất.

- [x] **4. Nhãn và phân loại (`kind`, `groups`, `equipment`, `level`, `mechanic`)**
  - File: `src/lib/exercise-catalog/labels.ts`, `scripts/exercise-data/classify.ts`, `src/lib/exercise-catalog/__tests__/labels.test.ts`, `scripts/exercise-data/__tests__/classify.test.ts`
  - Test (YC-04, YC-06):
    - stretching → mobility; cardio → cardio; powerlifting → strength;
    - luật Core (abdominals kèm static hoặc tên plank/hold…);
    - luật Full Body (olympic/strongman, hoặc compound có cả nhóm trên và nhóm dưới, ≥ 5 nhóm);
    - ánh xạ dụng cụ và độ khó;
    - mọi mã đều có nhãn `vi`.
  - Kiểm tra: `pnpm test classify labels`. Mong đợi: passed
  - Commit: `feat(du-lieu): phân loại và nhóm cơ theo quy tắc FitTrack`

- [x] **5. Nhóm cơ con (`subGroups`)**
  - File: `scripts/exercise-data/classify.ts`, `scripts/exercise-data/__tests__/classify.test.ts`
  - Test (YC-04): rear/side/front delts theo tên; Lats với pull-up/pulldown; bài không phải strength thì không có `subGroups`
  - Kiểm tra: `pnpm test classify`. Mong đợi: passed
  - Commit: `feat(du-lieu): nhóm cơ con cho bài strength`

- [x] **6. Gợi ý set/rep/nghỉ và mô tả sinh theo mẫu**
  - File: `scripts/exercise-data/recommend.ts`, `scripts/exercise-data/guidance.ts`, test tương ứng
  - Test (YC-05, YC-06):
    - mobility "2–3 × 30–60 s"/30 s; cardio "10–30 min";
    - powerlifting/olympic/strongman; compound; isolation;
    - mô tả `en`/`vi` cho strength, mobility, cardio, ghép danh sách bằng "and"/"và".
  - Kiểm tra: `pnpm test recommend guidance`. Mong đợi: passed
  - Commit: `feat(du-lieu): gợi ý set/rep và mô tả bài tập`

- [x] **7. Lỗi thường gặp, an toàn, cách thở**
  - File: `scripts/exercise-data/guidance.ts`, `scripts/exercise-data/__tests__/guidance.test.ts`
  - Test (YC-05, YC-06): mỗi nhánh quy tắc (mobility, cardio, theo `force`, theo dụng cụ barbell/dumbbell/…) cho đúng câu `en` và `vi`; strength và mobility có `breathing`, cardio thì không
  - Kiểm tra: `pnpm test guidance`. Mong đợi: passed
  - Commit: `feat(du-lieu): lỗi thường gặp, an toàn, cách thở`

- [x] **8. Bài viết tay, cardio và mobility riêng**
  - File: `scripts/exercise-data/curated.ts` (41 bài `en`, 29 bản `vi`), `scripts/exercise-data/extras.ts` (10 cardio, 3 mobility, kèm bản `vi` từ `w6`), test tương ứng
  - Test (YC-03, YC-05):
    - bench press ghi đè tên, bước có tiêu đề, `equipment`;
    - 10 id `cardio:*` và 3 id `ft-*`;
    - id của bài viết tay đều tồn tại trong nguồn thô.
  - Kiểm tra: `pnpm test curated extras`. Mong đợi: passed
  - Commit: `feat(du-lieu): bài viết tay, hoạt động cardio và mobility của FitTrack`

- [x] **9. Ghép danh mục (`buildCatalog`) và serialize ổn định**
  - File: `scripts/exercise-data/catalog.ts`, `scripts/exercise-data/__tests__/catalog.test.ts`
  - Test (YC-02, YC-03, YC-07, YC-08, YC-10):
    - với dữ liệu thô mẫu, kết quả qua schema;
    - sắp theo tên, id duy nhất;
    - không có khoá `images`;
    - có `source` đầy đủ;
    - gọi hai lần cho chuỗi giống hệt;
    - bài sai schema thì báo id và trường.
  - Kiểm tra: `pnpm test catalog`. Mong đợi: passed
  - Commit: `feat(du-lieu): ghép danh mục và serialize ổn định`

- [x] **10. Đối chiếu với bản web**
  - File: script đối chiếu đặt trong scratchpad (ngoài repo, vì chạy code của bundle), kết quả ghi vào "Lệch kế hoạch" và sau này vào `bao-cao.md`
  - Cách làm: tách các hàm làm giàu và bảng hằng của bundle, chạy trong Node với `tn` = false rồi = true. Sinh kết quả tham chiếu cho 889 bài, so từng trường với `buildCatalog` (phần `vi` chỉ so ở chỗ bundle đã có bản Việt). Nếu không tách chạy được: đối chiếu tay 20 bài đại diện trên bản web, đủ mọi nhánh quy tắc
  - Test (YC-04, YC-05): số bài lệch = 0. Mỗi chỗ lệch phải sửa, kèm một test hồi quy trong nhiệm vụ tương ứng
  - Kiểm tra: chạy script đối chiếu. Mong đợi: "0 bài lệch / 889"
  - Commit: không có, trừ các commit sửa lệch `fix(du-lieu): ...`

## Giai đoạn 4: Dịch tiếng Việt

- [x] **11. Bảng thuật ngữ, cơ chế ghép bản dịch, lô mẫu**
  - File: `scripts/exercise-data/ban-dich/thuat-ngu.md`, `scripts/exercise-data/translate.ts`, `scripts/exercise-data/__tests__/translate.test.ts`, `scripts/exercise-data/ban-dich/vi/lo-01.json` (khoảng 50 bài, đủ các loại)
  - Test (YC-06):
    - ghép bản dịch theo id;
    - lệch số bước thì báo id và số bước;
    - id trong bản dịch không có trong nguồn thì báo lỗi;
    - bài viết tay đã có `vi` thì không bị ghi đè.
  - Kiểm tra: `pnpm test translate`. Mong đợi: passed
  - **Điểm dừng: chủ dự án đọc `lo-01.json` và bảng thuật ngữ, duyệt hoặc góp ý trước khi làm nhiệm vụ 12**
  - Commit: `feat(du-lieu): bảng thuật ngữ và lô dịch mẫu`

- [x] **12. Dịch các lô còn lại**
  - File: `scripts/exercise-data/ban-dich/vi/lo-02.json` … `lo-NN.json` (khoảng 100 bài mỗi lô), cùng bản `vi` cho 12 bài viết tay còn thiếu
  - Test (YC-06): sau mỗi lô thì chạy test ghép; đến lô cuối thì test "mọi bài có đủ `vi`" chuyển xanh
  - Kiểm tra: `pnpm test translate`. Mong đợi: passed; số bài thiếu bản dịch giảm theo từng lô, về 0 ở lô cuối
  - Mỗi lô một commit: `feat(du-lieu): dịch lô NN`
  - Các lô:
    - [x] lô 02
    - [x] lô 03
    - [x] lô 04
    - [x] lô 05
    - [x] lô 06
    - [x] lô 07
    - [x] lô 08
    - [x] lô 09
    - [x] lô 10 (12 bài viết tay không cần dịch, xem mục 9)
  - Nếu một lô làm quá 60 phút thì chia nhỏ lô; `/ban-giao` giữa các phiên

## Giai đoạn 5: Sinh dữ liệu và API đọc

- [x] **13. Điểm vào script và sinh file dữ liệu**
  - File: `scripts/exercise-data/build.ts`, `assets/data/exercises.json`
  - Test (YC-01, YC-10):
    - `pnpm data:exercises` chạy thật;
    - chạy lần hai thì `git diff --stat assets/data` trống;
    - thử sửa hash ghim thành sai thì thoát mã khác 0 và file không đổi (thử tay rồi trả lại).
  - Kiểm tra: `pnpm data:exercises; git diff --exit-code assets/data`. Mong đợi: thoát 0
  - Commit: `feat(du-lieu): sinh assets/data/exercises.json`

- [x] **14. Test cho file dữ liệu đã commit**
  - File: `src/lib/exercise-catalog/__tests__/asset.test.ts`
  - Test (YC-02, YC-03, YC-06, YC-07, YC-08):
    - file qua schema;
    - đúng 889 bài, gồm 876 + 10 + 3;
    - không trường `vi` nào rỗng;
    - không có chuỗi `raw.githubusercontent`, `.jpg`;
    - `source` đủ, `license` là `Unlicense`;
    - mọi mã có nhãn `vi`.
  - Kiểm tra: `pnpm test asset`. Mong đợi: passed
  - Commit: `test(du-lieu): kiểm file danh mục đã commit`

- [x] **15. API `getExercises`, `getExerciseById`**
  - File: `src/lib/exercise-catalog/index.ts`, `src/lib/exercise-catalog/__tests__/index.test.ts`
  - Test (YC-09):
    - danh sách có 889 bài;
    - id có thì trả bài, tên "Barbell Bench Press";
    - id không có thì trả `undefined`;
    - module không import `zod` lúc chạy (chỉ `import type`), không gọi `fetch`.
  - Kiểm tra: `pnpm test src/lib/exercise-catalog`. Mong đợi: passed
  - Commit: `feat(du-lieu): API đọc danh mục bài tập`

## Giai đoạn cuối: Hoàn thiện

- [x] **16. Chạy kiểm tra toàn bộ và đo bundle**
  - Kiểm tra: `pnpm format:check`, `pnpm lint`, `pnpm typecheck`, `pnpm test:coverage`, `npx expo export --platform android`. Mong đợi: tất cả ĐẠT, độ phủ ≥ 80%. Ghi kích thước bundle Android trước và sau vào "Lệch kế hoạch"
  - Tài liệu (đặc tả mới `thu-vien-bai-tap`, kiến trúc, `san-pham.md` 739 → 889, CHANGELOG) không cập nhật ở đây mà ở `/hoan-tat`, sau Cổng 2.

## Bảng đối chiếu

| Mã yêu cầu / kịch bản (`YC-xx`) | Nhiệm vụ | Test |
|---|---|---|
| `YC-01` nguồn ghim, SHA-256 | 3, 13 | `scripts/exercise-data/__tests__/source.test.ts`; chạy thật ở nhiệm vụ 13 |
| `YC-02` qua schema | 2, 9, 14 | `src/lib/exercise-catalog/__tests__/schema.test.ts`, `scripts/exercise-data/__tests__/catalog.test.ts`, `src/lib/exercise-catalog/__tests__/asset.test.ts` |
| `YC-03` 889 bài, id duy nhất, sắp theo tên | 8, 9, 14 | `scripts/exercise-data/__tests__/{curated,extras,catalog}.test.ts`, `asset.test.ts` |
| `YC-04` phân loại, nhóm cơ, khớp bản web | 4, 5, 10 | `scripts/exercise-data/__tests__/classify.test.ts`; đối chiếu ở nhiệm vụ 10 |
| `YC-05` nội dung hướng dẫn, bài viết tay | 6, 7, 8, 10 | `scripts/exercise-data/__tests__/{recommend,guidance,curated}.test.ts`; đối chiếu ở nhiệm vụ 10 |
| `YC-06` song ngữ, nhãn mã | 2, 4, 6, 7, 11, 12, 14 | `schema.test.ts`, `labels.test.ts`, `translate.test.ts`, `asset.test.ts` |
| `YC-07` không ảnh bên thứ ba | 2, 9, 14 | `schema.test.ts`, `catalog.test.ts`, `asset.test.ts` |
| `YC-08` ghi nguồn | 2, 9, 14 | `schema.test.ts`, `catalog.test.ts`, `asset.test.ts` |
| `YC-09` API đọc | 15 | `src/lib/exercise-catalog/__tests__/index.test.ts` |
| `YC-10` sinh lại giống hệt | 9, 13 | `catalog.test.ts`; `git diff --exit-code` ở nhiệm vụ 13 |

## Lệch kế hoạch

<!-- Ghi trong lúc làm: nhiệm vụ sai, thiếu, phát sinh, và cách xử lý. Đổi phạm vi thì phải quay lại Cổng 1. -->

1. **Trước NV1, điều kiện bắt đầu:** PR #2 (Cổng chất lượng) đã squash-merge vào `main` (`c6e2eec`), chủ dự án đồng ý ngày 2026-12-08. Merge `main` vào nhánh này thì xung đột `docs/lo-trinh.md` (đã dự kiến): giữ dòng Cổng chất lượng của `main`, bỏ 3 dòng nợ đã trả, giữ dòng ảnh theo bản của Mốc 2.
2. **NV1, chạy script:** Node 26 chạy được `.ts` import `.ts` và `zod`, nhưng in cảnh báo `MODULE_TYPELESS_PACKAGE_JSON`. Script `data:exercises` dùng `--disable-warning=MODULE_TYPELESS_PACKAGE_JSON` thay vì đặt `"type": "module"` (để không ảnh hưởng Metro/Jest). `zod` 4.6.7.
3. **NV2, dụng cụ tách hai trường:** đề xuất ghi `equipment` là văn bản song ngữ. Thực tế bài viết tay ghi đè dụng cụ bằng chữ tự do ("Barbell, bench"), không lọc được. Schema tách thành `equipment` (mã chuẩn, 13 giá trị, để lọc) và `equipmentLabel` (song ngữ, tuỳ chọn, chỉ bài viết tay). Hiển thị lấy `equipmentLabel` nếu có, không thì lấy nhãn của mã, nên kết quả giống bản web. `recommendation.reps` cũng là văn bản song ngữ, vì có đơn vị ("45 s", "10 min").
4. **NV4–7, công cụ đối chiếu làm sớm (NV10 kéo lên trước):** dựng ngay trong scratchpad, ngoài repo, gồm 3 bước:
   - chạy nguyên đoạn code làm giàu của bundle (`const Sh={` … `let kr=null`) trong `vm` của Node, kèm hàm dịch `i()` và từ điển gộp (976 mục từ 10 module i18n);
   - sinh `ref-en.json`/`ref-vi.json` cho 889 bài;
   - so từng module ngay khi chuyển xong.

   Kết quả: NV4 (phân loại, nhóm cơ), NV5 (nhóm cơ con), NV6 (mô tả en/vi, gợi ý), NV7 (lỗi thường gặp, an toàn, cách thở): 0 bài lệch / 876.
5. **NV6, file mô tả:** mô tả sinh theo mẫu câu đặt ở `scripts/exercise-data/describe.ts` thay vì `guidance.ts` (kế hoạch), cho mỗi file một việc. Giữ nguyên chỗ bản web viết "A intermediate cardio exercise…" để khớp (chỉ ảnh hưởng bài cardio mức intermediate/advanced).
6. **NV6, `reps` tiếng Việt:** bản web không đổi đơn vị của `defaultReps` ("45 s" ở cả hai ngôn ngữ). Ở đây `recommendation.reps.vi` đổi đơn vị như `text` và `rest` ("45 giây"). Đối chiếu so `reps.en`.
7. **Kiểm trên trang web cũ** (chủ dự án đề nghị; dùng trình duyệt điều khiển tự động, 2026-12-08): mở trang chi tiết của `Barbell_Bench_Press_-_Medium_Grip` (en), `90_90_Hamstring` và `Ab_Crunch_Machine` (vi). Nội dung hiển thị khớp từng chữ với `ref-en`/`ref-vi` và với code đã chuyển: mô tả, bước, cách thở, lỗi thường gặp, an toàn, dụng cụ. Các bước của bài free-exercise-db vẫn là tiếng Anh trên trang vi, xác nhận phạm vi dịch. Hai chỗ khác, không phải dữ liệu:
   - trang hiện gợi ý đã chỉnh theo mục tiêu trong hồ sơ ("Theo mục tiêu của bạn…", ví dụ nghỉ "1:15 phút"), phần này thuộc Mốc 9;
   - hoạt động cardio có màn hình riêng (chương trình, MET), thuộc Mốc 8. Tên hoạt động cardio được dịch ở bản vi ("Running" → "Chạy bộ"), cần chủ dự án quyết ở NV8.
8. **NV8, tên cardio tiếng Việt (chủ dự án chọn 2026-12-08):** bản web dịch tên 10 hoạt động cardio ("Running" → "Chạy bộ"). Schema thêm trường tuỳ chọn `nameVi`, chỉ có ở 10 hoạt động này; tên các bài khác vẫn giữ tiếng Anh như đề xuất.
9. **NV8, bài viết tay không cần dịch thêm:** trong 41 bài viết tay, đúng 29 bài có nội dung chữ và cả 29 đều có bản Việt trong bundle (khớp số bước, số lỗi, có/không có cách thở). 12 bài còn lại chỉ ghi đè tên hoặc gợi ý. Vì vậy phần "bản vi cho 12 bài viết tay còn thiếu" ở NV12 không còn cần.
10. **NV8, cách tạo `curated.ts`/`extras.ts`:** sinh một lần từ bundle bằng công cụ trong scratchpad (bảng `Sh`/`b6`, từ điển gộp, kết quả `K6`/`V6`), rồi format bằng Prettier. Đầu file ghi rõ nguồn và từ nay sửa trực tiếp, không sinh lại. Hai file dài 3.273 dòng, chủ yếu là nội dung song ngữ. Phần kiểm "id bài viết tay có trong nguồn thô" chuyển sang NV14 (test file dữ liệu đã sinh), vì repo không lưu dữ liệu thô.
11. **NV10, kết quả đối chiếu toàn bộ:** chạy `buildCatalog` trên dữ liệu nguồn ghim commit, so từng trường với tham chiếu sinh từ bundle cho 889 bài (en; vi ở mọi chỗ bundle có bản Việt; tên cardio tiếng Việt so với từ điển của web). Kết quả: **0 bài lệch / 889**, trừ phần bước của 7 bài nói dưới đây, khác bản web có chủ đích.
12. **NV10, 7 bài nguồn lỗi phần bước (chủ dự án chọn 2026-12-08):** free-exercise-db có 2 bài chứa một bước là chuỗi rỗng (`Barbell_Squat_To_A_Bench`, `Clean`) và 5 bài không có bước nào (`Iron_Cross`, `One-Arm_Kettlebell_Swings`, `Push_Press`, `Side_Bridge`, `Side_Jackknife`). Bản web để nguyên (hiện bước trống hoặc không có hướng dẫn). Ở đây: `buildCatalog` bỏ bước rỗng (bản dịch đếm theo các bước còn lại), và báo lỗi nếu bài không viết tay mà không còn bước nào; 5 bài kia được viết bổ sung 4 bước song ngữ trong `curated.ts` (ghi chú "viết bổ sung"). Schema giữ ràng buộc ít nhất 1 bước, mỗi bước có chữ. **Cần chủ dự án đọc lại 5 bài này cùng lô dịch mẫu ở NV11.**
13. **NV11, định dạng file lô:** mỗi bài trong `lo-XX.json` là `{ "en": [...], "vi": [...] }` thay vì chỉ có `vi`. `en` chép nguyên các bước khác rỗng của nguồn, để người duyệt đọc hai thứ tiếng song song, và để `mergeTranslations` phát hiện khi nguồn đổi so với lúc dịch (so từng ký tự). `mergeTranslations` còn từ chối bản dịch cho bài viết tay đã có bước, và một id được dịch ở hai lô. Quy mô thực tế: 842 bài cần dịch (876 trừ 34 bài viết tay có bước), 3.608 bước. Lô mẫu `lo-01.json` có 51 bài, 220 bước, đủ 7 loại (strength 24, stretching 8, plyometrics 5, powerlifting 4, olympic 4, cardio 4, strongman 2), gồm cả 2 bài nguồn có bước rỗng. Còn 791 bài cho NV12. Các chỗ sửa lỗi nguồn và quy ước đổi sang hệ mét ghi trong `ban-dich/thuat-ngu.md`.
14. **NV11, chủ dự án duyệt lô mẫu `lo-01.json` và bảng thuật ngữ (2026-12-08)**, kèm 3 điểm, đã làm trước NV12:
    - câu "bất kỳ thế đứng nào trong ba thế đứng" ở `Front_Barbell_Squat`, `Smith_Machine_Squat`, `Barbell_Squat_To_A_Bench` đổi thành "bạn có thể đứng hẹp hơn hoặc rộng hơn tuỳ mục tiêu" (app không mô tả "ba thế đứng"); cập nhật dòng tương ứng trong `thuat-ngu.md`;
    - `translate.ts`: khi bản `en` trong lô lệch số bước so với nguồn, thông báo cũ in số bước `vi`. Tách thành hai thông báo ("bản en trong lô có … bước, nguồn có …" và "bản dịch có … bước, bản gốc có …"), thêm test cho trường hợp `en` lệch;
    - nội dung nguồn về "gối không vượt mũi chân" giữ nguyên (chủ dự án chọn không sửa); ghi thành quy tắc 8 của `thuat-ngu.md` để các lô sau theo.
15. **NV12, cách dịch và kết quả (2026-12-08):** 791 bài còn lại chia theo thứ tự id thành 9 lô (lô 02–10, 87–88 bài mỗi lô). Mỗi lô giao cho một subagent dịch song song, đầu vào là `thuat-ngu.md`, `lo-01.json` đã duyệt và các bước tiếng Anh của lô. Subagent chỉ ghi bản `vi` vào scratchpad; phiên chính ghép thành `lo-XX.json`, kiểm bằng `mergeTranslations` với nguồn thật, đọc lấy mẫu, rồi commit mỗi lô một lần. Mỗi lô có một bước kiểm tự động trước khi ghép: thiếu bài, lệch số bước, bước rỗng, nghi còn tiếng Anh hay đơn vị Anh. Kết quả: **842/842 bài có bản Việt, còn thiếu 0.** Sau khi đủ 9 lô, thống nhất thuật ngữ mà các lô tự chọn khác nhau (19 chỗ, ví dụ "cột tạ" → "chồng tạ", "Cẩn thận:" → "Lưu ý:"), bổ sung vào `thuat-ngu.md`. Lô 01 không đổi.
16. **NV12, cần chủ dự án chốt** (chi tiết trong `thuat-ngu.md`, mục "Chỗ sửa so với nguồn"):
    - Các chỗ subagent đã **sửa** nội dung chuyên môn vì nguồn tự mâu thuẫn, hơi vượt quy tắc 8:
      - cách thở: hạ tạ là hít vào ở `Decline_Dumbbell_Bench_Press` b4, `Squats_-_With_Bands` b3, `Russian_Twist` b4 (nguồn ghi thở ra hai pha liền);
      - bỏ câu chép nhầm: "rồi đổi tay" ở `Dumbbell_Lying_Rear_Lateral_Raise` b5 và `Lying_Rear_Delt_Raise` b5; "tay kia đặt lên gối" ở `Bent_Over_Two-Arm_Long_Bar_Row` b3;
      - `Cuban_Press` b2 bỏ "180 độ"; `Cable_Hip_Adduction` b5 "abduct" → "khép hông"; `Rocking_Standing_Calf_Raise` b6 "mặt trước bắp chân" → "mặt trước ống chân"; `Narrow_Stance_Squats` b3 bỏ cả ghi chú thế đứng.
    - Các chỗ nguồn đáng ngờ nhưng **giữ nguyên** theo quy tắc 8:
      - thở ra khi hạ, hít vào khi lên ở `Stiff-Legged_Dumbbell_Deadlift`, `Smith_Machine_Stiff-Legged_Deadlift`, `Reverse_Crunch`;
      - `Suspended_Row` b2 "đưa bả vai ra trước";
      - `Cross-Body_Crunch` b3 "gối trái về phía vai trái";
      - `Band_Hip_Adductions` mô tả dạng chân, tên bài là khép;
      - `Dumbbell_Lying_Pronation` mô tả xoay ngoài;
      - "giữ ngang vai" sau khi đã khoá khớp trên đầu ở `Barbell_Shoulder_Press` b2 và `Seated_Barbell_Military_Press` b2;
      - "36 inch" (khoảng 90 cm) giữa hai tay ở `Push-Ups_With_Feet_Elevated` và `Push-Ups_With_Feet_On_An_Exercise_Ball`;
      - bước "đổi tay lần nữa" có vẻ thừa ở `One_Arm_Supinated_Dumbbell_Triceps_Extension` b7.
    - `Leverage_Deadlift`: nguồn thiếu bước kéo tạ lên. Có thể viết bổ sung trong `curated.ts` như 5 bài ở mục 12.
17. **NV13, tách `generate.ts`:** logic sinh file nằm ở `scripts/exercise-data/generate.ts` (`generateCatalogFile`, có test ở `__tests__/generate.test.ts`); `build.ts` chỉ gọi hàm này và đặt mã thoát, vẫn nằm ngoài độ phủ như cấu hình Jest. Mọi bước kiểm chạy trước khi ghi; file ghi ra `.tmp` rồi đổi tên. Kiểm thật ngày 2026-12-08: `pnpm data:exercises` ghi 889 bài, thoát 0; gọi `generateCatalogFile` với hash sai trên nguồn thật thì báo "SHA-256 không khớp", thoát 1, file cũ giữ nguyên (so `sha256sum`), không để lại file `.tmp`. Thay cho bước "sửa tay hash ghim rồi trả lại" của kế hoạch, để không phải động vào `source.ts`. File `assets/data/exercises.json` nặng 3,28 MB (chưa nén); đo bundle ở NV16.
18. **NV14:** thêm kiểm "mọi id trong `CURATED` có trong danh mục" (mục 10). Test đọc file đã commit nên xanh ngay; đã kiểm chứng test bắt lỗi bằng cách làm hỏng file tạm thời rồi trả lại: chuỗi `vi` rỗng làm schema báo lỗi khi parse; bỏ bài `Plank` và chèn `images/x.jpg` thì 3 test đỏ (số bài, bài viết tay, URL ảnh).
19. **NV16, kiểm tra toàn bộ (2026-12-08):** `pnpm format:check`, `pnpm lint`, `pnpm typecheck` đạt; `pnpm test:coverage`: 25 bộ, 213 test đạt, độ phủ toàn repo 99,72% dòng, 95,7% nhánh, 100% hàm (`scripts/exercise-data` 99,59% dòng, `src/lib/exercise-catalog` 100%).
20. **NV16, kích thước bundle Android** (`npx expo export --platform android`, file Hermes `.hbc`): chưa màn hình nào import `src/lib/exercise-catalog` nên bundle hiện tại chưa chứa dữ liệu: **2,53 MB**. Đo thêm bằng cách tạm thêm import `getExercises` vào `app/_layout.tsx` (đã trả lại, `git diff` trống): **4,21 MB, tăng 1,68 MB**; nén gzip 1,10 → 1,45 MB (tăng 0,35 MB). Dưới ngưỡng 5 MB của đề xuất, không ghi nợ kỹ thuật. Dữ liệu sẽ vào bundle khi Mốc 3 dùng API.
21. **Sửa theo đánh giá (2026-12-08, chủ dự án chọn sửa 4 mục TRUNG BÌNH):**
    - `generate.ts` dọn file `.tmp` khi ghi hoặc đổi tên lỗi; `.gitignore` thêm `*.tmp`.
    - `generate.ts` báo toàn bộ danh sách bài thiếu dịch.
    - `readBatches` báo id trùng trong cùng một file lô (tự đếm khoá cấp ngoài cùng, vì `JSON.parse` âm thầm giữ bản sau), và báo tên file khi JSON lỗi.
    - `validateCatalog` báo tổng số lỗi khi quá 20 lỗi.
    - Test mới `asset-sync.test.ts` (không cần mạng): `exercises.json` phải khớp các file lô, `curated.ts` và `extras.ts`. Kiểm "id bài viết tay có trong danh mục" chuyển từ `asset.test.ts` sang đây, để `src` không import ngược từ `scripts`.
    - Test "không nạp zod" chuyển sang kiểm theo hành vi (`jest.isolateModules` + `jest.doMock('zod')`).
    - Đã kiểm chứng các test mới đỏ bằng cách làm hỏng tạm thời rồi trả lại. Riêng đổi `import type` sang `import` trong `labels.ts` thì test không đỏ, vì Babel bỏ các import chỉ dùng làm kiểu và `zod` thật sự không bị nạp. Export giá trị từ `./schema` thì test đỏ.
    - `index.ts` giữ đường dẫn tương đối: đổi sang `@/assets/...` thì Jest không giải được, vì alias `@/assets` chỉ khai trong tsconfig.
22. **Chủ dự án chốt mục 16 (2026-12-08): nhận các chỗ đã sửa, và sửa luôn các chỗ đáng ngờ.**
    - Quy tắc 8 trong `thuat-ngu.md` có thêm ngoại lệ: nguồn tự mâu thuẫn hoặc sai rõ ràng (cách thở ngược pha, động tác ngược tên bài, bước thừa, số đo vô lý) thì sửa ở bản Việt và ghi vào bảng "Chỗ sửa so với nguồn". Các dòng "chờ chủ dự án chốt" đổi thành "chủ dự án duyệt".
    - Đã sửa bản Việt (bản `en` giữ nguyên nguồn):
      - cách thở ở `Stiff-Legged_Dumbbell_Deadlift`, `Smith_Machine_Stiff-Legged_Deadlift`, `Reverse_Crunch`;
      - `Suspended_Row` (khép bả vai), `Cross-Body_Crunch` (gối trái về phía vai phải);
      - `Band_Hip_Adductions` (khép chân), `Dumbbell_Lying_Pronation` (xoay trong);
      - `Barbell_Shoulder_Press`, `Seated_Barbell_Military_Press` (giữ thanh trên đầu);
      - hai bài push-up "36 inch" thành "rộng hơn vai một chút";
      - bước thừa ở `One_Arm_Supinated_Dumbbell_Triceps_Extension`.
    - `Leverage_Deadlift`: bỏ khỏi `lo-06.json`, viết bổ sung 4 bước song ngữ trong `curated.ts` (`CURATED` có 46 mục).
    - Danh mục sinh lại; sinh lần hai cho file giống hệt.
    - Commit `0aac386`.
23. **Sửa 5 mục THẤP của lượt đánh giá lại (chủ dự án chọn, 2026-12-08)** (commit `69820e9`, `a08b613`; comment `curated.ts` ở `0aac386`):
    - `missingSteps` tách riêng bài nguồn không có bước nào, để `generate.ts` báo "cần viết bước trong curated.ts" thay vì "chưa có bản dịch".
    - Thêm test ký tự thoát khi đếm id.
    - `asset-sync.test.ts` có thêm 2 kiểm:
      - chiều ngược: mọi bài không viết tay phải có trong một lô;
      - gợi ý set/rep viết tay phải khớp danh mục.
      Đầu file ghi rõ giới hạn: đổi quy tắc làm giàu thì test không bắt được.
    - Test "không gọi mạng" chuyển sang kiểm theo hành vi: thay `fetch` bằng hàm giả.
    - Comment đầu `curated.ts` ghi đúng 46 mục.
    - Đã kiểm bằng đột biến:
      - bỏ xử lý ký tự thoát thì test đỏ;
      - xoá một bài khỏi lô thì test chiều ngược đỏ;
      - gọi `fetch` trong `getExercises` thì test đỏ.
    - Chạy lại: format, lint, typecheck đạt; test 228/228, độ phủ 99,75% dòng, 95,89% nhánh.
