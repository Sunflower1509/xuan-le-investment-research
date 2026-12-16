/* Bản nhận định lịch sử rút gọn — 16/12/2026. */
(function () {
 const store=window.DAILY_MARKET_INSIGHTS;
 if (!store || !Array.isArray(store.entries)) return;
 const entry={
  "id": "market-view-20261216",
  "date": "2026-12-16",
  "publishedAt": "16/12/2026 • Bổ sung 16/12/2026",
  "edition": "Bản lịch sử cuối phiên",
  "rulebookVersion": "v3.3.1",
  "sentiment": "cautious",
  "sentimentLabel": "CHƯA ĐÁNH GIÁ",
  "dataStatus": "Bản tin dữ kiện rút gọn; chưa đủ chuỗi kỹ thuật, thanh khoản bình quân, số phiên phân phối và Sổ dữ liệu gốc. Không xác lập trạng thái giao dịch.",
  "title": "Sức ép vốn hóa lớn, nhóm vừa và nhỏ giữ sắc xanh",
  "thesis": "VN-Index đóng cửa 1.657,60 điểm (−1,58 • −0,10%). VN30 giảm 0,63%, nhóm vừa tăng 0,44% và nhóm nhỏ tăng 0,87%. Chưa xác minh bộ đếm độ rộng cùng phạm vi.",
  "author": "Xuân Lê TVS",
  "role": "Nghiên cứu thị trường",
  "readingTime": "3 phút đọc",
  "brief": {
    "headline": "Sức ép vốn hóa lớn, nhóm vừa và nhỏ giữ sắc xanh",
    "thesis": "VN-Index đóng cửa 1.657,60 điểm (−1,58 • −0,10%). VN30 giảm 0,63%, nhóm vừa tăng 0,44% và nhóm nhỏ tăng 0,87%. Chưa xác minh bộ đếm độ rộng cùng phạm vi.",
    "evidence": [
      {
        "label": "Chỉ số",
        "signal": "1.657,60",
        "detail": "−1,58 • −0,10%",
        "tone": "negative"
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
        "detail": "Chưa có bộ đếm cùng phạm vi.",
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
            "text": "Chưa ",
            "tone": "neutral"
          },
          {
            "text": "có bộ đếm cùng phạm vi.",
            "tone": "neutral"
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
      "value": "1.657,60",
      "change": "−1,58 • −0,10%",
      "tone": "negative",
      "direction": "down",
      "snapshotState": "price_down"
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
      "change": "Chưa có bộ đếm cùng phạm vi.",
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
    "VN-Index đóng cửa 1.657,60 điểm (−1,58 • −0,10%). VN30 giảm 0,63%, nhóm vừa tăng 0,44% và nhóm nhỏ tăng 0,87%. Chưa xác minh bộ đếm độ rộng cùng phạm vi.",
    "Biến động giá không đồng nghĩa với dòng vốn ròng. Bản tin dữ kiện rút gọn; chưa đủ chuỗi kỹ thuật, thanh khoản bình quân, số phiên phân phối và Sổ dữ liệu gốc. Không xác lập trạng thái giao dịch."
  ],
  "levels": [
    {
      "label": "Đóng cửa phiên",
      "value": "1.657,60",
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
      "label": "Thời báo Tài chính Việt Nam — 16/12",
      "url": "https://thoibaotaichinhvietnam.vn/chung-khoan-ngay-16-12-co-phieu-von-hoa-lon-gay-suc-ep-vn-index-giam-phien-thu-hai-208621.html"
    }
  ]
};
 if (store.entries.some(item=>item&&(item.id===entry.id||item.date===entry.date))) throw new Error('Duplicate market brief '+entry.date);
 store.entries.unshift(entry);
 if (!store.updated || store.updated < entry.date) store.updated=entry.date;
})();
