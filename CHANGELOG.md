# Nhật ký thay đổi

Theo [Keep a Changelog](https://keepachangelog.com) và [SemVer](https://semver.org). Nhóm mục: Thêm, Thay đổi, Ngừng hỗ trợ, Gỡ bỏ, Sửa lỗi, Bảo mật.

## [Chưa phát hành]

### Thêm

- Khung app Android GymAI: Expo SDK 58, React Native 0.88, TypeScript strict, Expo Router, quản lý gói bằng pnpm; package `vn.gymai.app`.
- Điều hướng 5 tab (Home, Workout, Exercises, Progress, Profile) có icon Ionicons; màn hình giữ chỗ "Sắp có".
- Theme sáng/tối theo hệ thống, lấy từ token (tương phản đạt WCAG AA), áp dụng cả cho navigator.
- Màn hình "Không tìm thấy" cho đường dẫn sai và màn hình lỗi có nút "Thử lại" ở gốc app.
- Cổng chất lượng: ESLint (chặn import chéo giữa feature), Prettier, typecheck, Jest + RNTL với ngưỡng độ phủ 80%.
- CI `kiem-tra` trên GitHub Actions: pre-commit, gitleaks, format, lint, typecheck, test có độ phủ, expo-doctor, pnpm audit.
- Cấu hình EAS (development, preview APK, production AAB) và project `@kiv2012/gymai`.
- Lint có kiểm kiểu cho `.ts`/`.tsx`: chặn `any`, promise bị bỏ quên (kể cả test quên `await`), hàm async truyền vào chỗ chờ hàm thường, và `await` giá trị không phải promise.
- Lint chặn code sản phẩm import `src/test-utils`.
- Test hồi quy cho cấu hình lint (ranh giới import, luật kiểm kiểu) và ngưỡng độ phủ 80%.
- Danh mục 889 bài tập song ngữ Anh–Việt (`assets/data/exercises.json`), đọc offline qua `getExercises()` và `getExerciseById()`. Mỗi bài có phân loại, nhóm cơ, gợi ý set/rep/nghỉ, các bước, lỗi thường gặp, an toàn, cách thở; không kèm ảnh bên thứ ba.
- Script `pnpm data:exercises` sinh danh mục từ free-exercise-db (ghim commit, kiểm SHA-256), quy tắc và bài viết tay của FitTrack, và bản dịch đã duyệt.
