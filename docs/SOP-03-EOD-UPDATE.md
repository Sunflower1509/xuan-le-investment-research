# SOP-03 · Khóa và cập nhật giá cuối ngày

[Hướng dẫn chung](../AGENTS.md) · Phiên bản 1.0 · 16/12/2026

**Đích** — Toàn bộ danh sách theo dõi cùng phiên, có nguồn đối chiếu. Không cập nhật từng phần lên website. Xác minh giá đóng cửa và khối lượng riêng.

## 1. Lịch vận hành

Các mốc dưới đây là giờ dự kiến từ thứ Hai đến thứ Sáu theo Asia/Ho_Chi_Minh. Đọc lại tệp cấu hình nếu lịch thay đổi.

| Tác vụ trong .github/workflows/ | Giờ Việt Nam | Vai trò |
|---|---|---|
| [eod-daily.yml](../.github/workflows/eod-daily.yml) | 15:27, 16:07, 17:17, 19:17 | Xác minh, cập nhật và triển khai |
| [eod-watchdog.yml](../.github/workflows/eod-watchdog.yml) | 16:47, 17:17 | Kiểm tra chậm phiên và điều phối phục hồi |
| [market-brief-watchdog.yml](../.github/workflows/market-brief-watchdog.yml) | 18:37, 20:17 | Kiểm tra bài và dữ liệu công khai, quyền đọc |

Lịch chính khai báo múi giờ Việt Nam. Hai lịch giám sát hiện dùng UTC. [GitHub có thể chạy trễ hoặc bỏ lượt khi quá tải](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule). Phải xem giờ bắt đầu và kết thúc trong Actions. Hai tác vụ trùng mốc 17:17 không phải lý do để chạy thêm lượt thứ ba.

## 2. Xác định có cần chạy

1. Xác định ngày giao dịch đã kết thúc bằng expectedTradingDate trong qa/market-brief-watchdog.mjs. Mốc 15:15 dùng để xác định phiên dự kiến, không xác nhận nguồn đã đủ. Lịch hiện hỗ trợ 2026–2027. Trước năm tiếp theo, đối chiếu thông báo sở giao dịch, cập nhật lịch và kiểm thử chuyển năm. Không tự đoán ngày nghỉ.
2. Ghi SHA, ngày meta.updated, marketSession.date, số mã duy nhất, các priceDate, phiên công khai và trạng thái sổ. Nếu đang có lượt chạy, theo dõi lượt đó. Khi kho đúng nhưng website chậm, dùng quy trình Pages theo SOP-07.
3. Nếu chỉ được yêu cầu kiểm tra, đọc kết quả và báo chênh lệch. Khi được giao cập nhật và thiếu phiên, mở [Verified EOD market lock and deploy](https://github.com/Sunflower1509/xuan-le-investment-research/actions/workflows/eod-daily.yml), chọn Run workflow trên main và nhập date dạng YYYY-MM-DD đã xác nhận. Lượt thủ công để trống có thể lấy ngày hiện tại trước đóng cửa.
4. Tác vụ có quyền ghi và triển khai. Không dùng để thử dữ liệu giả. Không chạy lại phiên cũ đè phiên mới. Cùng ngày chỉ chạy lại khi cần đối chiếu bản sửa của nhà cung cấp.

## 3. Đọc kết quả từng bước

- scripts/update-eod-market-data.mjs đối chiếu VNDIRECT với CafeF. Khi thiếu dòng hoặc lệch giá, chỉ chấp nhận cơ chế xác minh bổ sung được mã hỗ trợ, ví dụ KBS đúng ngày. Ngoại lệ đã duyệt chỉ áp dụng đúng ngày, mã và giá. Không tạo ngoại lệ mới chỉ để chạy qua.
- Áp dụng [SOP-05](SOP-05-DATA-QUALITY.md). Xác nhận verifiedCount bằng coverageCount, danh sách mã đúng và không trùng. Ghi riêng closeDirectMatched, nguồn dự phòng, ngoại lệ và volumeMismatches. Không đánh đồng khớp giá với khớp khối lượng.
- Kiểm tra VN-INDEX, VN30, HNX-INDEX, độ rộng HOSE và bản giá NT2 riêng. Kiểm tra các ngày, nguồn giá, số liệu trước khi tính sổ. Đối chiếu [SOP-04](SOP-04-TRADE-LEDGER.md).
- Xem xử lý sổ, cập nhật nhãn ngày, cache, phạm vi thay đổi, bước lưu và xác minh sau triển khai. Không để cập nhật EOD sửa giá trị định giá, vùng mua, stop, mục tiêu hoặc nhận định gốc.

## 4. Quyết định

| Kết quả | Hành động |
|---|---|
| verified | Tiếp tục theo dõi đến bước xác minh công khai theo [SOP-06](SOP-06-SYSTEM-AUDIT.md). |
| market-closed hoặc already-current | Đối chiếu ngày kỳ vọng, giải thích vì sao không cần ghi. |
| not-ready hoặc nguồn lỗi | Giữ bản hợp lệ. Ghi mã lỗi, nguồn, lần thử và kiểm tra lượt kế tiếp. |
| stale, skipped hoặc tác vụ khác đã ghi trước | Kiểm tra HEAD mới nhất, không coi lượt bị bỏ qua là đã triển khai. |
| Sai ngày, thiếu mã, giá mâu thuẫn chưa giải quyết | Dừng xuất bản phần bị ảnh hưởng và làm theo [SOP-07](SOP-07-RECOVERY.md). |

Bàn giao ngày phiên, giờ khóa thực, số mã khớp trực tiếp và qua dự phòng, chênh lệch khối lượng, số sự kiện sổ mới, URL lần chạy và ngày hiển thị thật.
