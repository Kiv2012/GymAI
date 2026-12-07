# Sản phẩm: GymAI

> Tài liệu yêu cầu sản phẩm (PRD) bản gọn. Chỉ viết về **vấn đề và mục tiêu**, không viết về cách làm kỹ thuật.
> Nguồn gốc: viết lại bản web FitTrack (https://fit-track-seven-theta.vercel.app, mã nguồn đã mất) thành app Android, chuyển sang mô hình online.

## Vấn đề

Người tập gym cần một nơi để chọn bài tập, lên lịch tập trong tuần, ghi lại từng set ngay tại phòng tập và theo dõi tiến bộ (cân nặng, số đo, sức mạnh).

Bản web FitTrack đã làm được những việc này nhưng còn ba hạn chế:
- dữ liệu chỉ nằm trong trình duyệt của một máy, xóa trình duyệt là mất;
- không có app trên store;
- không mở rộng được sang AI hỗ trợ tập luyện vì không có server.

## Người dùng

| Nhóm | Mô tả | Họ cần gì nhất |
|---|---|---|
| Người mới tập | Chưa biết tập bài gì, tập thế nào | Routine mẫu, hướng dẫn từng bài có ảnh, gợi ý set/rep theo mục tiêu |
| Người tập đều đặn | Tập 3–6 buổi/tuần, có kế hoạch | Ghi set nhanh tại phòng tập kể cả khi mất mạng, đồng hồ nghỉ, xem 1RM và khối lượng tăng dần |
| Người theo dõi vóc dáng | Giảm mỡ, tăng cơ | Biểu đồ cân nặng, số đo, ảnh tiến độ riêng tư |

## Giả thuyết

Nếu đưa FitTrack thành app Android có tài khoản và đồng bộ, ghi buổi tập được cả khi offline, thì người tập sẽ dùng app thay cho sổ tay hoặc bản web. Đo bằng số người dùng hoạt động mỗi tuần và tỷ lệ còn tập sau 30 ngày trên Google Play.

## Chỉ số thành công

| Chỉ số | Hiện tại | Mục tiêu | Đo bằng gì |
|---|---|---|---|
| App có mặt trên Google Play (production) | Chưa có | Phát hành | Google Play Console |
| Người dùng hoạt động hằng tuần (WAU) | 0 | _[CẦN XÁC NHẬN]_ | Số user có ≥ 1 buổi tập trong 7 ngày (Supabase) |
| Giữ chân sau 30 ngày | 0 | _[CẦN XÁC NHẬN]_ ví dụ ≥ 20% | Play Console / truy vấn Supabase |
| Tỷ lệ phiên không crash | — | ≥ 99,5% | Sentry / Android vitals |
| Ghi một set | — | ≤ 3 lần chạm, chạy được khi offline | Kiểm thử E2E |

## Tính năng cốt lõi (MVP: toàn bộ năng lực của bản web, thêm tài khoản và đồng bộ)

1. **Thư viện bài tập:**
   - 739 bài, tìm kiếm, lọc theo nhóm cơ, dụng cụ, độ khó, loại (Strength/Cardio/Mobility), compound;
   - bản đồ cơ thể trước/sau để chọn nhóm cơ;
   - trang chi tiết có ảnh, cơ chính và cơ phụ, các bước thực hiện, cách thở, lỗi thường gặp, an toàn, bài tương tự.
2. **Routine và lịch tuần:**
   - routine mẫu (Push/Pull/Leg/Upper Power/Full Body/Zone 2 Cardio);
   - tạo và sửa routine;
   - kế hoạch 7 ngày: đổi ngày, dời, nhân bản, ngày nghỉ.
3. **Ghi buổi tập:**
   - bắt đầu buổi tập từ routine, ghi set, rep, kg hoặc thời gian và quãng đường cho cardio;
   - đồng hồ nghỉ có âm thanh và rung;
   - nhắc lịch tập;
   - chạy khi offline, đồng bộ khi có mạng.
4. **Tiến độ:**
   - cân nặng, % mỡ, khối cơ, BMI, số đo vòng;
   - 1RM ước tính;
   - thống kê buổi tập, khối lượng, cardio, mục tiêu số buổi/tuần, lịch hoạt động;
   - ảnh tiến độ riêng tư.
5. **Hồ sơ và tài khoản:**
   - đăng ký và đăng nhập bằng email hoặc Google;
   - hồ sơ (tuổi, giới tính, chiều cao, cân nặng), mục tiêu và kinh nghiệm, từ đó gợi ý set/rep/nghỉ;
   - đơn vị kg/lb, km/mi, cm/in;
   - tiếng Việt và tiếng Anh, giao diện sáng/tối/tự động;
   - xuất dữ liệu, xóa tài khoản và dữ liệu.

## Ngoài phạm vi (MVP)

- iOS: làm sau khi Android ổn định.
- AI đánh giá form tập qua camera, AI ước tính calo món ăn từ ảnh: giai đoạn 2. Kiến trúc phải chừa sẵn chỗ.
- Mạng xã hội, chia sẻ, bảng xếp hạng, huấn luyện viên.
- Thanh toán và gói trả phí.
- Đồng bộ với Health Connect và đồng hồ thông minh.
- Ứng dụng web mới: bản web cũ giữ nguyên.
- Nhập file backup từ bản web cũ: app bắt đầu với dữ liệu trống.

## Ràng buộc

- Thời hạn: _[CẦN XÁC NHẬN]_.
- Ngân sách: gói miễn phí cho backend giai đoạn đầu. Phí Google Play Developer 25 USD, trả một lần.
- Nền tảng: Android trước, cài từ Google Play.
- Đội ngũ: một người làm cùng AI.
- Pháp lý và dữ liệu:
  - số đo cơ thể và ảnh tiến độ là dữ liệu cá nhân nhạy cảm, nên ảnh phải để riêng tư;
  - cần chính sách quyền riêng tư;
  - Google Play bắt buộc có chức năng xóa tài khoản;
  - tuân thủ Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân.
- Dữ liệu bài tập lấy từ free-exercise-db (giấy phép Unlicense, public domain). Phần nội dung hướng dẫn riêng của FitTrack là của chủ dự án.

## Thuật ngữ

| Thuật ngữ | Tên trong code | Nghĩa | Không nhầm với |
|---|---|---|---|
| Bài tập | `Exercise` | Một động tác trong thư viện, ví dụ Barbell Bench Press | Buổi tập |
| Nhóm cơ | `Muscle` | Chest, Back, Quadriceps…; mỗi bài có cơ chính và cơ phụ | |
| Routine | `Routine` | Mẫu buổi tập: danh sách bài tập kèm số set, rep và thời gian nghỉ mặc định | Buổi tập đã diễn ra |
| Kế hoạch tuần | `WeeklyPlan` | Gán routine hoặc ngày nghỉ cho 7 ngày trong tuần | |
| Buổi tập | `Workout` (phiên: `WorkoutSession`) | Một lần tập thực tế, có giờ bắt đầu và kết thúc | Routine |
| Set | `WorkoutSet` | Một lượt của một bài: rep, kg, hoặc thời gian và quãng đường | |
| 1RM | `oneRepMax` | Mức tạ tối đa nâng được 1 lần, ước tính từ set đã ghi | |
| Khối lượng | `volume` | Tổng kg × rep | |
| Số đo | `Measurement` | Cân nặng, % mỡ, khối cơ, vòng ngực/eo… tại một thời điểm | |
| Mục tiêu | `FitnessGoal` | Fat Loss, Muscle Gain, Recomposition, Strength, General Fitness, Endurance | Mục tiêu số buổi/tuần (`weeklyGoal`) |

## Quyết định đã chốt (2026-12-07)

- Tên app trên Google Play: **GymAI**.
- Đăng nhập: email + Google.
- Không nhập dữ liệu từ bản web cũ.

## Câu hỏi còn mở

- Thời hạn phát hành.
- Mục tiêu số cho WAU và tỷ lệ giữ chân 30 ngày.
