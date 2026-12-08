# Đề xuất: Thư viện bài tập (Mốc 3)

- **Trạng thái:** Xong (xác nhận 2026-12-08)
  <!-- Nháp → Đã duyệt (ngày) → Đang làm → Đã làm → Xong (xác nhận ngày) -->
- **Loại:** tính năng mới
- **Mức:** Vừa. Có thêm một thư viện ngoài (`@shopify/flash-list`), là dấu hiệu của mức Lớn. Đề nghị giữ mức Vừa vì thư viện này nằm trong danh sách chính thức của Expo SDK 58, chỉ là JS (không thêm module native), và chỉ đụng một feature. Chủ dự án xác nhận ở Cổng 1.
- **Miền đặc tả:** `docs/dac-ta/thu-vien-bai-tap/dac-ta.md` (thêm YC-11 đến YC-17)
- **Người đề xuất:** AI (Claude), ngày 2026-12-08
- **Liên quan:** [lo-trinh.md](../../lo-trinh.md) mốc 3; [đặc tả thư viện bài tập](../../dac-ta/thu-vien-bai-tap/dac-ta.md); [bản phác giao diện](../../thiet-ke/giao-dien-muc-tieu.html) màn 2 và 3; [kien-truc.md](../../kien-truc.md)
- **Phụ thuộc:** Mốc 2 (PR #3, đã merge `619ea70`).

## Vì sao

Mốc 2 đã có danh mục 889 bài song ngữ, nhưng app chưa hiển thị. Tab "Exercises" vẫn là màn hình giữ chỗ. Đây là tính năng đầu tiên người dùng thật sự dùng được, và Mốc 4 (bản đồ cơ) cùng Mốc 7 (routine, chọn bài) đều dựa vào danh sách và trang chi tiết này.

## Phạm vi

**Làm:**
- Màn **Thư viện** trong tab Exercises:
  - danh sách 889 bài, dùng `FlashList`;
  - ô tìm kiếm;
  - chip loại bài (Tất cả, Sức mạnh, Cardio, Giãn cơ);
  - chip nhóm cơ (13 nhóm), và chip nhóm cơ con khi đã chọn một nhóm có nhóm con;
  - chip Compound;
  - nút mở bảng lọc dụng cụ và độ khó (`Modal` có sẵn của React Native, trượt từ dưới lên);
  - dòng đếm số bài, nút xoá lọc, trạng thái không có kết quả.
- Màn **Chi tiết** ở route mới `app/exercise/[id].tsx`, đặt ngoài tab, đẩy lên Stack gốc:
  - khung ảnh giữ chỗ;
  - tên và các chip (nhóm cơ, loại, độ khó, dụng cụ);
  - gợi ý set/rep/nghỉ mặc định;
  - mô tả, cơ chính và cơ phụ;
  - các bước (có tiêu đề nếu có), cách thở, lỗi thường gặp, an toàn;
  - tối đa 6 bài tương tự;
  - màn "Không tìm thấy bài tập" khi id sai.
- Logic thuần, có test, đặt trong `src/features/exercises/logic/`:
  - chuẩn hoá chữ (bỏ dấu, `đ` → `d`, chữ thường);
  - chỉ mục tìm kiếm tính một lần;
  - hàm lọc;
  - hàm chọn bài tương tự.
- Giao diện tiếng Việt: nội dung lấy bản `.vi`, nhãn lấy từ `labels.ts`. Mọi chuỗi giao diện gom vào `src/features/exercises/strings.ts`, để Mốc 12 chuyển sang i18n.
- Thêm thư viện `@shopify/flash-list` ở bản mà Expo SDK 58 khuyến nghị (`~2.3.2`, cài bằng `npx expo install`).

**Không làm** (để tránh làm lan):
- Bản đồ cơ thể trước/sau (Mốc 4). Mốc này chỉ có chip nhóm cơ và nhóm cơ con.
- Gợi ý set/rep theo mục tiêu cá nhân (Mốc 9). Mốc này hiện gợi ý mặc định của danh mục.
- Đổi nhãn 5 tab sang tiếng Việt và chọn ngôn ngữ trong app (Mốc 12). Tab vẫn ghi "Exercises", để không sửa YC-01 của miền khung ứng dụng.
- Ảnh minh hoạ thật (chờ đặt vẽ). Mốc này chỉ có khung giữ chỗ.
- Thêm bài vào routine, yêu thích, bài tự tạo (Mốc 6–7).
- Bottom sheet kéo bằng tay (`@gorhom/bottom-sheet`), reanimated, gesture-handler. Chủ dự án bỏ ngày 2026-12-08 vì rủi ro tương thích (xem "Phương án đã cân nhắc").
- Tìm gần đúng (fuzzy) và thư viện tìm kiếm.

## Yêu cầu

So với `docs/dac-ta/thu-vien-bai-tap/dac-ta.md` (đang có YC-01 đến YC-10).

### THÊM

#### [YC-11] Yêu cầu: Danh sách thư viện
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

#### [YC-12] Yêu cầu: Tìm kiếm không dấu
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

#### [YC-13] Yêu cầu: Bộ lọc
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

#### [YC-14] Yêu cầu: Trang chi tiết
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

#### [YC-15] Yêu cầu: Bài tương tự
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

#### [YC-16] Yêu cầu: Id không tồn tại
Khi mở `/exercise/<id>` với id không có trong danh mục, app PHẢI hiển thị màn "Không tìm thấy bài tập" có nút về thư viện, KHÔNG ĐƯỢC crash.

- **Kịch bản: deep link sai**
  - CHO app đang chạy
  - KHI mở `gymai://exercise/khong-ton-tai`
  - THÌ thấy "Không tìm thấy bài tập"; chạm nút thì về tab Exercises

#### [YC-17] Yêu cầu: Offline và hiệu năng
Thư viện và chi tiết PHẢI chỉ đọc dữ liệu qua `getExercises()` và `getExerciseById()`, KHÔNG ĐƯỢC gọi mạng. Chỉ mục tìm kiếm (chữ đã chuẩn hoá của từng bài) PHẢI được tính một lần cho cả danh mục, không tính lại mỗi lần gõ. Danh sách dùng `FlashList`.

- **Kịch bản: lọc trên toàn bộ danh mục**
  - CHO 889 bài
  - KHI gọi hàm lọc với chữ tìm và đủ các bộ lọc
  - THÌ hàm không gọi lại hàm chuẩn hoá cho dữ liệu (chỉ cho chữ tìm)

### SỬA

Không có.

### BỎ

Không có.

## Phương án đã cân nhắc

**Danh sách và bảng lọc:**

| Phương án | Ưu | Nhược | Chi phí |
|---|---|---|---|
| A (chọn): `FlashList` và `Modal` có sẵn | Cuộn mượt với 889 dòng; FlashList có trong danh sách SDK 58, chỉ là JS, MIT, cập nhật 2026-11 | Bảng lọc trượt lên nhưng không kéo tay được | Thấp |
| B: `FlashList` và `@gorhom/bottom-sheet` | Bảng lọc kéo tay được, giống app thật | Bottom-sheet không ra bản mới từ 2026-05; issue #2785 (đang mở) báo cảnh báo với Reanimated ≥ 4.6, SDK 58 dùng 4.7.1; kéo theo 3 thư viện native (reanimated, worklets, gesture-handler 3), mà gesture-handler 3 chưa được xác nhận chạy được | Cao |
| C: `FlatList` và `Modal` | Không thêm thư viện | 889 dòng có thể giật trên máy yếu | Thấp |

**Chọn:** A. Chủ dự án chọn B trước, rồi đổi sang A sau khi xem rủi ro, ngày 2026-12-08.

**Các lựa chọn khác đã chốt với chủ dự án** (2026-12-08):
- giao diện tiếng Việt, chuỗi gom một file;
- bộ lọc đủ như bản web, thêm nhóm cơ con;
- tìm theo tên, nhóm cơ và dụng cụ, không dấu;
- chi tiết đủ nội dung, có bài tương tự và khung ảnh giữ chỗ.

## Tiêu chí chấp nhận

- [ ] KHI mở tab Exercises THÌ thấy "Bài tập", "889 bài" và danh sách cuộn được (YC-11, YC-17)
- [ ] KHI gõ "nguc" hoặc "chay bo" THÌ kết quả đúng như kịch bản (YC-12)
- [ ] KHI kết hợp các bộ lọc THÌ mọi bài còn lại thoả mọi điều kiện; xoá lọc thì về 889 (YC-13)
- [ ] KHI mở chi tiết bench press và một bài cardio THÌ hiển thị như kịch bản (YC-14)
- [ ] KHI chạm bài tương tự THÌ mở bài đó, quay lại được (YC-15)
- [ ] KHI mở id sai THÌ thấy "Không tìm thấy bài tập", không crash (YC-16)
- [ ] KHI cài APK preview trên Android thật THÌ chủ dự án thấy cuộn danh sách và lọc mượt; ghi kết quả vào `bao-cao.md`
- [ ] Toàn bộ test xanh, độ phủ code mới ≥ 80%; build Android đạt
- [ ] Tài liệu cập nhật ở `/hoan-tat`:
  - đặc tả `thu-vien-bai-tap`, thêm YC-11 đến YC-17;
  - `kien-truc.md`: route `exercise/[id]`, cấu trúc `src/features/exercises`;
  - CHANGELOG.

## Thư viện hoặc dịch vụ mới

| Thư viện | Giấy phép | Lý do |
|---|---|---|
| `@shopify/flash-list` ~2.3.2 (dependency) | MIT, đang được bảo trì (bản 2.3.3, 2026-11-18) | Danh sách 889 dòng mượt hơn `FlatList`. Có trong `bundledNativeModules.json` của Expo SDK 58, chỉ là JS |

## Rủi ro và cách giảm

| Rủi ro | Khả năng | Ảnh hưởng | Cách giảm |
|---|---|---|---|
| `FlashList` không render dòng trong Jest (không có kích thước layout) | Trung bình | Test màn danh sách không thấy dòng nào | NV1 dựng thử trước: nếu cần thì cấu hình kích thước giả trong test hoặc dùng mock chính thức của thư viện, ghi vào Lệch kế hoạch |
| Thêm route `exercise/[id]` ngoài tab làm ảnh hưởng điều hướng tab hiện có | Thấp | Test YC-01 của miền khung ứng dụng đỏ | Chạy lại `__tests__/app/tabs.test.tsx` ở mỗi nhiệm vụ có đụng route |
| Bundle tăng vì lần đầu import danh mục (khoảng 1,7 MB, đã đo ở Mốc 2) | Chắc chắn | APK lớn hơn, khởi động chậm hơn | Chỉ import trong feature exercises; đo bundle và thời gian mở tab trên máy thật ở nhiệm vụ cuối |
| Nhóm cơ con "Ngực trên" không có bài nào trong dữ liệu thật | Thấp | Kịch bản YC-13 sai | NV2 đếm nhóm con theo nhóm trên dữ liệu thật; nếu khác thì sửa kịch bản và ghi Lệch kế hoạch trước khi viết test giao diện |

## Câu hỏi còn mở

- Không còn câu hỏi chặn Cổng 1.
- Cần chủ dự án xác nhận mức Vừa (xem dòng "Mức").
