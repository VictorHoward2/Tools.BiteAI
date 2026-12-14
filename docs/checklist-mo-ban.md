# Checklist mở bán BiteAI

Khách hàng là cá nhân và nhóm nhỏ mua trên điện thoại. Bản đầu lấy toàn bộ gói bán của Shop Xoài Non, kể cả gói hết hàng, với giá BiteAI bằng 110% giá shop. Khách thấy tổng tiền phải trả, kỳ hạn hoặc hạn mức và cách nhận gói.

## 1. Chọn hàng

- [x] Chọn toàn bộ 22 gói bán trong danh mục Shop Xoài Non cho bản mẫu. Mục `test api` dùng để kiểm thử tích hợp và được ẩn khỏi cửa hàng.
- [x] Tính giá từng gói bằng giá nguồn nhân 1,10, làm tròn tới đồng. Giá và kho trong bản mẫu là ảnh chụp tại lúc đọc danh mục.
- [x] Chốt cách xử lý bảo hành. Khách gửi cho BiteAI, BiteAI chuyển nội dung để Shop Xoài Non xử lý, rồi phản hồi lại cho khách.

## 2. Duyệt trải nghiệm mua trên điện thoại

- [x] **Mình** dựng bản mẫu trang chủ, tìm kiếm, chi tiết gói, giỏ, thanh toán và Đơn mua với nhận diện riêng của BiteAI.
- [x] **Mình** hiển thị tổng tiền, thời hạn, cách nhận và bảo hành trước nút Mua ngay.
- [ ] **Cậu** thử mua một gói bằng một điện thoại, sau đó thử giỏ có hai món.
- [ ] **Cả hai** duyệt bản mẫu khi khách tìm được gói, hiểu số tiền phải trả và tìm lại được nơi nhận hàng.

Chạy `node preview.mjs` rồi mở `http://127.0.0.1:4173`. Các nút thanh toán, giao hàng và hỗ trợ dùng dữ liệu mô phỏng. Giỏ, đơn và yêu cầu hỗ trợ được lưu trong trình duyệt đang dùng.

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
