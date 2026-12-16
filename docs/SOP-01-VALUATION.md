# SOP-01 · Đăng và thay thế báo cáo định giá

[Hướng dẫn chung](../AGENTS.md) · Phiên bản 1.0 · 16/12/2026

**Kết quả cần đạt** — Người đọc tìm đúng mã, mở đúng hồ sơ và tải được đúng PDF. Mỗi mã có một bản định giá hiện hành. Bản cũ vẫn truy xuất được theo đường dẫn PDF đã lưu.

## 1. Nhận và đối chiếu

- Xác nhận nguồn PDF, quyền công bố, tên pháp nhân, mã, sàn, ngày phát hành, ngày giá và đơn vị. Kiểm tra trang đầu, bảng kết quả, phụ lục, trang cuối. Với bản quét, đối chiếu số OCR bằng mắt.
- Ghi lại mã băm SHA-256, số trang, đường dẫn bản hiện hành, reportId và SHA trước sửa. Cùng tệp và dữ liệu đã công khai thì trả lại liên kết, tránh đăng trùng.
- Lập bảng đối chiếu từng trường với số trang và đơn vị gốc theo [SOP-05](SOP-05-DATA-QUALITY.md). Nếu bảng tổng hợp và phần kết luận khác nhau, chỉ ra hai giá trị, giữ nháp tới khi xác định được bản đúng.

## 2. Chọn cách cập nhật

| Trường hợp | Thao tác |
|---|---|
| Mã mới | Tạo bản định giá và coverage tương ứng. Xác minh đủ giá đúng phiên, logo, ảnh và nguồn trước khi xuất bản. |
| Bản mới của mã đã có | Lưu PDF mới tại đường dẫn mới. Thay bản hiện hành trong reports, chuyển coverage.reportId sang ID mới. Giữ PDF cũ và ghi lại URL cũ. |
| Đính chính cùng ngày | Lưu tệp có hậu tố phiên bản, giữ một bản hiện hành, ghi rõ nội dung sửa và thời điểm. |
| PDF cũ hơn bản đang chạy | Không hạ phiên bản. Xác định yêu cầu lưu trữ hay thay thế trước khi đổi hồ sơ hiện hành. |
| Báo cáo giao dịch | Dùng loại trading đúng dữ liệu. Không gán mục tiêu giao dịch làm giá trị hợp lý. |

scripts/audit-site.mjs chặn PDF và ảnh báo cáo không còn tham chiếu. Xác minh trước rằng tham chiếu thật tới bản cũ vẫn tồn tại và tệp được đóng gói. Không chèn nguồn giả vào nhận định, không xóa tệp cũ hay tắt kiểm tra để ép triển khai. Nếu phải thêm cơ chế lưu trữ, tách thành thay đổi có kiểm thử trước khi thay báo cáo. Nếu tệp cũ bị loại hoặc liên kết cũ không còn được hỗ trợ, dừng thay thế, xử lý lưu trữ trước. ID hồ sơ cũ và URL PDF là hai liên kết khác nhau.

## 3. Tạo bản thay đổi

1. Đặt PDF trong reports/ với tên ASCII, ví dụ GMD_YYYY-MM-DD.pdf. Dùng tên hợp lệ theo quy ước kho và kiểm tra tệp mở được. Không ghi đè nhầm bản khác.
2. Trong src/data/research-data.js, đối chiếu reports và coverage. Kiểm tra id, ticker, company, exchange, date, file, marketPrice, marketPriceDate, baseValue, rangeLow, rangeHigh, method, recommendation, status, summary và visual. Chỉ ghi calculationBase khi có giá trị tính chính xác từ nguồn.
3. So khớp action giữa hai nơi, nhất là basisDate, eligibility, vùng hoặc ngưỡng một phía, stop, targets, condition và hạn hiệu lực nếu có. Không tự chuyển CHỜ thành CÓ MUA. Không dùng giá trong PDF để thay giá EOD.
4. Đối chiếu visual.src và visual.alt, ảnh WebP trong assets/images/reports/, nhận diện trong src/data/company-logos.js và src/data/company-visuals.js. Dùng các bước đồng bộ của pages.yml trong bản thử. Kiểm tra danh sách tệp phát sinh trước khi chấp nhận.

## 4. Nghiệm thu

- [ ] Không trùng ID, bộ mã–loại–ngày hoặc mã định giá hiện hành. Mỗi coverage liên kết đúng mã và báo cáo.
- [ ] Chênh lệch định giá, R/R và cảnh báo được đối chiếu theo [SOP-04](SOP-04-TRADE-LEDGER.md). Sổ vị thế đã khóa không bị viết lại theo báo cáo mới.
- [ ] Chạy [SOP-06](SOP-06-SYSTEM-AUDIT.md). Tìm bằng mã, mở chi tiết, so sánh, tải PDF và kiểm tra lại ngày, ảnh, số trang, mã băm. Kiểm tra URL PDF cũ nếu thay thế.
- [ ] Gửi liên kết hồ sơ thực tế lấy từ website, PDF mới, phiên bản cũ và ngoại lệ. Nếu sai tệp hoặc sai số trọng yếu, thực hiện [SOP-07](SOP-07-RECOVERY.md).
