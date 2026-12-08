# Báo cáo: Thư viện bài tập (Mốc 3)

> `/kiem-tra` ghi vào mục "Kiểm tra", `/danh-gia` ghi vào mục "Đánh giá". Lần chạy mới nằm trên cùng.

## Kiểm tra

```
BÁO CÁO KIỂM TRA: 2026-12-08 23:14, nhánh feat/thu-vien-bai-tap, commit 2989f0d
Build      : ĐẠT  (npx expo export --platform android, bundle 4,4 MB)
Typecheck  : ĐẠT  (0 lỗi)
Lint       : ĐẠT  (0 lỗi, 0 cảnh báo)
Test       : ĐẠT  (302/302; độ phủ 99,47% lệnh, 94,56% nhánh)
Bảo mật    : ĐẠT  (0 mẫu bí mật trên diff; pnpm audit --audit-level high: không có lỗi)
Sót debug  : ĐẠT  (0 chỗ)
Diff       : 34 file, +2278/-9, trong phạm vi: có
KẾT LUẬN   : SẴN SÀNG
Cần xử lý  : (không có)
```

```
BÁO CÁO KIỂM TRA: 2026-12-08 23:10, nhánh feat/thu-vien-bai-tap, commit 82a9f4b
Build      : ĐẠT  (npx expo export --platform android: 3 trong 4 lần chạy qua, bundle 4,4 MB.
             Lần đầu, dù có --clear, vẫn lỗi chập chờn "Unable to resolve c:\C:\icproject\app\(tabs)\_layout.tsx":
             Metro trên Windows lẫn c: với C:. Hai lần chạy lại ngay sau đó, code không đổi, đều qua.
             Lỗi không do code của nhánh; CI chạy Linux. Đã ghi vào nợ kỹ thuật)
Typecheck  : ĐẠT  (0 lỗi)
Lint       : ĐẠT  (0 lỗi, 0 cảnh báo); format:check ĐẠT
Test       : ĐẠT  (302/302; độ phủ 99,47% lệnh, 94,56% nhánh)
Bảo mật    : ĐẠT  (0 mẫu bí mật trên diff main...HEAD; pnpm audit --audit-level high: không có lỗi)
Sót debug  : ĐẠT  (0 chỗ)
Diff       : 34 file, +2275/-9, trong phạm vi: có; không có file nhị phân
KẾT LUẬN   : SẴN SÀNG
Cần xử lý  : (không có)
```

```
BÁO CÁO KIỂM TRA: 2026-12-08 22:49, nhánh feat/thu-vien-bai-tap, commit cb7aab2
Build      : ĐẠT  (npx expo export --platform android --clear: bundle Hermes 4,4 MB, 1242 module.
             Lần đầu chạy không có --clear thì lỗi, vì cache Metro cũ ghép sai đường dẫn "c:\C:\icproject...".
             Code không đổi; bundle sau khi xoá cache trùng hash với lần build ở NV10)
Typecheck  : ĐẠT  (pnpm typecheck, 0 lỗi)
Lint       : ĐẠT  (pnpm lint, 0 lỗi, 0 cảnh báo); format:check ĐẠT
Test       : ĐẠT  (pnpm test:coverage: 295/295, 35 bộ; độ phủ 99,47% lệnh, 94,71% nhánh;
             src/features/exercises: logic 100%, screens 100%, components 97,56%, detail 92,3% lệnh)
Bảo mật    : ĐẠT  (0 vấn đề: quét mẫu khoá và bí mật trên diff main...HEAD, không file .env/.pem/.key nào bị git theo dõi;
             không có gitleaks. pnpm audit --audit-level high: không có lỗi high hay critical; có 5 lỗi moderate
             ở glob và minimatch, qua expo-cli và jest, là công cụ dev, đã có từ main. Lockfile của nhánh chỉ thêm
             @shopify/flash-list, không kéo theo dependency con nào)
Sót debug  : ĐẠT  (0 chỗ: grep console.log/debug/debugger trên diff; quet-nhanh.sh: bao_mat=0 sot_debug=0)
Diff       : 34 file, +2149/-9, trong phạm vi: có (src/features/exercises, app/exercise/[id].tsx, test route,
             jest.config.js + package.json + lockfile cho FlashList theo NV1, tài liệu thay đổi); không có file nhị phân
KẾT LUẬN   : SẴN SÀNG
Cần xử lý  : (không có mục chặn)
Ghi chú    : 1. NV10 chưa tick: còn build APK preview qua EAS và thử trên máy thật (chủ dự án làm).
             2. Bundle Android tăng từ 2,53 MB lên 4,36 MB, chủ yếu do exercises.json (xem Lệch kế hoạch, mục 8).
             3. Script quet-nhanh chỉ quét thay đổi chưa commit (file_quet=0), nên đã quét thủ công trên diff của nhánh.
```

## Đánh giá

ĐÁNH GIÁ: 2026-12-08 23:12, commit 82a9f4b (chỉ phần sửa theo review), người review: subagent danh-gia (Claude, chỉ đọc)

**Kết luận:** ĐẠT (0 NGHIÊM TRỌNG, 0 CAO)

```
[TRUNG BÌNH] ChipRow.tsx:13-14, ExercisesScreen.tsx (toggles, countRow), FilterSheet.tsx (wrap): hitSlop có thể không có tác dụng ngoài ChipRow
  Tình huống gây lỗi: view cha của "Bộ lọc", "Compound", "Xoá lọc" và chip trong bảng lọc không có padding,
    nên trên Android vùng chạm chỉ còn 40dp
  Đề xuất: chip tự cao 48dp và bỏ hitSlop
  Đã xử lý: rồi (commit 2989f0d): minHeight 48, bỏ hitSlop; test kiểm cả chip ngoài hàng và chip trong bảng lọc
[THẤP] exercises.test.tsx: test "đổi loại bài thì nhóm con về Toàn bộ" có thể xanh giả
  Đề xuất: assert điều kiện countFor > 0. Đã xử lý: rồi (commit 2989f0d)
[THẤP] ExercisesScreen.tsx: countRow minHeight 32 thấp hơn chip, header giật khi "Xoá lọc" hiện/ẩn
  Đề xuất: minHeight bằng chiều cao chip. Đã xử lý: rồi (commit 2989f0d, minHeight 48)
[THẤP] exercises.test.tsx: test thumb không assert ô ảnh bị ẩn với trình đọc màn hình
  Đề xuất: query không có includeHiddenElements phải ra null. Đã xử lý: rồi (commit 2989f0d)
```

Điểm làm tốt: `Chip.selected` tuỳ chọn tách rõ chip chọn với nút hành động; `availableSubGroups` dùng chung cho
lúc render và lúc đổi loại, nên điều kiện hiện chip và điều kiện giữ nhóm con không thể lệch nhau.

ĐÁNH GIÁ: 2026-12-08 23:05, commit cb7aab2, người review: subagent danh-gia (Claude, chỉ đọc)

**Kết luận:** CẦN SỬA (0 NGHIÊM TRỌNG, 1 CAO)

### Phát hiện

```
[CAO] src/features/exercises/components/ExerciseRow.tsx:16-33: Dòng danh sách chưa làm đúng YC-11
  Tình huống gây lỗi: YC-11 (de-xuat.md:61) đòi mỗi dòng có "ảnh nhỏ giữ chỗ, tên hiển thị, dụng cụ, độ khó".
    Dòng hiện chỉ có tên và "<nhóm cơ> · <dụng cụ>": không có ảnh nhỏ, không có độ khó.
    Chỗ lệch này không được ghi ở Lệch kế hoạch và không có test. Phiên chính đã kiểm lại: lệch là thật.
  Đề xuất: (a) thêm ô giữ chỗ nhỏ (ẩn với trình đọc màn hình) và độ khó vào dòng phụ, kèm test;
    hoặc (b) sửa YC-11 (đổi phạm vi thì quay lại Cổng 1)
  Đã xử lý: rồi (commit 82a9f4b): cách (a). Dòng phụ là "<dụng cụ> · <độ khó>", bỏ nhóm cơ; có test nhãn dòng và ô ảnh

[TRUNG BÌNH] src/features/exercises/components/ChipRow.tsx:22,84: Vùng chạm của chip khoảng 40–44, dưới mức 48dp của Android
  Tình huống gây lỗi: minHeight 32 + hitSlop 6×2; hàng chip chỉ có paddingVertical 4, nên trên Android
    phần hitSlop vượt ra ngoài view cha không nhận chạm
  Đề xuất: tăng minHeight lên 36–40, tăng paddingVertical của hàng chip
  Đã xử lý: rồi (commit 82a9f4b): minHeight 40 + hitSlop 4×2 = 48, hàng chip paddingVertical 4; có test

[TRUNG BÌNH] src/features/exercises/screens/ExercisesScreen.tsx:65-120: Phần đầu màn (khoảng 300dp) đứng yên, nên khi bàn phím mở thì vùng danh sách rất hẹp
  Tình huống gây lỗi: máy 640dp, bàn phím đang mở → chỉ còn vài chục dp để xem kết quả tìm
  Đề xuất: thử trên máy thật ở NV10; nếu chật thì gọn lại, hoặc cho các hàng chip cuộn theo danh sách
    (giữ SearchBar cố định để không mất focus)
  Đã xử lý: chưa: để chủ dự án thử trên máy thật ở NV10

[TRUNG BÌNH] src/features/exercises/screens/ExerciseDetailScreen.tsx:26,89,100: Ẩn dòng "Nghỉ" bằng cách so với chuỗi "—"
  Tình huống gây lỗi: dữ liệu đổi sang "-" hay "–" thì app hiện "Nghỉ -" mà không test nào đỏ
  Đề xuất: test cardio thêm assert "không có dòng Nghỉ".
    Ghi chú của phiên chính: dùng restSec thay cho chuỗi thì không được, vì cả 24 bài có rest "—" đều có
    restSec = 60. Cách đúng hơn là chuẩn hoá ở bước sinh dữ liệu (một thay đổi khác).
  Đã xử lý: một phần, rồi (commit 82a9f4b): test cardio đã assert không có dòng "Nghỉ"; việc chuẩn hoá dữ liệu để sau

[TRUNG BÌNH] docs/kien-truc.md:52,64, docs/dac-ta/thu-vien-bai-tap/dac-ta.md: Tài liệu chưa phản ánh hệ thống mới
  Tình huống gây lỗi: kien-truc.md vẫn ghi màn hình giữ chỗ và route "dự kiến"; đặc tả chưa có YC-11..17
  Đề xuất: ở /hoan-tat, chép YC theo hành vi thực tế, mang các chỗ lệch đã chốt sang đặc tả,
    cập nhật kiến trúc (route, cấu trúc feature, FlashList) và CHANGELOG
  Đã xử lý: chưa (làm ở /hoan-tat)

[THẤP] ExercisesScreen.tsx:54: Hàng nhóm con tính trên cả danh mục, bỏ qua loại bài
  Tình huống gây lỗi: chọn Cardio + Ngực thì vẫn có "Ngực trên", chạm vào ra 0 bài
  Đề xuất: truyền danh sách đã lọc theo loại vào subGroupsFor. Đã xử lý: rồi (commit 82a9f4b) (đổi loại mà nhóm con không còn bài thì về "Toàn bộ")
[THẤP] ExercisesScreen.tsx:74-78: "Xoá lọc" dùng Chip selected={false}
  Tình huống gây lỗi: TalkBack đọc "không được chọn" cho một nút hành động
  Đề xuất: selected tuỳ chọn, hoặc dùng TextButton. Đã xử lý: rồi (commit 82a9f4b)
[THẤP] ExerciseDetailScreen.tsx:117,134: key={i} trái react-native.md §8
  Danh sách tĩnh nên không có lỗi thật. Đề xuất: ghi comment lý do, hoặc dùng key từ nội dung. Đã xử lý: rồi (commit 82a9f4b) (comment lý do)
[THẤP] __tests__/app/exercise-detail.test.tsx:39: Id có ":" chỉ được kiểm qua initialUrl
  Đề xuất: thêm test tìm "chay bo", bấm dòng, kiểm pathname và header. Đã xử lý: rồi (commit 82a9f4b)
[THẤP] FilterSheet.tsx:49: Chạm vùng tối ngoài bảng không đóng bảng
  Đề xuất: backdrop dùng Pressable gọi onClose. Đã xử lý: rồi (commit 82a9f4b)
[THẤP] similar.ts:28: Khi hoà điểm, bài tương tự xếp theo displayName, còn danh sách xếp theo name
  Đề xuất: ghi rõ quy tắc trong đặc tả YC-15. Đã xử lý: chưa: ghi vào đặc tả ở /hoan-tat
```

### Điểm làm tốt

- Logic tách thành hàm thuần, test sát yêu cầu; spy YC-17 bắt được trường hợp chỉ mục bị dựng lại.
- `bundle.test.ts` chặn zod lọt vào bundle app ở cả hai màn hình.
- Tìm kiếm dùng `includes`, không dựng regex từ chuỗi người dùng gõ; id sai rơi vào MessageScreen; "Quay lại" xử lý trường hợp mở thẳng bằng đường dẫn.
