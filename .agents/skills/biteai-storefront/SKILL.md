---
name: biteai-storefront
description: Design or implement BiteAI's Vietnamese mobile storefront, product pages, checkout UI, and order tracking for individuals and small teams.
---

# Giao diện cửa hàng BiteAI

Thiết kế theo luồng khách chọn gói → xem điều kiện → thanh toán → nhận hàng hoặc theo dõi đơn. Dùng tiếng Việt và hiển thị giá bằng đồng.

- Ưu tiên điện thoại. Trình bày danh sách gói bằng thẻ hoặc hàng gọn. Nếu cần bảng so sánh, dùng tối đa ba cột và giữ giá, kỳ hạn, cách giao nhìn thấy được trên màn hình hẹp.
- Thẻ gói hiển thị tên, giá phải trả, kỳ hạn hoặc hạn mức, và cách nhận hàng. Trang chi tiết làm rõ chủ sở hữu tài khoản, số chỗ, thời hạn kích hoạt, yêu cầu của khách và phạm vi bảo hành. Gói credit ghi rõ đơn vị định mức và thời điểm hết hạn nếu có.
- Hiển thị tổng tiền và kỳ hạn trước khi khách trả. Chỉ yêu cầu thông tin cần thiết để giao hàng, ví dụ email nhận lời mời. Luồng nhận hàng cần cho khách biết mình đang chờ thanh toán, đang được cấp hàng, đã nhận hàng hay cần hỗ trợ.
- Cho trạng thái hết hàng, chưa xác nhận tồn kho và xử lý thủ công cách hiển thị phù hợp. Chỉ dùng nhãn giao tự động hoặc hứa thời gian giao khi luồng thực tế đáp ứng được.
- Kiểm tra trên màn hình khoảng 360 px và desktop, gồm thao tác bằng bàn phím, thông báo lỗi đọc được và vùng chạm đủ rộng. Dùng dữ liệu giả lập có đủ tình huống nếu backend đang hình thành.

Khi công việc thay đổi cách hiển thị giá hoặc điều kiện bán, dùng thêm `biteai-catalog-pricing`. Khi kết nối nút thanh toán với trạng thái giao hàng, dùng `biteai-checkout-fulfillment`.
