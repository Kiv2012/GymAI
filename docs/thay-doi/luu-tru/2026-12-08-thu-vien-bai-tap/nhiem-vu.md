# Nhiệm vụ: Thư viện bài tập (Mốc 3)

> Đề xuất: [de-xuat.md](de-xuat.md). Mỗi nhiệm vụ làm trong khoảng 15–60 phút, có test và lệnh kiểm tra riêng.
> AI tick `[x]` khi đã làm xong và lệnh kiểm tra đã đạt. Chỉ chủ dự án mới đánh dấu cả thay đổi là "Xong".
> Điều kiện bắt đầu: PR #3 (Mốc 2) đã merge vào `main`, và nhánh của mốc này tạo từ `main` mới nhất.

Bố cục file dự kiến:
- `src/features/exercises/`:
  - `strings.ts`: chuỗi giao diện tiếng Việt;
  - `logic/`: `normalize.ts`, `search.ts`, `filter.ts`, `subGroups.ts`, `similar.ts`, `display.ts` (tên hiển thị, nhãn dụng cụ);
  - `components/`: dòng bài tập, hàng chip, bảng lọc, các mục của trang chi tiết;
  - `screens/`: `ExercisesScreen.tsx` (thay màn giữ chỗ), `ExerciseDetailScreen.tsx`;
  - `__tests__/`.
- `app/exercise/[id].tsx`: route mỏng, chỉ re-export màn chi tiết.
- Test route đặt ở `__tests__/app/` (AGENTS.md §9).

## Giai đoạn 1: Chuẩn bị

- [x] **1. Cài FlashList và dựng thử trong Jest**
  - File: `package.json`, `pnpm-lock.yaml` (`npx expo install @shopify/flash-list`), một test nháp
  - Test: render `FlashList` 889 dòng trong Jest thì thấy được ít nhất dòng đầu. Nếu không thấy, tìm cách chính thức của thư viện (mock hoặc kích thước giả) và ghi vào Lệch kế hoạch. Xoá test nháp sau khi chốt cách làm
  - Kiểm tra: `pnpm typecheck && pnpm lint && pnpm test`. Mong đợi: đều đạt, `pnpm dlx expo-doctor` không báo lệch phiên bản
  - Commit: `chore(thu-vien): thêm @shopify/flash-list`

## Giai đoạn 2: Logic thuần (TDD)

- [x] **2. Chuẩn hoá chữ, tên hiển thị và bảng nhóm cơ con**
  - File: `logic/normalize.ts`, `logic/display.ts`, `logic/subGroups.ts`, `strings.ts`, test tương ứng
  - Test (YC-11, YC-12, YC-13):
    - "Ngực" → "nguc", "Đạp xe" → "dap xe", khoảng trắng thừa bị gộp;
    - tên hiển thị: có `nameVi` thì dùng `nameVi`;
    - dụng cụ: có `equipmentLabel` thì dùng bản `vi`, không thì nhãn `vi` của mã;
    - bảng nhóm con đúng như YC-13;
    - trên dữ liệu thật, mỗi nhóm con trong bảng có ít nhất 1 bài (nếu không thì sửa bảng và kịch bản, ghi Lệch kế hoạch).
  - Kiểm tra: `pnpm test src/features/exercises/logic`. Mong đợi: passed
  - Commit: `feat(thu-vien): chuẩn hoá chữ, tên hiển thị, bảng nhóm cơ con`

- [x] **3. Chỉ mục tìm kiếm và hàm lọc**
  - File: `logic/search.ts`, `logic/filter.ts`, test tương ứng
  - Test (YC-12, YC-13, YC-17):
    - "nguc" chỉ còn bài nhóm Ngực, có "Barbell Bench Press";
    - "chay bo" ra "Chạy bộ";
    - "bench dumbbell" thì mọi bài chứa cả hai từ;
    - chuỗi rỗng hoặc chỉ có khoảng trắng thì không lọc;
    - kết hợp loại, nhóm, nhóm con, dụng cụ (OR trong nhóm), độ khó, Compound theo AND;
    - kịch bản Vai sau + Tạ đơn khớp số đếm;
    - chỉ mục tính một lần: dùng spy lên hàm chuẩn hoá, lọc nhiều lần thì chỉ chuẩn hoá chữ tìm.
  - Kiểm tra: `pnpm test src/features/exercises/logic`. Mong đợi: passed
  - Commit: `feat(thu-vien): tìm kiếm không dấu và bộ lọc`

- [x] **4. Bài tương tự**
  - File: `logic/similar.ts`, test
  - Test (YC-15):
    - tối đa 6 bài, không gồm chính nó;
    - cùng `kind` và có `groups[0]`;
    - thứ tự theo điểm rồi theo tên;
    - bài không có bài nào thoả thì trả mảng rỗng;
    - bench press: từ 1 đến 6 bài strength có Ngực.
  - Kiểm tra: `pnpm test similar`. Mong đợi: passed
  - Commit: `feat(thu-vien): chọn bài tương tự`

## Giai đoạn 3: Màn thư viện

- [x] **5. Danh sách, đếm và mở chi tiết**
  - File: `screens/ExercisesScreen.tsx`, `components/ExerciseRow.tsx`, `__tests__/app/exercises.test.tsx`
  - Test (YC-11): dùng `renderRouter`:
    - tab Exercises có tiêu đề "Bài tập", "889 bài", dòng đầu tiên theo tên;
    - dòng là nút có nhãn tên bài;
    - chạm "Barbell Bench Press" thì đường dẫn là `/exercise/Barbell_Bench_Press_-_Medium_Grip`. Ở nhiệm vụ này màn chi tiết có thể còn trống.
  - Kiểm tra: `pnpm test __tests__/app`. Mong đợi: passed, kể cả `tabs.test.tsx`
  - Commit: `feat(thu-vien): danh sách bài tập`

- [x] **6. Ô tìm kiếm, chip loại, nhóm cơ, nhóm con, Compound, xoá lọc**
  - File: `screens/ExercisesScreen.tsx`, `components/ChipRow.tsx`, `components/SearchBar.tsx`, `__tests__/app/exercises.test.tsx`
  - Test (YC-12, YC-13):
    - gõ "nguc" thì số đếm giảm và còn bench press;
    - chọn nhóm Ngực thì hiện "Toàn bộ" và "Ngực trên"; đổi sang Tay trước thì hàng nhóm con ẩn;
    - chip đang chọn có `selected`;
    - không khớp thì có "Không có bài phù hợp"; "Xoá lọc" trả về "889 bài".
  - Kiểm tra: `pnpm test __tests__/app/exercises`. Mong đợi: passed
  - Commit: `feat(thu-vien): tìm kiếm và chip lọc`

- [x] **7. Bảng lọc dụng cụ và độ khó**
  - File: `components/FilterSheet.tsx`, `screens/ExercisesScreen.tsx`, test
  - Test (YC-13):
    - mở bảng, chọn Tạ đơn và Cơ bản, "Áp dụng" thì danh sách chỉ còn bài khớp;
    - "Xoá" trong bảng bỏ hai bộ lọc này;
    - đóng bảng không áp dụng thì giữ bộ lọc cũ;
    - nút mở bảng hiện số bộ lọc đang bật.
  - Kiểm tra: `pnpm test __tests__/app/exercises`. Mong đợi: passed
  - Commit: `feat(thu-vien): bảng lọc dụng cụ và độ khó`

## Giai đoạn 4: Màn chi tiết

- [x] **8. Route chi tiết và nội dung**
  - File: `app/exercise/[id].tsx`, `screens/ExerciseDetailScreen.tsx`, `components/detail/*`, `__tests__/app/exercise-detail.test.tsx`
  - Test (YC-14):
    - bench press: tên, chip "Thanh đòn, ghế", "Compound", gợi ý và nghỉ, bước 1 tiêu đề "Chuẩn bị", cơ chính và cơ phụ tiếng Việt, mục An toàn, khung ảnh có nhãn "Chưa có ảnh minh hoạ";
    - một bài cardio: tên tiếng Việt, không có "Cách thở";
    - nút quay lại về danh sách.
  - Kiểm tra: `pnpm test __tests__/app`. Mong đợi: passed
  - Commit: `feat(thu-vien): trang chi tiết bài tập`

- [x] **9. Bài tương tự và id không tồn tại**
  - File: `screens/ExerciseDetailScreen.tsx`, `components/detail/SimilarList.tsx`, test
  - Test (YC-15, YC-16):
    - bench press có mục "Bài tương tự", không chứa chính nó;
    - chạm một bài thì mở bài đó, quay lại thì về bench press;
    - `/exercise/khong-ton-tai` hiện "Không tìm thấy bài tập", nút đưa về `/exercises`.
  - Kiểm tra: `pnpm test __tests__/app`. Mong đợi: passed
  - Commit: `feat(thu-vien): bài tương tự và màn không tìm thấy`

## Giai đoạn cuối: Hoàn thiện

- [x] **10. Kiểm tra toàn bộ, đo trên máy thật**
  - Kiểm tra: `pnpm format:check`, `pnpm lint`, `pnpm typecheck`, `pnpm test:coverage`, `npx expo export --platform android`, `pnpm dlx expo-doctor`. Mong đợi: tất cả ĐẠT, độ phủ ≥ 80%
  - Test (YC-17): grep `fetch`/`supabase` trong `src/features/exercises` không có kết quả; chạy lại test "không gọi mạng" của `exercise-catalog`
  - Đo: kích thước bundle Android trước và sau; build APK preview (`npx eas-cli build -p android --profile preview`) để chủ dự án thử cuộn và lọc trên máy thật. Ghi kết quả vào Lệch kế hoạch
  - Tài liệu (đặc tả, kiến trúc, CHANGELOG) không cập nhật ở đây mà ở `/hoan-tat`, sau Cổng 2.

## Bảng đối chiếu

| Mã yêu cầu / kịch bản (`YC-xx`) | Nhiệm vụ | Test |
|---|---|---|
| `YC-11` danh sách, mở chi tiết | 2, 5 | `src/features/exercises/__tests__/display.test.ts`, `__tests__/app/exercises.test.tsx` |
| `YC-12` tìm không dấu | 2, 3, 6 | `src/features/exercises/__tests__/{normalize,search}.test.ts`, `__tests__/app/exercises.test.tsx` |
| `YC-13` bộ lọc, nhóm con, xoá lọc | 2, 3, 6, 7 | `src/features/exercises/__tests__/{subGroups,filter}.test.ts`, `__tests__/app/exercises.test.tsx` |
| `YC-14` trang chi tiết | 8 | `__tests__/app/exercise-detail.test.tsx` |
| `YC-15` bài tương tự | 4, 9 | `src/features/exercises/__tests__/similar.test.ts`, `__tests__/app/exercise-detail.test.tsx` |
| `YC-16` id không tồn tại | 9 | `__tests__/app/exercise-detail.test.tsx` |
| `YC-17` offline, chỉ mục một lần, FlashList | 1, 3, 10 | `src/features/exercises/__tests__/search.test.ts` (spy chuẩn hoá); grep ở nhiệm vụ 10 |

## Lệch kế hoạch

<!-- Ghi trong lúc làm: nhiệm vụ sai, thiếu, phát sinh, và cách xử lý. Đổi phạm vi thì phải quay lại Cổng 1. -->

1. **NV1, FlashList trong Jest:** `npx expo install` cài `@shopify/flash-list` ~2.3.3. Thư viện phát hành dạng ESM, và Jest báo "Must use import to load ES Module". Nguyên nhân: đường dẫn thật có hai đoạn `/node_modules/` (`.pnpm/...` rồi `@shopify/flash-list`), mà mẫu `transformIgnorePatterns` của jest-expo không cho phép đoạn sau. Đã xử lý trong `jest.config.js`:
   - chép mẫu của jest-expo và thêm `@shopify/flash-list`;
   - nạp `@shopify/flash-list/jestSetup` (file chính thức, giả kích thước layout) qua `setupFiles`. Jest gộp danh sách này với `setupFiles` của preset.

   Test nháp: render 889 bài thì thấy dòng đầu, không thấy dòng cuối (đúng hành vi ảo hoá). Đã xoá test nháp. Toàn bộ 228 test cũ vẫn xanh; `expo-doctor` qua 20/20.
2. **Phát hiện ngoài phạm vi (ghi lại, không sửa):** `.npmrc` có `node-linker=hoisted`, nhưng `node_modules` thực tế là kiểu isolated: các dependency trực tiếp là symlink vào `.pnpm`, kể cả `zod` từ Mốc 2. pnpm 12 có vẻ không còn đọc cài đặt này từ `.npmrc`. Cần kiểm và chuyển sang `pnpm-workspace.yaml`, hoặc bỏ dòng này, trong một thay đổi riêng. Hiện app, test và build đều chạy bình thường.
3. **NV2:** `strings.ts` chưa tạo, vì logic thuần không có chuỗi giao diện nào. Tạo ở NV5, cùng màn hình đầu tiên. Trên dữ liệu thật, mọi nhóm con trong bảng cố định đều có ít nhất một bài (test `subGroups.test.ts`), nên kịch bản "Ngực → Ngực trên" của YC-13 giữ nguyên.
4. **NV5:**
   - `tabs.test.tsx` đổi tiêu đề mong đợi của tab Exercises thành "Bài tập" (cột `header` mới). Lý do: YC-11 Việt hoá tiêu đề màn hình, còn nhãn tab vẫn là "Exercises".
   - Trong dữ liệu thật, bench press không có `nameVi` và đứng giữa danh sách, nên FlashList ảo hoá không render nó trong Jest. Vì vậy test mở chi tiết dùng bài đầu tiên "3/4 Sit-Up". Kịch bản bench press được kiểm ở NV6 (sau khi tìm "nguc") và NV8.
   - `app/exercise/[id].tsx` có từ NV5, với màn tạm `ComingSoon`. `.expo/types/router.d.ts` (bị gitignore) phải sinh lại bằng `expo start` thì typecheck trên máy mới nhận route mới. CI không có file này nên không bị ảnh hưởng.
5. **NV6:**
   - Test giao diện kiểm số đếm của "nguc" so với hàm lọc. Riêng việc "còn bench press" thì dùng "nguc bench", vì bench press nằm ngoài vùng FlashList render trong Jest. Test logic `search.test.ts` đã kiểm trên toàn bộ kết quả.
   - Lỗi phát hiện trong lúc làm: màn hình import giá trị `KINDS`/`MUSCLE_GROUPS` từ `schema.ts`, nên zod bị kéo vào bundle app. Đã thêm test hồi quy `bundle.test.ts` (đỏ trước khi sửa), rồi sửa bằng cách lấy khoá từ bảng nhãn trong `labels.ts`. Test cũ chỉ canh module `exercise-catalog`.
   - Chip "Xoá lọc" đặt cạnh dòng đếm.
6. **NV7:**
   - Nhãn độ khó thật là "Người mới", "Trung bình", "Nâng cao" (theo `labels.ts`). Test dùng "Người mới" thay cho "Cơ bản" mà nhiệm vụ ghi.
   - Nút mở bảng là chip "Bộ lọc", có thêm "(n)" khi đang chọn n giá trị dụng cụ hoặc độ khó.
   - Bảng có thêm nút "Đóng" (và nút Back của Android) để đóng mà không áp dụng.
   - Nội dung bảng chỉ dựng khi mở, nên bản nháp luôn bắt đầu từ bộ lọc đang áp dụng.
7. **NV8:**
   - Dữ liệu cardio có `recommendation.rest.vi` là "—", nên dòng "Nghỉ" bị ẩn khi giá trị là "—" để không hiện "Nghỉ —". Đây là chi tiết hiển thị, không đổi yêu cầu. Chủ dự án xem lại ở review.
   - Mục "Cơ chính" và "Cơ phụ" ẩn khi danh sách rỗng (cardio:run không có cơ phụ).
   - Mở thẳng bằng đường dẫn thì không có lịch sử, nên "Quay lại" dùng `router.replace('/exercises')`. Có test riêng cho trường hợp này.
8. **NV10:** đã chạy và ĐẠT `format:check`, `lint`, `typecheck`, `test:coverage` (35 bộ, 295 test, độ phủ 99,47% lệnh / 94,71% nhánh), `expo export --platform android`, `expo-doctor` (20/20). Grep `fetch|supabase` trong `src/features/exercises` không có kết quả; test "không gọi mạng" của `exercise-catalog` vẫn xanh.
   - **Bundle Android (Hermes):** `main` 2.530.990 byte, nhánh này 4.361.814 byte (+1,83 MB, +72%). Gần như toàn bộ phần tăng là `assets/data/exercises.json` (3,28 MB JSON thô), vì đây là lần đầu app import danh mục; trên `main`, chưa màn nào dùng nó nên Metro không đóng gói. Cả hai bundle đều không có chuỗi của zod. Đây là chi phí đã chấp nhận khi đóng gói dữ liệu cùng app (Mốc 2). Nếu cần giảm, có thể tách bản `en` ra khỏi bundle; việc này để cho một thay đổi sau.
   - **Chưa làm:** build APK preview bằng EAS và thử cuộn, lọc trên máy thật. Lệnh `eas build` cần tài khoản EAS và chạy trên cloud, nên để chủ dự án chạy (`npx eas-cli build -p android --profile preview`). NV10 sẽ được tick sau khi chủ dự án thử xong.
9. **Sau Cổng 2 (trước khi merge PR #4):** chạy `pnpm web` và chụp màn hình cỡ 360×640. Phần đầu màn thư viện cao khoảng 340dp trên 640dp, nên khi bàn phím mở thì danh sách gần như bị che hết (đúng như review lượt 1 đã nêu). Chủ dự án chọn sửa luôn:
   - các hàng chip chuyển vào `ListHeaderComponent` của FlashList; ô tìm vẫn đứng yên ngoài danh sách, nên không mất focus;
   - `tabBarHideOnKeyboard` cho thanh tab.

   Phần đứng yên còn khoảng 165dp. Có test bố cục trong `__tests__/app/exercises.test.tsx`. Riêng `tabBarHideOnKeyboard` chưa có test tự động (Jest không giả lập bàn phím), cần kiểm trên máy thật.
   - **Máy thật (2026-12-09):** APK preview (EAS build 0edfd256, commit 03498e9) cài đè lên bản trước; chủ dự án xác nhận chạy ổn. NV10 đã tick.
