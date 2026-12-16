# SOP-02 · Nghiên cứu và đăng nhận định thị trường

[Hướng dẫn chung](../AGENTS.md) · Phiên bản 1.0 · 16/12/2026

**Đích** — Một bản tin cho mỗi phiên đã khóa, có nguồn kiểm tra được, phân biệt dữ kiện và quan điểm. Tác vụ market-brief-watchdog.yml chỉ kiểm tra. Tác vụ này không viết hay tự đăng bài.

## 1. Chốt phiên và cấp độ bài

Dùng giờ Việt Nam, lịch trong qa/market-brief-watchdog.mjs và [SOP-03](SOP-03-EOD-UPDATE.md). Trước 15 giờ 15, ngày nghỉ hoặc khi EOD chưa đủ, ghi đúng phiên gần nhất đã xác minh. Không đổi nhãn bài cũ sang hôm nay. Nếu người dùng yêu cầu đúng một ngày chưa khóa, giữ bản nháp và báo thiếu gì.

| Dữ liệu có sẵn | Có thể công bố |
|---|---|
| Chưa khớp ngày hoặc chỉ số chính còn mâu thuẫn | Giữ nháp. Báo nguồn và trường sai. |
| Có dữ kiện nhưng thiếu chuỗi kỹ thuật, thanh khoản hoặc độ rộng đúng phạm vi | Bản tin dữ kiện, nhãn CHƯA ĐÁNH GIÁ và danh sách giới hạn. Nếu chỉ được giao đăng bài chuyên sâu, giữ nháp cho đến khi đủ căn cứ. |
| Có dữ liệu và phương pháp kiểm chứng | Nhận định có điều kiện, nêu rõ dữ liệu bác bỏ luận điểm. |
| Có căn cứ riêng cho từng mã | Có thể thêm kịch bản giao dịch theo [SOP-04](SOP-04-TRADE-LEDGER.md) trong phạm vi được giao. |

## 2. Nghiên cứu và biên tập

1. Ghi ngày, thời điểm lấy, URL và đơn vị. Đối chiếu chỉ số, độ rộng, thanh khoản theo [SOP-05](SOP-05-DATA-QUALITY.md). Phân biệt HOSE với toàn thị trường, khớp lệnh với tổng giao dịch. Không suy diễn từ danh sách mã theo dõi ra toàn sàn.
2. Viết tiêu đề nêu diễn biến chính, kết luận ngắn, ba luận cứ, tác động cho 1–3 tuần và điều kiện làm thay đổi kết luận. Với nhóm dẫn dắt, chỉ nêu khi có bằng chứng về giá tương đối, thanh khoản và so sánh ngành.
3. Khi đủ lịch sử, ghi rõ cửa sổ tính MA20, MA50, thanh khoản bình quân và phương pháp xác định hỗ trợ, kháng cự. Khi thiếu, nêu giới hạn. Không đặt điểm số, tỷ trọng hay mức giá tùy ý.
4. Viết ba kịch bản Nếu – Thì. Mỗi kịch bản có tín hiệu quan sát được, hành động và điều kiện hủy. Phân biệt dữ liệu đóng cửa với nhận xét trong phiên. Soát lại dấu tăng giảm, ngày, tên mã, số liệu giữa tóm tắt và chi tiết.

## 3. Ghi vào website

- Đọc src/index.js, src/data/daily-insights.js và mô-đun gần nhất đã đạt kiểm thử. Tìm ngày và ID trong toàn bộ kho bài, kể cả daily-insights-auto.js. Nếu trùng, chỉnh đúng nguồn đang cung cấp bản đó, không thêm bản thứ hai.
- Với ngày mới, dùng src/data/daily-insights-YYYYMMDD.js theo mẫu hiện hành. Đặt id là market-view-YYYYMMDD và date dạng YYYY-MM-DD. Nhập mô-đun đúng một lần trong src/index.js sau dữ liệu nền và trước app.js. Giữ lịch sử, cập nhật updated bằng ngày lớn nhất.
- Theo validateRenderedBriefShape, kiểm tra title, thesis, sentimentLabel, dataStatus, focus, brief.thesis, brief.actions, dataIntegrity.label và shortLabel trong brief. Cần đúng 3 evidence, đúng 4 metrics và 3 playbook theo thứ tự positive, neutral, risk_off với if và then. Mục độ rộng cần signalParts và detailParts ghép lại đúng văn bản gốc, màu đúng nghĩa.
- Kiểm tra backdrop, levels, sources có nội dung thật. Chỉ dùng HTTPS hợp lệ hoặc PDF nội bộ hợp lệ. Đối chiếu daily-market-policy.mjs và market-decision-brief.mjs. Không dùng số 0 để thay dữ liệu chưa có.

## 4. Nghiệm thu và xử lý sai sót

Chạy từ thư mục gốc trên bản làm việc đủ tệp. Lệnh thứ hai kiểm tra phiên kỳ vọng hiện tại, kể cả khi đang sửa bài cũ.

~~~sh
node --test tests/market-brief-watchdog.test.mjs
node --input-type=module -e 'import {loadState} from "./qa/market-brief-watchdog.mjs"; console.log(loadState("."))'
~~~

- [ ] Kiểm tra trùng ngày, ghi đè bài, mô-đun chưa nhập, đứt chuỗi từ GAP_START. Mốc kiểm tra hiện tại là 01/12/2026. Không suy rộng kết quả cho toàn bộ lịch sử trước mốc.
- [ ] Xuất bản theo [SOP-06](SOP-06-SYSTEM-AUDIT.md). Mở mục Nhận định ngày, đối chiếu tiêu đề, ngày, nguồn, số liệu và ba kịch bản trên màn hình nhỏ và lớn. Chọn bài trước rồi quay lại bài mới.
- [ ] Nếu giá mới hơn bài, giữ cảnh báo chờ bản mới. Không trì hoãn giá hợp lệ chỉ vì thiếu nhận định. Nếu bài sai, giữ lịch sử và ghi lý do sửa theo [SOP-07](SOP-07-RECOVERY.md).
