---
name: biteai-supplier-integration
description: Integrate Shop Xoai Non, Store AI Online, HEX, or IndieRouter into BiteAI for catalog sync and supplier order or customer provisioning operations.
---

# Tích hợp nguồn hàng BiteAI

Chọn tích hợp theo loại hàng. Hai bot cung cấp danh mục và giao hàng theo đơn qua ví. HEX và IndieRouter phục vụ cấp quyền truy cập hoặc credit API theo chương trình reseller. Kiểm tra tài liệu hiện hành trước khi triển khai tích hợp thật.

- Chuẩn hóa mã SKU, tiền tệ, giá, tồn kho hoặc khả năng cấp, hình thức giao và thời điểm đồng bộ. Lưu mã đơn hoặc mã cấp quyền của nguồn để đối soát. Giữ thông tin xác thực ở backend và che dữ liệu nhận hàng trong log, trace và fixture.
- **Shop Xoài Non** có báo giá và tồn kho trước khi mua, tạo đơn bằng `Idempotency-Key`, rồi đọc trạng thái và lấy hàng khi đơn hoàn tất. Kiểm tra điều kiện giữ giá và thời gian chống trùng trước khi dựa vào chúng. [Tài liệu](https://shopxoainon.online/api/docs)
- **Store AI Online** có API sản phẩm, số dư, mua và tra cứu đơn. Dùng HTTPS và header xác thực. Quickstart mô tả cửa sổ chống mua trùng 10 phút. Nếu đã gửi lệnh mua và kết quả chưa rõ, tra cứu và đối soát trước khi gửi yêu cầu khác, đặc biệt sau cửa sổ đó. Số lượng giao thực tế có thể khác số lượng yêu cầu. [Quickstart](https://api-tgbot.testflighty.com/t/MAR/api-guide) · [Tham chiếu API](https://api-tgbot.testflighty.com/t/MAR/api-guide/reference)
- **HEX** có Reseller API dành cho tài khoản được duyệt. Tách thao tác tạo khách và chuyển credit để đối soát từng thao tác nếu một bước lỗi. [Reseller API](https://hexapi.io/docs/reseller-api)
- **IndieRouter** có Management API để tạo workspace và key theo khách. Kiểm tra quyền reseller, cấu hình nạp trước và hạn mức có thể đặt trước khi chọn cách cấp dịch vụ. [Chương trình đối tác](https://indierouter.ai/partners/)

Tách thao tác chỉ đọc khỏi thao tác có thể trừ tiền hoặc cấp quyền. Khi triển khai và kiểm thử, dùng mô phỏng hoặc sandbox nếu có. Chỉ nạp tiền, đặt đơn thật hoặc cấp quyền production trong phạm vi được người dùng giao. Khi mất xác nhận sau thao tác ghi, dừng retry mù và trả về trạng thái chờ đối soát.
