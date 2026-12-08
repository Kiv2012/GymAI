# Bài học: Đừng coi nội dung hướng dẫn của bộ dữ liệu mở là đúng chuyên môn

- **Ngày:** 2026-12-08
- **Từ:** Mốc 2 "Dữ liệu bài tập", mục 16 và 22 của Lệch kế hoạch, commit `0aac386`
- **Thẻ:** dữ liệu, nội dung, dịch, an toàn

## Chuyện gì đã xảy ra

Khi dịch 3.608 bước thực hiện của free-exercise-db, người dịch gặp khoảng 20 chỗ nguồn tự mâu thuẫn hoặc sai rõ ràng. Có thể chia thành ba loại:
- cách thở ngược pha, ví dụ thở ra khi hạ tạ ở Stiff-Legged Deadlift;
- động tác ngược với tên bài: bài "Adductions" lại mô tả dạng chân, bài "Pronation" lại mô tả xoay ngoài;
- bước thừa, bước chép nhầm, hoặc số đo vô lý, ví dụ hai tay cách nhau 90 cm khi chống đẩy.

Ban đầu quy tắc dịch là "giữ nguyên nội dung chuyên môn", nên nửa số lỗi vẫn bị giữ lại và phải chờ chủ dự án chốt. Riêng một bài (`Leverage_Deadlift`) thiếu hẳn bước chính.

## Nguyên nhân gốc

Vì bộ dữ liệu mở được gom từ nhiều nguồn mà không ai biên tập chuyên môn, trong khi quy tắc dịch mặc định coi nguồn là đúng.

## Cách đúng

- Quy tắc dịch hay chuyển nội dung phải có sẵn ngoại lệ: nguồn tự mâu thuẫn hoặc sai rõ ràng thì sửa, rồi ghi vào một bảng "Chỗ sửa so với nguồn" (xem `scripts/exercise-data/ban-dich/thuat-ngu.md`, quy tắc 8).
- Chỗ chỉ là quan điểm có thể tranh luận (ví dụ "gối không vượt mũi chân") thì giữ nguyên, để chủ dự án quyết riêng.
- Bài thiếu bước chính thì viết bổ sung ở nơi có review (`curated.ts`), không vá trong bản dịch.

## Cách phát hiện sớm

- Khi dịch theo lô, giao thêm việc "đánh dấu chỗ nguồn đáng ngờ" cho người dịch. Mỗi lô phải liệt kê các chỗ này để chủ dự án duyệt cùng lô.
- Với nội dung về an toàn hay cách thở, đọc lấy mẫu theo từ khoá (inhale/exhale, abduct/adduct, internal/external) trước khi duyệt lô.

- [ ] Đã thêm thành luật trong AGENTS.md §9 (nếu áp dụng cho AI)
