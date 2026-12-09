# Kiến trúc: GymAI

> Bản đồ hệ thống. Mốc 1 (2026-12-08) đã dựng khung app; phần chưa làm được đánh dấu _(dự kiến)_. Theo [ADR 0002](quyet-dinh/0002-chon-stack.md).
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

## Stack

| Lớp | Công nghệ | Phiên bản | ADR |
|---|---|---|---|
| App | Expo SDK + React Native (New Architecture, Hermes, React Compiler) + TypeScript strict, Expo Router (`expo-router/js-tabs`) | Expo ~58.1, RN 0.88.1, expo-router ~58.0, TS ~6.0 | 0002 |
| Icon | `@expo/vector-icons` (Ionicons) | ^15.1 | |
| State | TanStack Query (dữ liệu), Zustand (UI), React Hook Form + Zod | _(dự kiến)_ | 0002 |
| Lưu trữ local | expo-sqlite + Drizzle ORM; expo-secure-store cho token | _(dự kiến)_ | 0002 |
| Backend | Supabase: Auth, Postgres, Storage, Edge Functions (Deno) | _(dự kiến)_ | 0002 |
| Đồng bộ | Outbox + pull theo `updated_at` (hoặc PowerSync) | | _ADR riêng ở mốc đồng bộ_ |
| i18n | i18next (vi, en) | _(dự kiến)_ | |
| Test | Jest (`jest-expo`) + React Native Testing Library; Maestro (E2E, dự kiến) | Jest ~30.5, RNTL ^14.1 | |
| Build và phát hành | pnpm 12 (corepack), Node 26 (`.nvmrc`); EAS Build (project `@kiv2012/gymai`, keystore trên server Expo); EAS Submit → Google Play _(dự kiến)_ | eas-cli ≥ 28.2 | |
| Theo dõi lỗi | Sentry (`@sentry/react-native`) | _(dự kiến)_ | |

## Cấu trúc thư mục (theo `docs/quy-trinh/tieu-chuan/react-native.md`)

```
app/                     # Expo Router: chỉ re-export screen, mỏng
  _layout.tsx            # ThemeProvider (theme navigator từ token), ErrorBoundary gốc
  +not-found.tsx
  (tabs)/_layout.tsx     # 5 tab, icon Ionicons
  (tabs)/{index,workout,exercises,progress,profile}.tsx
  exercise/[id].tsx      # chi tiết bài tập (Stack gốc, ngoài tab)
__tests__/app/           # test route (không đặt trong app/)
src/
  features/exercises/    # thư viện bài tập (Mốc 3):
    logic/               #   hàm thuần: chuẩn hoá chữ, chỉ mục tìm kiếm, lọc, nhóm con, bài tương tự
    components/          #   ChipRow, SearchBar, ExerciseRow, FilterSheet (Modal), detail/*
    screens/             #   ExercisesScreen (FlashList), ExerciseDetailScreen
    strings.ts           #   chuỗi giao diện tiếng Việt, gom một chỗ
  features/{home,workout,progress,profile}/screens/   # đang là màn hình giữ chỗ
  features/auth/  db/  sync/                                     # thư mục giữ chỗ (.gitkeep)
  lib/exercise-catalog/  # schema Zod, nhãn en/vi, API getExercises/getExerciseById (đọc JSON tĩnh)
  components/ui/         # Screen, ThemedText, Button, MessageScreen, ComingSoon, ErrorFallback
  theme/                 # tokens sáng/tối, useTheme, navigationTheme
  test-utils/            # helper test (không tính độ phủ)
assets/images/           # icon, splash (mặc định của template)
assets/data/exercises.json   # danh mục 889 bài song ngữ, file sinh ra (có commit)
scripts/exercise-data/   # script Node sinh danh mục: tải nguồn ghim, quy tắc FitTrack, bản dịch (ban-dich/)
eas.json  app.config.ts  eslint.config.js  jest.config.js
```

Dự kiến thêm: `supabase/{migrations,functions}/`, route `workout/session`.

Thư viện bài tập đọc danh mục tĩnh qua `getExercises()`: chỉ mục tìm kiếm (chữ không dấu của từng bài) dựng một lần khi nạp màn hình, lọc là hàm thuần chạy mỗi lần render (React Compiler ghi nhớ). Danh sách dùng `@shopify/flash-list`. Màn hình không gọi mạng và không nạp zod lúc chạy (chỉ `import type` từ `schema.ts`; khoá liệt kê lấy từ `labels.ts`).

## Các module chính

| Module | Trách nhiệm | Thư mục | Phụ thuộc vào |
|---|---|---|---|
| exercises | Danh sách, tìm không dấu, lọc, chi tiết bài, bài tương tự (bản đồ cơ: Mốc 4) | `src/features/exercises` | `src/lib/exercise-catalog`, `@shopify/flash-list` |
| exercise-catalog | Kiểu `Exercise`, nhãn en/vi, đọc danh mục tĩnh (không gọi mạng, không nạp zod lúc chạy) | `src/lib/exercise-catalog` | `assets/data/exercises.json` |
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
  - danh mục `Exercise` (889 bài, song ngữ en/vi) trong `assets/data/exercises.json`;
  - file này sinh bằng `pnpm data:exercises` từ JSON của free-exercise-db (ghim commit, kiểm SHA-256), quy tắc và bài viết tay của FitTrack, cùng bản dịch trong `scripts/exercise-data/ban-dich/`;
  - không có ảnh bài tập: trường `illustration` để trống, chờ ảnh tự vẽ hoặc đặt vẽ.
- **Của người dùng** (Postgres + SQLite):
  - `profile`, `routine`, `routine_exercise`, `weekly_plan`, `workout`, `workout_set`, `measurement`, `progress_photo`;
  - bảng nào cũng có `id` (UUID tạo ở client), `user_id`, `updated_at`, `deleted_at` (xóa mềm để đồng bộ).
- Migration của Postgres nằm ở `supabase/migrations/`, của SQLite ở `src/db/migrations/`.

## Tích hợp bên ngoài

| Dịch vụ | Dùng để | Cấu hình (biến môi trường) |
|---|---|---|
| Supabase | Auth, DB, Storage, Functions | `EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_ANON_KEY` |
| free-exercise-db (GitHub raw) | Dữ liệu thô bài tập, chỉ lúc chạy `pnpm data:exercises` trên máy dev (app không gọi) | — |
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

- Test route nằm ở `__tests__/app/` vì Expo Router coi mọi `.tsx` trong `app/` là route.
- `jest.setup.ts` mock `react-native/Libraries/Utilities/useColorScheme` (đường dẫn nội bộ RN): kiểm lại khi nâng React Native.
- Bản web cũ không có server và lưu dữ liệu trong IndexedDB `fittrack`. App mới là online + offline-first, **không** chuyển nguyên mô hình cũ sang.
- Khóa anon của Supabase được phép nằm trong app; dữ liệu được bảo vệ bằng RLS. Khóa `service_role` tuyệt đối không được đưa vào app.
