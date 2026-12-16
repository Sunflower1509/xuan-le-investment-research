# SOP-06 · Kiểm toán hệ thống và nghiệm thu xuất bản

[Hướng dẫn chung](../AGENTS.md) · Phiên bản 1.0 · 16/12/2026

**Mục tiêu** — Kết quả có thể kiểm tra lại bằng SHA, URL lần chạy, bằng chứng hiển thị và danh sách phần chưa thử. Tách kiểm tra trước đăng với xác minh sau đăng.

## 1. Chọn phạm vi

| Công việc | Kiểm tra |
|---|---|
| Chỉ sửa tài liệu | Xác minh đường dẫn, liên kết, Unicode, tệp thay đổi và bản trên main. Không cần xuất bản lại website. |
| Bài, báo cáo, dữ liệu hoặc mã chạy | Kiểm thử Node, build, kiểm tra tài nguyên, thử tính năng liên quan và xác minh website sau đăng |
| Sổ, điều kiện giá, chính sách thoát | Thêm đối soát sự kiện và chạy lặp trên bản sao theo [SOP-04](SOP-04-TRADE-LEDGER.md) |
| Kiểm toán toàn diện | Tất cả phần trên, lịch vận hành, hiệu năng, tương thích, sai lệch và phục hồi thử |

## 2. Chuẩn bị và kiểm thử

Dùng bản sao đầy đủ từ đúng SHA, Node.js 22 như CI, npm và Bash. Chạy tại thư mục gốc. Không chạy lệnh ghi trên kho đang phục vụ chỉ để kiểm tra. Các thao tác tạo bìa, logo, ảnh doanh nghiệp cần theo điều kiện của [pages.yml](../.github/workflows/pages.yml). Kiểm tra phần phụ thuộc trước khi chạy.

~~~bash
set -euo pipefail
git status --short
git rev-parse HEAD
git diff --check
node --test tests/*.test.mjs
bash scripts/build/build-assets.sh
node scripts/audit-site.mjs
node scripts/audit-report-covers.mjs
node scripts/audit-company-logos.mjs
node scripts/audit-company-visuals.mjs
~~~

Nếu thiếu công cụ cục bộ, dùng log của đúng bước CI trên cùng phiên bản. Bước bị bỏ qua hoặc thiếu tài nguyên phải ghi chưa kiểm tra. Không ghi PASS thay cho kết quả không có.

### Chỉ khi cần mô phỏng sổ trên bản sao riêng

Đoạn sau có thể ghi tệp trạng thái trong bản sao. Dùng ảnh chụp trước xử lý và dữ liệu nghiên cứu đúng phiên. Không dùng đầu ra thử nghiệm để thay sổ thật.

~~~bash
set -euo pipefail
work="$(mktemp -d)"
cp src/data/trade-ledger.json "$work/before.json"
node scripts/backtest-trade-exit-policy.mjs --report "$work/backtest.json"
node scripts/process-trade-ledger.mjs
node scripts/process-reference-portfolio-exits.mjs
node scripts/process-individual-recommendations-exits.mjs
node scripts/reconcile-trade-ledger.mjs --before "$work/before.json" --after src/data/trade-ledger.json --research src/data/research-data.js --report "$work/reconciliation.json"
git status --short
~~~

Đọc hai báo cáo, so thay đổi từng sự kiện, chạy lại cùng phiên để xác nhận không nhân đôi. Không đặt số lượng kiểm thử cố định làm điều kiện đạt. Đối chiếu kết quả thực của toàn bộ bộ kiểm thử hiện hành.

## 3. Xuất bản và xác minh

1. Xem diff và HEAD mới nhất. Chỉ ghi thay đổi đúng phạm vi. Với bài và báo cáo, theo dõi [Pages](https://github.com/Sunflower1509/xuan-le-investment-research/actions/workflows/pages.yml). Với EOD, luồng eod-daily.yml đã có bước triển khai riêng. Không chạy hai luồng thủ công cho cùng thay đổi.
2. Đối chiếu SHA ban đầu với SHA sau đồng bộ, trạng thái tạo artifact, deploy và bước Post-deploy byte verification. Kiểm tra kết quả của scripts/verify-live-site.mjs với đúng artifact đã phát hành. So khớp index.html, JavaScript và CSS. Nếu lượt bị đánh dấu stale hoặc bỏ qua deploy, xác định lần chạy thực sự đã lên trang.
3. Với nhận định, xem [lượt giám sát](https://github.com/Sunflower1509/xuan-le-investment-research/actions/workflows/market-brief-watchdog.yml). Nếu cần chạy thủ công, dùng đúng mã và bundle cùng phiên. Bài kiểm tra gồm ngày EOD, mã băm, chọn bài lịch sử, nguồn và hiển thị.
4. Mở [trang công khai](https://sunflower1509.github.io/xuan-le-investment-research/). Đối chiếu nội dung vừa sửa từ lần tải mới, đường dẫn trực tiếp và sau khi tải lại. Kiểm tra theo bảng dưới.

| Khu vực | Tình huống đạt |
|---|---|
| Tổng quan và nhận định | Đúng phiên, chuyển được bài cũ và quay lại, nguồn mở được |
| Danh mục và sổ | Số lượng, trạng thái mở/đóng, giá và P&L khớp đối soát |
| Bảng ưu tiên | Giá và khoảng cách đúng, ngưỡng ≤ hoặc ≥ không bị mất |
| Thư viện | Tìm có dấu và không dấu, lọc, phân trang, so sánh, mở PDF và khôi phục liên kết |
| Thiết bị | Xem ở 390px và 1366px, không tràn toàn trang, nút thao tác được, không lỗi JavaScript trong luồng thử |
| Hiệu năng | Ghi URL, thời điểm, phiên bản trình duyệt, cấu hình và kết quả. Khi so sánh, ưu tiên trung vị 3 lượt cùng điều kiện. |

Dùng site-experience.yml cho Lighthouse, WebKit và Chromium mô phỏng, safari-live.yml cho Safari macOS. Phân biệt thiết bị mô phỏng với điện thoại vật lý. Ghi LCP, CLS, TBT của phòng thử riêng với LCP, INP, CLS thực tế ở phân vị 75. Nếu PageSpeed không có dữ liệu người dùng, ghi chưa đủ dữ liệu. Không lấy TBT thay INP.

## 4. Theo dõi dài hạn và mẫu biên bản

Theo dõi tối thiểu 10 phiên khi đánh giá độ ổn định sau thay đổi. Mỗi phiên ghi giờ dự kiến, giờ bắt đầu, giờ khóa giá, giờ website hiển thị, giờ bài lên trang, số lần thử và lỗi. Phân loại chậm do hàng đợi, nguồn, kiểm thử, triển khai hoặc bộ nhớ đệm. Mốc commit không thay thế thời điểm xuất bản. Đây là quy trình đánh giá, không tạo thêm lịch chạy.

> Phiên / SHA / URL lần chạy / URL công khai  
> Đạt, lỗi, bỏ qua và chưa thử  
> Số mã, báo cáo, bài, vị thế trước và sau  
> Sai lệch, ảnh hưởng, cách xử lý, người phụ trách và lần kiểm tra tiếp theo

Có lỗi trọng yếu thì dừng phát hành hoặc thực hiện [SOP-07](SOP-07-RECOVERY.md).
