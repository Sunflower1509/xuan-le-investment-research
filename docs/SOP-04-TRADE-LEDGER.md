# SOP-04 · Quản trị vị thế, P&L và R/R

[Hướng dẫn chung](../AGENTS.md) · Phiên bản 1.0 · 16/12/2026

**Đích** — Tái lập được từng sự kiện từ điều kiện đã khóa, ngày và nguồn giá. Tách sổ nghiên cứu, danh mục tham khảo và lệnh môi giới thực tế.

## 1. Đọc đúng dữ liệu

- Sổ gốc là src/data/trade-ledger.json. Kiểm tra bằng src/scripts/trade-ledger.mjs. Điều kiện giá trong src/scripts/action-trigger.mjs, chính sách thoát trong src/scripts/trade-exit-policy.mjs và xử lý trong scripts/process-trade-ledger.mjs.
- Danh mục tham khảo và khuyến nghị riêng có dữ liệu và lịch sử loại riêng. Thay đổi so với trung điểm vùng mua không phải P&L thực hiện. Kiểm tra snapshot NT2 độc lập với coverage khi cùng ngày. Nếu khác giá hoặc cũ phiên, chưa dùng để kết luận trạng thái mới.
- Xác nhận nguồn, ngày, đơn vị, sự kiện quyền và hiệu lực theo [SOP-05](SOP-05-DATA-QUALITY.md). Khi chỉ kiểm tra, làm việc trên bản sao, không cập nhật sự kiện thật.

## 2. Đối chiếu vòng đời

1. Với mỗi tradeId, kiểm tra duy nhất một activated, ID sự kiện không trùng, ngày khóa không sau kích hoạt, mã khớp, giá dương và nguồn hợp lệ. Kiểm tra riêng xác nhận thủ công và tự động.
2. Tự động hóa dùng chuyển trạng thái giữa hai giá đóng cửa và điều kiện đã khóa. Kiểm tra cùng ngưỡng, eligibility active, không có vị thế mở trùng hoặc vừa đóng cùng lượt. Không suy ra giao dịch thật chỉ vì giá chạm vùng. Nếu thiếu phiên trước hoặc điều kiện thay đổi, kiểm tra nguyên nhân trước khi ghi.
3. Đối chiếu partial_exit và closed theo đúng thứ tự, mã, giá, lý do và phần còn lại. Không ghi thêm sau khi đóng. Kiểm tra riêng trường hợp giá nhảy qua cả vùng dẫn tới kích hoạt và đóng cùng phiên theo chính sách hiện hành.
4. Thứ tự xét thoát tự động tại giá đóng cửa là giá ≤ stop, sau đó giá < cận dưới với vùng hai phía, sau đó giá ≥ mục tiêu dương gần nhất. Đúng cận dưới chưa phải thủng vùng. Đối chiếu phiên bản chính sách và nguồn, không thay bằng giá khớp giả định.
5. Báo cáo mới không viết lại điều kiện của vị thế cũ. Khi có sửa giá cùng phiên, so sánh sự kiện trước và sau, giải thích mọi khác biệt. Chạy lại trên bản sao không được sinh trùng.

## 3. Tính độc lập

Gọi E là giá kích hoạt, C là giá cuối phiên, S là stop, T là mục tiêu, Pᵢ là giá thoát và fᵢ là tỷ trọng thoát tính trên vị thế ban đầu. Chỉ tính với số hợp lệ, cùng cơ sở giá.

| Chỉ tiêu | Phép tính |
|---|---|
| Tỷ trọng còn lại q | 1 − tổng fᵢ, phải nằm trong đoạn 0 đến 1 |
| Đóng góp lãi/lỗ đã thực hiện | 100 × tổng [fᵢ × (Pᵢ / E − 1)] |
| Đóng góp chưa thực hiện | 100 × q × (C / E − 1) |
| P&L gộp trước phí, thuế | Tổng hai phần trên, đơn vị % vốn ban đầu của vị thế |
| Giá thoát trung bình | Tổng (fᵢ × Pᵢ) / tổng fᵢ khi đã có thoát |
| Rủi ro theo giá vào | 100 × (E − S) / E |
| R/R cho từng mục tiêu | (T − E) / (E − S), với T > E > S > 0 |

Nếu đã đóng hết, phần chưa thực hiện bằng 0. Nếu còn mở mà thiếu giá hợp lệ hoặc ngày giá trước sự kiện cuối, để trống tổng P&L. Không cộng phần trăm của nhiều mã thành lợi nhuận danh mục khi thiếu tỷ trọng và dòng tiền.

**Ca kiểm tra** — Vào 100, bán 40% tại 110, còn 60% tại 95. Phần đã thực hiện +4 điểm phần trăm, phần còn lại −3, tổng +1%. Nếu dùng giá cũ hơn ngày bán, tổng phải chưa xác định.

## 4. Đọc kịch bản và nghiệm thu

- Khi minh họa R/R tại cận trên, ghi rõ giả định giá vào. Nếu báo cáo dùng giá vào khác, tính riêng. Mục tiêu 2R/3R được làm tròn lên bước giá trong kịch bản riêng, nên tỷ lệ thực sau làm tròn có thể cao hơn.
- Khẩu vị giao dịch 1–3 tuần, rủi ro 3–7%, ưu tiên T1 từ 2R. Gắn cảnh báo khi vượt 7%, dưới 2R, stop nằm trong vùng, thiếu dữ liệu hoặc mất điều kiện. Đây là tiêu chí rà soát, không tự sửa nhãn gốc hay thay chính sách máy.
- Chạy kiểm thử, backtest và đối soát theo [SOP-06](SOP-06-SYSTEM-AUDIT.md). Báo số đầu kỳ, kích hoạt, chốt một phần, đóng và cuối kỳ. Số mở cuối bằng số mở đầu cộng kích hoạt trừ vị thế đóng hết. Nếu số không khớp, giữ bằng chứng và chuyển [SOP-07](SOP-07-RECOVERY.md).
