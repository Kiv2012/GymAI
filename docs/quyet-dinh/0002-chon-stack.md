# 0002. Dùng Expo (React Native) + Supabase cho app Android có đồng bộ

- **Trạng thái:** chấp nhận
- **Ngày:** 2026-12-07
- **Người quyết định:** chủ dự án (giao AI chọn phương án phù hợp và có tiềm năng phát triển nhất)

## Bối cảnh và vấn đề

Cần viết lại bản web FitTrack thành app di động:
- Android trước, iOS sau;
- có tài khoản và đồng bộ, nhưng vẫn ghi buổi tập được khi mất mạng ở phòng tập;
- chạy trên gói miễn phí;
- giai đoạn 2 thêm AI đánh giá form tập và ước tính calo từ ảnh.

Một người làm cùng AI.

## Yếu tố quyết định

- Lên iOS sau này mà không phải viết lại.
- Offline-first, đồng bộ đáng tin cậy.
- Backend có gói free, không bắt buộc thẻ thanh toán.
- Dễ gắn AI phía server, sau này có thể cần cả vector.
- Truy vấn thống kê tốt (1RM, volume, xu hướng).
- AI viết code tốt và cộng đồng lớn. Gần với bản web cũ (JS/TS).

## Các phương án

1. Expo (React Native) + TypeScript, dữ liệu local SQLite, backend Supabase.
2. Flutter + Firebase (Firestore offline).
3. Kotlin + Jetpack Compose, dữ liệu local Room, backend Supabase.

## Kết quả

**Chọn:** phương án 1. Lý do:
- cùng một mã nguồn cho Android và iOS, build trên cloud EAS nên không cần Mac;
- Supabase cho Postgres + Auth + Storage + Edge Functions trong gói free;
- Postgres có RLS để bảo vệ dữ liệu theo người dùng, SQL tính thống kê tốt, có `pgvector` cho AI sau này;
- AI giai đoạn 2 gọi qua Edge Functions, không lộ API key trong app;
- hệ JS/TS gần với bản web cũ.

### Hệ quả

- Tốt:
  - một codebase cho hai nền tảng;
  - backend không phải tự vận hành;
  - dữ liệu quan hệ rõ ràng;
  - dễ thêm AI.
- Xấu, chấp nhận được:
  - phải tự xây lớp đồng bộ offline (outbox + pull theo `updated_at`) hoặc dùng thêm PowerSync. Quyết định này để sang một ADR riêng ở mốc đồng bộ;
  - dự án Supabase gói free bị tạm dừng sau 7 ngày không hoạt động, nên trước khi phát hành phải theo dõi hoặc nâng gói;
  - tính năng AI form realtime trên máy có thể cần module native, chẳng hạn MediaPipe hoặc ML Kit qua Expo Modules.

### Cách xác nhận

- Mốc 1 build được APK bằng EAS. Lint, typecheck và test (độ phủ ≥ 80%) chạy xanh trên CI.
- Sau mốc đồng bộ: kịch bản E2E "ghi buổi tập khi offline → bật mạng → dữ liệu lên server" chạy xanh.
- Xem lại quyết định khi bắt đầu giai đoạn AI.

## Ưu và nhược của từng phương án

### Expo + Supabase
- Ưu:
  - đa nền tảng;
  - build trên cloud;
  - SQL, RLS, Edge Functions;
  - hệ sinh thái JS lớn.
- Nhược:
  - phải tự làm đồng bộ offline;
  - hiệu năng camera/ML realtime kém native một chút.

### Flutter + Firebase
- Ưu:
  - Firestore offline và đồng bộ có sẵn;
  - ML Kit pose on-device dễ dùng.
- Nhược:
  - NoSQL nên thống kê phải tính ở client;
  - Cloud Functions cần gói Blaze, phải có thẻ;
  - đổi sang Dart, khác hệ với web cũ.

### Kotlin Compose + Supabase
- Ưu: trải nghiệm và hiệu năng Android tốt nhất.
- Nhược:
  - làm iOS gần như phải viết lại, hoặc chuyển sang KMP;
  - khối lượng code UI lớn hơn.
