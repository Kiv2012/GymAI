# Nhiệm vụ: Bản đồ cơ (Mốc 4)

> Đề xuất: [de-xuat.md](de-xuat.md). Mỗi nhiệm vụ làm trong khoảng 15–60 phút, có test và lệnh kiểm tra riêng.
> AI tick `[x]` khi đã làm xong và lệnh kiểm tra đã đạt. Chỉ chủ dự án mới đánh dấu cả thay đổi là "Xong".
> Điều kiện bắt đầu: nhánh tạo từ `main` mới nhất. Nên nâng 5 gói Expo SDK 58 trước, để `expo-doctor` xanh (xem "Phụ thuộc" trong đề xuất).

Bố cục file dự kiến:
- `src/features/exercises/`:
  - `logic/bodyMap.ts`: bảng vùng → bộ lọc, bảng cơ → vùng, dựng dữ liệu tô màu;
  - `components/BodyMap.tsx`: bọc thư viện; lấy màu từ theme, khoá vùng không dùng, có nhãn đọc được;
  - `components/ViewModeSwitch.tsx`: công tắc "Danh sách / Bản đồ" (dùng `Chip`);
  - `components/detail/MuscleMap.tsx`: mục "Vùng cơ" ở trang chi tiết;
  - `screens/ExercisesScreen.tsx`, `screens/ExerciseDetailScreen.tsx`: nối vào màn hình;
  - `strings.ts`: chuỗi mới.
- Mock thư viện cho test giao diện: `__mocks__/react-native-body-highlighter.tsx` ở gốc repo. Mỗi vùng trong `data` và mỗi vùng chạm được là một `Pressable` có `testID` dạng `body-<side>-<slug>`, kèm thuộc tính cho biết mức tô.

## Giai đoạn 1: Chuẩn bị

- [x] **1. Cài thư viện và dựng thử trong Jest**
  - File: `package.json`, `pnpm-lock.yaml` (`npx expo install react-native-svg react-native-body-highlighter`), `jest.config.js` nếu cần, một test nháp
  - Test:
    - render `Body` thật (mặt trước và mặt sau) trong Jest không lỗi;
    - `pnpm why react-native-svg` chỉ ra một bản.

    Nếu Jest báo lỗi ESM thì thêm gói vào `transformIgnorePatterns`, như FlashList ở Mốc 3. Ghi vào Lệch kế hoạch.
  - Kiểm tra: `pnpm typecheck && pnpm lint && pnpm test`, và `pnpm dlx expo-doctor`. Mong đợi: đều đạt, không lệch phiên bản
  - Commit: `chore(ban-do-co): thêm react-native-body-highlighter và react-native-svg`

## Giai đoạn 2: Logic thuần (TDD)

- [x] **2. Bảng vùng → bộ lọc và bảng cơ → vùng**
  - File: `logic/bodyMap.ts`, `__tests__/bodyMap.test.ts`
  - Test (YC-19, YC-20):
    - từng dòng của bảng YC-19, kể cả `deltoids` cho kết quả khác nhau ở mặt trước và mặt sau;
    - nhóm con chỉ được đặt khi có bài trong loại đang chọn: "Giãn cơ" + `chest` → Ngực, không có nhóm con; "Sức mạnh" + `deltoids` mặt sau → Vai, Vai sau;
    - vùng không có trong bảng (`head`, `hands`…) cho `null` và nằm trong danh sách khoá;
    - mọi `Muscle` trong `MUSCLES` (trừ `cardiovascular system`) đều có vùng (test duyệt toàn bộ khoá, chống sót khi thêm cơ mới);
    - mọi nhóm con mà bảng đặt ra đều có trong `SUB_GROUPS_BY_GROUP` của nhóm tương ứng.
  - Kiểm tra: `pnpm test bodyMap`. Mong đợi: passed
  - Commit: `feat(ban-do-co): bảng vùng cơ và nhóm cơ`

- [x] **3. Dữ liệu tô màu**
  - File: `logic/bodyMap.ts`, test
  - Test (YC-19, YC-20):
    - bench press: `chest` mức 1 (đậm); `deltoids` và `triceps` mức 2 (nhạt);
    - cơ vừa chính vừa phụ thì tô đậm; không có vùng nào trùng lặp;
    - `cardio:run` cho mảng rỗng;
    - bộ lọc Lưng + Lưng dưới chỉ tô `lower-back`; chỉ Lưng (không nhóm con) thì tô `trapezius`, `upper-back`, `lower-back`; Vai + Vai sau ở mặt trước không tô gì, ở mặt sau tô `deltoids`.
  - Kiểm tra: `pnpm test bodyMap`. Mong đợi: passed
  - Commit: `feat(ban-do-co): dữ liệu tô vùng cơ`

## Giai đoạn 3: Màn thư viện

- [x] **4. Component BodyMap và mock**
  - File: `components/BodyMap.tsx`, `__mocks__/react-native-body-highlighter.tsx`, `__tests__/BodyMap.test.tsx`
  - Test (YC-21): dùng mock:
    - nhãn đọc được "Bản đồ cơ, mặt trước" / "mặt sau";
    - chạm vùng gọi `onRegionPress` với vùng và mặt;
    - vùng bị khoá không gọi;
    - màu tô lấy từ theme (sáng và tối, dùng `mockColorScheme`).

    Một test với thư viện thật (`jest.requireActual`): render không lỗi ở cả hai mặt.
  - Kiểm tra: `pnpm test BodyMap`. Mong đợi: passed
  - Commit: `feat(ban-do-co): component bản đồ cơ`

- [x] **5. Chế độ Danh sách / Bản đồ**
  - File: `components/ViewModeSwitch.tsx`, `screens/ExercisesScreen.tsx`, `strings.ts`, `__tests__/app/exercises.test.tsx`
  - Test (YC-18, YC-21):
    - mặc định "Danh sách" được chọn;
    - chạm "Bản đồ" thì thấy hình mặt trước, dòng gợi ý và dòng đếm, không thấy ô tìm và hàng chip;
    - "Sau" đổi mặt;
    - chạm "Danh sách" thì quay lại, giữ chữ tìm cũ;
    - các nút đủ 48dp.
  - Kiểm tra: `pnpm test __tests__/app`. Mong đợi: passed, kể cả `tabs.test.tsx`
  - Commit: `feat(ban-do-co): chế độ xem bản đồ trong thư viện`

- [x] **6. Chạm vùng để lọc, tô vùng đang lọc**
  - File: `screens/ExercisesScreen.tsx`, `__tests__/app/exercises.test.tsx`
  - Test (YC-19):
    - kịch bản vai sau: số đếm khớp hàm lọc;
    - kịch bản giữ bộ lọc khác (Giãn cơ + ngực);
    - chọn Lưng + Lưng dưới rồi mở bản đồ mặt sau thì chỉ `lower-back` được tô;
    - "Xoá lọc" ở chế độ Bản đồ thì bỏ tô.
  - Kiểm tra: `pnpm test __tests__/app/exercises`. Mong đợi: passed
  - Commit: `feat(ban-do-co): chạm vùng cơ để lọc`

## Giai đoạn 4: Trang chi tiết

- [x] **7. Mục "Vùng cơ"**
  - File: `components/detail/MuscleMap.tsx`, `screens/ExerciseDetailScreen.tsx`, `__tests__/app/exercise-detail.test.tsx`
  - Test (YC-20):
    - bench press có mục "Vùng cơ", tô đúng mức;
    - hình ẩn với trình đọc màn hình;
    - `cardio:run` không có mục này;
    - thứ tự: mục này nằm sau "Cơ phụ".
  - Kiểm tra: `pnpm test __tests__/app`. Mong đợi: passed
  - Commit: `feat(ban-do-co): vùng cơ trên trang chi tiết`

## Giai đoạn cuối: Hoàn thiện

- [x] **8. Kiểm tra toàn bộ, đo trên máy thật**
  - Kiểm tra: `pnpm format:check`, `pnpm lint`, `pnpm typecheck`, `pnpm test:coverage`, `npx expo export --platform android`, `pnpm dlx expo-doctor`. Mong đợi: tất cả ĐẠT, độ phủ ≥ 80%
  - Test (YC-22): `bundle.test.ts` xanh; grep `fetch|supabase|http` trong code mới không có kết quả
  - Đo:
    - kích thước bundle Android trước và sau;
    - xem bản web ở cỡ 360×640 (sáng và tối);
    - build APK preview cho chủ dự án thử chạm vùng trên máy thật.

    Ghi kết quả vào Lệch kế hoạch.
  - Tài liệu (đặc tả, kiến trúc, CHANGELOG, lộ trình) không cập nhật ở đây mà ở `/hoan-tat`, sau Cổng 2.

## Bảng đối chiếu

| Mã yêu cầu / kịch bản (`YC-xx`) | Nhiệm vụ | Test |
|---|---|---|
| `YC-18` chế độ Danh sách / Bản đồ, đổi mặt | 5 | `__tests__/app/exercises.test.tsx` |
| `YC-19` chạm vùng để lọc, tô vùng đang lọc | 2, 3, 6 | `src/features/exercises/__tests__/bodyMap.test.ts`, `__tests__/app/exercises.test.tsx` |
| `YC-20` vùng cơ ở trang chi tiết | 2, 3, 7 | `src/features/exercises/__tests__/bodyMap.test.ts`, `__tests__/app/exercise-detail.test.tsx` |
| `YC-21` theme, 48dp, nhãn đọc được | 4, 5 | `src/features/exercises/__tests__/BodyMap.test.tsx`, `__tests__/app/exercises.test.tsx` |
| `YC-22` offline, không nạp zod | 1, 8 | `src/features/exercises/__tests__/bundle.test.ts`; grep ở nhiệm vụ 8 |
| SỬA câu phạm vi trong "Mục đích" | `/hoan-tat` | Đọc lại đặc tả sau khi gộp |

## Lệch kế hoạch

<!-- Ghi trong lúc làm: nhiệm vụ sai, thiếu, phát sinh, và cách xử lý. Đổi phạm vi thì phải quay lại Cổng 1. -->

### NV1. Thư viện chạy được trong Jest, không cần `transformIgnorePatterns`
Rủi ro "thư viện không chạy trong Jest (ESM)" trong đề xuất không xảy ra: `react-native-body-highlighter`
phát hành dạng CommonJS (`dist/index.js`, `"use strict"` + `__importStar`), nên Jest nạp thẳng được.
`jest.config.js` không phải sửa.

`pnpm why react-native-svg` chỉ ra một bản (15.16.0), dùng chung cho app và cho body-highlighter,
nên rủi ro "hai bản svg" cũng không xảy ra. Không cần `overrides`.

### NV1. Kiểm tra cung ứng của hai thư viện mới (chủ dự án yêu cầu 2026-12-10)
Thêm 13 gói: 2 gói trực tiếp và 11 gói gián tiếp (`css-select`, `css-tree`, `css-what`,
`dom-serializer`, `domelementtype`, `domhandler`, `domutils`, `entities`, `mdn-data`,
`nth-check`, `boolbase`) — đều là nhánh phân tích CSS của `react-native-svg`.

| Mục kiểm | Kết quả |
|---|---|
| Script cài đặt (`preinstall`/`install`/`postinstall`) | Không gói nào có. Hai gói trực tiếp chỉ có `prepare`, mà `prepare` không chạy khi cài từ tarball registry; pnpm v10 cũng chặn script build trừ khi khai trong `allowBuilds` (đang chỉ có `@parcel/watcher: false`) |
| Khoá băm toàn vẹn | Cả hai được ghim bản chính xác kèm `integrity: sha512-…` trong `pnpm-lock.yaml`. pnpm báo "Lockfile passes supply-chain policies" |
| Mẫu mã nguy hiểm (`eval`, `new Function`, `child_process`, `XMLHttpRequest`, `WebSocket`, `atob`, `process.env`, `fetch`) | `react-native-body-highlighter`: không có mẫu nào. 11 gói gián tiếp: không có mẫu nào |
| Đọc toàn bộ mã | body-highlighter chỉ có **249 dòng mã thật** (`index.js` 140, hai `Svg*Wrapper` 49+49, `differenceWith` 11); đã đọc hết, chỉ dựng React + `react-native-svg`, không đụng mạng, file hay tiến trình |
| Dữ liệu hình | 4 file `assets/*.js` chỉ là mảng `{slug, color, path}` với `path` toàn chuỗi; không có `require`, `import`, `eval`, `process` |
| Nguồn gốc, độ chín | body-highlighter: MIT, phát hành từ 2019-01-27, 33 bản, ~54k lượt tải/tuần, nhịp phát hành đều, bản 3.2.0 ra 2026-04-13. react-native-svg: MIT, Software Mansion, ~14,9 triệu lượt tải/tuần, nằm trong `bundledNativeModules.json` của Expo SDK 58 |
| `pnpm audit --audit-level high` | Đạt (không có lỗ hổng cao hay nghiêm trọng) |

**Hai điểm cần theo dõi, không chặn:**
1. `react-native-body-highlighter` chỉ có **một maintainer** (`hichamelbsi`) và package.json phát hành
   **không khai trường `repository`**. Rủi ro chính là tài khoản npm bị chiếm. Giảm bằng: lockfile ghim
   bản và băm, chính sách tuổi phát hành tối thiểu của pnpm, và chỉ nâng bản khi có lý do.
   Mã nhỏ (249 dòng) nên đọc lại được mỗi lần nâng.
2. `pnpm audit` thêm **3 cảnh báo mức trung bình mới** cho `css-what` (GHSA-4x64-245j-54h4,
   GHSA-2xp8-p559-r942, GHSA-9j36-46c5-8qff: tràn ngăn xếp và tiêm selector khi phân tích selector CSS
   lồng sâu), vào qua `react-native-svg > css-select > css-what`. Chưa có bản vá trong nhánh
   `react-native-svg` của SDK 58 (cần `css-what >= 8.1.0`). **Không khai thác được ở đây:** app
   không nhận selector CSS từ bên ngoài; SVG duy nhất là hình tĩnh đóng trong thư viện. Nhánh dùng
   `fetch` của `react-native-svg` chỉ nằm trong `SvgUri`/`SvgFromUri`, mà app không dùng
   (nhiệm vụ 8 có test chặn). Ghi vào nợ kỹ thuật ở `/hoan-tat`, nâng khi Expo nâng `react-native-svg`.

### NV4. Không dùng `disabledParts` của thư viện
Đề xuất (YC-19) ghi khoá vùng bằng `disabledParts`. Đọc mã thư viện thì thấy `getColorToFill` trả
màu **cứng `#EBEBE4`** cho mọi vùng trong `disabledParts`, không theo theme và không đè được bằng
`styles.fill`. Ở chế độ tối (nền `#1B1D22`) thì đầu, bàn tay và bàn chân sẽ sáng trắng, trái với
YC-21 ("màu PHẢI lấy từ token theme").

Thay bằng: `BodyMap` tự bỏ qua chạm vào vùng trong `DISABLED_SLUGS`, và tô các vùng đó bằng token
`border`. Hành vi người dùng thấy vẫn đúng YC-19 ("không chạm được"), và màu theo theme đúng YC-21.
Có test cho cả hai.

### NV4. Nhãn đọc được của thư viện đè lên nhãn tiếng Việt
`SvgMaleWrapper` đặt `accessible={true}` và `accessibilityLabel="male-body-front"` (tiếng Anh) lên
thẻ `Svg`, các đường viền bên trong cũng `accessible`. Nếu chỉ bọc một `View` có nhãn ở ngoài thì
trình đọc màn hình vẫn đọc nhãn tiếng Anh. Sửa: bọc thêm một `View` có
`accessibilityElementsHidden` + `importantForAccessibility="no-hide-descendants"` quanh `Body`,
và đặt nhãn tiếng Việt ở `View` ngoài cùng. Giấu khỏi trình đọc màn hình không chặn chạm; theo
YC-21, người dùng trình đọc màn hình chọn nhóm cơ bằng hàng chip ở chế độ Danh sách.

### NV4. Tên file test trùng nhau khi bỏ qua hoa thường (Windows)
Kế hoạch đặt test component ở `__tests__/BodyMap.test.tsx`, cạnh test logic `__tests__/bodyMap.test.ts`.
Trên Windows (hệ thống file không phân biệt hoa thường), TypeScript **lặng lẽ bỏ qua** một trong hai
file: `tsc --listFilesOnly` không liệt kê `BodyMap.test.tsx`, và `pnpm lint` báo
"was not found by the project service". Nghĩa là file đó không được typecheck, mà Jest vẫn chạy nó
— một lỗ im lặng.

Đổi tên: `BodyMapComponent.test.tsx` (dùng mock) và `BodyMapReal.test.tsx` (dùng thư viện thật,
phải tách file vì `jest.mock` áp cho cả file). Sau khi đổi, typecheck mới bắt được 2 lỗi kiểu
trong file đó, xác nhận trước đó nó không hề được kiểm.

### NV5. `__mocks__` ở gốc repo tự động áp, không cần `jest.mock`
Với gói trong `node_modules`, Jest áp manual mock ở `<rootDir>/__mocks__/` **tự động**, khác với
module của chính dự án. Hệ quả: `BodyMapReal.test.tsx` lúc đầu vẫn xanh nhưng thật ra chỉ kiểm cái
mock, không kiểm thư viện thật. Đã thêm `jest.unmock('react-native-body-highlighter')` vào file đó
và xác nhận lại bằng một test nháp. Mặt tốt: các test màn hình (`__tests__/app/`) nhận mock sẵn,
không phải khai gì thêm.

### NV5. Một `ViewModeSwitch` dùng cho cả hai công tắc
Kế hoạch dự kiến `ViewModeSwitch.tsx` chỉ cho "Danh sách / Bản đồ". Công tắc "Trước / Sau" có đúng
hành vi đó, nên dùng lại cùng component (tham số hoá kiểu khoá) thay vì viết thêm một component nữa.

### NV4. Test phải `await` cả `render` và `fireEvent`
RNTL v13 + React 19: `render` và `fireEvent.press` trả promise. Không `await` thì `screen` báo
"`render` function has not been called", và act() chồng nhau làm hỏng các test sau trong cùng file.
Đã theo mẫu sẵn có của repo (`ErrorFallback.test.tsx`).


### NV8. Ba lỗi chỉ lộ ra khi xem bản web thật
Test đều xanh nhưng xem trên web ở 360×640 thì thấy ba lỗi thật. Đã sửa, mỗi lỗi có test chặn.

**1. Màu nền hình không theo theme (vi phạm YC-21).** Mỗi vùng trong assets của thư viện tự khai
`color: '#3f3f3f'`, mà `getColorToFill` ưu tiên `bodyPart.color` **trước** `defaultFill`. Nên prop
`defaultFill` hoàn toàn không có tác dụng: thân người luôn xám đậm `#3f3f3f` ở cả hai theme —
ở chế độ sáng là hình xám đen trên nền trắng.

*Vì sao test không bắt được:* mock tự viết tính màu theo `styles.fill → intensity → defaultFill`,
tức là **dễ tính hơn thư viện thật** vì bỏ qua màu của assets. Đã chép bảng màu thật của assets vào
mock và dựng lại đúng thứ tự ưu tiên của `getColorToFill`; sau đó hai test màu cũ lập tức đỏ.
Sửa `BodyMap`: `data` nay có một mục cho **mọi** vùng của mặt đang xem (tô theo `intensity`, hoặc
`styles.fill` là `border` cho vùng khoá, `surface` cho vùng còn lại). Thêm test duyệt mọi vùng ở
cả hai theme, khẳng định không vùng nào giữ màu cứng của thư viện.
Kiểm lại trên web: sáng `#F2F3F5`×58 + `#D9DCE1`×31; tối `#1B1D22`×58 + `#2E3138`×31.

**2. Nhãn tiếng Anh của thư viện vẫn lọt ra trên web.** `accessibilityElementsHidden` và
`importantForAccessibility` là prop riêng của iOS và Android; react-native-web bỏ qua, nên
`aria-label="male-body-front"` của thư viện vẫn đọc được. Thay bằng một prop `aria-hidden`:
React Native map nó sang hai prop native kia trên iOS/Android, và sang `aria-hidden` trên web.
Kiểm lại trên web: `svg.closest('[aria-hidden="true"]')` nay khác null.

**3. Dòng gợi ý nằm ngoài màn hình trên máy nhỏ (vi phạm YC-18).** Ở 360×640 với `scale={1.4}`,
hình cao 560dp và kết thúc ở y=810; dòng gợi ý ở y=826, tức ngoài màn hình, **và trang không cuộn
được** nên không tài nào tới được. Sửa: bọc vùng bản đồ trong `ScrollView` (`testID="body-map-area"`)
và hạ `scale` còn 1.2 (hình 240×480). Thêm test khẳng định hình và dòng gợi ý đều nằm trong vùng
cuộn đó. Kiểm lại trên web: vùng cuộn 658/402, cuộn xuống thì dòng gợi ý nằm gọn trong màn hình.

### NV8. Cảnh báo của React chỉ có trên web, không sửa được
Bản web in 7 cảnh báo từ **bên trong thư viện**: `Received true for a non-boolean attribute accessible`
(do `SvgMaleWrapper` đặt `accessible={true}` lên `Path`) và `Unknown event handler property
onStartShouldSetResponder / onResponderGrant / onResponderMove / onResponderTerminationRequest`
(do react-native-svg xử lý chạm trên web). Không đến từ mã của dự án và không sửa được từ ngoài.
Web chỉ dùng để xem nhanh, Android mới là nền tảng đích. Ghi lại để không mất công tìm lại.

### NV8. Kết quả đo

| Mục | Kết quả |
|---|---|
| Bundle Android (Hermes `.hbc`) | trước 4.375.062 B (4,17 MB) → sau 4.715.375 B (4,50 MB); **+340.313 B = +332 KB = +7,8%** |
| `pnpm format:check` | ĐẠT |
| `pnpm lint` | ĐẠT |
| `pnpm typecheck` | ĐẠT |
| `pnpm test:coverage` | **38 suite, 420 test xanh**; toàn dự án 99,53% dòng / 94,96% nhánh. Mã mới: `BodyMap.tsx`, `ViewModeSwitch.tsx`, `MuscleMap.tsx` đều 100%; `bodyMap.ts` 100% dòng, 96,42% nhánh |
| `npx expo export --platform android` | ĐẠT |
| `pnpm dlx expo-doctor` | 20/20 đạt |
| `pnpm audit --audit-level high` | ĐẠT (3 cảnh báo trung bình của `css-what`, xem mục NV1) |
| Grep `fetch|supabase|http` trong mã mới | không có kết quả; thêm test chặn trong `bundle.test.ts` (YC-22) |
| Bản web 360×640, sáng và tối | ĐẠT sau khi sửa 3 lỗi trên. Chạm vùng vai mặt sau → về Danh sách, "Vai"+"Vai sau", **20 bài** (khớp dữ liệu). Trang chi tiết bench press: `chest` đậm, `deltoids`+`triceps` nhạt ở cả hai mặt, cả hai hình ẩn với trình đọc màn hình |

**Còn thiếu, cần chủ dự án làm:** build APK preview và thử chạm từng vùng trên máy Android thật
(`npx eas-cli build -p android --profile preview`). Đây là tiêu chí chấp nhận duy nhất chưa kiểm
được ở đây, và là chỗ duy nhất xác nhận màu nhạt dạng `#RRGGBBAA` hiển thị đúng trên Android.
