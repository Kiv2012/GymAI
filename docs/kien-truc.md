# Kiến trúc: GymAI

> Bản đồ hệ thống. Hiện **chưa có code**: đây là kiến trúc dự kiến theo [ADR 0002](quyet-dinh/0002-chon-stack.md). `/hoan-tat` sẽ cập nhật file này khi code thật được dựng.
> Lý do cho từng lựa chọn nằm trong [quyet-dinh/](quyet-dinh/).

## Tổng quan

App Android viết bằng Expo, theo hướng **offline-first**:
- màn hình đọc và ghi vào SQLite trên máy;
- một lớp đồng bộ đẩy thay đổi lên Supabase khi có mạng và kéo thay đổi về;
- thư viện bài tập là dữ liệu tĩnh đóng gói sẵn trong app;
- AI (giai đoạn 2) chạy qua Supabase Edge Functions.

```
[App Expo]
  ├─ UI (Expo Router) ──→ [Store local: SQLite + Drizzle] ←── [Thư viện bài tập tĩnh (JSON)]
  │                            │  outbox / pull
  │                            ▼
  │                      [Lớp đồng bộ] ──HTTPS──→ [Supabase]
  │                                                 ├─ Auth (email, Google)
  │                                                 ├─ Postgres (RLS theo user_id)
  │                                                 ├─ Storage (ảnh tiến độ, private)
  │                                                 └─ Edge Functions ──→ [AI API] (giai đoạn 2)
  └─ Thông báo local (nhắc lịch, đồng hồ nghỉ)
```

## Stack (dự kiến)

| Lớp | Công nghệ | Phiên bản | ADR |
|---|---|---|---|
| App | Expo SDK + React Native + TypeScript strict, Expo Router | bản ổn định mới nhất lúc dựng khung | 0002 |
| State | TanStack Query (dữ liệu), Zustand (UI), React Hook Form + Zod | | 0002 |
| Lưu trữ local | expo-sqlite + Drizzle ORM; expo-secure-store cho token | | 0002 |
| Backend | Supabase: Auth, Postgres, Storage, Edge Functions (Deno) | | 0002 |
| Đồng bộ | Outbox + pull theo `updated_at` (hoặc PowerSync) | | _ADR riêng ở mốc đồng bộ_ |
| i18n | i18next (vi, en) | | |
| Test | Jest + React Native Testing Library; Maestro (E2E) | | |
| Build và phát hành | EAS Build, EAS Submit → Google Play | | |
| Theo dõi lỗi | Sentry (`@sentry/react-native`) | | |

## Cấu trúc thư mục (dự kiến, theo `docs/quy-trinh/tieu-chuan/react-native.md`)

```
app/                     # Expo Router: chỉ chứa route, mỏng
  (auth)/  (tabs)/{index,workout,exercises,progress,profile}.tsx
  exercise/[id].tsx  workout/session.tsx
src/
  features/{auth,exercises,routines,workout,progress,profile}/
  db/                    # schema Drizzle, migration, repository
  sync/                  # outbox, pull, giải quyết xung đột
  lib/                   # supabase client, logger, i18n
  components/ui/  theme/
assets/data/exercises.json   # thư viện bài tập tĩnh
supabase/{migrations,functions}/
scripts/                 # script nhập dữ liệu từ bản web cũ
```

## Các module chính

| Module | Trách nhiệm | Thư mục | Phụ thuộc vào |
|---|---|---|---|
| exercises | Danh sách, lọc, bản đồ cơ, chi tiết bài | `src/features/exercises` | dữ liệu tĩnh |
| routines | Routine, routine mẫu, kế hoạch tuần | `src/features/routines` | db, exercises (qua id) |
| workout | Phiên tập, ghi set, đồng hồ nghỉ, nhắc lịch | `src/features/workout` | db, notifications |
| progress | Số đo, 1RM, thống kê, lịch, ảnh tiến độ | `src/features/progress` | db, Storage |
| profile | Hồ sơ, mục tiêu, tùy chọn, xuất và xóa dữ liệu | `src/features/profile` | db, auth |
| auth | Đăng ký, đăng nhập, phiên | `src/features/auth` | Supabase Auth |
| sync | Đồng bộ hai chiều local ↔ Supabase | `src/sync` | db, Supabase |

## Luồng dữ liệu chính

1. **Ghi set khi offline:**
   - UI ghi vào SQLite, đồng thời thêm một bản ghi vào bảng `outbox`;
   - khi có mạng, lớp sync đẩy outbox lên Supabase rồi kéo các thay đổi mới hơn mốc `last_pulled_at` về.
2. **Đăng nhập:** Supabase Auth trả về phiên. Token lưu trong secure-store. Sau đó đồng bộ lần đầu kéo toàn bộ dữ liệu của user về máy.
3. **Ảnh tiến độ:** ảnh tải lên bucket private theo đường dẫn `user_id/...`. Khi xem thì đọc qua signed URL.

## Dữ liệu

- **Tĩnh, chỉ đọc:**
  - `Exercise` và `Muscle`, lấy từ `/data/exercises.json` của bản web cũ;
  - ảnh bài tập lấy từ free-exercise-db và được cache trên máy.
- **Của người dùng** (Postgres + SQLite):
  - `profile`, `routine`, `routine_exercise`, `weekly_plan`, `workout`, `workout_set`, `measurement`, `progress_photo`;
  - bảng nào cũng có `id` (UUID tạo ở client), `user_id`, `updated_at`, `deleted_at` (xóa mềm để đồng bộ).
- Migration của Postgres nằm ở `supabase/migrations/`, của SQLite ở `src/db/migrations/`.

## Tích hợp bên ngoài

| Dịch vụ | Dùng để | Cấu hình (biến môi trường) |
|---|---|---|
| Supabase | Auth, DB, Storage, Functions | `EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_ANON_KEY` |
| free-exercise-db (GitHub raw) | Ảnh bài tập | — |
| Sentry | Theo dõi crash | `SENTRY_DSN`, `SENTRY_AUTH_TOKEN` (chỉ dùng trên CI) |
| AI API (giai đoạn 2) | Đánh giá form, ước tính calo | Chỉ đặt trong secrets của Edge Functions |

## Triển khai

- Môi trường:
  - dev: Supabase local qua CLI, hoặc một project dev riêng;
  - production: một project Supabase riêng.
- Cách triển khai:
  - app: EAS Build ra AAB, EAS Submit lên Google Play theo các track internal → closed → production;
  - backend: `supabase db push` và `supabase functions deploy`.
- Theo dõi: Sentry, Android vitals, log của Supabase.

## Chỗ dễ hiểu nhầm

- Bản web cũ không có server và lưu dữ liệu trong IndexedDB `fittrack`. App mới là online + offline-first, **không** chuyển nguyên mô hình cũ sang.
- Khóa anon của Supabase được phép nằm trong app; dữ liệu được bảo vệ bằng RLS. Khóa `service_role` tuyệt đối không được đưa vào app.
