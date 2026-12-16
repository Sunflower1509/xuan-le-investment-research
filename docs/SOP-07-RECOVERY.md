# SOP-07 · Xử lý sự cố, đính chính và phục hồi

[Hướng dẫn chung](../AGENTS.md) · Phiên bản 1.1 · 17/12/2026

**Ưu tiên** — Giữ bản dữ liệu hợp lệ gần nhất, ngăn sai lệch lan sang nhận định và sổ, bảo toàn bằng chứng. Chỉ thực hiện thao tác ghi trong phạm vi đã được giao.

## 1. Phân loại và khoanh vùng

| Mức | Dấu hiệu | Xử lý đầu tiên |
|---|---|---|
| P0 | Sai mã, sai đơn vị, sai phiên ảnh hưởng khuyến nghị, mất lịch sử, nhầm PDF trọng yếu hoặc trang ngừng phục vụ | Báo ngay phạm vi ảnh hưởng. Dừng phát hành phần lỗi. Lưu bản hiện tại và xác định bản tốt gần nhất. |
| P1 | Chậm giá, thiếu bài, sổ lệch, PDF không mở, triển khai thất bại | Xác định bước đầu tiên thất bại và luồng đang chạy trước khi thử lại. |
| P2 | Lỗi trình bày, dấu tiếng Việt, ảnh phụ hoặc tối ưu hiệu năng | Ghi bước tái hiện, sửa riêng, kiểm tra hồi quy. |

Lưu thời điểm Việt Nam, phiên, mã, URL, SHA trước và sau, run ID, bước lỗi, kết quả mong đợi, thực tế và log đã che dữ liệu nhạy cảm. SHA tốt phải có bằng chứng triển khai và xác minh. Không mặc định commit ngay trước là bản tốt.

## 2. Chọn hướng xử lý

| Quan sát | Cách xử lý |
|---|---|
| Giá trong kho cũ và trang cũng cũ | Kiểm tra lịch nghỉ, múi giờ, hàng đợi, phản hồi nguồn và mã thiếu. Theo [SOP-03](SOP-03-EOD-UPDATE.md) khi đủ điều kiện. |
| Kho đúng nhưng website cũ | Kiểm tra Pages đang chạy, SHA và artifact. Nếu không có lượt phù hợp, chạy lại Pages trên main đã kiểm chứng khi được phép. Không lấy lại giá chỉ để làm mới giao diện. |
| Bài chưa có trong kho | Kiểm tra ngày, nháp và nguồn. Chỉ đăng khi có yêu cầu xuất bản và đủ căn cứ theo [SOP-02](SOP-02-MARKET-INSIGHT.md). |
| Kho có bài nhưng không hiển thị | Kiểm tra import, ID, ngày, schema, lỗi JavaScript, bản build và mã băm. Không thêm bản thứ hai cùng phiên. |
| PDF hoặc ảnh bị lỗi | Kiểm tra chữ hoa thường, ký tự tên tệp, đường dẫn, tham chiếu, kích thước và mã băm. Khôi phục đúng tệp từ phiên bản đã xác minh. |
| Sổ lệch hoặc sự kiện trùng | Bảo toàn sổ, xác định tradeId đầu tiên sai. Mô phỏng và đối soát theo [SOP-04](SOP-04-TRADE-LEDGER.md). Không tự xóa sự kiện. |
| Nguồn đổi định dạng hoặc phản hồi thiếu | Lưu mẫu đã loại dữ liệu nhạy cảm, bổ sung ca kiểm thử trước khi sửa bộ đọc. Không đổi ô trống thành 0 hoặc bỏ qua kiểm chứng. |
| CI lỗi hay chạy trùng | Đọc bước lỗi đầu tiên. Lỗi mạng tạm thời có thể thử lại có giới hạn sau khi xác nhận chưa ghi trùng. Lỗi mã hoặc dữ liệu cần bản sửa và kiểm thử trước khi chạy lại. |

## 3. Phục hồi có kiểm soát

1. Xác định thay đổi tối thiểu cần đảo. Kiểm tra main mới nhất và các cập nhật hợp lệ xuất hiện sau sự cố. Sao lưu riêng tệp bị ảnh hưởng và mã băm trước thao tác.
2. Thử trên nhánh riêng. Với commit chỉ chứa lỗi đã xác định, có thể dùng git revert --no-commit trên bản làm việc sạch để xem trước. Với commit trộn nhiều nội dung, tạo bản sửa chọn lọc. Không reset cả kho về ngày cũ, không force push, không xóa lịch sử.
3. Đối với sai sót nội dung, giữ bản gốc trong lịch sử, ghi thời điểm, nội dung cũ và mới, lý do, nguồn và tác động tới kết luận. Nếu phải thu hồi hoặc xóa nội dung ngoài quyền đã giao, báo chủ website quyết định. Không tự công bố thông tin riêng tư trong ghi chú.
4. Nếu sửa giá, xác định tác động đến chỉ số, vùng giá, P&L, sổ và bản tin. Không đẩy ngược ngày EOD hoặc tự thay đổi vị thế lịch sử. Lập bảng chênh lệch và xử lý theo đúng thẩm quyền.
5. Chạy [SOP-06](SOP-06-SYSTEM-AUDIT.md), kiểm tra lại đúng tình huống từng lỗi và ít nhất một chức năng liên quan. Chỉ đóng sự cố khi website và dữ liệu nguồn khớp.

## 4. Biên bản đóng sự cố

- Mã sự cố, thời điểm phát hiện và phục hồi, mức độ.
- Phạm vi, nguyên nhân đã xác minh hoặc phần còn chưa rõ.
- SHA bản lỗi, SHA bản sửa, liên kết lần chạy và URL đã kiểm tra.
- Dữ liệu bị ảnh hưởng, dữ liệu được giữ nguyên, kết quả chạy lặp.
- Bài kiểm thử bổ sung, cách phòng ngừa và phần còn phải theo dõi.

Nếu chưa xác minh được, ghi **chưa phục hồi xong** và nêu chính xác bước còn vướng.

## Xác minh sau khi yêu cầu phục hồi

Xem [đối soát Đợt 3](PHASE-3.md). Khi phải chạy lại hoặc có tác vụ trùng, watchdog kiểm tra ngày EOD công khai tối đa 15 lần, cách nhau 30 giây, rồi đọc lại main và sổ. Nếu quá hạn, mở Actions kiểm tra tác vụ đang chạy trước khi thử lại. Nếu web đi trước hoặc mất nhãn ngày, dừng và đối chiếu SHA. Chỉ đóng sự cố sau khi xác minh thêm đúng gói JS và bài nhận định bằng market-brief-watchdog. Ghi giờ phát hiện, SHA, link lần chạy và giờ xác nhận.
