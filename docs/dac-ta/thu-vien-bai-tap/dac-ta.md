# Đặc tả: Thư viện bài tập

> Mô tả hệ thống **đang hoạt động thế nào**, không phải sẽ làm gì.
> Cập nhật lần cuối: 2026-12-08, từ đề xuất `docs/thay-doi/luu-tru/2026-12-08-thu-vien-bai-tap/` (YC-11..17). YC-01..10 từ `docs/thay-doi/luu-tru/2026-12-08-du-lieu-bai-tap/`.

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

### [YC-11] Yêu cầu: Danh sách thư viện
Tab Exercises PHẢI hiển thị màn "Bài tập":
- toàn bộ danh mục, sắp theo tên;
- mỗi dòng có ảnh nhỏ giữ chỗ, tên hiển thị, dụng cụ, độ khó;
- tên hiển thị là `nameVi` nếu có, không thì `name`;
- dụng cụ lấy `equipmentLabel.vi` nếu có, không thì nhãn `vi` của mã `equipment`;
- dòng đếm "N bài";
- mỗi dòng là một nút có nhãn đọc được (tên bài).

Chạm một dòng PHẢI mở trang chi tiết của bài đó.

- **Kịch bản: mở tab**
  - CHO app vừa mở
  - KHI chạm tab Exercises
  - THÌ thấy tiêu đề "Bài tập", dòng "889 bài" và bài đầu tiên theo tên
- **Kịch bản: mở chi tiết**
  - CHO đang ở danh sách
  - KHI chạm dòng "Barbell Bench Press"
  - THÌ đường dẫn là `/exercise/Barbell_Bench_Press_-_Medium_Grip` và thấy trang chi tiết bài đó

Chi tiết đã chốt khi làm:
- Nhãn đọc được của dòng là "<tên>, <dụng cụ> · <độ khó>". Ảnh nhỏ giữ chỗ ẩn với trình đọc màn hình.
- Tiêu đề màn hình là "Bài tập", còn nhãn tab vẫn là "Exercises" (chưa Việt hoá tab).
- Tiêu đề, dòng đếm và ô tìm đứng yên; các hàng chip cuộn cùng danh sách. Thanh tab ẩn khi bàn phím mở, để còn chỗ xem kết quả tìm.

### [YC-12] Yêu cầu: Tìm kiếm không dấu
Ô tìm kiếm PHẢI khớp các trường sau:
- `name`, `nameVi`;
- nhãn `en` và `vi` của nhóm cơ và nhóm cơ con;
- nhãn `en` và `vi` của dụng cụ.

Cả chuỗi tìm lẫn dữ liệu đều được bỏ dấu, đổi `đ` thành `d`, đổi sang chữ thường. Khi gõ nhiều từ, bài PHẢI chứa đủ mọi từ. Chuỗi rỗng hoặc chỉ có khoảng trắng thì không lọc.

- **Kịch bản: tìm tiếng Việt không dấu**
  - CHO danh sách đầy đủ
  - KHI gõ "nguc"
  - THÌ chỉ còn bài có nhóm cơ Ngực, kể cả bài có tên tiếng Anh như "Barbell Bench Press"
- **Kịch bản: nhiều từ**
  - CHO danh sách đầy đủ
  - KHI gõ "bench dumbbell"
  - THÌ mọi bài còn lại đều chứa cả "bench" và "dumbbell"
- **Kịch bản: tên Việt của cardio**
  - CHO danh sách đầy đủ
  - KHI gõ "chay bo"
  - THÌ thấy hoạt động "Chạy bộ"

### [YC-13] Yêu cầu: Bộ lọc
Màn thư viện PHẢI có các bộ lọc sau:
- loại bài: chọn một trong Tất cả, Sức mạnh, Cardio, Giãn cơ;
- nhóm cơ: chọn một trong 13 nhóm, chạm lại để bỏ chọn;
- nhóm cơ con: hiện khi nhóm đã chọn có nhóm con, gồm "Toàn bộ" và các nhóm con của nhóm đó theo bảng cố định. Bảng gồm: Ngực → Ngực trên; Lưng → Xô, Lưng giữa & cầu vai, Lưng dưới; Vai → Vai trước, Vai giữa, Vai sau; Bụng → Cơ liên sườn; Core → Cơ liên sườn, Lưng dưới; Đùi trước → Đùi trong; Mông → Hông ngoài (nhãn theo `labels.ts`). Chỉ hiện nhóm con có ít nhất một bài. Không suy nhóm con từ dữ liệu, vì bài thuộc nhiều nhóm sẽ sinh cặp vô lý, ví dụ Tay sau có "Vai trước";
- dụng cụ: chọn nhiều;
- độ khó: chọn nhiều;
- Compound: bật hoặc tắt.

Dụng cụ và độ khó chọn trong một bảng (`Modal`) có nút "Áp dụng" và "Xoá".

Cách kết hợp:
- Các bộ lọc kết hợp theo AND với nhau và với ô tìm kiếm.
- Trong cùng một bộ lọc chọn nhiều, các giá trị kết hợp theo OR.

Hiển thị:
- Chip đang chọn PHẢI có `accessibilityState.selected`.
- Đổi nhóm cơ thì nhóm con về "Toàn bộ".
- Khi có ít nhất một bộ lọc hoặc có chữ tìm, PHẢI hiện nút "Xoá lọc". Chạm nút này thì trả mọi bộ lọc và ô tìm về mặc định.

- **Kịch bản: kết hợp**
  - CHO danh sách đầy đủ
  - KHI chọn Sức mạnh, nhóm Vai, nhóm con Vai sau, dụng cụ Tạ đơn
  - THÌ mọi bài còn lại có `kind` = strength, `groups` có Shoulders, `subGroups` có Rear delts và `equipment` = Dumbbells; dòng đếm khớp số bài
- **Kịch bản: nhóm con theo nhóm**
  - CHO đã chọn nhóm Ngực
  - KHI xem hàng nhóm con
  - THÌ có "Toàn bộ" và "Ngực trên"; đổi sang nhóm Tay trước thì hàng nhóm con ẩn (nhóm này không có nhóm con)
- **Kịch bản: không có kết quả**
  - CHO bộ lọc và chữ tìm không khớp bài nào
  - KHI danh sách cập nhật
  - THÌ thấy "Không có bài phù hợp" và nút "Xoá lọc"; chạm nút thì lại thấy "889 bài"

Chi tiết đã chốt khi làm:
- Hàng nhóm cơ con chỉ hiện nhóm con có bài trong loại bài đang chọn. Đổi loại bài mà nhóm con đang chọn không còn bài thì nhóm con về "Toàn bộ".
- Nút mở bảng là chip "Bộ lọc", ghi "Bộ lọc (n)" khi đang chọn n giá trị dụng cụ hoặc độ khó.
- Bảng còn có nút "Đóng"; chạm vùng tối bên ngoài hoặc nút Back của Android cũng đóng bảng mà không áp dụng.
- "Xoá lọc" là nút hành động, không báo trạng thái chọn. Mọi chip có vùng chạm tối thiểu 48dp.

### [YC-14] Yêu cầu: Trang chi tiết
Route `/exercise/[id]` PHẢI hiển thị, bằng tiếng Việt:
- khung ảnh giữ chỗ, có nhãn đọc được "Chưa có ảnh minh hoạ";
- tên hiển thị;
- chip nhóm cơ, loại, độ khó, dụng cụ (và Compound nếu `mechanic` là Compound);
- gợi ý: `recommendation.text.vi` và "Nghỉ" kèm `recommendation.rest.vi`;
- mô tả;
- cơ chính và cơ phụ theo nhãn `vi`;
- các bước, đánh số, có tiêu đề nếu bước có `title`;
- cách thở nếu có;
- lỗi thường gặp;
- an toàn.

Màn chi tiết PHẢI có nút quay lại danh sách.

- **Kịch bản: bài viết tay**
  - CHO id `Barbell_Bench_Press_-_Medium_Grip`
  - KHI mở `/exercise/Barbell_Bench_Press_-_Medium_Grip`
  - THÌ thấy tên "Barbell Bench Press", chip "Thanh đòn, ghế", bước 1 có tiêu đề "Chuẩn bị", và mục An toàn
- **Kịch bản: cardio không có cách thở**
  - CHO một hoạt động cardio
  - KHI mở chi tiết
  - THÌ không có mục "Cách thở", tên hiển thị là tên tiếng Việt

Chi tiết đã chốt khi làm:
- Dữ liệu ghi `recommendation.rest` là "—" (các bài cardio) thì ẩn dòng "Nghỉ".
- Mục "Cơ chính" và "Cơ phụ" ẩn khi danh sách rỗng.
- Mở thẳng bằng đường dẫn (không có lịch sử) thì nút "Quay lại" về `/exercises`.

### [YC-15] Yêu cầu: Bài tương tự
Trang chi tiết PHẢI hiện tối đa 6 bài tương tự, chọn như sau:
- Lấy các bài cùng `kind` và có `groups[0]` của bài đang xem trong `groups`, không gồm chính bài đó.
- Xếp theo điểm giảm dần: +2 nếu cùng `groups[0]`, +1 nếu cùng `equipment`, +1 nếu cùng `mechanic`, +1 nếu cùng `level`. Bằng điểm thì xếp theo tên.

Chạm một bài tương tự PHẢI mở chi tiết bài đó. Không có bài nào thì ẩn mục này.

- **Kịch bản: bench press**
  - CHO bài `Barbell_Bench_Press_-_Medium_Grip`
  - KHI xem mục "Bài tương tự"
  - THÌ có từ 1 đến 6 bài, đều là strength có nhóm Ngực, không có chính nó
- **Kịch bản: chọn bài tương tự**
  - CHO đang xem chi tiết bài A
  - KHI chạm bài tương tự B
  - THÌ thấy chi tiết bài B; quay lại thì về bài A

Chi tiết đã chốt khi làm: bằng điểm thì xếp theo tên hiển thị, so sánh `localeCompare(..., 'vi')`.

### [YC-16] Yêu cầu: Id không tồn tại
Khi mở `/exercise/<id>` với id không có trong danh mục, app PHẢI hiển thị màn "Không tìm thấy bài tập" có nút về thư viện, KHÔNG ĐƯỢC crash.

- **Kịch bản: deep link sai**
  - CHO app đang chạy
  - KHI mở `gymai://exercise/khong-ton-tai`
  - THÌ thấy "Không tìm thấy bài tập"; chạm nút thì về tab Exercises

### [YC-17] Yêu cầu: Offline và hiệu năng
Thư viện và chi tiết PHẢI chỉ đọc dữ liệu qua `getExercises()` và `getExerciseById()`, KHÔNG ĐƯỢC gọi mạng. Chỉ mục tìm kiếm (chữ đã chuẩn hoá của từng bài) PHẢI được tính một lần cho cả danh mục, không tính lại mỗi lần gõ. Danh sách dùng `FlashList`.

- **Kịch bản: lọc trên toàn bộ danh mục**
  - CHO 889 bài
  - KHI gọi hàm lọc với chữ tìm và đủ các bộ lọc
  - THÌ hàm không gọi lại hàm chuẩn hoá cho dữ liệu (chỉ cho chữ tìm)

## Ràng buộc và bất biến

- Repo không lưu dữ liệu thô của free-exercise-db. Chỉ commit file đã sinh, `assets/data/exercises.json`.
- Sửa bản dịch, `curated.ts`, `extras.ts` hoặc quy tắc làm giàu thì phải chạy lại `pnpm data:exercises`. Test `asset-sync` bắt được trường hợp quên sinh lại sau khi sửa bản dịch, `curated.ts` hoặc `extras.ts`. Riêng sửa quy tắc làm giàu thì test không bắt được.
- `scripts/exercise-data` chạy bằng Node, không vào bundle app. App chỉ import `src/lib/exercise-catalog`.
- Ảnh minh hoạ chưa có, sẽ tự vẽ hoặc đặt vẽ. Không dùng ảnh của free-exercise-db. Màn hình dùng khung giữ chỗ.
- Màn thư viện và chi tiết không được nạp zod lúc chạy: chỉ `import type` từ `schema.ts`, lấy danh sách khoá từ `labels.ts` (test `bundle.test.ts`).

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
| `YC-11` | `src/features/exercises/__tests__/display.test.ts`, `__tests__/app/{exercises,tabs}.test.tsx` |
| `YC-12` | `src/features/exercises/__tests__/{normalize,search}.test.ts`, `__tests__/app/exercises.test.tsx` |
| `YC-13` | `src/features/exercises/__tests__/{subGroups,filter}.test.ts`, `__tests__/app/exercises.test.tsx` |
| `YC-14` | `__tests__/app/exercise-detail.test.tsx` |
| `YC-15` | `src/features/exercises/__tests__/similar.test.ts`, `__tests__/app/exercise-detail.test.tsx` |
| `YC-16` | `__tests__/app/exercise-detail.test.tsx` |
| `YC-17` | `src/features/exercises/__tests__/{search,bundle}.test.ts`, `src/lib/exercise-catalog/__tests__/index.test.ts` (không gọi mạng) |
