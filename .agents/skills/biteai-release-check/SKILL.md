---
name: biteai-release-check
description: Verify BiteAI's mobile shopping and automated order flows before release, using sandbox payments and simulated supplier responses.
---

# Kiểm tra trước khi mở bán

Chạy các kiểm tra theo phạm vi thay đổi. Trước lần mở bán đầu tiên, kiểm tra trọn luồng từ lúc khách chọn sản phẩm đến lúc thấy kết quả giao trên màn hình điện thoại. Dùng môi trường thử, dữ liệu giả hoặc sandbox.

- **Danh mục và giá.** Chọn một gói tháng, một gói nhiều chỗ và một gói credit. Đối chiếu giá hiển thị, tổng tiền khi thanh toán, hạn mức, thời hạn và ngưỡng dưới 300.000đ/người/tháng. Diễn tập nguồn thay đổi giá, hết hàng và trả dữ liệu tồn kho cũ.
- **Thanh toán.** Kiểm tra thành công, thất bại hoặc hủy, callback bị lặp, callback sai số tiền và sự kiện đến sai thứ tự. Quan sát số đơn được xác nhận và số lần hệ thống thực sự yêu cầu giao hàng.
- **Giao hàng.** Mô phỏng cấp thành công, giao thiếu, timeout sau khi nguồn đã nhận lệnh, khởi động lại tiến trình đang giao và một SKU xử lý thủ công. Kiểm tra trạng thái cuối, số lần trừ tiền giả lập và khả năng đối soát bằng mã tham chiếu.
- **Hoàn tiền và quyền truy cập.** Kiểm tra hoàn tiền theo chính sách, retry sau timeout, khách khác truy cập đơn, và dữ liệu nhạy cảm xuất hiện trong log hoặc trên giao diện. Dùng một thiết bị hoặc viewport di động để kiểm tra các thông báo lỗi và đường dẫn nhận hàng.

Báo kết quả theo tình huống, quan sát và phần chưa xác minh. Ghi rõ kiểm tra nào dùng mô phỏng. Khi một cấu hình thật chưa có, xác thực phần còn lại và nêu phần cần kiểm tra khi kết nối production.
