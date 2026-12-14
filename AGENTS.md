# Quy trình Git của BiteAI

- `origin/main` là nhánh chính của repo `VictorHoward2/Tools.BiteAI`.
- Khi bắt đầu công việc trong repo, chạy `git status --short --branch` và `git fetch --prune origin`. Nếu nhánh hiện tại chỉ chậm hơn nhánh theo dõi, cập nhật bằng `git pull --ff-only` khi thao tác giữ được các thay đổi đang làm.
- Nếu lịch sử phân nhánh hoặc có xung đột, kiểm tra hai phía và giữ nguyên phần việc đang làm. Báo người dùng khi việc hợp nhất cần quyết định về nội dung. Tránh ghi đè lịch sử và dùng `git push` thông thường.
- Sau khi hoàn thành và kiểm tra thay đổi, xem lại diff, chỉ stage các tệp thuộc phạm vi công việc, commit với mô tả rõ ràng và push lên nhánh theo dõi. Nếu push bị từ chối vì có commit mới, fetch và kiểm tra lại trước khi thử tiếp.
- Giữ khóa API, thông tin xác thực và cấu hình cục bộ chứa bí mật ngoài commit. Kiểm tra lại trạng thái repo sau khi push.
