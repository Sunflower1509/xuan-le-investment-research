# Đợt 3 · Đối soát ngày 17/12/2026

Mốc 81a708a, phiên 16/12. Chạy node qa/session-review.mjs và node scripts/sop-preflight.mjs. 0 lỗi chặn, 49 cảnh báo trên 42 mã. Mốc cố định trong qa/session-baseline.json dùng để phát hiện thay đổi theo từng cặp quy tắc và mã hoặc ID. Cảnh báo biến mất cần kiểm tra lý do, có thể do xóa dữ liệu. Không tự cập nhật mốc.

## 10 phiên hồi cứu

Commit khóa EOD sớm nhất tìm được mỗi phiên trong nhóm Lock verified EOD. Giờ Việt Nam theo tháng-ngày, giờ và phút. 6 cùng ngày, 4 sang hôm sau. Ngày dữ liệu trùng phiên trên cả 10 bản. Mốc commit không xác nhận giờ lên web, nguyên nhân trễ hay độ chính xác từng giá. Phiên 08 và 09 còn có bản khóa tiếp theo.

Phiên | Commit | Giờ VN | Giá hợp lệ | Ngày đánh giá sổ | Sự kiện tích lũy
---|---|---|---|---|---
2026-12-03 | [5e892c3](https://github.com/Sunflower1509/xuan-le-investment-research/commit/5e892c31cf3b06f87cd25738ef34b759b994d40f) | 12-03 17:27 | 136/136 | 2026-12-03 | 92
2026-12-04 | [fd3a1ab](https://github.com/Sunflower1509/xuan-le-investment-research/commit/fd3a1ab2828f8f2d50aa21c093ba581b545ba394) | 12-04 18:54 | 136/136 | 2026-12-04 | 93
2026-12-07 | [47a8176](https://github.com/Sunflower1509/xuan-le-investment-research/commit/47a81761bbe984834c3295899563c474cb3c43d2) | 12-08 05:01 | 136/136 | 2026-12-07 | 94
2026-12-08 | [962d87e](https://github.com/Sunflower1509/xuan-le-investment-research/commit/962d87e09fd067e5123ed7b534b639d066c886e2) | 12-08 16:41 | 136/136 | 2026-12-08 | 99
2026-12-09 | [4d81447](https://github.com/Sunflower1509/xuan-le-investment-research/commit/4d8144738f1fc3df88b9896b0588446e501ebe20) | 12-09 16:50 | 136/136 | 2026-12-09 | 101
2026-12-10 | [d3813ce](https://github.com/Sunflower1509/xuan-le-investment-research/commit/d3813ce1b252a1e46503f8e06060cd111f1d20b6) | 12-10 22:37 | 136/136 | 2026-12-10 | 101
2026-12-11 | [708a3ae](https://github.com/Sunflower1509/xuan-le-investment-research/commit/708a3aea68bebe767dbefc40e3c766ac398becb2) | 12-12 08:44 | 136/136 | 2026-12-11 | 102
2026-12-14 | [01f8e1d](https://github.com/Sunflower1509/xuan-le-investment-research/commit/01f8e1d7bb3a96d4ed8241e7c9eb72c454561297) | 12-15 12:26 | 136/136 | 2026-12-14 | 103
2026-12-15 | [f3f5536](https://github.com/Sunflower1509/xuan-le-investment-research/commit/f3f5536498bf1907091b3c14208660d91df998de) | 12-16 10:50 | 136/136 | 2026-12-15 | 103
2026-12-16 | [f151d12](https://github.com/Sunflower1509/xuan-le-investment-research/commit/f151d12dc81e350e02351ed7a4cac1190a56a6d1) | 12-16 22:01 | 136/136 | 2026-12-16 | 104

## Xử lý 49 cảnh báo

Ưu tiên 17 mã active có RISK_GT_7 hoặc STOP_INSIDE_ZONE. Đối chiếu vùng và giá kích hoạt với báo cáo gốc trước khi dùng lại. Với T1_LT_2R, kiểm tra lại tỷ lệ tại giá dự kiến thực tế. Các cờ có thể trùng nhau. Trạng thái kỹ thuật không phải lệnh giao dịch.

Giá đồng/cp. Rủi ro bằng (trần vùng − stop) / trần vùng. R tính bằng (T1 − trần vùng) / (trần vùng − stop). Cờ tính trước làm tròn. Dấu gạch ngang chỉ thiếu T1 dạng số. 16 lần vượt 7%, 5 stop trong vùng và 17 T1 dưới 2R.

Mã | Trạng thái | Đáy | Trần | Stop | T1 | Rủi ro % | R | Cờ
---|---|---|---|---|---|---|---|---
BID | inactive | 36300 | 36800 | 34800 | 39500 | 5.43 | 1.35 | T1_LT_2R
CEO | active | 12500 | 12800 | 11900 | 14400 | 7.03 | 1.78 | RISK_GT_7, T1_LT_2R
CSV | active | 20000 | 20500 | 19000 | 23000 | 7.32 | 1.67 | RISK_GT_7, T1_LT_2R
DCL | active | 17198 | 18426 | 17000 | 24600 | 7.74 | 4.33 | RISK_GT_7
DIG | active | 10750 | 11000 | 10300 | 12000 | 6.36 | 1.43 | T1_LT_2R
DXP | active | 10500 | 11000 | 10000 | 14000 | 9.09 | 3.00 | RISK_GT_7
GVR | active | 31000 | 31500 | 29700 | 34500 | 5.71 | 1.67 | T1_LT_2R
HDC | active | 11600 | 11900 | 11200 | 13200 | 5.88 | 1.86 | T1_LT_2R
HHP | active | 6047 | 6479 | 6155 | 8055 | 5.00 | 4.86 | STOP_INSIDE_ZONE
HII | active | 5800 | 6200 | 5650 | — | 8.87 | — | RISK_GT_7
ICG | active | 7500 | 8000 | 7300 | 10700 | 8.75 | 3.86 | RISK_GT_7
IDC | active | 29500 | 30500 | 28500 | 33500 | 6.56 | 1.50 | T1_LT_2R
KBC | active | 26600 | 27000 | 25800 | 28300 | 4.44 | 1.08 | T1_LT_2R
KDH | active | 17800 | 18400 | 17000 | 20500 | 7.61 | 1.50 | RISK_GT_7, T1_LT_2R
LPB | veto | 24595 | 26352 | 24700 | 28488 | 6.27 | 1.29 | STOP_INSIDE_ZONE, T1_LT_2R
MWG | active | 53516 | 57338 | 53898 | 76451 | 6.00 | 5.56 | STOP_INSIDE_ZONE
NVL | active | 12750 | 12950 | 12100 | 14200 | 6.56 | 1.47 | T1_LT_2R
OCB | active | 10250 | 10400 | 9900 | 10900 | 4.81 | 1.00 | T1_LT_2R
ORS | veto | 4082 | 4374 | 4050 | 5832 | 7.41 | 4.50 | RISK_GT_7
PAN | active | 20000 | 20200 | 19000 | 21200 | 5.94 | 0.83 | T1_LT_2R
PVC | veto | 7350 | 7900 | 7300 | 10500 | 7.59 | 4.33 | RISK_GT_7
PVD | active | 12000 | 12800 | 11875 | — | 7.23 | — | RISK_GT_7
SIP | active | 40764 | 43676 | 41300 | 53000 | 5.44 | 3.92 | STOP_INSIDE_ZONE
TCB | inactive | 31900 | 32100 | 30845 | 32408 | 3.91 | 0.25 | T1_LT_2R
TCX | veto | 12500 | 13400 | 12281 | — | 8.35 | — | RISK_GT_7
TNG | active | 12250 | 13125 | 12053 | 17500 | 8.17 | 4.08 | RISK_GT_7
TNH | active | 7850 | 8000 | 7550 | 8500 | 5.63 | 1.11 | T1_LT_2R
VCG | active | 15400 | 15700 | 14700 | 17200 | 6.37 | 1.50 | T1_LT_2R
VCI | active | 13600 | 14600 | 13203 | — | 9.57 | — | RISK_GT_7
VDS | active | 11200 | 11400 | 10600 | 12400 | 7.02 | 1.25 | RISK_GT_7, T1_LT_2R
VGI | active | 54000 | 58000 | 52500 | 76300 | 9.48 | 3.33 | RISK_GT_7
VND | active | 10300 | 11000 | 10450 | — | 5.00 | — | STOP_INSIDE_ZONE
VRE | active | 20000 | 21500 | 19500 | 28000 | 9.30 | 3.25 | RISK_GT_7

### 11 hồ sơ lịch sử còn mở

- LEGACY_PRICE_DATE gồm VIX-20260721, BVS-20260713, DDV-20260713, GAS-20260713, GEE-20260713, PVS-20260711. Cần bằng chứng phiên giá tham chiếu trong tài liệu gốc hoặc dữ liệu có nguồn. Không lấy ngày phát hành thay ngày giá.
- LEGACY_ELIGIBILITY gồm SSI-20260805, VPX-20260804, BCM-20260803, HII-20260803, VCI-20260730. Xác minh điều kiện trong đúng phiên bản trước khi bổ sung trạng thái. Không sao chép trạng thái hiện nay vào lịch sử.

## Kiểm định tiến tới

Ngày 17, 18, 21–25, 28–30/12/2026. Theo dõi [EOD](https://github.com/Sunflower1509/xuan-le-investment-research/actions/workflows/eod-watchdog.yml) và [đối soát](https://github.com/Sunflower1509/xuan-le-investment-research/actions/workflows/market-brief-watchdog.yml) qua Actions. Hai lượt dự kiến 18h37 và 20h17 kiểm tra độc lập dữ liệu và web. Tổng hợp lúc 21h30 giờ Việt Nam trong ChatGPT. Ghi từng phiên, số mã, EOD, Ledger, bản tin, SHA, kết quả HTML/JS, thay đổi cảnh báo, giờ và bằng chứng phục hồi theo [SOP-07](SOP-07-RECOVERY.md). Nếu lịch chạy muộn hoặc thiếu bằng chứng, ghi chưa xác minh. Chỉ tính đạt khi có đủ bằng chứng khớp phiên. Tách phiên phục hồi muộn và phiên còn lỗi.
