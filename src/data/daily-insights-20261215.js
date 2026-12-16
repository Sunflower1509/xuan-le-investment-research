/* Bản nhận định lịch sử rút gọn — 15/12/2026. */
(function () {
 const store=window.DAILY_MARKET_INSIGHTS;
 if (!store || !Array.isArray(store.entries)) return;
 const entry={
  "id": "market-view-20261215",
  "date": "2026-12-15",
  "publishedAt": "15/12/2026 • Bổ sung 16/12/2026",
  "edition": "Bản lịch sử cuối phiên",
  "rulebookVersion": "v3.3.1",
  "sentiment": "cautious",
  "sentimentLabel": "CHƯA ĐÁNH GIÁ",
  "dataStatus": "Bản tin dữ kiện rút gọn; chưa đủ chuỗi kỹ thuật, thanh khoản bình quân, số phiên phân phối và Sổ dữ liệu gốc. Không xác lập trạng thái giao dịch.",
  "title": "Chỉ số giảm nhẹ, các nhóm vốn hóa phân hóa với chỉ số chung",
  "thesis": "VN-Index đóng cửa 1.659,18 điểm (−2,84 • −0,17%). VN30 tăng 0,21%, nhóm vừa tăng 0,16% và nhóm nhỏ tăng 0,34%. Theo HOSE, thỏa thuận 8.755 tỷ đồng; BSI ghi nhận độ rộng khác VNDIRECT.",
  "author": "Xuân Lê TVS",
  "role": "Nghiên cứu thị trường",
  "readingTime": "3 phút đọc",
  "brief": {
    "headline": "Chỉ số giảm nhẹ, các nhóm vốn hóa phân hóa với chỉ số chung",
    "thesis": "VN-Index đóng cửa 1.659,18 điểm (−2,84 • −0,17%). VN30 tăng 0,21%, nhóm vừa tăng 0,16% và nhóm nhỏ tăng 0,34%. Theo HOSE, thỏa thuận 8.755 tỷ đồng; BSI ghi nhận độ rộng khác VNDIRECT.",
    "evidence": [
      {
        "label": "Chỉ số",
        "signal": "1.659,18",
        "detail": "−2,84 • −0,17%",
        "tone": "negative"
      },
      {
        "label": "Khớp lệnh toàn HOSE",
        "signal": "7.631 tỷ",
        "detail": "Theo bản tin HOSE; chưa đối chiếu đủ cùng phạm vi.",
        "tone": "warning"
      },
      {
        "label": "Độ rộng BSI",
        "signal": "169 tăng / 143 giảm",
        "detail": "Theo BSI; khác bộ đếm VNDIRECT",
        "signalParts": [
          {
            "text": "169 tăng",
            "tone": "positive"
          },
          {
            "text": " / ",
            "tone": "neutral"
          },
          {
            "text": "143 giảm",
            "tone": "negative"
          }
        ],
        "detailParts": [
          {
            "text": "Theo BSI; ",
            "tone": "neutral"
          },
          {
            "text": "khác bộ đếm VNDIRECT",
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
      "value": "1.659,18",
      "change": "−2,84 • −0,17%",
      "tone": "negative",
      "direction": "down",
      "snapshotState": "price_down"
    },
    {
      "label": "KHỚP LỆNH TOÀN HOSE",
      "value": "7.631 tỷ",
      "change": "Một nguồn cùng phạm vi",
      "tone": "warning",
      "direction": "neutral",
      "snapshotState": "neutral"
    },
    {
      "label": "ĐỘ RỘNG THỊ TRƯỜNG",
      "value": "169 tăng / 143 giảm",
      "change": "Theo BSI; khác bộ đếm VNDIRECT",
      "valueParts": [
        {
          "text": "169 tăng",
          "tone": "positive"
        },
        {
          "text": " / ",
          "tone": "neutral"
        },
        {
          "text": "143 giảm",
          "tone": "negative"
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
    "VN-Index đóng cửa 1.659,18 điểm (−2,84 • −0,17%). VN30 tăng 0,21%, nhóm vừa tăng 0,16% và nhóm nhỏ tăng 0,34%. Theo HOSE, thỏa thuận 8.755 tỷ đồng; BSI ghi nhận độ rộng khác VNDIRECT.",
    "Biến động giá không đồng nghĩa với dòng vốn ròng. Bản tin dữ kiện rút gọn; chưa đủ chuỗi kỹ thuật, thanh khoản bình quân, số phiên phân phối và Sổ dữ liệu gốc. Không xác lập trạng thái giao dịch."
  ],
  "levels": [
    {
      "label": "Đóng cửa phiên",
      "value": "1.659,18",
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
    },
    {
      "label": "HOSE — tổng hợp giao dịch 15/12",
      "url": "https://cafefnew.mediacdn.vn/download/151226/hose-iem-tin-giao-dich-ngay-15-12-2026-0.pdf?v=1797326610141"
    },
    {
      "label": "BSI — bản tin 15/12",
      "url": "https://resource1.bsi.com.vn/ban-tin-chieu"
    }
  ]
};
 if (store.entries.some(item=>item&&(item.id===entry.id||item.date===entry.date))) throw new Error('Duplicate market brief '+entry.date);
 store.entries.unshift(entry);
 if (!store.updated || store.updated < entry.date) store.updated=entry.date;
})();
