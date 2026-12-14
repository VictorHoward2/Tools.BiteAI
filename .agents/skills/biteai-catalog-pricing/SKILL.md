---
name: biteai-catalog-pricing
description: Define BiteAI product listings, variants, availability, and VND retail prices under the per-user monthly ceiling.
---

# Danh mục và định giá BiteAI

Phục vụ cá nhân và nhóm nhỏ. Lưu mỗi biến thể với định danh nội bộ và liên kết riêng đến mã của nhà cung cấp. Phân biệt tài khoản cấp sẵn, slot thành viên, nâng cấp thủ công và credit API để khách biết mình nhận gì.

- Ghi giá nhập, đơn vị tiền tệ, phí ảnh hưởng đến giá vốn và mốc tỷ giá nếu có. Giữ riêng giá nhập, giá bán và báo giá đã chốt cho đơn. Khi giá nguồn thay đổi, cập nhật giá bán theo chính sách hiện có và giữ số tiền của đơn đã chốt.
- Với gói theo kỳ, giá bán quy đổi phải **dưới** 300.000đ/người/tháng. Tính từ tổng số tiền khách phải trả chia cho số tháng và số chỗ thực sự được cấp. Hiển thị cả tổng trả trước lẫn đơn giá quy đổi. Giá đúng 300.000đ nằm ngoài phân khúc.
- Với credit trả trước, nêu số credit hoặc đơn vị sử dụng, thời hạn và mức nạp tối thiểu. Khi thiết kế gói cho phân khúc dưới 300.000đ, đặt ngân sách hoặc hạn mức chi tiêu rõ cho từng người dùng. Giá mua credit của nhà cung cấp và giá bán gói cho khách là hai dữ liệu riêng.
- Lưu kỳ hạn, hạn mức, loại giao hàng, tồn kho, thời điểm kiểm tra và bảo hành theo từng biến thể. Khi tên và mô tả từ nguồn mâu thuẫn, giữ cả hai giá trị để đối chiếu và tránh đưa điều kiện chưa xác minh vào trang bán.
- Chỉ mô tả nguồn là chính hãng hoặc được phép bán lại khi có căn cứ cho SKU đó. Tồn kho từ API là ảnh chụp tại thời điểm đọc. Khi dữ liệu hết hạn hoặc nguồn lỗi, hiện trạng thái chưa xác nhận và kiểm lại trước khi chốt đơn.

Khi cần lấy dữ liệu từ nguồn, dùng `biteai-supplier-integration`. Dùng bộ dữ liệu mẫu để kiểm tra một gói cá nhân, một gói nhiều chỗ và một sản phẩm credit.
