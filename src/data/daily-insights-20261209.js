/* Thông tin thị trường 09/12/2026 — không phải nhận định đạt cổng dữ liệu. */
(function () {
 const store = window.DAILY_MARKET_INSIGHTS;
 if (!store || !Array.isArray(store.entries)) return;
 const entry = {
  "id": "market-view-20261209",
  "date": "2026-12-09",
  "publishedAt": "09/12/2026 • Dữ liệu cuối phiên",
  "edition": "Thông tin cuối phiên 09/12",
  "rulebookVersion": "v3.3.1",
  "sentiment": "cautious",
  "sentimentLabel": "CHƯA ĐÁNH GIÁ",
  "dataStatus": "Dữ liệu EOD 09/12/2026 đã khóa trong kho mã: giá đóng cửa 136/136 mã khớp VNDIRECT và CafeF; chỉ số và độ rộng theo VNDIRECT. Nguồn công khai về khớp lệnh toàn HOSE chưa mở trực tiếp được và số liệu khác nhau. KHÔNG ĐỦ DỮ LIỆU — KHÔNG NHẬN ĐỊNH theo v3.3.1. Bản này chỉ thông báo dữ kiện đã khóa, không thay thế nhận định chuyên sâu. Chưa có Sổ gốc.",
  "title": "VN-Index hồi phục 29,02 điểm, độ rộng cải thiện",
  "thesis": "VN-Index đóng cửa tại 1.671,98 điểm, tăng 1,77%. VN30 và HNX-Index cùng tăng; số mã tăng vượt số mã giảm theo bộ đếm VNDIRECT. Đây là thông tin cuối phiên đã khóa, chưa đủ dữ liệu để xác nhận xu hướng hay chất lượng thanh khoản.",
  "author": "Xuân Lê TVS",
  "role": "Nghiên cứu thị trường",
  "readingTime": "2 phút đọc",
  "brief": {
    "headline": "VN-Index hồi phục 29,02 điểm, độ rộng cải thiện",
    "thesis": "VN-Index đóng cửa tại 1.671,98 điểm, tăng 1,77%. VN30 và HNX-Index cùng tăng; số mã tăng vượt số mã giảm theo bộ đếm VNDIRECT. Đây là thông tin cuối phiên đã khóa, chưa đủ dữ liệu để xác nhận xu hướng hay chất lượng thanh khoản.",
    "evidence": [
      {
        "label": "Diễn biến chỉ số",
        "signal": "1.671,98 điểm",
        "detail": "VN30 +1,33%; HNX-Index +1,75%.",
        "tone": "positive"
      },
      {
        "label": "Khớp lệnh toàn HOSE",
        "signal": "Chưa xác minh",
        "detail": "Chưa đủ căn cứ xác minh nguồn gốc và phạm vi; không dùng số tổng giao dịch thay thế.",
        "tone": "warning"
      },
      {
        "label": "Độ rộng VNDIRECT",
        "signal": "201 tăng / 108 giảm",
        "detail": "51 mã đứng giá; phạm vi bộ đếm VNDIRECT trong kho EOD.",
        "tone": "positive",
        "signalParts": [
          {
            "text": "201 tăng",
            "tone": "positive"
          },
          {
            "text": " / ",
            "tone": "neutral"
          },
          {
            "text": "108 giảm",
            "tone": "negative"
          }
        ],
        "detailParts": [
          {
            "text": "51 mã đứng giá",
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
      "Phân biệt sự hồi phục điểm số và xác nhận xu hướng.",
      "Không đánh đồng giá trị khớp lệnh với tổng giao dịch.",
      "Chưa đủ dữ liệu hoàn thành nhận định theo v3.3.1."
    ],
    "dataIntegrity": {
      "tone": "warning",
      "label": "Dữ liệu EOD 09/12/2026 đã khóa trong kho mã: giá đóng cửa 136/136 mã khớp VNDIRECT và CafeF; chỉ số và độ rộng theo VNDIRECT. Nguồn công khai về khớp lệnh toàn HOSE chưa mở trực tiếp được và số liệu khác nhau. KHÔNG ĐỦ DỮ LIỆU — KHÔNG NHẬN ĐỊNH theo v3.3.1. Bản này chỉ thông báo dữ kiện đã khóa, không thay thế nhận định chuyên sâu. Chưa có Sổ gốc.",
      "shortLabel": "Thông tin EOD • chưa đạt cổng dữ liệu"
    }
  },
  "metrics": [
    {
      "label": "VN-INDEX",
      "value": "1.671,98",
      "change": "+29,02 • +1,77%",
      "tone": "positive",
      "direction": "up",
      "snapshotState": "price_up"
    },
    {
      "label": "KHỚP LỆNH HOSE",
      "value": "Chưa xác minh",
      "change": "Thiếu nguồn đủ điều kiện",
      "tone": "warning",
      "direction": "neutral",
      "snapshotState": "neutral"
    },
    {
      "label": "ĐỘ RỘNG VNDIRECT",
      "value": "201 tăng / 108 giảm",
      "change": "51 đứng giá",
      "tone": "positive",
      "direction": "up",
      "snapshotState": "breadth_positive",
      "valueParts": [
        {
          "text": "201 tăng",
          "tone": "positive"
        },
        {
          "text": " / ",
          "tone": "neutral"
        },
        {
          "text": "108 giảm",
          "tone": "negative"
        }
      ]
    },
    {
      "label": "KHỐI NGOẠI HOSE",
      "value": "Chưa xác minh",
      "change": "Chưa đối chiếu riêng khớp lệnh",
      "tone": "warning",
      "direction": "neutral",
      "snapshotState": "neutral"
    }
  ],
  "backdrop": [
    "VN-Index tăng 29,02 điểm lên 1.671,98; VN30 tăng 23,35 điểm lên 1.773,07; HNX-Index tăng 3,91 điểm lên 227,30. Nguồn: kho EOD ngày 09/12.",
    "Độ rộng VNDIRECT ghi nhận 201 tăng, 108 giảm và 51 đứng giá; tỷ lệ tăng/giảm 1,86 lần (tự tính 201/108). Phiên 08/12, bộ đếm cùng hệ thống ghi nhận 73 tăng, 231 giảm, 43 đứng giá; chưa xác định sự thay đổi phạm vi thành phần giữa hai ngày.",
    "VN-Index đóng cửa cao hơn mức 1.657,80 điểm của phiên 07/12 và lấy lại mức giảm 14,84 điểm ngày 08/12. Đây là so sánh điểm số lịch sử, không phải xác nhận đảo chiều xu hướng.",
    "Chưa xác minh đủ nguồn khớp lệnh toàn HOSE, khối ngoại riêng khớp lệnh, dòng vốn ngành, chuỗi MA và phiên phân phối. Không gán nhãn dòng tiền mạnh hoặc xác lập trạng thái giao dịch từ dữ liệu thiếu.",
    "Nội dung chỉ thông báo dữ kiện thị trường đã khóa, không phải khuyến nghị mua bán."
  ],
  "levels": [
    {
      "label": "Đóng cửa 08/12",
      "value": "1.642,96",
      "note": "Kho EOD phiên trước."
    },
    {
      "label": "Đóng cửa 09/12",
      "value": "1.671,98",
      "note": "Kho EOD ngày 09/12; dữ kiện lịch sử."
    }
  ],
  "playbook": [
    {
      "state": "positive",
      "if": "Dữ liệu về độ rộng và các nhóm vốn hóa được bổ sung đầy đủ.",
      "then": "Có thêm căn cứ mô tả sức lan tỏa."
    },
    {
      "state": "neutral",
      "if": "Chưa có khớp lệnh toàn HOSE đủ điều kiện.",
      "then": "Không xác nhận chất lượng thanh khoản."
    },
    {
      "state": "risk_off",
      "if": "Dữ liệu thiếu hoặc khác phạm vi thống kê.",
      "then": "Ghi nhận giới hạn; không quy đổi thành trạng thái giao dịch."
    }
  ],
  "focus": "Điểm số hồi phục • độ rộng nghiêng tăng • thanh khoản chưa xác minh",
  "inference": "Thông báo dữ liệu EOD, không phải nhận định đạt cổng v3.3.1. Không xác lập điểm đồng thuận, xác suất, vùng mua bán hoặc tỷ trọng.",
  "sources": [
    {
      "label": "Kho EOD 09/12 — VNDIRECT, giá đối chiếu CafeF",
      "url": "https://github.com/Sunflower1509/xuan-le-investment-research/blob/4d8144738f1fc3df88b9896b0588446e501ebe20/src/data/research-data.js"
    },
    {
      "label": "Kho EOD 08/12 — dữ liệu phiên tham chiếu",
      "url": "https://github.com/Sunflower1509/xuan-le-investment-research/blob/962d87e09fd067e5123ed7b534b639d066c886e2/src/data/research-data.js"
    },
    {
      "label": "Nhật ký xác minh và triển khai EOD 09/12",
      "url": "https://github.com/Sunflower1509/xuan-le-investment-research/actions/runs/48274712218"
    }
  ]
};
 if (store.entries.some(item => item && (item.id === entry.id || item.date === entry.date))) throw new Error('Duplicate market brief '+entry.date);
 store.entries.unshift(entry);
 if (!store.updated || store.updated < entry.date) store.updated = entry.date;
})();
