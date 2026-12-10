# Đề xuất: Bản đồ cơ (Mốc 4)

- **Trạng thái:** Đang làm (2026-12-10)
  <!-- Nháp → Đã duyệt (ngày) → Đang làm → Đã làm → Xong (xác nhận ngày) -->
- **Loại:** tính năng mới
- **Mức:** Vừa. Mốc này thêm thư viện ngoài (`react-native-body-highlighter` và `react-native-svg`), là dấu hiệu của mức Lớn. Đề nghị giữ mức Vừa vì việc chỉ đụng feature `exercises`, `react-native-svg` có trong danh sách chính thức của Expo SDK 58, và Mốc 3 đã làm theo cách tương tự. Chủ dự án duyệt mức Vừa ở Cổng 1 (2026-12-10).
- **Miền đặc tả:** `docs/dac-ta/thu-vien-bai-tap/dac-ta.md` (thêm YC-18 đến YC-22; sửa câu phạm vi trong mục "Mục đích")
- **Người đề xuất:** AI (Claude), ngày 2026-12-09
- **Liên quan:** [lo-trinh.md](../../lo-trinh.md) mốc 4 và dòng nợ kỹ thuật về ảnh; [đặc tả thư viện bài tập](../../dac-ta/thu-vien-bai-tap/dac-ta.md); [kien-truc.md](../../kien-truc.md)
- **Phụ thuộc:**
  - Mốc 3 (PR #4, đã merge `c971a5b`).
  - Nên làm trước việc nâng 5 gói Expo SDK 58 (`npx expo install --fix`, thêm plugin `expo-status-bar`) để `expo-doctor` trên CI xanh lại. Việc này đang chờ các gói đủ tuổi phát hành tối thiểu của pnpm.

## Vì sao

Người tập thường nghĩ theo vùng cơ ("hôm nay tập vai sau") hơn là theo tên nhóm. Hàng chip của Mốc 3 đã lọc được, nhưng chọn trên hình người thì nhanh và trực quan hơn, nhất là với nhóm cơ con như vai sau hay cầu vai. Trang chi tiết cũng chỉ liệt kê tên cơ bằng chữ; tô cơ lên hình giúp người mới nhìn ra ngay bài này tác động vào đâu. Bản web FitTrack có bản đồ cơ trước/sau, và `san-pham.md` đã ghi tính năng này.

## Phạm vi

**Làm:**
- **Chế độ xem "Danh sách / Bản đồ"** trên màn Bài tập:
  - công tắc hai lựa chọn nằm dưới dòng đếm;
  - ở chế độ Bản đồ: chọn mặt "Trước"/"Sau", hiện hình người (nam), vùng cơ đang lọc được tô màu, kèm dòng gợi ý "Chạm vào một vùng cơ để xem bài tập"; ô tìm và danh sách ẩn;
  - chạm một vùng cơ thì đặt nhóm cơ (và nhóm con khi vùng đó khớp đúng một nhóm con), rồi chuyển về chế độ Danh sách đã lọc.
- **Mục "Vùng cơ" ở trang chi tiết:** hình trước và sau cỡ nhỏ, chỉ để xem; cơ chính tô đậm, cơ phụ tô nhạt; đặt ngay sau mục "Cơ phụ" (hoặc "Cơ chính" nếu không có cơ phụ).
- **Logic thuần, có test,** trong `src/features/exercises/logic/bodyMap.ts`:
  - bảng vùng → bộ lọc;
  - bảng cơ → vùng;
  - hàm dựng dữ liệu tô màu cho một bài và cho bộ lọc đang chọn.
- Màu theo theme sáng/tối (`useTheme`); chuỗi giao diện thêm vào `strings.ts`.
- Thêm `react-native-body-highlighter` 3.2.0 và `react-native-svg` (cài bằng `npx expo install`, đúng bản SDK 58).

**Không làm** (để tránh làm lan):
- Hình nữ và công tắc nam/nữ. Chủ dự án chọn "chỉ hình nam" ngày 2026-12-09; lưu lựa chọn giới tính để Mốc Hồ sơ.
- Bản đồ ở màn khác: routine, thống kê, "cơ đã tập tuần này". Những màn này ở các mốc sau.
- Chọn nhiều vùng cùng lúc. Bộ lọc nhóm cơ vẫn chỉ chọn một, như YC-13.
- Tự vẽ hình người, tự làm SVG. Dùng hình của thư viện (MIT).
- Lưu chế độ xem đang chọn giữa các lần mở app.
- Bỏ hay đổi hàng chip nhóm cơ của Mốc 3. Hàng chip vẫn là cách chọn cho người dùng trình đọc màn hình.

## Yêu cầu

So với `docs/dac-ta/thu-vien-bai-tap/dac-ta.md` (đang có YC-01 đến YC-17).

### THÊM

#### [YC-18] Yêu cầu: Chế độ xem Danh sách / Bản đồ
Màn Bài tập PHẢI có công tắc hai lựa chọn "Danh sách" và "Bản đồ", mặc định là "Danh sách". Lựa chọn đang bật có `accessibilityState.selected`.

Ở chế độ Bản đồ:
- vẫn hiện tiêu đề, dòng đếm theo bộ lọc hiện tại và nút "Xoá lọc" (nếu có bộ lọc);
- hiện hai nút "Trước" và "Sau" (mặc định "Trước"), hình người tương ứng, và dòng gợi ý "Chạm vào một vùng cơ để xem bài tập";
- ẩn ô tìm, hàng chip và danh sách.

- **Kịch bản: đổi chế độ**
  - CHO đang ở danh sách đầy đủ
  - KHI chạm "Bản đồ"
  - THÌ thấy hình người mặt trước và dòng gợi ý, không thấy ô tìm; chạm "Danh sách" thì lại thấy ô tìm và "889 bài"
- **Kịch bản: đổi mặt**
  - CHO đang ở chế độ Bản đồ, mặt trước
  - KHI chạm "Sau"
  - THÌ thấy hình mặt sau và nút "Sau" được chọn

#### [YC-19] Yêu cầu: Chạm vùng cơ để lọc
Chạm một vùng cơ trên bản đồ PHẢI đặt bộ lọc nhóm cơ theo bảng dưới, giữ nguyên các bộ lọc khác (loại bài, dụng cụ, độ khó, Compound, chữ tìm), rồi chuyển về chế độ Danh sách.

| Vùng (slug của thư viện) | Mặt | Nhóm cơ | Nhóm con |
|---|---|---|---|
| `chest` | trước | Ngực | — |
| `deltoids` | trước | Vai | Vai trước |
| `deltoids` | sau | Vai | Vai sau |
| `biceps` | trước | Tay trước | — |
| `triceps` | cả hai | Tay sau | — |
| `forearm` | cả hai | Cẳng tay | — |
| `abs` | trước | Bụng | — |
| `obliques` | trước | Bụng | Cơ liên sườn |
| `trapezius` | cả hai | Lưng | Lưng giữa & cầu vai |
| `upper-back` | sau | Lưng | Xô |
| `lower-back` | sau | Lưng | Lưng dưới |
| `quadriceps` | trước | Đùi trước | — |
| `adductors` | cả hai | Đùi trước | Đùi trong |
| `hamstring` | sau | Đùi sau | — |
| `gluteal` | sau | Mông | — |
| `calves` | cả hai | Bắp chân | — |
| `tibialis` | trước | Bắp chân | — |

- Nhóm con chỉ được đặt khi nó có bài trong loại bài đang chọn (cùng quy tắc hàng nhóm con của YC-13). Không có bài thì chỉ đặt nhóm.
- Các vùng không có trong bảng (đầu, cổ, tay, bàn chân, đầu gối, cổ chân, tóc) không chạm được (`disabledParts`).
- Vùng đang ứng với bộ lọc nhóm cơ (và nhóm con nếu có) PHẢI được tô màu `primary` trên bản đồ.

- **Kịch bản: vai sau**
  - CHO chế độ Bản đồ, mặt sau, không có bộ lọc
  - KHI chạm vùng vai
  - THÌ về Danh sách, chip "Vai" và "Vai sau" được chọn, dòng đếm bằng số bài có nhóm Vai và nhóm con Vai sau
- **Kịch bản: giữ bộ lọc khác**
  - CHO đã chọn loại "Giãn cơ"
  - KHI chuyển sang Bản đồ và chạm vùng ngực
  - THÌ chip "Giãn cơ" và "Ngực" được chọn, "Ngực trên" không được chọn vì không có bài giãn cơ nào ở Ngực trên
- **Kịch bản: tô vùng đang lọc**
  - CHO đã chọn nhóm Lưng, nhóm con Lưng dưới
  - KHI mở Bản đồ, mặt sau
  - THÌ vùng `lower-back` được tô, các vùng khác không

#### [YC-20] Yêu cầu: Vùng cơ trên trang chi tiết
Trang chi tiết PHẢI có mục "Vùng cơ", gồm hình trước và hình sau cỡ nhỏ, chỉ để xem:
- vùng của cơ chính tô màu đậm, vùng của cơ phụ tô màu nhạt, theo bảng cơ → vùng ở dưới;
- một vùng vừa là cơ chính vừa là cơ phụ thì tô đậm;
- không có cơ nào ánh xạ được (ví dụ hoạt động cardio chỉ có "Hệ tim mạch") thì ẩn cả mục;
- hình ẩn với trình đọc màn hình, vì mục "Cơ chính" và "Cơ phụ" đã đọc bằng chữ.

| Cơ (`MUSCLES`) | Vùng |
|---|---|
| chest | `chest` |
| shoulders | `deltoids` |
| biceps | `biceps` |
| triceps | `triceps` |
| forearms | `forearm` |
| abdominals | `abs` |
| traps | `trapezius` |
| lats, middle back | `upper-back` |
| lower back | `lower-back` |
| quadriceps | `quadriceps` |
| adductors | `adductors` |
| hamstrings | `hamstring` |
| glutes, abductors | `gluteal` |
| calves | `calves` |
| neck | `neck` |
| cardiovascular system | (không có) |

- **Kịch bản: bench press**
  - CHO bài `Barbell_Bench_Press_-_Medium_Grip` (cơ chính ngực; cơ phụ vai, tay sau)
  - KHI mở chi tiết
  - THÌ có mục "Vùng cơ"; `chest` tô đậm; `deltoids` và `triceps` tô nhạt
- **Kịch bản: cardio**
  - CHO bài `cardio:run`
  - KHI mở chi tiết
  - THÌ không có mục "Vùng cơ"

#### [YC-21] Yêu cầu: Theme và khả năng tiếp cận
- Màu nền hình, màu tô đậm và tô nhạt PHẢI lấy từ token theme. Ở chế độ sáng và tối, vùng tô đậm phải phân biệt được với nền hình.
- Vùng chạm của "Danh sách", "Bản đồ", "Trước", "Sau" PHẢI tối thiểu 48dp (dùng `Chip` của Mốc 3).
- Hình người ở chế độ Bản đồ có nhãn đọc được: "Bản đồ cơ, mặt trước" hoặc "mặt sau". Dòng gợi ý nói thêm rằng có thể chọn nhóm cơ bằng hàng chip ở chế độ Danh sách.

#### [YC-22] Yêu cầu: Offline và bundle
Bản đồ cơ PHẢI chạy offline: hình là SVG đóng gói trong thư viện, không tải gì qua mạng. Màn hình vẫn KHÔNG ĐƯỢC nạp zod lúc chạy (test `bundle.test.ts` vẫn xanh).

### SỬA

#### [Mục đích] Câu phạm vi trong đặc tả
- **Hiện tại:** "Giao diện thư viện (Mốc 3), bản đồ cơ (Mốc 4) và bài tập do người dùng tự tạo chưa thuộc miền này."
- **Thành:** "Bài tập do người dùng tự tạo chưa thuộc miền này." (Thư viện, Mốc 3, đã vào miền qua YC-11..17; bản đồ cơ vào qua YC-18..22.)
- **Lý do:** câu cũ đã lỗi thời. Việc sửa câu này sót lại từ `/hoan-tat` của Mốc 3.

### BỎ

Không có.

## Phương án đã cân nhắc

**Vẽ bản đồ cơ:**

| Phương án | Ưu | Nhược | Chi phí |
|---|---|---|---|
| A (chọn): `react-native-body-highlighter` + `react-native-svg` | MIT; bản 3.2.0 ra 2026-04-13; có sẵn mặt trước/sau, 23 vùng, chạm vùng, tô theo mức (`intensity`), khoá vùng (`disabledParts`); `react-native-svg` có trong SDK 58 | Thêm một module native (svg), nên phải build lại APK; hình có sẵn, không đổi phong cách được nhiều | Thấp |
| B: tự vẽ SVG và tự làm vùng chạm | Chủ động phong cách, khớp với ảnh minh hoạ sau này | Tốn công vẽ và căn vùng; vẫn cần `react-native-svg` | Cao |
| C: không dùng hình, chỉ chip | Không thêm thư viện | Không đạt mục tiêu của Mốc 4 | — |

**Chọn:** A, đúng như lộ trình đã dự kiến ở dòng nợ kỹ thuật về ảnh.

**Các lựa chọn đã chốt với chủ dự án** (2026-12-09):
- vị trí: chế độ xem "Danh sách / Bản đồ";
- chạm vùng: đặt nhóm, và nhóm con khi vùng đó rõ ràng;
- phạm vi: thêm mục "Vùng cơ" ở trang chi tiết; chỉ hình nam.

## Tiêu chí chấp nhận

- [ ] KHI chuyển sang Bản đồ, đổi mặt, rồi quay về Danh sách THÌ hiển thị như kịch bản (YC-18)
- [ ] KHI chạm vùng vai ở mặt sau THÌ về Danh sách với "Vai" và "Vai sau" được chọn, và các bộ lọc khác giữ nguyên (YC-19)
- [ ] KHI mở chi tiết bench press THÌ có mục "Vùng cơ" tô đúng; với cardio thì không có mục này (YC-20)
- [ ] Màu đúng theme sáng và tối; các nút đủ 48dp (YC-21)
- [ ] `bundle.test.ts` xanh; không gọi mạng (YC-22)
- [ ] KHI cài APK preview trên Android thật THÌ chủ dự án chạm được từng vùng, và hình hiển thị rõ ở cả theme sáng lẫn tối
- [ ] Toàn bộ test xanh, độ phủ code mới ≥ 80%; build Android đạt; `expo-doctor` không báo lệch phiên bản
- [ ] Tài liệu cập nhật ở `/hoan-tat`:
  - đặc tả, thêm YC-18 đến YC-22 và sửa câu phạm vi;
  - `kien-truc.md`, thêm thư viện;
  - CHANGELOG;
  - `lo-trinh.md`, dòng nợ kỹ thuật về ảnh

## Thư viện hoặc dịch vụ mới

| Thư viện | Giấy phép | Lý do |
|---|---|---|
| `react-native-body-highlighter` 3.2.0 (dependency) | MIT, bản mới nhất 2026-04-13 | Hình người trước/sau có vùng chạm được và tô theo mức. Chỉ là JS, dựa trên `react-native-svg` |
| `react-native-svg` ~15.16.0 (dependency, theo SDK 58) | MIT, bản 15.16.0 ra 2026-10-15 | Thư viện trên cần để vẽ. Có trong `bundledNativeModules.json` của Expo SDK 58 |

## Rủi ro và cách giảm

| Rủi ro | Khả năng | Ảnh hưởng | Cách giảm |
|---|---|---|---|
| Thư viện hoặc `react-native-svg` không chạy trong Jest (ESM, thiếu mock native) | Trung bình | Test giao diện không render được | NV1 dựng thử trước, như FlashList ở Mốc 3. Test giao diện dùng mock của thư viện (mỗi vùng là một nút có `testID`); một test thật chỉ kiểm render không crash |
| Thư viện khai `react-native-svg` là dependency (`^15.9.0`) thay vì peer, nên pnpm có thể cài hai bản svg | Trung bình | Native module trùng, app crash khi build | Cài `react-native-svg` bằng `npx expo install`; kiểm `pnpm why react-native-svg` chỉ ra một bản; nếu cần thì thêm `overrides`. Ghi vào Lệch kế hoạch |
| Thư viện không hỗ trợ New Architecture hoặc RN 0.88 | Thấp | Crash trên máy thật | Thư viện chỉ là JS trên `react-native-svg` (svg hỗ trợ New Arch); xác nhận bằng APK preview ở nhiệm vụ cuối |
| Vùng chạm nhỏ (cẳng tay, cơ liên sườn) khó chạm trên màn hình nhỏ | Trung bình | Chạm nhầm vùng | Hình chiếm gần hết chiều ngang ở chế độ Bản đồ; hàng chip vẫn là cách chọn chính xác; chủ dự án thử trên máy thật |
| `pnpm` chặn cài gói quá mới (tuổi phát hành tối thiểu) | Thấp | Không cài được | Cả hai gói đã ra từ 2026-10 trở về trước |

## Câu hỏi còn mở

- Không còn câu hỏi chặn Cổng 1.
- Cần chủ dự án xác nhận mức Vừa (xem dòng "Mức").
