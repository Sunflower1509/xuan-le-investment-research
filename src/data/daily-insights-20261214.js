/* Bản nhận định lịch sử rút gọn — 14/12/2026. */
(function () {
 const store=window.DAILY_MARKET_INSIGHTS;
 if (!store || !Array.isArray(store.entries)) return;
 const entry={
  "id": "market-view-20261214",
  "date": "2026-12-14",
  "publishedAt": "14/12/2026 • Bổ sung 16/12/2026",
  "edition": "Bản lịch sử cuối phiên",
  "rulebookVersion": "v3.3.1",
  "sentiment": "cautious",
  "sentimentLabel": "CHƯA ĐÁNH GIÁ",
  "dataStatus": "Bản tin dữ kiện rút gọn; chưa đủ chuỗi kỹ thuật, thanh khoản bình quân, số phiên phân phối và Sổ dữ liệu gốc. Không xác lập trạng thái giao dịch.",
  "title": "VN-Index tăng nhẹ nhưng sức lan tỏa chưa đồng thuận",
  "thesis": "VN-Index đóng cửa 1.662,02 điểm (+1,92 • +0,12%).",
  "author": "Xuân Lê TVS",
  "role": "Nghiên cứu thị trường",
  "readingTime": "3 phút đọc",
  "brief": {
    "headline": "VN-Index tăng nhẹ nhưng sức lan tỏa chưa đồng thuận",
    "thesis": "VN-Index đóng cửa 1.662,02 điểm (+1,92 • +0,12%).",
    "evidence": [
      {
        "label": "Chỉ số",
        "signal": "1.662,02",
        "detail": "+1,92 • +0,12%",
        "tone": "positive"
      },
      {
        "label": "Khớp lệnh toàn HOSE",
        "signal": "Chưa xác minh lại",
        "detail": "Theo bản tin HOSE; chưa đối chiếu đủ cùng phạm vi.",
        "tone": "warning"
      },
      {
        "label": "Độ rộng thị trường",
        "signal": "Chưa xác minh",
        "detail": "Chưa xác minh lại nguồn",
        "signalParts": [
          {
            "text": "Chưa ",
            "tone": "neutral"
          },
          {
            "text": "xác minh",
            "tone": "warning"
          }
        ],
        "detailParts": [
          {
            "text": "Chưa xác minh ",
            "tone": "neutral"
          },
          {
            "text": "lại nguồn",
            "tone": "warning"
          }
        ],
        "tone": "neutral"
      }
    ],
    "actions": [
      "Chưa xác lập trạng thái giao dịch.",
      "Phân biệt khớp lệnh và thỏa thuận.",
      "Cần bổ sung chuỗi dữ liệu để đánh giá xu hướng."
    ],
    "dataIntegrity": {
      "tone": "warning",
      "label": "Bản tin dữ kiện rút gọn; chưa đủ chuỗi kỹ thuật, thanh khoản bình quân, số phiên phân phối và Sổ dữ liệu gốc. Không xác lập trạng thái giao dịch.",
      "shortLabel": "Bản tin rút gọn • chưa đánh giá xu hướng"
    }
  },
  "metrics": [
    {
      "label": "VN-INDEX",
      "value": "1.662,02",
      "change": "+1,92 • +0,12%",
      "tone": "positive",
      "direction": "up",
      "snapshotState": "price_up"
    },
    {
      "label": "KHỚP LỆNH TOÀN HOSE",
      "value": "—",
      "change": "Một nguồn cùng phạm vi",
      "tone": "warning",
      "direction": "neutral",
      "snapshotState": "neutral"
    },
    {
      "label": "ĐỘ RỘNG THỊ TRƯỜNG",
      "value": "Chưa xác minh",
      "change": "Chưa xác minh lại nguồn",
      "valueParts": [
        {
          "text": "Chưa ",
          "tone": "neutral"
        },
        {
          "text": "xác minh",
          "tone": "warning"
        }
      ],
      "tone": "neutral",
      "direction": "neutral",
      "snapshotState": "neutral"
    },
    {
      "label": "KHỐI NGOẠI KHỚP LỆNH",
      "value": "—",
      "change": "Chưa xác minh",
      "tone": "neutral",
      "direction": "neutral",
      "snapshotState": "neutral"
    }
  ],
  "backdrop": [
    "VN-Index đóng cửa 1.662,02 điểm (+1,92 • +0,12%).",
    "Bản tin dữ kiện rút gọn; chưa đủ chuỗi kỹ thuật, thanh khoản bình quân, số phiên phân phối và Sổ dữ liệu gốc. Không xác lập trạng thái giao dịch."
  ],
  "levels": [
    {
      "label": "Đóng cửa phiên",
      "value": "1.662,02",
      "note": "Mốc dữ liệu lịch sử, không phải vùng mua bán."
    }
  ],
  "playbook": [
    {
      "state": "positive",
      "if": "Độ rộng và thanh khoản cải thiện.",
      "then": "Ghi nhận bằng chứng mới."
    },
    {
      "state": "neutral",
      "if": "Dữ liệu chưa đồng thuận.",
      "then": "Chưa kết luận xu hướng."
    },
    {
      "state": "risk_off",
      "if": "Sức bán lan rộng.",
      "then": "Ghi nhận rủi ro suy yếu."
    }
  ],
  "focus": "Độ rộng • thanh khoản • phân hóa vốn hóa",
  "inference": "Bản tin dữ kiện rút gọn; chưa đủ chuỗi kỹ thuật, thanh khoản bình quân, số phiên phân phối và Sổ dữ liệu gốc. Không xác lập trạng thái giao dịch.",
  "sources": [
    {
      "label": "Stockbiz — lịch sử chỉ số, chỉ dùng dòng đúng phiên",
      "url": "https://web.stockbiz.vn/IndicesStats.aspx"
    }
  ]
};
 if (store.entries.some(item=>item&&(item.id===entry.id||item.date===entry.date))) throw new Error('Duplicate market brief '+entry.date);
 store.entries.unshift(entry);
 if (!store.updated || store.updated < entry.date) store.updated=entry.date;
})();
