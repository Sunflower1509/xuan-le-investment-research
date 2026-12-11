/* Thông tin thị trường 10/12/2026 — không phải nhận định đạt cổng dữ liệu. */
(function () {
 const store = window.DAILY_MARKET_INSIGHTS;
 if (!store || !Array.isArray(store.entries)) return;
 const entry = {
  "id": "market-view-20261210",
  "date": "2026-12-10",
  "publishedAt": "10/12/2026 • Bổ sung ngày 11/12",
  "edition": "Thông tin cuối phiên 10/12",
  "rulebookVersion": "v3.3.1",
  "sentiment": "cautious",
  "sentimentLabel": "CHƯA ĐÁNH GIÁ",
  "dataStatus": "Thông tin cuối phiên 10/12/2026, bổ sung ngày 11/12. Chỉ số và độ rộng từ kho EOD VNDIRECT; báo cáo BSC đã mở được phần văn bản, không truy xuất được ảnh trang PDF. Khớp lệnh toàn HOSE chưa đạt kiểm định nguồn mở trực tiếp. KHÔNG ĐỦ DỮ LIỆU — KHÔNG NHẬN ĐỊNH theo cổng dữ liệu v3.3.1. Chưa có Sổ gốc và chuỗi lịch sử đủ chuẩn.",
  "title": "VN-Index đi ngang, thanh khoản thu hẹp sau nhịp hồi",
  "thesis": "VN-Index dừng tại 1.672,03 điểm, gần như không thay đổi. Khớp lệnh VN-Index theo BSC giảm mạnh; số mã giảm nhỉnh hơn số mã tăng. Điểm số được nâng đỡ bởi một số cổ phiếu lớn trong khi các nhóm vốn hóa chưa đồng thuận. Đây là tổng hợp dữ kiện, chưa đủ căn cứ xác định xu hướng trung hạn.",
  "author": "Xuân Lê TVS",
  "role": "Nghiên cứu thị trường",
  "readingTime": "3 phút đọc",
  "brief": {
    "headline": "VN-Index đi ngang, thanh khoản thu hẹp sau nhịp hồi",
    "thesis": "VN-Index dừng tại 1.672,03 điểm, gần như không thay đổi. Khớp lệnh VN-Index theo BSC giảm mạnh; số mã giảm nhỉnh hơn số mã tăng. Điểm số được nâng đỡ bởi một số cổ phiếu lớn trong khi các nhóm vốn hóa chưa đồng thuận. Đây là tổng hợp dữ kiện, chưa đủ căn cứ xác định xu hướng trung hạn.",
    "evidence": [
      {
        "label": "Diễn biến chỉ số",
        "signal": "1.672,03 điểm",
        "detail": "VN30 −0,01%; VNMIDCAP −0,11%; VNSMALLCAP +0,18%.",
        "tone": "neutral"
      },
      {
        "label": "Khớp lệnh VN-Index (BSC)",
        "signal": "7.016 tỷ",
        "detail": "Giảm 34,45% so với phiên trước, thấp hơn bình quân 20 phiên 28,5% theo BSC.",
        "tone": "warning"
      },
      {
        "label": "Độ rộng VNDIRECT",
        "signal": "132 tăng / 155 giảm",
        "detail": "60 mã đứng giá; phạm vi bộ đếm VNDIRECT trong kho EOD.",
        "tone": "negative",
        "signalParts": [
          {
            "text": "132 tăng",
            "tone": "positive"
          },
          {
            "text": " / ",
            "tone": "neutral"
          },
          {
            "text": "155 giảm",
            "tone": "negative"
          }
        ],
        "detailParts": [
          {
            "text": "60 mã đứng giá",
            "tone": "neutral"
          },
          {
            "text": "; phạm vi bộ đếm VNDIRECT trong kho EOD.",
            "tone": "neutral"
          }
        ]
      }
    ],
    "actions": [
      "Phân biệt điểm số với sức lan tỏa của thị trường.",
      "Tách khớp lệnh VN-Index khỏi khớp lệnh toàn HOSE.",
      "Chưa đủ dữ liệu để hoàn thành nhận định theo v3.3.1."
    ],
    "dataIntegrity": {
      "tone": "warning",
      "label": "Thông tin cuối phiên 10/12/2026, bổ sung ngày 11/12. Chỉ số và độ rộng từ kho EOD VNDIRECT; báo cáo BSC đã mở được phần văn bản, không truy xuất được ảnh trang PDF. Khớp lệnh toàn HOSE chưa đạt kiểm định nguồn mở trực tiếp. KHÔNG ĐỦ DỮ LIỆU — KHÔNG NHẬN ĐỊNH theo cổng dữ liệu v3.3.1. Chưa có Sổ gốc và chuỗi lịch sử đủ chuẩn.",
      "shortLabel": "Thông tin EOD • chưa đạt cổng dữ liệu"
    }
  },
  "metrics": [
    {
      "label": "VN-INDEX",
      "value": "1.672,03",
      "change": "+0,05 • +0,00%",
      "tone": "neutral",
      "direction": "neutral",
      "snapshotState": "neutral"
    },
    {
      "label": "KHỚP LỆNH VN-INDEX (BSC)",
      "value": "7.016 tỷ",
      "change": "Thấp hơn TB20 28,5%",
      "tone": "warning",
      "direction": "down",
      "snapshotState": "liquidity_below_average"
    },
    {
      "label": "ĐỘ RỘNG VNDIRECT",
      "value": "132 tăng / 155 giảm",
      "change": "60 đứng giá",
      "tone": "negative",
      "direction": "down",
      "snapshotState": "breadth_negative",
      "valueParts": [
        {
          "text": "132 tăng",
          "tone": "positive"
        },
        {
          "text": " / ",
          "tone": "neutral"
        },
        {
          "text": "155 giảm",
          "tone": "negative"
        }
      ]
    },
    {
      "label": "KHỐI NGOẠI HOSE (BSC)",
      "value": "−59,98 tỷ",
      "change": "Ròng theo BSC; chưa xác minh riêng khớp lệnh",
      "tone": "negative",
      "direction": "down",
      "snapshotState": "neutral"
    }
  ],
  "backdrop": [
    "VN-Index tăng 0,05 điểm lên 1.672,03; VN30 giảm 0,18 điểm xuống 1.772,89; HNX-Index tăng 0,34 điểm lên 227,64. Chỉ số khớp giữa kho EOD và BSC.",
    "Theo BSC, biên độ VN-Index là 1.661,79–1.673,46. Khớp lệnh VN-Index 7.016 tỷ đồng, giảm 34,45% so với phiên trước và thấp hơn trung bình 20 phiên của BSC 28,5%. Không thay thế cho số khớp lệnh toàn HOSE.",
    "VNDIRECT ghi nhận 132 mã tăng, 155 mã giảm, 60 đứng giá. BSC ghi nhận 146 tăng, 161 giảm, 103 đứng giá. Hai bộ đếm khác nhau, không trộn phạm vi; cả hai cho thấy số mã giảm nhiều hơn số tăng.",
    "BSC ghi nhận VIC đóng góp +4,06 điểm, VCB −1,19 điểm, BID −0,55 điểm. Không tính tỷ lệ đóng góp khi mức thay đổi của chỉ số quá nhỏ. Nhóm công nghệ thông tin tăng 2,09%, dầu khí tăng 1,53%, tài nguyên cơ bản tăng 1,17%; ngân hàng giảm 0,59% và dịch vụ tài chính giảm 1,30%. Đây là biến động giá ngành, không phải dòng vốn ròng.",
    "Khối ngoại bán ròng 59,98 tỷ đồng theo BSC trên HOSE; chưa xác minh riêng khớp lệnh. MA20 theo biểu đồ BSC là 1.681,77 điểm, chưa tự tính từ chuỗi lịch sử.",
    "Chưa đủ căn cứ kiểm định MA50, MA200, số phiên phân phối, khớp lệnh toàn HOSE và các điều kiện theo Sổ gốc. Nội dung chỉ cung cấp thông tin thị trường, không phải khuyến nghị mua bán."
  ],
  "levels": [
    {
      "label": "Thấp nhất phiên 10/12",
      "value": "1.661,79",
      "note": "BSC trang 1; dữ kiện lịch sử."
    },
    {
      "label": "Đóng cửa 10/12",
      "value": "1.672,03",
      "note": "Kho EOD và BSC."
    },
    {
      "label": "Cao nhất phiên 10/12",
      "value": "1.673,46",
      "note": "BSC trang 1; dữ kiện lịch sử."
    },
    {
      "label": "MA20 theo BSC",
      "value": "1.681,77",
      "note": "BSC trang 3; chưa tự tính."
    }
  ],
  "playbook": [
    {
      "state": "positive",
      "if": "Độ rộng và thanh khoản cùng cải thiện.",
      "then": "Ghi nhận thêm bằng chứng về sức lan tỏa."
    },
    {
      "state": "neutral",
      "if": "Chỉ số dao động với thanh khoản thấp.",
      "then": "Chưa có đủ căn cứ xác định xu hướng mới."
    },
    {
      "state": "risk_off",
      "if": "Số mã giảm tăng lên đồng thời với sức ép bán.",
      "then": "Ghi nhận chất lượng cung cầu suy yếu, không quy đổi thành khuyến nghị giao dịch."
    }
  ],
  "focus": "Đi ngang • khớp lệnh thu hẹp • độ rộng nghiêng giảm",
  "inference": "Bản thông tin lịch sử, chưa đạt cổng dữ liệu v3.3.1. Không xác lập điểm đồng thuận, trạng thái giao dịch, vùng mua bán hoặc tỷ trọng.",
  "sources": [
    {
      "label": "Kho EOD 10/12 — VNDIRECT, chỉ số và độ rộng đã khóa",
      "url": "https://github.com/Sunflower1509/xuan-le-investment-research/blob/d3813ce1b252a1e46503f8e06060cd111f1d20b6/src/data/research-data.js"
    },
    {
      "label": "BSC Research — báo cáo 10/12, trang 1–3",
      "url": "https://www.bsc.com.vn/Report/ReportFile/16275#page=1"
    }
  ]
};
 if (store.entries.some(item => item && (item.id === entry.id || item.date === entry.date))) throw new Error('Duplicate market brief '+entry.date);
 store.entries.unshift(entry);
 if (!store.updated || store.updated < entry.date) store.updated = entry.date;
})();
