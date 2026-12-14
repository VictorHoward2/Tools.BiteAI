---
name: biteai-checkout-fulfillment
description: Design or implement BiteAI payment confirmation, idempotent order fulfillment, delivery, reconciliation, and refunds.
---

# Thanh toán và giao hàng BiteAI

Mục tiêu là mỗi khoản thanh toán hợp lệ được đối soát với đúng đơn và cấp đúng quyền hoặc số lượng, kể cả khi webhook gửi lại hoặc nguồn hàng phản hồi chậm.

1. Chốt báo giá, kỳ hạn, số lượng, thông tin giao hàng cần thiết và mã tham chiếu thanh toán cho đơn. Phân biệt thời điểm hết hạn đơn với thời điểm hết hạn của sản phẩm.
2. Xác nhận thanh toán từ phía máy chủ theo cơ chế của cổng. Xác thực sự kiện, so khớp đơn, số tiền và tiền tệ. Lưu định danh sự kiện hoặc giao dịch và chuyển trạng thái cùng dữ liệu cần để tiếp tục giao. Trang khách quay lại từ cổng có thể hiển thị trạng thái đang chờ.
3. Lưu yêu cầu cấp hàng cùng định danh ổn định trước khi gọi nguồn. Một đơn có thể có nhiều lượt giao hợp lệ, nhưng mỗi dòng hàng và số lượng chỉ được ghi nhận một lần. Áp dụng quy tắc đối soát của `biteai-supplier-integration` khi kết quả chưa rõ hoặc có báo giao thiếu.
4. Chỉ đánh dấu đã giao khi có kết quả cấp quyền hoặc dữ liệu nhận hàng tương ứng. Hạn chế truy cập dữ liệu giao hàng cho chủ đơn. Với gói thủ công, đưa đơn vào hàng đợi xử lý và cho khách biết bước tiếp theo. Khi thiếu hàng sau thanh toán, chuyển sang xử lý ngoại lệ theo chính sách bán hàng của đơn.
5. Lưu dấu vết giao dịch hoàn tiền. Khi cổng hoặc nguồn timeout sau yêu cầu, đối soát trước khi thử lại. Hiển thị trạng thái chờ và số tiền thực tế đã hoàn khi có xác nhận.

Chọn cách lưu và thực thi phù hợp với kiến trúc dự án. Bảo toàn xử lý duy nhất khi có hai worker, khi sự kiện đến sai thứ tự hoặc khi tiến trình dừng giữa lúc nhận phản hồi và lưu kết quả. Dùng dữ liệu giả hoặc sandbox để diễn tập trước khi kết nối chạy thật.
