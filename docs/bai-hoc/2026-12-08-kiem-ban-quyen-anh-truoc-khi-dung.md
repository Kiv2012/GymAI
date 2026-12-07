# Bài học: Đừng coi ảnh trong một bộ dữ liệu mở là dùng được cho thương mại

- **Ngày:** 2026-12-08
- **Từ:** khảo sát nguồn mở cho thư viện bài tập (trước Mốc 2)
- **Thẻ:** pháp lý, dữ liệu, ảnh

## Chuyện gì đã xảy ra

Bản web FitTrack cũ dùng ảnh bài tập lấy từ `yuhonas/free-exercise-db`. Repo này gắn nhãn Unlicense (public domain), nên ai cũng nghĩ ảnh dùng thoải mái.

Khi đọc các issue #2 và #12 thì thấy người duy trì repo nói rõ: *"không biết ảnh từ đâu ra, có miễn phí bản quyền hay không, dùng thì tự chịu rủi ro"*. Nếu đưa ảnh này lên Google Play thì có rủi ro bị khiếu nại bản quyền.

## Nguyên nhân gốc

Vì giấy phép ghi ở README hay LICENSE chỉ chắc chắn áp dụng cho code và dữ liệu JSON, còn ảnh có thể có nguồn gốc khác.

## Cách đúng

- Với mỗi tài sản (ảnh, font, icon, SVG), đọc giấy phép của **chính tài sản đó**, cả issue và ghi chú nguồn gốc, chứ không chỉ đọc nhãn của repo.
- Chủ dự án đã chốt: GymAI dùng phần JSON của free-exercise-db (Unlicense) và **tự vẽ hoặc đặt vẽ** ảnh minh hoạ.
- Bản đồ cơ thể dự kiến dùng `react-native-body-highlighter` (MIT, giữ dòng bản quyền).

## Cách phát hiện sớm

Mỗi đề xuất có thêm thư viện hoặc tài sản bên ngoài phải ghi rõ giấy phép và nguồn gốc của tài sản trong mục "Thư viện hoặc dịch vụ mới".

- [x] Đã thêm thành luật trong AGENTS.md §9 (nếu áp dụng cho AI)
