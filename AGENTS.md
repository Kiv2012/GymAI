# AGENTS.md: icproject
<!-- quy-trinh-chuan v1.2.4 (2026-12-07), tác giả Triệu Tấn Kiệt -->

Luật chung cho mọi AI và mọi người làm việc trong repo này. Trao đổi và viết tài liệu bằng tiếng Việt; thuật ngữ, tên biến và lệnh giữ tiếng Anh.

## 1. Dự án
- Mục tiêu: GymAI là app Android (iOS sau) hỗ trợ tập gym: thư viện bài tập, routine và lịch tuần, ghi buổi tập offline, theo dõi tiến độ; có tài khoản và đồng bộ. Viết lại từ bản web FitTrack. Giai đoạn 2 thêm AI. Chi tiết: `docs/san-pham.md`.
- Người dùng: người tập gym, từ người mới tập đến người tập đều đặn.
- Stack: Expo (React Native) + TypeScript strict, Expo Router, SQLite/Drizzle (offline-first), Supabase (Auth, Postgres + RLS, Storage, Edge Functions). Xem ADR 0002.
- Tiêu chuẩn: `docs/quy-trinh/tieu-chuan/chung.md` + `react-native.md` + `api.md` + `co-so-du-lieu.md`

## 2. Lệnh
| Việc | Lệnh |
|---|---|
| Cài đặt | `npm ci` _(dự kiến; xác nhận ở Mốc 1)_ |
| Chạy dev | `npx expo start` |
| Build | `npx eas build -p android --profile preview` |
| Lint, format | `npm run lint` · `npm run format:check` |
| Typecheck | `npm run typecheck` |
| Test, độ phủ | `npm test -- --coverage` (Jest `coverageThreshold` 80%) |

Lệnh test phải tự báo lỗi khi độ phủ dưới 80%. Monorepo: mỗi app có `AGENTS.md` riêng ghi lệnh của app đó.

## 3. Tài liệu
Mỗi thông tin chỉ có một file chủ. Thư mục chưa có thì tạo khi cần.
`docs/cau-hinh.yaml` cấu hình máy đọc được · `docs/san-pham.md` sản phẩm và thuật ngữ · `docs/kien-truc.md` kiến trúc · `docs/lo-trinh.md` đang làm và sắp làm · `docs/dac-ta/` hệ thống hiện tại · `docs/thay-doi/` thay đổi đang làm · `docs/quyet-dinh/` ADR · `docs/bai-hoc/` bài học · `docs/ban-giao/` bàn giao phiên · `docs/quy-trinh/` quy trình, `tieu-chuan/` và `mau/` (lấy từ bộ chuẩn, không sửa tay)

## 4. Nguyên tắc bất biến
1. Chưa rõ thì hỏi, mỗi lần một câu, kèm phương án bạn khuyến nghị.
2. Việc cỡ Vừa hoặc Lớn: không viết code trước khi qua **Cổng 1**, tức là chủ dự án đã duyệt đề xuất.
3. Commit hoặc merge vào `main`, push, xóa dữ liệu, hay chạy lệnh khó đảo ngược thì phải qua **Cổng 2**, tức là chủ dự án đã đồng ý. Trên nhánh tính năng thì được commit và merge `main` vào để cập nhật.
4. Chỉ báo "xong" sau khi đã chạy lại lệnh kiểm tra trong phiên này và dán kết quả.
5. Sửa lỗi thì viết test tái hiện lỗi trước. Không sửa test cho khớp với code sai.
6. Chỉ làm trong phạm vi được giao. Thấy vấn đề khác thì ghi lại và báo.
7. Theo mẫu đã có trong repo. Thêm thư viện mới phải hỏi trước.
8. Không mở `.env`, `*.pem`, `*.key`. Không đưa bí mật (key, mật khẩu, token, dữ liệu cá nhân) vào code, log, commit hay prompt. Cấu hình qua biến môi trường.
9. Quyết định khó đảo ngược (stack, cơ sở dữ liệu, kiến trúc, dịch vụ bên thứ ba) phải ghi ADR.
10. AI chỉ đánh dấu "đã làm". Chỉ chủ dự án mới đánh dấu "xong".

## 5. Phân loại và luồng
Trước khi làm, ghi một dòng: `Phân loại: <mức>, vì <lý do>`. Dấu hiệu rơi vào nhiều mức thì lấy mức cao nhất.

| Mức | Dấu hiệu | Luồng |
|---|---|---|
| Nhỏ xíu | 1 file, vài dòng, đã rõ phải làm gì | sửa → kiểm tra → xin commit |
| Nhỏ | 1 file hoặc 1 hàm, đọc code là hiểu | nêu kế hoạch ngắn trong chat → làm → `/kiem-tra` → xin commit |
| Vừa | 2–5 file, có lựa chọn thiết kế, hoặc đụng bảo mật, API công khai, cơ sở dữ liệu | `/de-xuat` → Cổng 1 → `/thuc-hien` → `/kiem-tra` + `/danh-gia` → `/hoan-tat` (Cổng 2) |
| Lớn | nhiều module, thư viện ngoài mới, nhiều câu hỏi còn mở | như Vừa, thêm `thiet-ke.md` và ADR, rồi tách thành nhiều thay đổi cỡ Vừa |

Trạng thái một thay đổi (dùng chung cho `de-xuat.md` và `docs/lo-trinh.md`): Nháp → Đã duyệt → Đang làm → Đã làm → Xong.

**Nhắc lệnh đúng lúc.** Khi gặp một trong các tình huống dưới đây mà người dùng chưa dùng lệnh tương ứng, hãy kết thúc câu trả lời bằng một dòng `Gợi ý: /<lệnh>, vì <lý do>`.

| Tình huống | Gợi ý |
|---|---|
| AGENTS.md §1–2 còn "chưa điền" | `/khoi-tao` |
| Đầu phiên mà có `docs/ban-giao/` hoặc thay đổi đang dở | `/tiep-tuc` |
| Yêu cầu cỡ Vừa hoặc Lớn mà chưa có đề xuất | `/de-xuat` |
| Đề xuất vừa được duyệt | `/thuc-hien`, nên mở phiên mới |
| Có lỗi, test hỏng, exception | `/sua-loi` |
| Code xong, sắp báo xong hoặc sắp commit | `/kiem-tra` |
| Kiểm tra cho kết quả SẴN SÀNG | `/danh-gia`, nên chạy ở phiên mới hoặc bằng AI khác |
| Review đạt | `/hoan-tat` |
| Mục "Chưa phát hành" của CHANGELOG đã đủ cho một bản | `/phat-hanh` |
| Phiên đã dài, vừa sửa sai 2 lần, hoặc người dùng muốn nghỉ | `/ban-giao` |

Quy tắc khi nhắc:
- Với cùng một tình huống, chỉ nhắc một lần.
- Nếu người dùng chọn làm khác thì làm theo người dùng.
- Không tự chạy `/khoi-tao`, `/hoan-tat` hay `/phat-hanh`. Ba lệnh này chỉ người dùng gọi được, nên AI có thể không thấy chúng trong danh sách skill. Đó không phải là lỗi cài đặt.

Trong Codex, gọi lệnh bằng `$ten-lenh`. Nếu công cụ không có lệnh tắt, hoặc người dùng gõ tên lệnh như chữ thường, hãy đọc `.agents/skills/<ten>/SKILL.md` (hoặc `.claude/skills/<ten>/SKILL.md`) và làm theo.

## 6. Quy ước
- **Git:**
  - `main` lúc nào cũng chạy được. Làm việc trên nhánh ngắn ngày `feat|fix|refactor|docs|chore/<ten>`.
  - Commit theo dạng `<loại>(<phạm vi>): <mô tả tiếng Việt>` (Conventional Commits). Thêm `!` khi phá vỡ tương thích.
  - Mỗi commit một ý. PR dưới khoảng 400 dòng. Không trộn tái cấu trúc với tính năng.
- **Test:** TDD cho logic nghiệp vụ. Code mới có độ phủ từ 80%. Mỗi lỗi đã sửa có test hồi quy. Đặt tên test theo hành vi.
- **Bảo mật, kiểm trước mỗi commit:**
  - Không có bí mật trong code; `.env` nằm trong `.gitignore`; dùng biến môi trường thì có `.env.example`.
  - Kiểm tra đầu vào ở biên hệ thống. Truy vấn dùng tham số.
  - Kiểm tra quyền ở mọi endpoint.
  - Lỗi và log không lộ dữ liệu nhạy cảm.
  - Thư viện mới phải còn được bảo trì.
  - Chi tiết: `docs/quy-trinh/05-bao-mat.md`.

## 7. Hoàn thành khi
- Build, lint, typecheck và test đều xanh khi chạy lại, có bằng chứng.
- Hành vi mới có test.
- Đã qua mục kiểm tra bảo mật.
- Tài liệu liên quan đã cập nhật: đặc tả, kiến trúc, CHANGELOG, ADR.
- Chủ dự án đã xác nhận.

## 8. Khi bế tắc
- Sửa sai 2 lần ở cùng một chỗ: dừng lại, tóm tắt những gì đã thử, rồi đề nghị mở phiên mới.
- Sửa lỗi 3 lần không xong: nghi ngờ thiết kế và báo chủ dự án.
- Sắp đầy ngữ cảnh, hoặc sắp đổi máy hay đổi AI: chạy `/ban-giao`.

## 9. Riêng dự án này
<!-- Chỉ ghi điều AI không tự đọc ra được từ code. Mỗi dòng phải trả lời được: "Xóa dòng này thì AI có làm sai không?" -->
- Chưa có code: các lệnh ở §2 là dự kiến. Mốc 1 "Khung dự án" phải chạy thử từng lệnh rồi sửa §2, `docs/cau-hinh.yaml` và bỏ comment bước "Kiểm tra dự án" trong `.github/workflows/kiem-tra.yml`.
- Offline-first: màn hình chỉ đọc và ghi SQLite local, không gọi Supabase trực tiếp. Đồng bộ chỉ đi qua `src/sync`.
- Không bao giờ đưa khóa `service_role` hay API key của AI vào app. Những khóa này chỉ nằm trong secrets của Edge Functions.
- Bản web cũ (fit-track-seven-theta.vercel.app) chỉ dùng làm nguồn dữ liệu và tham chiếu UI; mã nguồn của nó đã mất.
