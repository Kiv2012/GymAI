# Lộ trình: GymAI

> Mỗi thay đổi cỡ Vừa có thư mục riêng trong `docs/thay-doi/`. Trạng thái: Nháp → Đã duyệt → Đang làm → Đã làm → Xong.
> AI chỉ được chuyển tới "Đã làm". Chỉ chủ dự án mới chuyển sang "Xong" (qua `/hoan-tat`).

## Thay đổi

| Thay đổi | Thư mục | Trạng thái | Cập nhật |
|---|---|---|---|
| Khung dự án (Mốc 1) | [luu-tru/2026-12-07-khung-du-an](thay-doi/luu-tru/2026-12-07-khung-du-an/) | Xong | 2026-12-08 |
| Cổng chất lượng (4 mục nợ kỹ thuật), làm trước Mốc 2 | [luu-tru/2026-12-08-cong-chat-luong](thay-doi/luu-tru/2026-12-08-cong-chat-luong/) | Xong | 2026-12-08 |
| Dữ liệu bài tập (Mốc 2) | [luu-tru/2026-12-08-du-lieu-bai-tap](thay-doi/luu-tru/2026-12-08-du-lieu-bai-tap/) | Xong | 2026-12-08 |
| Thư viện bài tập (Mốc 3) | [luu-tru/2026-12-08-thu-vien-bai-tap](thay-doi/luu-tru/2026-12-08-thu-vien-bai-tap/) | Xong | 2026-12-08 |
| Bản đồ cơ (Mốc 4) | [2026-12-09-ban-do-co](thay-doi/2026-12-09-ban-do-co/) | Đã duyệt | 2026-12-10 |

## Sắp làm (theo thứ tự ưu tiên)

Mỗi mốc là một thay đổi cỡ Vừa, đi qua `/de-xuat` → Cổng 1 → `/thuc-hien` → `/kiem-tra` → `/danh-gia` → `/hoan-tat`.

| # | Mốc | Mục tiêu | Phụ thuộc |
|---|---|---|---|
| 1 | Khung dự án | Expo + TS strict + Expo Router; ESLint/Prettier, Jest (ngưỡng 80%); CI chạy lint/typecheck/test; EAS build ra APK; cấu trúc thư mục theo kiến trúc | — |
| 2 | Dữ liệu bài tập | Script lấy free-exercise-db (ghim commit), chuyển quy tắc và nội dung FitTrack sang TS, song ngữ en/vi, kiểm bằng Zod, đóng gói vào app; không dùng ảnh | 1, Cổng chất lượng |
| 3 | Thư viện bài tập | Danh sách, tìm kiếm, lọc, trang chi tiết | 2 |
| 4 | Bản đồ cơ thể | Chọn nhóm cơ trên hình trước/sau, lọc theo nhóm cơ con | 3 |
| 5 | Supabase + tài khoản | Schema Postgres + RLS; đăng ký và đăng nhập (email, Google); màn hình auth | 1 |
| 6 | Lưu trữ local + đồng bộ | SQLite/Drizzle; outbox + pull; ADR về chiến lược đồng bộ và xử lý xung đột | 5 |
| 7 | Routine & lịch tuần | Routine mẫu, CRUD routine, kế hoạch 7 ngày | 3, 6 |
| 8 | Ghi buổi tập | Phiên tập, ghi set offline, đồng hồ nghỉ (âm thanh/rung), nhắc lịch | 7 |
| 9 | Hồ sơ & mục tiêu | Hồ sơ, mục tiêu/kinh nghiệm, gợi ý set/rep, đơn vị, theme | 6 |
| 10 | Tiến độ | Số đo, BMI, 1RM, thống kê, lịch hoạt động, biểu đồ | 8, 9 |
| 11 | Ảnh tiến độ | Upload ảnh lên Storage private, xem qua signed URL | 6 |
| 12 | Đa ngôn ngữ & dữ liệu | vi/en; xuất dữ liệu; xóa tài khoản | 9 |
| 13 | Phát hành Google Play | Sentry, chính sách quyền riêng tư, Data safety, ký app, các track internal → production | tất cả |
| — | Giai đoạn 2 | AI đánh giá form tập, AI ước tính calo từ ảnh, iOS | 13 |

## Nợ kỹ thuật

| Vấn đề | Ảnh hưởng | Ưu tiên |
|---|---|---|
| Supabase gói free tạm dừng project sau 7 ngày không hoạt động | App production mất backend | Xử lý trước mốc 13 |
| `expo export` trên Windows thỉnh thoảng lỗi "Unable to resolve c:\C:\icproject\app\(tabs)\_layout.tsx" (Metro lẫn chữ ổ đĩa c:/C:), chạy lại thì qua | Build trên máy Windows chập chờn; CI (Linux) không bị | Thấp, điều tra khi có thời gian |
| Ảnh bài tập của free-exercise-db không rõ bản quyền (maintainer: "dùng thì tự chịu rủi ro", yuhonas/free-exercise-db#2). Chủ dự án chốt 2026-12-08: **không dùng ảnh này, tự vẽ hoặc đặt vẽ minh hoạ**. Phần JSON (Unlicense) vẫn dùng được | Rủi ro khiếu nại bản quyền khi lên Google Play | Mốc 2 đã xong: dữ liệu không chứa ảnh, chừa trường `illustration`; còn việc đặt vẽ minh hoạ. Bản đồ cơ dự kiến dùng `react-native-body-highlighter` (MIT) ở Mốc 4 |
| `scripts/exercise-data/source.ts`: SHA-256 tính trên chuỗi đã giải mã chứ không trên byte; `fetch` không có timeout (đánh giá Mốc 2, mức THẤP) | Nguồn đổi kiểu mã hoá có thể lọt kiểm; mạng treo thì script treo | Thấp, làm khi đụng lại script dữ liệu |
