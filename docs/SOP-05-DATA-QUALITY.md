# SOP-05 · Tiêu chuẩn kiểm chứng dữ liệu

[Hướng dẫn chung](../AGENTS.md) · Phiên bản 1.0 · 16/12/2026

**Phạm vi** — Giá, chỉ số, khối lượng, tài chính doanh nghiệp, khuyến nghị, bài phân tích và số liệu hiển thị. Áp dụng trước khi thay đổi dữ liệu và một lần nữa trên bản công khai.

## 1. Phiếu kiểm chứng cho từng dữ kiện trọng yếu

| Trường | Nội dung cần ghi |
|---|---|
| Đối tượng | Mã, sàn, pháp nhân, kỳ hoặc ngày giao dịch |
| Dữ kiện | Tên chỉ tiêu, giá trị gốc, đơn vị, giá trị sau quy đổi |
| Nguồn | URL trực tiếp hoặc PDF và trang, ngày phát hành, giờ truy xuất Việt Nam |
| Đối chiếu | Nguồn độc lập, phạm vi, giá trị, độ lệch và cách xử lý |
| Căn cứ | Công thức, giả định, người hoặc tác vụ kiểm tra, trạng thái |
| Truy nguyên | ID báo cáo, ngày bài, SHA hoặc URL lần chạy |

Ưu tiên công bố sở giao dịch, doanh nghiệp, báo cáo kiểm toán và tài liệu gốc. Hai bài đăng lại cùng một thông cáo chỉ cho một nguồn gốc. Không dùng tiêu đề, ảnh cắt hoặc trích đoạn tìm kiếm làm căn cứ duy nhất. Giữ bằng chứng nhạy cảm ngoài kho công khai.

## 2. Ma trận kiểm tra

| Dữ liệu | Kiểm tra bắt buộc | Khi không đạt |
|---|---|---|
| Giá EOD | Đúng ngày và mã, đồng/cp, OHLC dương, thấp nhất ≤ mở và đóng ≤ cao nhất, so nguồn thứ hai | Giữ phiên hợp lệ, xử lý theo [SOP-03](SOP-03-EOD-UPDATE.md) |
| Biến động | (Đóng cửa / tham chiếu − 1) × 100, dùng tham chiếu đúng phiên và cơ sở điều chỉnh | Kiểm tra quyền, đơn vị và độ chính xác nguồn |
| Khối lượng | Số nguyên không âm, cùng phạm vi khớp lệnh, phân biệt thỏa thuận và đơn vị lô | Thiếu khác 0. Nếu lệch, ghi hai giá trị, chênh tuyệt đối và % theo nguồn chính khi mẫu khác 0 |
| Chỉ số | Ngày phiên, điểm, thay đổi điểm và %, độ rộng đúng sàn, số mã sàn không vượt số mã giảm | Chưa công bố kết luận dựa trên dữ liệu xung đột |
| Báo cáo tài chính | Kỳ riêng lẻ hay lũy kế, hợp nhất hay riêng, lợi nhuận cổ đông công ty mẹ, đơn vị, bản điều chỉnh | Dừng phép so sánh khác cơ sở |
| Định giá | Phương pháp và ngày báo cáo, số cổ phiếu, khoảng giá hợp lý, mốc tính và mốc làm tròn | Ghi rõ trường chưa tái tính được |
| Nội dung | Tên mã, ngày giá, hướng tăng giảm, đồ thị, liên kết và kết luận nhất quán | Sửa bản nháp hoặc đính chính công khai |

## 3. Các phép đối chiếu thường gặp

- Upside (%) = 100 × (giá trị cơ sở / giá cùng đơn vị − 1). Kiểm tra thứ tự ưu tiên trong valuationBase của priority-engine.mjs gồm calculationBase, baseValue trong báo cáo, sau đó baseValue của action. Nếu chưa có mốc dương, không tính. Công khai cơ sở chưa làm tròn khi khác số hiển thị.
- P/E dùng EPS cùng kỳ và cơ sở pha loãng đã nêu. P/B dùng giá trị sổ sách mỗi cổ phiếu cùng cơ sở. Nếu mẫu số không phù hợp, nêu giới hạn thay vì suy ra rẻ hay đắt. Với DCF, kiểm tra dòng tiền, tỷ lệ chiết khấu, tăng trưởng dài hạn, quy đổi giá trị doanh nghiệp sang vốn chủ và số cổ phiếu nếu có bảng tính gốc.
- Không xác nhận đã kiểm toán toàn bộ mô hình chỉ bằng cách kiểm tra phép chia trên website. Tách kết quả đối chiếu PDF, tái tính công thức hiển thị và tái lập mô hình.
- Với MA hoặc thanh khoản bình quân, ghi rõ đã gồm phiên hiện tại hay chưa, nguồn, số phiên thực có, cách điều chỉnh. Không trộn giá sau quyền và vùng giá trước quyền. Không tự sửa điều kiện lịch sử.
- Với chênh lệch khối lượng, mã hiện hành ưu tiên nmVolume của VNDIRECT. Khi hai nguồn lệch, ghi rõ giới hạn nếu dùng để đánh giá dòng tiền. Không tự bình quân hai nguồn.

## 4. Quyết định

**Đạt** khi các dữ kiện quyết định kết luận có nguồn và nhất quán. **Đạt có cảnh báo** khi sai khác đã được khoanh vùng, chính sách cho phép và không làm thay đổi kết luận. **Chưa đạt** khi thiếu căn cứ trọng yếu, sai ngày, khác mã, có khả năng sai đơn vị hoặc thay đổi quyết định. Dừng phần bị ảnh hưởng, mô tả cách xác minh tiếp và chỉ công bố phạm vi đã được giao.
