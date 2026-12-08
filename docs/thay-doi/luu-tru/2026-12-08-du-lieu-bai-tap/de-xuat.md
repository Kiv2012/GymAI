# Đề xuất: Dữ liệu bài tập (Mốc 2)

- **Trạng thái:** Xong (xác nhận 2026-12-08)
  <!-- Nháp → Đã duyệt (ngày) → Đang làm → Đã làm → Xong (xác nhận ngày) -->
- **Loại:** tính năng mới
- **Mức:** Vừa (khối lượng dữ liệu dịch lớn, nhưng code chỉ gồm một script và một module đọc dữ liệu)
- **Miền đặc tả:** `docs/dac-ta/thu-vien-bai-tap/dac-ta.md` (miền mới, tạo ở `/hoan-tat`)
- **Người đề xuất:** AI (Claude), ngày 2026-12-08
- **Liên quan:** [lo-trinh.md](../../../lo-trinh.md) mốc 2 và mục Nợ kỹ thuật; [ADR 0002](../../../quyet-dinh/0002-chon-stack.md); [kien-truc.md](../../../kien-truc.md) mục Dữ liệu; bài học [kiểm bản quyền ảnh](../../../bai-hoc/2026-12-08-kiem-ban-quyen-anh-truoc-khi-dung.md)
- **Phụ thuộc:** thay đổi `chore/cong-chat-luong` (4 mục nợ kỹ thuật về lint và test) phải merge trước, để code của mốc này được lint đầy đủ ngay từ đầu.

## Vì sao

Mốc 3 (thư viện bài tập), Mốc 4 (bản đồ cơ) và Mốc 7 (routine) đều cần một danh mục bài tập có sẵn trong app, đọc được khi offline. Danh mục cần đủ nội dung như bản web FitTrack.

Khi khảo sát bản web thì thấy:
- file `data/exercises.json` chỉ là 876 bài của free-exercise-db (commit `f00c92c`), tiếng Anh, giữ nguyên nội dung;
- phần nội dung riêng của FitTrack chỉ còn trong bundle JS đã minify (`assets/index-BVq7BJYt.js`), vì mã nguồn đã mất. Phần này gồm:
  - phân loại Strength/Cardio/Mobility, nhóm cơ và nhóm cơ con;
  - gợi ý set/rep/nghỉ;
  - mô tả, lỗi thường gặp, an toàn, cách thở;
  - 41 bài viết tay (29 bài có bản tiếng Việt), 10 hoạt động cardio, 3 bài mobility riêng;
  - từ điển tiếng Việt cho nhãn và các câu sinh theo quy tắc.

Bundle này có thể biến mất bất cứ lúc nào, nên cần chuyển nội dung sang mã nguồn dễ đọc càng sớm càng tốt.

## Phạm vi

**Làm:**
- Script `pnpm data:exercises` (chạy bằng Node 26, không cần `tsx`):
  - tải `dist/exercises.json` của free-exercise-db ở commit ghim, kiểm SHA-256;
  - làm giàu dữ liệu theo quy tắc của FitTrack;
  - ghép bản dịch tiếng Việt;
  - kiểm bằng Zod;
  - ghi ra `assets/data/exercises.json` theo thứ tự ổn định.
- Viết lại bằng TypeScript dễ đọc, có test, toàn bộ quy tắc và nội dung của FitTrack lấy từ bundle (danh sách ở mục "Bối cảnh kỹ thuật").
- Đối chiếu kết quả với bản web để chắc rằng phần chuyển sang không sai lệch.
- Song ngữ: mọi trường văn bản hướng dẫn có `en` và `vi`.
  - Lấy hết bản Việt đã có trong bundle.
  - **Dịch nốt** phần còn thiếu: khoảng 3.700 bước thực hiện của 876 bài, cùng phần tiếng Việt còn thiếu của 12 bài viết tay.
  - Dịch theo lô, có bảng thuật ngữ. Chủ dự án duyệt lô mẫu trước khi dịch hàng loạt.
  - Tên bài giữ nguyên tiếng Anh, giống bản web.
- Schema Zod và kiểu TypeScript cho `Exercise` ở `src/lib/exercise-catalog/`. Đặt ở thư mục dùng chung vì feature exercises, routines và workout đều cần, mà feature không được import chéo nhau.
- API đọc trong app: `getExercises()`, `getExerciseById(id)`. Đọc từ JSON tĩnh, không gọi mạng.
- Ghi nguồn trong file dữ liệu: tên, URL, giấy phép Unlicense, commit.
- Thêm thư viện `zod`.

**Không làm** (để tránh làm lan):
- Ảnh bài tập: không tải, không cache, không lưu đường dẫn ảnh free-exercise-db. Schema có trường `illustration` tuỳ chọn, để trống, chờ ảnh tự vẽ hoặc đặt vẽ.
- Giao diện: danh sách, tìm kiếm, lọc, trang chi tiết, "bài tương tự" (Mốc 3); bản đồ cơ (Mốc 4).
- Bài tập tự tạo của người dùng (cần SQLite, Mốc 6–7).
- Chương trình cardio và chỉ số MET của 10 hoạt động cardio (Mốc 8 ghi buổi tập). Mốc này chỉ lấy phần "bài tập" của chúng.
- Chọn ngôn ngữ trong app (Mốc 12). Mốc này chỉ lưu đủ hai thứ tiếng.
- 4 mục nợ kỹ thuật về lint và test: làm ở thay đổi riêng `chore/cong-chat-luong`, trước mốc này.
- Bước CI tải lại nguồn để phát hiện file sinh ra bị lệch (vì CI không nên phụ thuộc mạng ngoài). Thay vào đó, test kiểm file đã commit.

## Bối cảnh kỹ thuật

| Nội dung trong bundle web | Đi vào đâu |
|---|---|
| Phân loại `kind` theo `category` (stretching → mobility, cardio → cardio, còn lại → strength) | `classify` |
| Ánh xạ cơ → nhóm (17 cơ → Chest, Back, Shoulders, Biceps, Triceps, Forearms, Quadriceps, Hamstrings, Glutes, Calves, Abs, Core, Full Body), luật Core và Full Body | `classify` |
| Nhóm cơ con (Front/Side/Rear delts, Lats…) theo tên bài | `classify` (Mốc 4 dùng) |
| Dụng cụ, độ khó, cơ chế: đổi sang nhãn hiển thị | `labels` |
| Gợi ý set/rep/nghỉ theo loại và cơ chế | `recommend` |
| Mô tả sinh theo mẫu câu (en, vi) | `guidance` |
| Lỗi thường gặp, an toàn, cách thở theo quy tắc (en, vi) | `guidance` |
| 41 bài viết tay (`Sh`) và 29 bản Việt (`b6`) | `curated` |
| 10 hoạt động cardio (`al`), 3 bài mobility riêng (`Nh`, `w6`) | `extras` |

Tổng danh mục: 876 + 10 + 3 = **889 bài**. `san-pham.md` đang ghi 739, sẽ sửa ở `/hoan-tat`.

## Yêu cầu

Miền mới `thu-vien-bai-tap`, nên mọi yêu cầu đều là THÊM.

### THÊM

#### [YC-01] Yêu cầu: Nguồn dữ liệu ghim và kiểm toàn vẹn
Script sinh dữ liệu PHẢI tải dữ liệu thô của free-exercise-db ở commit `f00c92c7dcf1216a928a52c3706c7ce8e2f71ed5` và so SHA-256 với giá trị ghim (`5bb747e3…40bf`). Nếu không khớp, script PHẢI dừng với mã khác 0 và KHÔNG ĐƯỢC ghi đè file dữ liệu cũ.

- **Kịch bản: nguồn đúng**
  - CHO nguồn trả về đúng nội dung đã ghim
  - KHI chạy `pnpm data:exercises`
  - THÌ script sinh `assets/data/exercises.json` và thoát mã 0
- **Kịch bản: nguồn bị đổi**
  - CHO nguồn trả về nội dung có SHA-256 khác
  - KHI chạy script
  - THÌ script báo lỗi "SHA-256 không khớp", thoát mã khác 0, file cũ giữ nguyên

#### [YC-02] Yêu cầu: Dữ liệu qua schema
Mọi bản ghi trong file dữ liệu PHẢI hợp lệ theo schema Zod `ExerciseCatalog`. Khi có bản ghi sai, script PHẢI dừng và báo `id` cùng đường dẫn trường bị lỗi.

- **Kịch bản: một bài thiếu trường**
  - CHO một bài sau khi làm giàu không có `safety`
  - KHI script kiểm schema
  - THÌ script dừng, thông báo chứa id bài đó và `safety`
- **Kịch bản: file đã commit**
  - CHO `assets/data/exercises.json` trong repo
  - KHI chạy test
  - THÌ file qua schema `ExerciseCatalog`

#### [YC-03] Yêu cầu: Danh mục đầy đủ, id duy nhất
Danh mục PHẢI có đúng 889 bài: 876 bài free-exercise-db, 10 hoạt động cardio (id dạng `cardio:<id>`) và 3 bài mobility riêng (id dạng `ft-…`). Id PHẢI duy nhất, và danh sách được sắp theo tên.

- **Kịch bản: đếm bài**
  - CHO file dữ liệu đã sinh
  - KHI đếm theo nguồn
  - THÌ được 876 + 10 + 3 = 889 bài, không trùng id, tên theo thứ tự tăng dần

#### [YC-04] Yêu cầu: Phân loại và nhóm cơ theo quy tắc FitTrack
Mỗi bài PHẢI có `kind` (strength, cardio, mobility), `groups` (ít nhất một nhóm), `primaryMuscles`, `secondaryMuscles`, `equipment`, `level`, `mechanic`. Bài strength PHẢI có `subGroups` khi quy tắc nhóm cơ con xác định được. Kết quả PHẢI giống bản web với cùng bài.

- **Kịch bản: bài kéo giãn**
  - CHO bài có `category` = `stretching`
  - KHI làm giàu
  - THÌ `kind` = `mobility`
- **Kịch bản: Olympic**
  - CHO bài có `category` = `olympic weightlifting`
  - KHI làm giàu
  - THÌ `groups` có `Full Body`
- **Kịch bản: vai sau**
  - CHO một bài strength, cơ chính `shoulders`, tên có "rear delt"
  - KHI làm giàu
  - THÌ `subGroups` có `Rear delts`
- **Kịch bản: khớp bản web**
  - CHO toàn bộ 889 bài
  - KHI so `kind`, `groups`, `subGroups`, `equipment`, `level`, `mechanic` với kết quả của bản web
  - THÌ không lệch bài nào

#### [YC-05] Yêu cầu: Nội dung hướng dẫn
Mỗi bài PHẢI có:
- `description`;
- ít nhất một bước trong `steps`;
- ít nhất một mục trong `mistakes`;
- `safety`;
- `recommendation` gồm `text` (ví dụ "3 × 8–12") và `rest` dạng chữ song ngữ, `reps` mặc định khi ghi set, và `restSec` dạng số.

Bài strength và mobility PHẢI có `breathing`. Với 41 bài viết tay, nội dung viết tay PHẢI thay cho nội dung sinh theo quy tắc. Kết quả PHẢI giống bản web.

- **Kịch bản: bài viết tay**
  - CHO bài `Barbell_Bench_Press_-_Medium_Grip`
  - KHI làm giàu
  - THÌ các bước có tiêu đề ("Set up", "Grip & unrack"…), lỗi thường gặp, an toàn và `equipment` ("Barbell, bench") lấy đúng từ nội dung viết tay
- **Kịch bản: bài theo quy tắc**
  - CHO một bài mobility không có nội dung viết tay
  - KHI làm giàu
  - THÌ `recommendation.text.en` là "2–3 × 30–60 s", `restSec` = 30, và có `breathing`

#### [YC-06] Yêu cầu: Song ngữ Anh–Việt
Mọi trường văn bản (`equipment`, `description`, tiêu đề và nội dung bước, `mistakes`, `safety`, `breathing`, chữ trong `recommendation`) PHẢI có cả `en` và `vi` không rỗng. Số bước tiếng Việt PHẢI bằng số bước tiếng Anh. Tên bài (`name`) là tiếng Anh, dùng cho cả hai ngôn ngữ. Các giá trị dạng mã (`kind`, `groups`, `subGroups`, cơ, `level`, `mechanic`) PHẢI có bảng nhãn `en`/`vi` trong `src/lib/exercise-catalog` (lấy từ từ điển của bundle) để app hiển thị.

- **Kịch bản: thiếu bản dịch**
  - CHO bản dịch của một bài thiếu một bước
  - KHI chạy script
  - THÌ script dừng, báo id bài và số bước lệch
- **Kịch bản: dữ liệu đã commit**
  - CHO file dữ liệu trong repo
  - KHI chạy test
  - THÌ không có trường `vi` nào rỗng
- **Kịch bản: nhãn mã**
  - CHO mọi giá trị `groups`, `subGroups`, cơ, `level`, `kind`, `mechanic` xuất hiện trong dữ liệu
  - KHI tra bảng nhãn
  - THÌ giá trị nào cũng có nhãn `vi`, ví dụ `chest` → "ngực"

#### [YC-07] Yêu cầu: Không dùng ảnh bên thứ ba
File dữ liệu KHÔNG ĐƯỢC chứa đường dẫn hay URL ảnh của free-exercise-db. Trường `illustration` là tuỳ chọn, và nếu có thì chỉ được là đường dẫn tương đối trong `assets/`.

- **Kịch bản: quét dữ liệu**
  - CHO file dữ liệu đã sinh
  - KHI tìm `raw.githubusercontent`, `.jpg`, `images`
  - THÌ không thấy kết quả nào

#### [YC-08] Yêu cầu: Ghi nguồn và giấy phép
File dữ liệu PHẢI có phần `source` gồm tên `free-exercise-db`, URL repo, giấy phép `Unlicense`, commit ghim, và `schemaVersion`.

- **Kịch bản: đọc metadata**
  - CHO file dữ liệu
  - KHI đọc `source`
  - THÌ thấy đủ tên, URL, giấy phép, commit

#### [YC-09] Yêu cầu: API đọc danh mục trong app
`src/lib/exercise-catalog` PHẢI cung cấp hai hàm, đều đọc dữ liệu tĩnh trong bundle, không gọi mạng hay Supabase:
- `getExercises()` trả về toàn bộ danh mục;
- `getExerciseById(id)` trả về bài tương ứng, hoặc `undefined` nếu id không có.

- **Kịch bản: id có**
  - CHO id `Barbell_Bench_Press_-_Medium_Grip`
  - KHI gọi `getExerciseById`
  - THÌ nhận bài có `name` "Barbell Bench Press" (tên viết tay thay cho tên gốc "Barbell Bench Press - Medium Grip")
- **Kịch bản: id không có**
  - CHO id `khong-ton-tai`
  - KHI gọi `getExerciseById`
  - THÌ nhận `undefined`, không ném lỗi

#### [YC-10] Yêu cầu: Sinh lại cho kết quả giống hệt
Với cùng dữ liệu nguồn và cùng bản dịch, chạy script hai lần PHẢI cho hai file giống hệt từng byte: khoá sắp ổn định, định dạng cố định, không chứa thời gian sinh.

- **Kịch bản: chạy hai lần**
  - CHO cùng đầu vào
  - KHI gọi `buildCatalog` rồi serialize hai lần
  - THÌ hai chuỗi kết quả bằng nhau

### SỬA

Không có (miền mới).

### BỎ

Không có. Lộ trình cũ ghi "cache ảnh" ở Mốc 2; việc này bỏ theo quyết định ngày 2026-12-08 là không dùng ảnh free-exercise-db (sửa `lo-trinh.md` khi duyệt).

## Phương án đã cân nhắc

| Phương án | Ưu | Nhược | Chi phí |
|---|---|---|---|
| A (khuyến nghị): viết lại quy tắc bằng TS, sinh file dữ liệu cuối lúc build, commit file sinh ra | App chỉ đọc một file đã kiểm; quy tắc dễ đọc, có test; không phụ thuộc bundle web sau khi chuyển xong | Tốn công chuyển tay; file dữ liệu lớn nằm trong repo | Cao (một lần) |
| B: mốc này chỉ lấy dữ liệu thô, làm giàu ở thay đổi sau | PR nhỏ | Bundle web có thể mất trước khi chuyển; Mốc 3 phải chờ | Trung bình |
| C: làm giàu lúc app chạy | Ít file sinh ra | Tốn thời gian khởi động; khó kiểm kết quả cuối; logic build lọt vào bundle app | Trung bình |

**Chọn:** A (chủ dự án chọn ngày 2026-12-08).

Các lựa chọn phụ đã chốt với chủ dự án:
- Nguồn thô: free-exercise-db ghim commit, kiểm SHA-256. Không lấy từ bản web, không commit bản thô.
- Ảnh: bỏ, chỉ chừa trường `illustration` tuỳ chọn.
- Ngôn ngữ: lưu cả `en` và `vi`, dịch nốt phần thiếu ngay trong mốc này; tên bài giữ tiếng Anh.
- Thư viện: chỉ thêm `zod`; script chạy bằng Node 26, dùng khả năng chạy thẳng file `.ts` của Node.

## Tiêu chí chấp nhận

- [ ] KHI chạy `pnpm data:exercises` THÌ sinh `assets/data/exercises.json` có 889 bài, qua schema (YC-01, YC-02, YC-03)
- [ ] KHI nguồn có SHA-256 khác THÌ script thoát mã khác 0, file cũ giữ nguyên (YC-01)
- [ ] KHI so với bản web THÌ phân loại, nhóm cơ, gợi ý và nội dung hướng dẫn tiếng Anh khớp 100% số bài; phần tiếng Việt đã có trong bundle khớp 100% (YC-04, YC-05)
- [ ] KHI kiểm file dữ liệu THÌ không có trường `vi` nào rỗng và không có URL ảnh (YC-06, YC-07)
- [ ] KHI chủ dự án đọc lô dịch mẫu (khoảng 50 bài) THÌ chủ dự án duyệt trước khi dịch hàng loạt (YC-06)
- [ ] KHI chạy script hai lần THÌ `git diff` trống (YC-10)
- [ ] KHI app gọi `getExerciseById` với id có hoặc không có THÌ nhận bài hoặc `undefined` (YC-09)
- [ ] KHI chạy `npx expo export --platform android` THÌ build đạt; ghi lại bundle tăng bao nhiêu MB
- [ ] Toàn bộ test xanh, độ phủ code mới ≥ 80%
- [ ] Tài liệu cập nhật ở `/hoan-tat`:
  - đặc tả mới `docs/dac-ta/thu-vien-bai-tap/dac-ta.md`;
  - `kien-truc.md`: module `src/lib/exercise-catalog`, bỏ ảnh free-exercise-db ở mục Dữ liệu và Tích hợp;
  - `san-pham.md`: 739 → 889 bài;
  - CHANGELOG.

## Thư viện hoặc dịch vụ mới

| Thư viện / dịch vụ / tài sản | Giấy phép | Lý do |
|---|---|---|
| `zod` ^4 (dependency) | MIT, đang được bảo trì | Kiểm dữ liệu khi sinh và trong test, suy ra kiểu `Exercise`. Đã nằm trong kế hoạch stack của ADR 0002 (React Hook Form + Zod) |
| Dữ liệu JSON free-exercise-db, commit `f00c92c` | Unlicense (public domain) | Nguồn 876 bài. **Chỉ dùng phần JSON, không dùng ảnh** (xem bài học về bản quyền ảnh) |
| Nội dung hướng dẫn FitTrack (bundle web) | Thuộc chủ dự án | Nguồn quy tắc, bài viết tay, bản Việt |
| Bản dịch tiếng Việt mới | Thuộc chủ dự án (AI dịch, chủ dự án duyệt) | Song ngữ |

Không thêm `tsx`. Script chạy bằng `node scripts/exercise-data/build.ts` (Node 26 chạy thẳng file `.ts`).

## Rủi ro và cách giảm

| Rủi ro | Khả năng | Ảnh hưởng | Cách giảm |
|---|---|---|---|
| Chuyển tay từ code minify bị sai lệch | Trung bình | Nội dung khác bản web | Nhiệm vụ đối chiếu: chạy các hàm của bundle trong Node (ngoài repo) để sinh kết quả tham chiếu cho 889 bài rồi so từng trường. Nếu không chạy được thì đối chiếu tay 20 bài đại diện và ghi vào "Lệch kế hoạch" |
| Bản web bị gỡ trước khi chuyển xong | Thấp | Mất nguồn quy tắc | Ngay sau Cổng 1, chủ dự án lưu một bản `index-BVq7BJYt.js` ở chỗ bền ngoài repo. Làm các nhiệm vụ chuyển nội dung trước nhiệm vụ dịch |
| Bản dịch AI sai thuật ngữ hoặc sai nội dung an toàn | Trung bình | Người tập hiểu sai cách tập | Bảng thuật ngữ cố định; lô mẫu được chủ dự án duyệt; giữ nguyên số bước; nội dung an toàn được ưu tiên rà |
| Diff rất lớn (dữ liệu và bản dịch hàng nghìn dòng), vượt mức 400 dòng/PR | Cao | Review khó | Tách commit: code, nội dung chuyển sang, từng lô dịch, file sinh ra. `/danh-gia` review kỹ phần code; với dữ liệu thì review bằng test và lấy mẫu. Ghi rõ trong PR |
| Bundle app tăng 2–3 MB vì JSON song ngữ | Trung bình | APK lớn hơn, khởi động chậm hơn | Đo ở nhiệm vụ cuối. Nếu tăng quá 5 MB thì ghi nợ kỹ thuật (tách danh sách và chi tiết, hoặc chuyển vào SQLite ở Mốc 6) |
| `allowImportingTsExtensions` hoặc cách Node chạy file `.ts` lệch với Metro/Jest | Thấp | Script hoặc test không chạy | Schema chỉ import `zod`; script dùng import tương đối có đuôi `.ts`; kiểm ở nhiệm vụ 1 trước khi viết logic |
| Công dịch khoảng 3.700 câu kéo dài nhiều phiên | Cao | Mốc kéo dài | Dịch theo lô khoảng 100 bài, mỗi lô một commit, `/ban-giao` giữa các phiên |

## Câu hỏi còn mở

- Không còn câu hỏi chặn Cổng 1.
- Lưu ý khi duyệt: diff của mốc này sẽ vượt xa mức 400 dòng vì dữ liệu dịch (xem Rủi ro). Chủ dự án đã chọn làm chung trong một thay đổi.
