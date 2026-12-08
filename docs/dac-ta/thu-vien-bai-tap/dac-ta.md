# Đặc tả: Thư viện bài tập

> Mô tả hệ thống **đang hoạt động thế nào**, không phải sẽ làm gì.
> Cập nhật lần cuối: 2026-12-08, từ đề xuất `docs/thay-doi/luu-tru/2026-12-08-du-lieu-bai-tap/`.

## Mục đích

Miền này lo danh mục bài tập dùng chung cho app:
- sinh file dữ liệu tĩnh song ngữ từ free-exercise-db và nội dung của FitTrack;
- cung cấp API đọc danh mục khi offline.

Giao diện thư viện (Mốc 3), bản đồ cơ (Mốc 4) và bài tập do người dùng tự tạo chưa thuộc miền này.

## Yêu cầu

### [YC-01] Yêu cầu: Nguồn dữ liệu ghim và kiểm toàn vẹn
Script `pnpm data:exercises` PHẢI tải dữ liệu thô của free-exercise-db ở commit `f00c92c7dcf1216a928a52c3706c7ce8e2f71ed5` và so SHA-256 với giá trị ghim. Nếu không khớp, hoặc nếu một bước kiểm nào sau đó lỗi, script PHẢI dừng với mã khác 0 và KHÔNG ĐƯỢC ghi đè file dữ liệu cũ. Script cũng KHÔNG ĐƯỢC để lại file tạm.

- **Kịch bản: nguồn đúng**
  - CHO nguồn trả về đúng nội dung đã ghim
  - KHI chạy `pnpm data:exercises`
  - THÌ script sinh `assets/data/exercises.json` và thoát mã 0
- **Kịch bản: nguồn bị đổi**
  - CHO nguồn trả về nội dung có SHA-256 khác
  - KHI chạy script
  - THÌ script báo lỗi "SHA-256 không khớp", thoát mã khác 0, file cũ giữ nguyên

### [YC-02] Yêu cầu: Dữ liệu qua schema
Mọi bản ghi trong file dữ liệu PHẢI hợp lệ theo schema Zod `ExerciseCatalog`. Khi có bản ghi sai, script PHẢI dừng, báo `id` cùng đường dẫn trường bị lỗi (tối đa 20 lỗi, kèm tổng số lỗi).

- **Kịch bản: một bài thiếu trường**
  - CHO một bài sau khi làm giàu không có `safety`
  - KHI script kiểm schema
  - THÌ script dừng, thông báo chứa id bài đó và `safety`
- **Kịch bản: file đã commit**
  - CHO `assets/data/exercises.json` trong repo
  - KHI chạy test
  - THÌ file qua schema `ExerciseCatalog`

### [YC-03] Yêu cầu: Danh mục đầy đủ, id duy nhất
Danh mục PHẢI có đúng 889 bài:
- 876 bài từ free-exercise-db;
- 10 hoạt động cardio, id dạng `cardio:<id>`;
- 3 bài mobility riêng của FitTrack, id dạng `ft-…`.

Id PHẢI duy nhất, và danh sách được sắp theo tên.

- **Kịch bản: đếm bài**
  - CHO file dữ liệu đã sinh
  - KHI đếm theo nguồn
  - THÌ được 876 + 10 + 3 = 889 bài, không trùng id, tên theo thứ tự tăng dần

### [YC-04] Yêu cầu: Phân loại và nhóm cơ theo quy tắc FitTrack
Mỗi bài PHẢI có các trường `kind` (strength, cardio hoặc mobility), `groups` (ít nhất một nhóm), `primaryMuscles`, `secondaryMuscles`, `equipment` (mã chuẩn, dùng để lọc), `level` và `mechanic`. Bài strength PHẢI có `subGroups` khi quy tắc nhóm cơ con xác định được. Quy tắc PHẢI cho kết quả giống bản web FitTrack. Đã đối chiếu một lần ngày 2026-12-08, kết quả 0 bài lệch trên 889.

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

### [YC-05] Yêu cầu: Nội dung hướng dẫn
Mỗi bài PHẢI có:
- `description`;
- ít nhất một bước trong `steps`, mỗi bước có chữ;
- ít nhất một mục trong `mistakes`;
- `safety`;
- `recommendation`, gồm `text` (ví dụ "3 × 8–12"), `rest`, `reps` dạng chữ song ngữ, và `restSec` dạng số.

Bài strength và bài mobility PHẢI có `breathing`.

Nguồn của phần hướng dẫn:
- Với 41 bài viết tay của FitTrack, nội dung viết tay PHẢI thay cho nội dung sinh theo quy tắc.
- Bước rỗng của nguồn bị bỏ.
- 6 bài mà nguồn không có bước nào hoặc thiếu bước chính có bước viết bổ sung trong `curated.ts`: `Iron_Cross`, `One-Arm_Kettlebell_Swings`, `Push_Press`, `Side_Bridge`, `Side_Jackknife`, `Leverage_Deadlift`.
- Nếu một bài nguồn không viết tay mà không còn bước nào, script PHẢI dừng và báo cần viết bước trong `curated.ts`.

- **Kịch bản: bài viết tay**
  - CHO bài `Barbell_Bench_Press_-_Medium_Grip`
  - KHI làm giàu
  - THÌ các bước có tiêu đề ("Set up", "Grip & unrack"…), lỗi thường gặp, an toàn và `equipmentLabel` ("Barbell, bench") lấy đúng từ nội dung viết tay
- **Kịch bản: bài theo quy tắc**
  - CHO một bài mobility không có nội dung viết tay
  - KHI làm giàu
  - THÌ `recommendation.text.en` là "2–3 × 30–60 s", `restSec` = 30, và có `breathing`
- **Kịch bản: nguồn không có bước**
  - CHO một bài nguồn không viết tay, mọi bước đều rỗng
  - KHI chạy script
  - THÌ script dừng, báo id bài đó và "cần viết bước trong curated.ts"

### [YC-06] Yêu cầu: Song ngữ Anh–Việt
Mọi trường văn bản PHẢI có cả `en` và `vi` không rỗng. Các trường này gồm `equipmentLabel`, `description`, tiêu đề và nội dung bước, `mistakes`, `safety`, `breathing` và phần chữ trong `recommendation`.

Quy tắc chung:
- Số bước tiếng Việt PHẢI bằng số bước tiếng Anh.
- Bản `vi` của `recommendation` đổi đơn vị sang tiếng Việt, ví dụ "45 s" thành "45 giây".
- Tên bài (`name`) là tiếng Anh, dùng cho cả hai ngôn ngữ. Riêng 10 hoạt động cardio có thêm `nameVi`.
- Các giá trị dạng mã (`kind`, `groups`, `subGroups`, cơ, `equipment`, `level`, `mechanic`) PHẢI có nhãn `en`/`vi` trong `src/lib/exercise-catalog/labels.ts`.

Bản dịch các bước nằm trong `scripts/exercise-data/ban-dich/vi/lo-XX.json` và dịch theo `ban-dich/thuat-ngu.md`. Mỗi bài trong file lô giữ bản `en` của nguồn. Script PHẢI từ chối file lô khi gặp một trong các trường hợp sau:
- bản `en` khác nguồn;
- số bước lệch;
- một id xuất hiện hai lần;
- id không có trong nguồn;
- dịch đè lên bài viết tay đã có bước.

Bản `vi` được sửa khi nguồn tự mâu thuẫn hoặc sai rõ ràng, ví dụ cách thở ngược pha hay động tác ngược với tên bài. Mọi chỗ sửa như vậy đều ghi trong `thuat-ngu.md`.

- **Kịch bản: thiếu bản dịch**
  - CHO bản dịch của một bài thiếu một bước
  - KHI chạy script
  - THÌ script dừng, báo file lô, id bài và số bước lệch
- **Kịch bản: dữ liệu đã commit**
  - CHO file dữ liệu trong repo
  - KHI chạy test
  - THÌ không có trường `vi` nào rỗng, và bước của mọi bài khớp với file lô hoặc `curated.ts`
- **Kịch bản: nhãn mã**
  - CHO mọi giá trị mã xuất hiện trong dữ liệu
  - KHI tra bảng nhãn
  - THÌ giá trị nào cũng có nhãn `vi`, ví dụ `chest` → "ngực"

### [YC-07] Yêu cầu: Không dùng ảnh bên thứ ba
File dữ liệu KHÔNG ĐƯỢC chứa đường dẫn hay URL ảnh của free-exercise-db. Trường `illustration` là tuỳ chọn. Nếu có thì giá trị chỉ được là đường dẫn tương đối trong `assets/`.

- **Kịch bản: quét dữ liệu**
  - CHO file dữ liệu đã sinh
  - KHI tìm `raw.githubusercontent`, `.jpg`, `images`
  - THÌ không thấy kết quả nào

### [YC-08] Yêu cầu: Ghi nguồn và giấy phép
File dữ liệu PHẢI có phần `source` gồm tên `free-exercise-db`, URL repo, giấy phép `Unlicense`, commit ghim và `schemaVersion`.

- **Kịch bản: đọc metadata**
  - CHO file dữ liệu
  - KHI đọc `source`
  - THÌ thấy đủ tên, URL, giấy phép, commit

### [YC-09] Yêu cầu: API đọc danh mục trong app
`src/lib/exercise-catalog` PHẢI cung cấp hai hàm. Cả hai chỉ đọc dữ liệu tĩnh trong bundle, KHÔNG ĐƯỢC gọi mạng hay Supabase, và KHÔNG ĐƯỢC nạp `zod` lúc chạy:
- `getExercises()` trả về toàn bộ danh mục;
- `getExerciseById(id)` trả về bài tương ứng, hoặc `undefined` nếu không có id đó.

- **Kịch bản: id có**
  - CHO id `Barbell_Bench_Press_-_Medium_Grip`
  - KHI gọi `getExerciseById`
  - THÌ nhận bài có `name` "Barbell Bench Press"
- **Kịch bản: id không có**
  - CHO id `khong-ton-tai`
  - KHI gọi `getExerciseById`
  - THÌ nhận `undefined`, không ném lỗi

### [YC-10] Yêu cầu: Sinh lại cho kết quả giống hệt
Với cùng dữ liệu nguồn và cùng bản dịch, chạy script hai lần PHẢI cho hai file giống hệt từng byte. Để làm được vậy, khoá được sắp ổn định, định dạng cố định, và file không chứa thời gian sinh.

- **Kịch bản: chạy hai lần**
  - CHO cùng đầu vào
  - KHI gọi `buildCatalog` rồi serialize hai lần
  - THÌ hai chuỗi kết quả bằng nhau

## Ràng buộc và bất biến

- Repo không lưu dữ liệu thô của free-exercise-db. Chỉ commit file đã sinh, `assets/data/exercises.json`.
- Sửa bản dịch, `curated.ts`, `extras.ts` hoặc quy tắc làm giàu thì phải chạy lại `pnpm data:exercises`. Test `asset-sync` bắt được trường hợp quên sinh lại sau khi sửa bản dịch, `curated.ts` hoặc `extras.ts`. Riêng sửa quy tắc làm giàu thì test không bắt được.
- `scripts/exercise-data` chạy bằng Node, không vào bundle app. App chỉ import `src/lib/exercise-catalog`.
- Ảnh minh hoạ chưa có, sẽ tự vẽ hoặc đặt vẽ. Không dùng ảnh của free-exercise-db.

## Test tương ứng

| Mã yêu cầu | Test |
|---|---|
| `YC-01` | `scripts/exercise-data/__tests__/{source,generate}.test.ts` |
| `YC-02` | `src/lib/exercise-catalog/__tests__/{schema,asset}.test.ts`, `scripts/exercise-data/__tests__/catalog.test.ts` |
| `YC-03` | `scripts/exercise-data/__tests__/{curated,extras,catalog}.test.ts`, `src/lib/exercise-catalog/__tests__/asset.test.ts` |
| `YC-04` | `scripts/exercise-data/__tests__/classify.test.ts`; đối chiếu với bản web (NV10, công cụ ngoài repo) |
| `YC-05` | `scripts/exercise-data/__tests__/{recommend,describe,guidance,curated,translate,generate}.test.ts` |
| `YC-06` | `src/lib/exercise-catalog/__tests__/{schema,labels,asset}.test.ts`, `scripts/exercise-data/__tests__/{translate,asset-sync}.test.ts` |
| `YC-07` | `src/lib/exercise-catalog/__tests__/{schema,asset}.test.ts`, `scripts/exercise-data/__tests__/catalog.test.ts` |
| `YC-08` | `src/lib/exercise-catalog/__tests__/{schema,asset}.test.ts`, `scripts/exercise-data/__tests__/catalog.test.ts` |
| `YC-09` | `src/lib/exercise-catalog/__tests__/index.test.ts` |
| `YC-10` | `scripts/exercise-data/__tests__/catalog.test.ts`; chạy `pnpm data:exercises` hai lần, `git diff` trống |
