# Báo cáo: Bản đồ cơ (Mốc 4)

> `/kiem-tra` ghi vào mục "Kiểm tra", `/danh-gia` ghi vào mục "Đánh giá". Lần chạy mới nằm trên cùng.

## Kiểm tra

```
BÁO CÁO KIỂM TRA: 2026-12-10 18:39, nhánh feat/ban-do-co, commit 184636f
Build      : ĐẠT     (npx expo export --platform android — bundle 4,7 MB, exit 0)
Typecheck  : ĐẠT     (pnpm typecheck — 0 lỗi)
Lint       : ĐẠT     (pnpm lint && pnpm format:check — 0 lỗi, 0 cảnh báo)
Test       : ĐẠT     (pnpm test:coverage — 420/420 qua, 38 suite; độ phủ 99,53% dòng / 94,96% nhánh,
                      ngưỡng 80%. Mã mới của Mốc 4: BodyMap.tsx, ViewModeSwitch.tsx, MuscleMap.tsx
                      100% cả bốn chỉ số; bodyMap.ts 100% dòng, 96,42% nhánh)
Bảo mật    : ĐẠT     (0 vấn đề chặn)
                      - không có .env, *.pem, *.key, *.p12, *.pfx bị git theo dõi;
                      - 0 file nghi lộ bí mật trong 19 file đã đổi (AKIA, sk_live_, ghp_, github_pat_,
                        xox[bp]-, JWT eyJ…, BEGIN PRIVATE KEY, chuỗi kết nối kèm mật khẩu);
                      - pnpm audit --audit-level high: ĐẠT (exit 0).
                      - Lưu ý, không chặn: 8 lỗ hổng mức TRUNG BÌNH, trong đó 3 cái MỚI do thay đổi này
                        (css-what, vào qua react-native-svg > css-select). Xem "Cần xử lý" mục 2.
                      - BỎ QUA: gitleaks (chưa cài trên máy này). Đã quét bằng
                        .claude/skills/kiem-tra/scripts/quet-nhanh.sh + quét tay theo đúng bộ mẫu của script
                        trên toàn bộ diff a7e1924..HEAD, vì script chỉ quét file CHƯA commit (file_quet=0
                        khi cây sạch) nên một mình nó không đủ.
Sót debug  : ĐẠT     (0 chỗ — không có console.log, debugger, dd(, var_dump trong mã sản phẩm đã đổi;
                      không có code bị comment bỏ, TODO, FIXME; không có it.only / describe.skip)
Diff       : 19 file, +2085/-20 so với main, không có file nhị phân, trong phạm vi: có
                      (sản phẩm 552 dòng, test 968, tài liệu 472, cấu hình 113)
KẾT LUẬN   : SẴN SÀNG
Cần xử lý  : 1. Diff lớn hơn quy ước "PR dưới khoảng 400 dòng" (AGENTS.md §6): 552 dòng mã sản phẩm
                (2085 dòng cả test và tài liệu). Không phải lỗi kỹ thuật, nhưng chủ dự án nên biết
                trước khi mở PR. Mốc 4 là một thay đổi liền mạch đã duyệt ở Cổng 1 nên không tách nhỏ
                ở đây; nếu muốn tách thì ranh giới tự nhiên là NV2–3 (logic thuần) / NV4–6 (màn thư viện)
                / NV7 (trang chi tiết).
             2. 3 cảnh báo TRUNG BÌNH mới của css-what (GHSA-4x64-245j-54h4, GHSA-2xp8-p559-r942,
                GHSA-9j36-46c5-8qff), vào qua react-native-svg > css-select > css-what. Chưa có bản vá
                trong nhánh react-native-svg của Expo SDK 58 (cần css-what >= 8.1.0). Không khai thác
                được ở đây: app không nhận selector CSS từ bên ngoài, SVG là hình tĩnh đóng trong thư viện.
                Ghi vào nợ kỹ thuật ở /hoan-tat, nâng khi Expo nâng react-native-svg.
             3. Chưa kiểm được, cần chủ dự án: build APK preview và thử chạm từng vùng trên máy Android
                thật. Đây là tiêu chí chấp nhận duy nhất chưa đạt, và là chỗ duy nhất xác nhận màu tô nhạt
                dạng #RRGGBBAA hiển thị đúng trên Android.
```

## Đánh giá

ĐÁNH GIÁ: 2026-12-10 19:10, commit 184636f, người review: AI (subagent `danh-gia`, chỉ đọc)

**Kết luận:** ĐẠT (0 NGHIÊM TRỌNG, 0 CAO). Còn 7 mục TRUNG BÌNH và 6 mục THẤP.

Truy vết yêu cầu: YC-18, YC-19, YC-20, YC-21, YC-22 đều đủ và có test. Không có việc làm thừa ngoài
phạm vi (mục "Không làm" được tôn trọng). Tiêu chí chấp nhận duy nhất chưa đạt: APK preview trên máy
Android thật.

> Phiên chính đã kiểm chứng lại mục [1] và [7] bằng cách chạy code, không chỉ đọc báo cáo.
> Mục [1] thực tế nặng hơn báo cáo: **5 cặp** chứ không phải 3 (xem dưới).

### Phát hiện

```
[TRUNG BÌNH] logic/bodyMap.ts:233-247 (filterRegions): thu hẹp bộ lọc bằng nhóm con làm bản đồ trắng
  Tình huống gây lỗi: chọn chip "Ngực" → vùng `chest` được tô; chọn thêm chip "Ngực trên" → KHÔNG
  vùng nào được tô nữa. Người dùng thu hẹp bộ lọc mà bản đồ lại trống.
  Phiên chính đã kiểm chứng bằng cách chạy filterRegions + subGroupsFor trên dữ liệu thật.
  Có 5 cặp nhóm/nhóm con không ứng vùng nào, CẢ 5 đều có chip hiện ra cho người dùng chọn:
    Chest/Upper chest      chip hiện, chỉ nhóm tô [chest]              , thêm nhóm con tô []
    Shoulders/Side delts   chip hiện, chỉ nhóm tô [deltoids]           , thêm nhóm con tô []
    Glutes/Abductors       chip hiện, chỉ nhóm tô [gluteal]            , thêm nhóm con tô []
    Core/Obliques          chip hiện, chỉ nhóm tô []                   , thêm nhóm con tô []
    Core/Lower back        chip hiện, chỉ nhóm tô []                   , thêm nhóm con tô []
  Ba cặp đầu là chỗ khó chịu thật: có tô rồi mất tô. Hai cặp Core vốn đã trống vì nhóm "Core"
  (và "Toàn thân") không ứng với vùng nào trên hình — đó là bản chất, không phải lỗi.
  Tự phản biện của người review: YC-19 viết "Vùng đang ứng với bộ lọc nhóm cơ (và nhóm con nếu có)",
  đọc theo nghĩa "khớp cả nhóm lẫn nhóm con" thì mã hiện tại ĐÚNG spec. Vì vậy không xếp mức CAO.
  Đề xuất: chủ dự án chốt một trong hai hướng:
    (a) giữ nguyên, thêm test khẳng định đây là có chủ ý, và ghi rõ câu này vào đặc tả khi gộp;
    (b) khi nhóm con không ứng vùng nào thì tô vùng của nhóm ở mức 2 (nhạt), để bản đồ không trắng.
  CHỦ DỰ ÁN CHỐT 2026-12-10: hướng (b). `filterRegions` nay có nhánh dự phòng; nhóm con nào không
  ứng vùng nào trên CẢ HAI mặt thì tô vùng của nhóm ở mức 2. Nhóm con có vùng (ví dụ Vai sau) vẫn tô
  đậm đúng mặt của nó, mặt kia vẫn trống. Thêm 6 test, có cả test bất biến "nhóm nào có vùng thì mọi
  nhóm con của nhóm đó cũng tô được ở ít nhất một mặt". Đã kiểm bằng mutation test: bỏ nhánh dự phòng
  thì 4 test đỏ.
  Đã xử lý: rồi (commit 866725f)

[TRUNG BÌNH] __tests__/bodyMap.test.ts:80-98: test bất biến chạy trên danh sách slug viết tay 7 phần tử
  Tình huống gây lỗi: sau này thêm vào REGION_TARGETS một vùng (ngoài 7 slug đó) với nhóm con không
  nằm trong SUB_GROUPS_BY_GROUP[group] → test vẫn xanh; lúc chạy, filtersForRegion đặt subGroup đó
  nhưng availableSubGroups không bao giờ hiện chip tương ứng → bộ lọc ẩn, chỉ xoá được bằng "Xoá lọc".
  Đề xuất: duyệt toàn bộ vùng (BODY_SIDES × SLUGS_BY_SIDE) thay vì danh sách viết tay, đúng như
  nhiem-vu.md NV2 yêu cầu ("mọi nhóm con mà bảng đặt ra").
  Đã xử lý: rồi (commit 866725f)

[TRUNG BÌNH] __mocks__/react-native-body-highlighter.tsx:29-101: SLUGS và ASSET_COLORS chép tay
  Tình huống gây lỗi: nâng thư viện lên bản thêm vùng mới hoặc đổi `color` của assets → mock vẫn dựng
  danh sách cũ với màu cũ, nên test "mọi vùng lấy màu từ theme" vẫn xanh trong khi app thật lại có
  vùng giữ màu cứng. Đây đúng kiểu lỗi mà "Lệch kế hoạch" NV8 mục 1 vừa mất công phát hiện trên web.
  Đề xuất: mock tự đọc nguồn thật bằng jest.requireActual('…/dist/assets/bodyFront') và lấy slug +
  color từ đó. Một chỗ sửa giải quyết cả slug lẫn màu.
  Đã xử lý: rồi (commit 866725f). Mock nay đọc thẳng bodyFront/bodyBack, bỏ hẳn hai bảng chép tay.

[TRUNG BÌNH] __mocks__/react-native-body-highlighter.tsx:109,121,141: mock không mô phỏng màu cứng
  #EBEBE4 mà thư viện thật trả cho vùng trong `disabledParts`
  Tình huống gây lỗi: hôm nay BodyMap không truyền `disabledParts` nên chưa sai. Nhưng nếu sau này ai
  "đơn giản hoá" BodyMap bằng cách truyền disabledParts={DISABLED_SLUGS}, mock sẽ báo màu theme →
  test màu vẫn xanh, còn app thật hiện đầu/bàn tay/bàn chân trắng #EBEBE4 trên nền tối.
  Đề xuất: bỏ hẳn disabledParts/hiddenParts khỏi mock (BodyMap không dùng), hoặc trả đúng #EBEBE4.
  Đã xử lý: rồi (commit 866725f). Đã bỏ cả hai prop khỏi mock.

[TRUNG BÌNH] __tests__/BodyMapComponent.test.tsx:107-121: test màu theme chỉ duyệt SLUGS_BY_SIDE.front
  Tình huống gây lỗi: bốn vùng chỉ có ở mặt sau (upper-back, lower-back, gluteal, hamstring) chưa bao
  giờ được khẳng định là lấy màu theme. Nếu thay đổi tương lai bỏ sót nhánh mặt sau, test vẫn xanh.
  Đề xuất: it.each lồng BODY_SIDES × ['light','dark'], dùng SLUGS_BY_SIDE[side].
  Đã xử lý: rồi (commit 866725f). Nay duyệt 2 mặt × 2 theme = 4 ca.

[TRUNG BÌNH] __tests__/BodyMapComponent.test.tsx:77-78: không test nào chốt giá trị màu tô nhạt
  Tình huống gây lỗi: mã dùng `${colors.primary}59`. Test chỉ khẳng định "khác primary và khác
  surface", nên sửa alpha thành 0F (gần như vô hình, vi phạm YC-21 "phải phân biệt được với nền")
  vẫn xanh. Đây cũng là chỗ duy nhất phụ thuộc vào việc Android render #RRGGBBAA đúng.
  Đề xuất: chốt thẳng giá trị `${colors.light.primary}59`.
  Đã xử lý: rồi (commit 866725f). Chốt thẳng giá trị, thêm test chặn alpha ngoài khoảng 0x40–0xA0.
  Mutation test: hạ alpha xuống 0F thì 2 test đỏ.

[TRUNG BÌNH] package.json:19: "react-native-body-highlighter": "^3.2.0" dùng dải caret
  Tình huống gây lỗi: nhiem-vu.md NV1 ghi rủi ro chính là tài khoản npm bị chiếm (một maintainer duy
  nhất, package.json phát hành không khai `repository`), cách giảm là "lockfile ghim bản và băm".
  Dải ^ đi ngược ý đó: pnpm install không --frozen-lockfile, expo install --fix, hay Renovate đều có
  thể kéo 3.x mới mà không ai đọc lại 249 dòng mã. react-native-svg ngay dưới đã ghim đúng 15.16.0.
  Phiên chính đã kiểm chứng: package.json:19 đúng là "^3.2.0", dòng 22 là "15.16.0" (ghim chính xác).
  Đề xuất: đổi thành "3.2.0".
  Đã xử lý: rồi (commit 866725f). package.json ghim "3.2.0"; pnpm-lock.yaml đồng bộ specifier;
  `pnpm install --frozen-lockfile` vẫn ĐẠT (exit 0); bản giải quyết và integrity không đổi.

[THẤP] components/BodyMap.tsx:50-59: tạo mới fillColors và mảng data mỗi lần render (react-native.md §6).
  Thực tế rất nhẹ (một component, không nằm trong item danh sách). useMemo theo [side, regions, colors]
  nếu muốn. Đã xử lý: chưa

[THẤP] components/BodyMap.tsx:94: `part.slug as BodySlug | undefined` thiếu comment giải thích vì sao
  ép kiểu an toàn (an toàn vì BodySlug và Slug của thư viện trùng đúng 23 giá trị, và BodyMapReal
  chốt lại bằng assets thật). Đã xử lý: chưa

[THẤP] components/ViewModeSwitch.tsx:27-35: accessibilityRole="radiogroup" nhưng con là Chip role
  "button"; TalkBack đọc "nút … đã chọn" trong nhóm radio. Không sai YC-18, chỉ lệch ngữ nghĩa nhẹ.
  Đã xử lý: chưa

[THẤP] __tests__/BodyMapReal.test.tsx:17-29: hai test render không có expect nào. Mục đích "render
  không lỗi" hợp lý và đã ghi trong comment, nhưng nên thêm một assertion cho rõ ý định.
  Đã xử lý: chưa

[THẤP] de-xuat.md:88 (YC-19): câu "không chạm được (disabledParts)" mô tả một chi tiết cài đặt mà mã
  đã cố tình không dùng (lý do ở "Lệch kế hoạch" NV4). Khi gộp đặc tả ở /hoan-tat nên bỏ cụm
  `disabledParts`. Cùng lúc nhớ sửa câu phạm vi ở dac-ta.md:12 như mục SỬA của đề xuất.
  Đã xử lý: chưa

[THẤP] AGENTS.md §6 "PR dưới khoảng 400 dòng": diff 552 dòng mã sản phẩm. bao-cao.md đã nêu và đã đề
  xuất ranh giới tách. Chủ dự án quyết trước khi mở PR. Đã xử lý: chưa
```

### Điểm làm tốt

- **Bảng ánh xạ chính xác tuyệt đối.** Người review đối chiếu từng dòng YC-19 (17 dòng) và YC-20
  (16 dòng) với `REGION_TARGETS`/`REGION_FOR_MUSCLE`, rồi đối chiếu tên nhóm và nhóm con với
  `schema.ts`, `labels.ts` và `SUB_GROUPS_BY_GROUP`: không lệch chỗ nào. Hai test bất biến
  ("mọi vùng HOẶC có nhóm HOẶC bị khoá", "mọi Muscle trừ cardiovascular đều có vùng") chống sót
  đúng chỗ; nhờ bất biến thứ nhất mà `onRegionPress` được phép luôn `setViewMode('list')`.
- **Ba giả định về thư viện trong comment của `BodyMap.tsx` đều đúng khi đọc mã thật**, không phải
  tin comment: `getColorToFill` ưu tiên `bodyPart.color` trước `defaultFill`; `disabledParts` trả
  cứng `#EBEBE4`; `SvgMaleWrapper` đặt nhãn tiếng Anh lên thẻ Svg. Cách sửa bằng một prop
  `aria-hidden` cũng đúng (React Native map sang hai prop native).
- **`BodyMapReal.test.tsx` là chốt chống lệch quan trọng nhất khi nâng thư viện**: `jest.unmock` +
  đối chiếu `SLUGS_BY_SIDE` với assets thật (mặt trước 19 vùng, mặt sau 16 vùng, khớp).
- **Bảo mật không có bề mặt mới**: không `fetch`/`http`/Supabase trong mã mới (`bundle.test.ts` chặn
  cả `SvgUri`/`SvgCssUri`/`SvgFromUri`), không bí mật, không input từ ngoài, hình SVG tĩnh đóng trong
  gói; lockfile ghim bản + integrity; một bản `react-native-svg` duy nhất.

---

### Chạy lại sau khi sửa — 2026-12-10 19:40, commit 866725f

5 trong 7 mục TRUNG BÌNH đã xử lý theo quyết định của chủ dự án. Hai mục còn lại là [THẤP]/ghi nhận:
diff dài hơn quy ước 400 dòng, và việc dọn câu `disabledParts` trong đặc tả khi gộp ở `/hoan-tat`.

```
Build      : ĐẠT     (npx expo export --platform android, exit 0)
Typecheck  : ĐẠT     (0 lỗi)
Lint       : ĐẠT     (0 lỗi, 0 cảnh báo)
Format     : ĐẠT
Test       : ĐẠT     (429/429 qua, 38 suite; độ phủ 99,54% dòng / 94,97% nhánh)
                      Mã mới: BodyMap.tsx, ViewModeSwitch.tsx, MuscleMap.tsx 100% cả bốn chỉ số;
                      bodyMap.ts 100% dòng, 96,55% nhánh
Cài đặt    : ĐẠT     (pnpm install --frozen-lockfile, exit 0 — quan trọng vì vừa đổi dải phiên bản)
expo-doctor: ĐẠT     (20/20)
Bảo mật    : ĐẠT     (quét lại 6 file vừa sửa: 0 bí mật, 0 sót debug)
Mutation   : ĐẠT     (bỏ nhánh tô nhạt → 4 test đỏ; hạ alpha 59→0F → 2 test đỏ.
                      Test thật sự đỏ khi code sai, không phải tautology)
```

