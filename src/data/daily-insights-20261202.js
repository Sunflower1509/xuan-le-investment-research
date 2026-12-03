/* Bản tổng hợp thị trường 2026-12-02 — giữ nguyên giao diện. */
(function () {
 const store = window.DAILY_MARKET_INSIGHTS;
 if (!store || !Array.isArray(store.entries)) return;
 const entry = {
  "id": "market-view-20261202",
  "date": "2026-12-02",
  "publishedAt": "02/12/2026 • Bổ sung ngày 03/12",
  "edition": "Bản ngày 02/12",
  "rulebookVersion": "v3.3.1",
  "sentiment": "cautious",
  "sentimentLabel": "CHƯA ĐÁNH GIÁ",
  "dataStatus": "Bản tổng hợp dữ liệu cuối phiên, HOSE công bố 16:30:19 ngày 02/12. Nội dung báo cáo được truy xuất từ bản lập chỉ mục có phần văn bản; mở URL gốc trực tiếp không thành công. Chưa đạt kiểm định toàn văn v3.3.1; chưa có Sổ gốc, chuỗi MA, phân phối, ngoại khớp lệnh và lịch sự kiện đầy đủ.",
  "title": "VN-Index hụt đà, áp lực bán lan rộng",
  "thesis": "VN-Index giảm 6,33 điểm, đóng cửa gần đáy phiên. Nhóm vốn hóa lớn suy yếu rõ hơn, số mã giảm vượt số tăng; khối ngoại bán ròng toàn sàn tăng mạnh. Thanh khoản khớp lệnh giảm, chưa đủ căn cứ gọi đây là phiên phân phối theo chuỗi lịch sử.",
  "author": "Xuân Lê TVS",
  "role": "Nghiên cứu thị trường",
  "readingTime": "3 phút đọc",
  "brief": {
    "headline": "VN-Index hụt đà, áp lực bán lan rộng",
    "thesis": "VN-Index giảm 6,33 điểm, đóng cửa gần đáy phiên. Nhóm vốn hóa lớn suy yếu rõ hơn, số mã giảm vượt số tăng; khối ngoại bán ròng toàn sàn tăng mạnh. Thanh khoản khớp lệnh giảm, chưa đủ căn cứ gọi đây là phiên phân phối theo chuỗi lịch sử.",
    "evidence": [
      {
        "label": "Diễn biến chỉ số",
        "signal": "1.669,74 điểm",
        "detail": "VN30 −0,72%; VNMIDCAP −0,42%; VNSMALLCAP −0,25%.",
        "tone": "negative"
      },
      {
        "label": "Khớp lệnh toàn HOSE",
        "signal": "9.333 tỷ",
        "detail": "BSC: khớp lệnh VN-Index thấp hơn TB20 14,1%; khác phạm vi.",
        "tone": "warning"
      },
      {
        "label": "Độ rộng VNDIRECT",
        "signal": "115 tăng / 189 giảm",
        "detail": "52 mã đứng giá; phạm vi đếm theo VNDIRECT.",
        "tone": "negative",
        "signalParts": [
          {
            "text": "115 tăng",
            "tone": "positive"
          },
          {
            "text": " / ",
            "tone": "neutral"
          },
          {
            "text": "189 giảm",
            "tone": "negative"
          }
        ],
        "detailParts": [
          {
            "text": "52 mã đứng giá",
            "tone": "neutral"
          },
          {
            "text": "; phạm vi đếm theo VNDIRECT.",
            "tone": "neutral"
          }
        ]
      }
    ],
    "actions": [
      "Phân biệt diễn biến giá ngành với dòng tiền ròng.",
      "Đối chiếu thanh khoản, độ rộng và sức lan tỏa theo cùng phạm vi.",
      "Chưa đủ kiểm định để kết luận xu hướng nền."
    ],
    "dataIntegrity": {
      "tone": "warning",
      "label": "Bản tổng hợp dữ liệu cuối phiên, HOSE công bố 16:30:19 ngày 02/12. Nội dung báo cáo được truy xuất từ bản lập chỉ mục có phần văn bản; mở URL gốc trực tiếp không thành công. Chưa đạt kiểm định toàn văn v3.3.1; chưa có Sổ gốc, chuỗi MA, phân phối, ngoại khớp lệnh và lịch sự kiện đầy đủ.",
      "shortLabel": "Bản tổng hợp EOD • chưa kiểm định toàn văn"
    }
  },
  "metrics": [
    {
      "label": "VN-INDEX",
      "value": "1.669,74",
      "change": "−6,33 • −0,38%",
      "tone": "negative",
      "direction": "down",
      "snapshotState": "price_down"
    },
    {
      "label": "KHỚP LỆNH HOSE",
      "value": "9.333 tỷ",
      "change": "BSC: khớp VN-Index dưới TB20 14,1%",
      "tone": "warning",
      "direction": "down",
      "snapshotState": "liquidity_below_average"
    },
    {
      "label": "ĐỘ RỘNG HOSE",
      "value": "115 tăng / 189 giảm",
      "change": "52 đứng giá (VNDIRECT)",
      "tone": "negative",
      "direction": "down",
      "snapshotState": "breadth_negative",
      "valueParts": [
        {
          "text": "115 tăng",
          "tone": "positive"
        },
        {
          "text": " / ",
          "tone": "neutral"
        },
        {
          "text": "189 giảm",
          "tone": "negative"
        }
      ]
    },
    {
      "label": "KHỐI NGOẠI HOSE",
      "value": "−1.511 tỷ",
      "change": "Ròng tổng giao dịch",
      "tone": "negative",
      "direction": "down",
      "snapshotState": "technical_negative"
    }
  ],
  "backdrop": [
    "VN-Index mở cửa 1.675,83, đạt đỉnh 1.689,23 rồi lùi về 1.669,74, sát đáy 1.668,01. Giá đóng cửa chỉ cách đáy 8,15% biên độ ngày (tự tính). VN30 giảm 0,72%, VNMIDCAP giảm 0,42%, VNSMALLCAP giảm 0,25%.",
    "HOSE ghi nhận 9.333 tỷ đồng khớp lệnh, giảm 2,12% so với 9.535 tỷ phiên trước (tự tính); tổng giao dịch đạt 13.928 tỷ. BSC ghi nhận 9.290 tỷ khớp lệnh của VN-Index, thấp hơn bình quân 20 phiên 14,1% theo phương pháp BSC. Tổng giao dịch tăng không đồng nghĩa lực cầu khớp lệnh tăng.",
    "VNDIRECT ghi nhận 115 mã tăng, 189 mã giảm, 52 đứng giá. HOSE ghi nhận tài chính −0,80%, công nghệ thông tin −1,12%, bất động sản +0,15%. Sắc đỏ lan rộng, nhưng biến động chỉ số ngành không chứng minh dòng tiền ròng.",
    "Theo BSC, VCB −1,38, VPB −1,24, TCB −0,88, GVR −0,50, BID −0,48 điểm; chiều tăng có VIC +1,12 và ACB +0,66 điểm. Khối ngoại bán ròng toàn HOSE 1.511 tỷ đồng, khác phạm vi khớp lệnh ròng; chưa có chuỗi ngoại khớp lệnh đủ điều kiện.",
    "Thiếu kiểm định đầy đủ theo v3.3.1; không kết luận nền xu hướng, điểm đồng thuận, mốc vô hiệu hoặc trạng thái giao dịch.",
    "Nội dung mang tính thông tin thị trường, không phải khuyến nghị mua bán chứng khoán."
  ],
  "levels": [
    {
      "label": "Đáy phiên 02/12",
      "value": "1.668,01",
      "note": "Dữ liệu lịch sử VNIndex.ai; tham chiếu quan sát, không phải ngưỡng giao dịch."
    },
    {
      "label": "Đỉnh phiên 02/12",
      "value": "1.689,23",
      "note": "Dữ liệu lịch sử VNIndex.ai."
    },
    {
      "label": "Đóng cửa 02/12",
      "value": "1.669,74",
      "note": "HOSE, BSC."
    }
  ],
  "playbook": [
    {
      "state": "positive",
      "if": "Độ rộng và thanh khoản đồng thời cải thiện.",
      "then": "Có thêm bằng chứng về sức lan tỏa."
    },
    {
      "state": "neutral",
      "if": "Chỉ số dao động nhưng thanh khoản vẫn thấp.",
      "then": "Chưa có đủ bằng chứng xác nhận xu hướng mới."
    },
    {
      "state": "risk_off",
      "if": "Số mã giảm tiếp tục chiếm ưu thế và áp lực cung tăng.",
      "then": "Chất lượng thị trường suy yếu; cần phân biệt với sự biến động riêng của trụ."
    }
  ],
  "focus": "Hụt đà • độ rộng suy yếu • khối ngoại bán ròng",
  "inference": "Bản tổng hợp dữ liệu lịch sử, không phải bản đánh giá giao dịch hoàn chỉnh theo v3.3.1. Không đưa điểm số, vùng mua bán, tỷ trọng hoặc xác suất.",
  "sources": [
    {
      "label": "HOSE — tổng hợp giao dịch 02/12",
      "url": "https://web.stockbiz.vn/News/2026/12/2/1929120/hose-diem-tin-giao-dich-ngay-02-12-2026.aspx"
    },
    {
      "label": "BSC — bản tin 02/12",
      "url": "https://www.bsc.com.vn/bao-cao/16241-bsc-brief-02-12-vn-index-rung-lac-tren-nen-thanh-khoan-thap-dong-tien-than-trong-truoc-vung-can/"
    },
    {
      "label": "VNDIRECT — La bàn thị trường 02/12",
      "url": "https://www.vndirect.com.vn/la-ban-thi-truong-2-12-2026-vn-index-giam-04-luc-cau-suy-yeu/"
    },
    {
      "label": "VNIndex.ai — dữ liệu phiên 02/12",
      "url": "https://vnindex.ai/vn-index/phien/02-12-2026"
    }
  ]
};
 const i = store.entries.findIndex(item => item && item.id === entry.id);
 if (i >= 0) store.entries[i] = entry;
 else store.entries.unshift(entry);
 if (!store.updated || store.updated < entry.date) store.updated = entry.date;
})();
