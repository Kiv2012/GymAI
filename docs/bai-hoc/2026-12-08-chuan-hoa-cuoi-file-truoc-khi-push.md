# Bài học: Phải chạy pre-commit trên toàn repo trước lần push đầu tiên

- **Ngày:** 2026-12-08
- **Từ:** Mốc 1 "Khung dự án", PR #1, commit `98695c0`
- **Thẻ:** ci, pre-commit, bộ quy trình chuẩn

## Chuyện gì đã xảy ra

CI `kiem-tra` đỏ ngay ở lần push đầu lên `main`, rồi đỏ tiếp ở PR #1, trong bước "Vệ sinh file (pre-commit)".

Hook `end-of-file-fixer` báo 10 file thừa dòng trống ở cuối hoặc thiếu ký tự xuống dòng ở cuối. Các file này gồm:
- script và agent trong `.claude/`;
- `.env.example`, `docs/cau-hinh.yaml`;
- tài liệu tham khảo trong `docs/quy-trinh/`;
- `assets/expo.icon/icon.json` của template Expo.

Không ai thấy lỗi này sớm vì pre-commit chưa được cài trên máy, nên nó chỉ chạy trên CI.

## Nguyên nhân gốc

Vì bộ cài đặt `cai-dat.ps1` của bộ chuẩn và template Expo sinh file có ký tự cuối file không đúng chuẩn, mà pre-commit chưa được bật trên máy.

## Cách đúng

- Ngay sau khi cài bộ chuẩn với `-TuDongHoa`, chạy `python -m pre_commit install --hook-type pre-commit --hook-type commit-msg`, rồi `python -m pre_commit run --all-files`. Commit phần hook tự sửa trước lần push đầu tiên.
- Báo lỗi cho bộ chuẩn gốc ở `c:\quy trình chuẩn code`. Nếu không, chạy lại `cai-dat.ps1` sẽ sinh lại lỗi.

## Cách phát hiện sớm

`/kiem-tra` nên chạy `pre-commit run --all-files` khi repo có `.pre-commit-config.yaml`. Trên máy Windows này, hook `check-added-large-files` bị chính sách bảo mật của Windows (Application Control) chặn, nhưng trên CI thì chạy được.

- [ ] Đã thêm thành luật trong AGENTS.md §9 (nếu áp dụng cho AI)
