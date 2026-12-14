/* Thông tin cuối phiên 11/12/2026 — FACTS_ONLY, V4.0.0. */
(function () {
 const store = window.DAILY_MARKET_INSIGHTS;
 if (!store || !Array.isArray(store.entries)) return;
 const entry = {
  "id": "market-view-20261211",
  "date": "2026-12-11",
  "publishedAt": "11/12/2026 • Bổ sung ngày 14/12",
  "edition": "Thông tin cuối phiên 11/12",
  "rulebookVersion": "v4.0.0",
  "sentiment": "cautious",
  "sentimentLabel": "CHƯA ĐÁNH GIÁ",
  "dataStatus": "KHÔNG ĐỦ DỮ LIỆU — KHÔNG NHẬN ĐỊNH. FACTS_ONLY theo đặc tả V4.0.0: chưa xác minh đầy đủ tập hợp thống kê độ rộng và chuỗi lịch sử. Số khớp lệnh toàn HOSE theo điểm tin HOSE; không thay bằng khớp lệnh VN-Index.",
  "title": "VN-Index giảm gần 12 điểm, các nhóm vốn hóa cùng điều chỉnh",
  "thesis": "VN-Index kết phiên tại 1.660,10 điểm, giảm 11,93 điểm (−0,71%). VN30, VNMIDCAP và VNSMALLCAP cùng giảm; cả hai bộ đếm độ rộng được công bố đều ghi nhận số mã giảm nhiều hơn số mã tăng. Chưa đủ dữ liệu đồng nhất để đánh giá xu hướng nền.",
  "author": "Xuân Lê TVS",
  "role": "Nghiên cứu thị trường",
  "readingTime": "2 phút đọc",
  "brief": {
    "headline": "VN-Index giảm gần 12 điểm, các nhóm vốn hóa cùng điều chỉnh",
    "thesis": "VN-Index kết phiên tại 1.660,10 điểm, giảm 11,93 điểm (−0,71%). VN30, VNMIDCAP và VNSMALLCAP cùng giảm; cả hai bộ đếm độ rộng được công bố đều ghi nhận số mã giảm nhiều hơn số mã tăng. Chưa đủ dữ liệu đồng nhất để đánh giá xu hướng nền.",
    "evidence": [
      {
        "label": "Diễn biến chỉ số",
        "signal": "1.660,10 điểm",
        "detail": "−11,93 điểm • −0,71%",
        "tone": "negative"
      },
      {
        "label": "Khớp lệnh toàn HOSE",
        "signal": "8.013 tỷ đồng",
        "detail": "Theo điểm tin HOSE; tách giao dịch thỏa thuận.",
        "tone": "neutral"
      },
      {
        "label": "Độ rộng theo VNDIRECT",
        "signal": "108 tăng / 192 giảm",
        "detail": "68 mã đứng giá; phạm vi bộ đếm chưa xác minh đầy đủ.",
        "tone": "negative",
        "signalParts": [
          {
            "text": "108 tăng",
            "tone": "positive"
          },
          {
            "text": " / ",
            "tone": "neutral"
          },
          {
            "text": "192 giảm",
            "tone": "negative"
          }
        ],
        "detailParts": [
          {
            "text": "68 mã đứng giá",
            "tone": "neutral"
          },
          {
            "text": "; phạm vi bộ đếm chưa xác minh đầy đủ.",
            "tone": "neutral"
          }
        ]
      }
    ],
    "actions": [
      "Độ rộng từ các nguồn có tập hợp thống kê khác nhau; không hợp nhất bộ đếm.",
      "Phân biệt khớp lệnh toàn HOSE và giá trị giao dịch thuộc VN-Index.",
      "Chưa có chuỗi lịch sử đồng nhất để đánh giá xu hướng nền."
    ],
    "dataIntegrity": {
      "tone": "warning",
      "label": "KHÔNG ĐỦ DỮ LIỆU — KHÔNG NHẬN ĐỊNH. FACTS_ONLY theo đặc tả V4.0.0: chưa xác minh đầy đủ tập hợp thống kê độ rộng và chuỗi lịch sử. Số khớp lệnh toàn HOSE theo điểm tin HOSE; không thay bằng khớp lệnh VN-Index.",
      "shortLabel": "FACTS_ONLY • chưa đủ dữ liệu nền"
    }
  },
  "metrics": [
    {
      "label": "VN-INDEX",
      "value": "1.660,10",
      "change": "−11,93 • −0,71%",
      "tone": "negative",
      "direction": "down",
      "snapshotState": "price_down"
    },
    {
      "label": "KHỚP LỆNH TOÀN HOSE",
      "value": "8.013 tỷ",
      "change": "Theo điểm tin HOSE",
      "tone": "neutral",
      "direction": "neutral",
      "snapshotState": "neutral"
    },
    {
      "label": "ĐỘ RỘNG VNDIRECT",
      "value": "108 tăng / 192 giảm",
      "change": "68 đứng giá",
      "tone": "negative",
      "direction": "down",
      "snapshotState": "breadth_negative",
      "valueParts": [
        {
          "text": "108 tăng",
          "tone": "positive"
        },
        {
          "text": " / ",
          "tone": "neutral"
        },
        {
          "text": "192 giảm",
          "tone": "negative"
        }
      ]
    },
    {
      "label": "KHỐI NGOẠI HOSE",
      "value": "−734 tỷ",
      "change": "Ròng tổng giao dịch theo HOSE",
      "tone": "negative",
      "direction": "down",
      "snapshotState": "neutral"
    }
  ],
  "backdrop": [
    "Theo điểm tin HOSE, VN30 giảm 0,95%; VNMIDCAP giảm 0,48%; VNSMALLCAP giảm 0,16%.",
    "HOSE công bố khớp lệnh 8.013 tỷ đồng và thỏa thuận 5.969 tỷ đồng; tổng 13.982 tỷ đồng. Giá trị giao dịch thuộc VN-Index là 13.915,13 tỷ đồng, khác phạm vi toàn thị trường. VNDIRECT ghi khớp lệnh HOSE khoảng 8,0 nghìn tỷ đồng.",
    "VNDIRECT ghi nhận 108 mã tăng, 192 mã giảm, 68 mã đứng giá. Vietnam+ ghi 115 mã tăng và 198 mã giảm. Không gộp hai bộ đếm khi chưa xác minh tập hợp thống kê.",
    "Theo điểm tin HOSE, khối ngoại bán ròng 734 tỷ đồng trên tổng giao dịch. Chưa có chuỗi khớp lệnh riêng đủ chuẩn.",
    "MA20, MA50, MA200, độ dốc MA20, TB20 và số phiên phân phối: chưa kiểm định. Không xác lập tín hiệu giao dịch."
  ],
  "levels": [
    {
      "label": "Đóng cửa phiên 11/12",
      "value": "1.660,10",
      "note": "Mức lịch sử theo điểm tin HOSE, không phải vùng giao dịch."
    }
  ],
  "playbook": [
    {
      "state": "positive",
      "if": "Dữ liệu độ rộng chưa đồng nhất.",
      "then": "Chưa đánh giá sức lan tỏa theo tập hợp chuẩn."
    },
    {
      "state": "neutral",
      "if": "Chuỗi thanh khoản lịch sử chưa kiểm định.",
      "then": "Chưa tính TB20 và bội số thanh khoản."
    },
    {
      "state": "risk_off",
      "if": "Chuỗi kỹ thuật và sự kiện chưa kiểm định.",
      "then": "Chưa xác lập xu hướng hoặc số phiên phân phối."
    }
  ],
  "focus": "Thông tin cuối phiên • khác biệt phạm vi thống kê • chưa đánh giá",
  "inference": "FACTS_ONLY; không đủ dữ liệu để nhận định theo V4.0.0. Không phải khuyến nghị mua/bán.",
  "sources": [
    {
      "label": "Điểm tin HOSE ngày 11/12/2026 (Stockbiz đăng lại)",
      "url": "https://web.stockbiz.vn/News/2026/12/11/1931913/hose-diem-tin-giao-dich-ngay-11-12-2026.aspx"
    },
    {
      "label": "VNDIRECT — La bàn thị trường 11/12/2026",
      "url": "https://www.vndirect.com.vn/la-ban-thi-truong-11-12-2026-vn-index-giam-07-dong-tien-duy-tri-than-trong/"
    },
    {
      "label": "TTXVN/Vietnam+ — phiên 11/12/2026",
      "url": "https://www.vietnamplus.vn/vn-index-lui-ve-1660-diem-ap-luc-ban-gia-tang-tren-thi-truong-post1154018.amp"
    }
  ]
};
 if (store.entries.some(item => item && (item.id === entry.id || item.date === entry.date))) throw new Error('Duplicate market brief '+entry.date);
 store.entries.unshift(entry);
 if (!store.updated || store.updated < entry.date) store.updated = entry.date;
})();
