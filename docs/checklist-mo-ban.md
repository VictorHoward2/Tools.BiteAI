# Checklist mở bán BiteAI

Khách hàng là cá nhân và nhóm nhỏ mua trên điện thoại. Với gói theo kỳ, giá bán cuối cùng phải dưới 300.000đ/người/tháng. Khách thấy cả tổng tiền phải trả trước. Gói credit cần ghi lượng sử dụng, hạn dùng và giới hạn chi tiêu.

## 1. Chọn hàng

Giá vốn và kho dưới đây do API nhà cung cấp trả về ngày 14/12/2026. Các số liệu dùng để sàng lọc, cần đọc lại trước khi chốt giá. Danh sách gồm các ứng viên đại diện cho những cách giao hàng khác nhau.

- [ ] **ElevenReader Ultra 12 tháng** — Store AI Online, mã `ba8f7f7b`, 50.000đ, kho 29. Giao mã đọc văn bản thành giọng nói. Ứng viên cho luồng thử đầu tiên. Cậu xác nhận quyền phân phối, hạn kích hoạt 7 ngày và mâu thuẫn giữa bảo hành 24 giờ ở tên gói với 1 tháng sau kích hoạt trong mô tả.
- [ ] **Gemini Plus 12 tháng** — Store AI Online, mã `7ab42828`, 58.000đ, kho 84. Giao link kích hoạt. Cậu xác nhận điều kiện áp dụng cho khách Việt Nam, yêu cầu phương thức thanh toán và chi phí khi gia hạn.
- [ ] **Notion Business 3 tháng** — Store AI Online, mã `04a27ec5`, 30.000đ, kho 7. Giao mã, shop ghi 300 credit/tháng. Cậu xác nhận quyền áp dụng cho workspace đang dùng, số thành viên hưởng quyền lợi và cách tính phí sau ưu đãi.
- [ ] **Canva Pro 1 tháng** — Shop Xoài Non, mã `local_71`, 9.900đ, kho 14. Shop ghi bảo hành 30 ngày. Cậu xác nhận hình thức cấp quyền, quyền bán lại và quyền truy cập thiết kế của khách khi hết hạn.
- [ ] **Credit API cho nhóm nhỏ** — HEX hoặc IndieRouter. Mình tính giá vốn từ số token đầu vào và đầu ra theo từng model. Cậu xác nhận điều kiện reseller và ngân sách trả trước. Hai bên chốt một gói credit có mức chi rõ ràng sau khi có giá nhập thực tế.

Mình cập nhật giá, kho và điều kiện của từng mã. Cậu lấy xác nhận thương mại từ nhà cung cấp. Hai bên chốt một sản phẩm chạy thử, giá bán và phương án đổi hoặc hoàn khi giao lỗi.

## 2. Duyệt trải nghiệm mua trên điện thoại

- [ ] **Mình** dựng bản mẫu trang chủ, tìm kiếm, chi tiết gói, giỏ, thanh toán và Đơn mua với nhận diện riêng của BiteAI.
- [ ] **Mình** hiển thị tổng tiền, thời hạn, cách nhận và bảo hành trước nút Mua ngay.
- [ ] **Cậu** thử mua một gói bằng một điện thoại, sau đó thử giỏ có hai món.
- [ ] **Cả hai** duyệt bản mẫu khi khách tìm được gói, hiểu số tiền phải trả và tìm lại được nơi nhận hàng.

## 3. Chuẩn bị tài khoản và dữ liệu

- [ ] **Cậu** chọn tên miền, email hỗ trợ, cổng thanh toán và tài khoản nhận tiền. Tạo lại key của hai bot qua kênh quản lý bí mật.
- [ ] **Mình** dựng cơ sở dữ liệu, màn hình quản trị và cơ chế để khách xác thực, tra lại đơn trên thiết bị khác.
- [ ] **Mình** nối danh mục nguồn đầu tiên, ánh xạ đúng biến thể, xử lý hết hàng hoặc đổi giá và lưu giá đã chốt theo đơn.

## 4. Thanh toán và giao hàng

- [ ] **Mình** làm Mua ngay, giỏ hàng và thanh toán QR kèm thông tin chuyển khoản để khách thao tác trên cùng điện thoại.
- [ ] **Mình** xác nhận thanh toán tại máy chủ, so khớp mã đơn và số tiền, xử lý thông báo trùng.
- [ ] **Mình** giao theo từng món, lưu mã đối soát của nguồn và cho phép khách quay lại nhận hàng sau khi đóng trang.
- [ ] **Cả hai** kiểm tra một đơn thử thành công và một đơn nguồn phản hồi chậm. Đối chiếu số lần trừ tiền và quyền lợi khách nhận được.

## 5. Hậu mãi và mở bán thử

- [ ] **Mình** làm hàng chờ giao lỗi, nút yêu cầu bảo hành theo món, trạng thái đổi hàng và hoàn tiền.
- [ ] **Cậu** chốt giờ hỗ trợ, thời gian phản hồi, quyền duyệt hoàn và mẫu trả lời khách.
- [ ] **Mình** kiểm thử giao thiếu, hết hàng sau thanh toán, callback lặp, hoàn tiền và quyền truy cập đơn trên điện thoại.
- [ ] **Cậu** duyệt sản phẩm, ngân sách thật và thời điểm mở bán.
- [ ] **Cả hai** đối chiếu đơn thật đầu tiên từ tiền thu, phí, tiền nguồn trừ đến sản phẩm đã giao và lãi gộp. Dùng kết quả để chọn gói bổ sung.
