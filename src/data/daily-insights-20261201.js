/* Bản tổng hợp thị trường 2026-12-01 — giữ nguyên giao diện. */
(function () {
 const store = window.DAILY_MARKET_INSIGHTS;
 if (!store || !Array.isArray(store.entries)) return;
 const entry = {
  "id": "market-view-20261201",
  "date": "2026-12-01",
  "publishedAt": "01/12/2026 • Bổ sung ngày 03/12",
  "edition": "Bản ngày 01/12",
  "rulebookVersion": "v3.3.1",
  "sentiment": "cautious",
  "sentimentLabel": "CHƯA ĐÁNH GIÁ",
  "dataStatus": "Bản tổng hợp dữ liệu cuối phiên, HOSE công bố 16:13:49 ngày 01/12. Nội dung báo cáo được truy xuất từ bản lập chỉ mục có phần văn bản; mở URL gốc trực tiếp không thành công. Chưa đạt kiểm định toàn văn v3.3.1; chưa có Sổ gốc, chuỗi MA, phân phối, ngoại khớp lệnh và lịch sự kiện đầy đủ.",
  "title": "VN-Index hồi mạnh, sức lan tỏa chưa theo kịp điểm số",
  "thesis": "VN-Index tăng 23,43 điểm, đóng cửa ngay đỉnh phiên. Nhóm vốn hóa lớn dẫn dắt trong khi vốn hóa vừa và nhỏ tăng khiêm tốn; thanh khoản khớp lệnh vẫn thấp hơn bình quân theo BSC. Nhịp hồi chưa đủ bằng chứng xác nhận đảo chiều trung hạn.",
  "author": "Xuân Lê TVS",
  "role": "Nghiên cứu thị trường",
  "readingTime": "3 phút đọc",
  "brief": {
    "headline": "VN-Index hồi mạnh, sức lan tỏa chưa theo kịp điểm số",
    "thesis": "VN-Index tăng 23,43 điểm, đóng cửa ngay đỉnh phiên. Nhóm vốn hóa lớn dẫn dắt trong khi vốn hóa vừa và nhỏ tăng khiêm tốn; thanh khoản khớp lệnh vẫn thấp hơn bình quân theo BSC. Nhịp hồi chưa đủ bằng chứng xác nhận đảo chiều trung hạn.",
    "evidence": [
      {
        "label": "Diễn biến chỉ số",
        "signal": "1.676,07 điểm",
        "detail": "VN30 +1,36%; VNMIDCAP +0,37%; VNSMALLCAP +0,09%.",
        "tone": "positive"
      },
      {
        "label": "Khớp lệnh toàn HOSE",
        "signal": "9.535 tỷ",
        "detail": "BSC: khớp lệnh VN-Index thấp hơn TB20 14,8%; khác phạm vi.",
        "tone": "warning"
      },
      {
        "label": "Độ rộng VNDIRECT",
        "signal": "164 tăng / 127 giảm",
        "detail": "64 mã đứng giá; phạm vi đếm theo VNDIRECT.",
        "tone": "positive",
        "signalParts": [
          {
            "text": "164 tăng",
            "tone": "positive"
          },
          {
            "text": " / ",
            "tone": "neutral"
          },
          {
            "text": "127 giảm",
            "tone": "negative"
          }
        ],
        "detailParts": [
          {
            "text": "64 mã đứng giá",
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
      "label": "Bản tổng hợp dữ liệu cuối phiên, HOSE công bố 16:13:49 ngày 01/12. Nội dung báo cáo được truy xuất từ bản lập chỉ mục có phần văn bản; mở URL gốc trực tiếp không thành công. Chưa đạt kiểm định toàn văn v3.3.1; chưa có Sổ gốc, chuỗi MA, phân phối, ngoại khớp lệnh và lịch sự kiện đầy đủ.",
      "shortLabel": "Bản tổng hợp EOD • chưa kiểm định toàn văn"
    }
  },
  "metrics": [
    {
      "label": "VN-INDEX",
      "value": "1.676,07",
      "change": "+23,43 • +1,42%",
      "tone": "positive",
      "direction": "up",
      "snapshotState": "price_up"
    },
    {
      "label": "KHỚP LỆNH HOSE",
      "value": "9.535 tỷ",
      "change": "BSC: khớp VN-Index dưới TB20 14,8%",
      "tone": "warning",
      "direction": "down",
      "snapshotState": "liquidity_below_average"
    },
    {
      "label": "ĐỘ RỘNG HOSE",
      "value": "164 tăng / 127 giảm",
      "change": "64 đứng giá (VNDIRECT)",
      "tone": "positive",
      "direction": "up",
      "snapshotState": "breadth_positive",
      "valueParts": [
        {
          "text": "164 tăng",
          "tone": "positive"
        },
        {
          "text": " / ",
          "tone": "neutral"
        },
        {
          "text": "127 giảm",
          "tone": "negative"
        }
      ]
    },
    {
      "label": "KHỐI NGOẠI HOSE",
      "value": "−247 tỷ",
      "change": "Ròng tổng giao dịch",
      "tone": "negative",
      "direction": "down",
      "snapshotState": "technical_negative"
    }
  ],
  "backdrop": [
    "VN-Index mở cửa 1.651,12, thấp nhất 1.644,71 và đóng cửa tại đỉnh 1.676,07. VN30 tăng 1,36%, VNMIDCAP tăng 0,37%, VNSMALLCAP tăng 0,09%. Sức bật tập trung hơn ở nhóm lớn.",
    "Theo HOSE, khớp lệnh toàn sàn đạt 9.535 tỷ đồng, tổng giao dịch 13.116 tỷ. BSC ghi nhận 9.490 tỷ khớp lệnh của VN-Index, thấp hơn 14,8% so với bình quân 20 phiên theo phương pháp của BSC; không dùng thay cho bình quân toàn HOSE.",
    "BSC ghi nhận VIC +11,46, TCB +1,93, GVR +1,39, VHM +1,36, STB +1,17 điểm. Năm mã này góp 17,31 điểm, tương đương 73,88% mức tăng chỉ số (tự tính). HOSE ghi nhận bất động sản +2,33%, tài chính +1,97%, công nghệ thông tin −1,34%. Đây là hiệu suất giá ngành, không phải số vốn ròng theo ngành.",
    "Khối ngoại bán ròng 247 tỷ đồng theo tổng giao dịch HOSE. VNDIRECT ghi nhận 164 mã tăng, 127 mã giảm, 64 đứng giá; BSC có bộ đếm khác. Không coi số bán ròng toàn giao dịch là số khớp lệnh ròng.",
    "Thiếu kiểm định đầy đủ theo v3.3.1; không kết luận nền xu hướng, điểm đồng thuận, mốc vô hiệu hoặc trạng thái giao dịch.",
    "Nội dung mang tính thông tin thị trường, không phải khuyến nghị mua bán chứng khoán."
  ],
  "levels": [
    {
      "label": "Đáy phiên 01/12",
      "value": "1.644,71",
      "note": "Dữ liệu lịch sử VNIndex.ai; tham chiếu quan sát, không phải ngưỡng giao dịch."
    },
    {
      "label": "Đỉnh phiên 01/12",
      "value": "1.676,07",
      "note": "Dữ liệu lịch sử VNIndex.ai."
    },
    {
      "label": "Đóng cửa 01/12",
      "value": "1.676,07",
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
  "focus": "Hồi phục • tập trung vốn hóa lớn • thanh khoản dưới bình quân",
  "inference": "Bản tổng hợp dữ liệu lịch sử, không phải bản đánh giá giao dịch hoàn chỉnh theo v3.3.1. Không đưa điểm số, vùng mua bán, tỷ trọng hoặc xác suất.",
  "sources": [
    {
      "label": "HOSE — tổng hợp giao dịch 01/12",
      "url": "https://web.stockbiz.vn/News/2026/12/1/1928771/hose-diem-tin-giao-dich-ngay-01-12-2026.aspx"
    },
    {
      "label": "BSC — bản tin 01/12",
      "url": "https://www.bsc.com.vn/bao-cao/16235-bsc-brief-01-12-nhip-hoi-phuc-thieu-dong-thuan-thi-truong-van-tiem-an-rui-ro/"
    },
    {
      "label": "VNDIRECT — La bàn thị trường 01/12",
      "url": "https://www.vndirect.com.vn/la-ban-thi-truong-1-12-2026-vn-index-tang-14-dong-tien-lan-toa-tich-cuc/"
    },
    {
      "label": "VNIndex.ai — dữ liệu phiên 01/12",
      "url": "https://vnindex.ai/vn-index/phien/01-12-2026"
    }
  ]
};
 const i = store.entries.findIndex(item => item && item.id === entry.id);
 if (i >= 0) store.entries[i] = entry;
 else store.entries.unshift(entry);
 if (!store.updated || store.updated < entry.date) store.updated = entry.date;
})();
