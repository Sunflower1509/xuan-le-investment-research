/* Bản nhận định lịch sử rút gọn — 17/12/2026. */
(function () {
 const store=window.DAILY_MARKET_INSIGHTS;
 if (!store || !Array.isArray(store.entries)) return;
 const entry={
  "id": "market-view-20261217",
  "date": "2026-12-17",
  "publishedAt": "17/12/2026 • Bổ sung 18/12/2026",
  "edition": "Bản tin cuối phiên",
  "rulebookVersion": "v3.3.1",
  "sentiment": "cautious",
  "sentimentLabel": "CHƯA ĐÁNH GIÁ",
  "dataStatus": "Bản tin dữ kiện rút gọn; chưa đủ chuỗi kỹ thuật, thanh khoản bình quân, số phiên phân phối và Sổ dữ liệu gốc. Không xác lập trạng thái giao dịch.",
  "title": "VN-Index mất 8,97 điểm, VN30 giảm mạnh hơn thị trường",
  "thesis": "VN-Index đóng cửa ở 1.648,63 điểm (−0,54%). VN30 giảm 0,78% trong khi HNX-Index tăng 2,41%. Số mã giảm trên HOSE vượt số mã tăng ở cả hai nguồn đối chiếu.",
  "author": "Xuân Lê TVS",
  "role": "Nghiên cứu thị trường",
  "readingTime": "3 phút đọc",
  "brief": {
    "headline": "VN-Index mất 8,97 điểm, VN30 giảm mạnh hơn thị trường",
    "thesis": "VN-Index đóng cửa ở 1.648,63 điểm (−0,54%). VN30 giảm 0,78% trong khi HNX-Index tăng 2,41%. Số mã giảm trên HOSE vượt số mã tăng ở cả hai nguồn đối chiếu.",
    "evidence": [
      {
        "label": "Chỉ số",
        "signal": "1.648,63",
        "detail": "−8,97 • −0,54%",
        "tone": "negative"
      },
      {
        "label": "Khớp lệnh toàn HOSE",
        "signal": "Khoảng 7,26 nghìn tỷ đồng",
        "detail": "Hai nguồn ghi nhận 7.256,7 và khoảng 7.269 tỷ đồng. Chưa thống nhất phạm vi.",
        "tone": "warning"
      },
      {
        "label": "Độ rộng thị trường",
        "signal": "127 tăng • 158 giảm",
        "detail": "68 đứng giá • VNDIRECT",
        "signalParts": [
          {
            "text": "127 tăng",
            "tone": "positive"
          },
          {
            "text": " • ",
            "tone": "neutral"
          },
          {
            "text": "158 giảm",
            "tone": "negative"
          }
        ],
        "detailParts": [
          {
            "text": "68 đứng giá",
            "tone": "neutral"
          },
          {
            "text": " • VNDIRECT",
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
      "value": "1.648,63",
      "change": "−8,97 • −0,54%",
      "tone": "negative",
      "direction": "down",
      "snapshotState": "price_down"
    },
    {
      "label": "KHỚP LỆNH TOÀN HOSE",
      "value": "Khoảng 7,26 nghìn tỷ đồng",
      "change": "Ước tính từ hai nguồn",
      "tone": "warning",
      "direction": "neutral",
      "snapshotState": "neutral"
    },
    {
      "label": "ĐỘ RỘNG THỊ TRƯỜNG",
      "value": "127 tăng • 158 giảm",
      "change": "68 đứng giá • VNDIRECT",
      "valueParts": [
        {
          "text": "127 tăng",
          "tone": "positive"
        },
        {
          "text": " • ",
          "tone": "neutral"
        },
        {
          "text": "158 giảm",
          "tone": "negative"
        }
      ],
      "tone": "neutral",
      "direction": "neutral",
      "snapshotState": "neutral",
      "changeParts": [
        {
          "text": "68 đứng giá",
          "tone": "neutral"
        },
        {
          "text": " • VNDIRECT",
          "tone": "neutral"
        }
      ]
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
    "VN-Index đóng cửa ở 1.648,63 điểm (−0,54%). VN30 giảm 0,78% trong khi HNX-Index tăng 2,41%. Số mã giảm trên HOSE vượt số mã tăng ở cả hai nguồn đối chiếu.",
    "VN30 đóng cửa ở 1.744,23 điểm, HNX-Index ở 236,39 điểm. Trong khung 1–3 tuần, cần theo dõi liệu sức ép ở nhóm vốn hóa lớn có lan rộng sang các nhóm khác.",
    "VNDIRECT ghi nhận 127 mã tăng và 158 mã giảm. NM Quân ghi nhận 137 tăng và 167 giảm. Cả hai cùng ghi nhận 68 mã đứng giá. Chưa xác định nguyên nhân chênh lệch. Không gộp hai bộ đếm.",
    "Giá trị khớp lệnh HOSE được làm tròn do chênh lệch giữa các nguồn. Chưa đủ dữ liệu đồng nhất để so với bình quân 20 phiên hoặc tính MA20 và MA50."
  ],
  "levels": [
    {
      "label": "Đóng cửa phiên",
      "value": "1.648,63",
      "note": "Mốc dữ liệu lịch sử, không phải vùng mua bán."
    }
  ],
  "playbook": [
    {
      "state": "positive",
      "if": "VN-Index đóng trên 1.657,60 điểm của phiên 16/12 và số mã tăng vượt số giảm.",
      "then": "Theo dõi khả năng hồi phục. Hủy kịch bản nếu chỉ số đóng lại dưới 1.648,63."
    },
    {
      "state": "neutral",
      "if": "Chỉ số đóng trong khoảng 1.648,63–1.657,60 và độ rộng chưa cải thiện.",
      "then": "Chờ xác nhận từ VN30 và độ rộng. Đánh giá lại khi đóng ngoài khoảng này."
    },
    {
      "state": "risk_off",
      "if": "Chỉ số đóng dưới 1.648,63 và chênh lệch số mã giảm so với tăng vượt 31 mã theo VNDIRECT.",
      "then": "Rà soát rủi ro vị thế. Hủy kịch bản khi chỉ số lấy lại 1.657,60 và độ rộng dương."
    }
  ],
  "focus": "VN30 • Độ rộng HOSE • Thanh khoản khớp lệnh",
  "inference": "Bản tin dữ kiện rút gọn; chưa đủ chuỗi kỹ thuật, thanh khoản bình quân, số phiên phân phối và Sổ dữ liệu gốc. Không xác lập trạng thái giao dịch.",
  "sources": [
    {
      "label": "VNDIRECT Finfo — chỉ số & độ rộng EOD 17/12/2026",
      "url": "https://api-finfo.vndirect.com.vn/v4/vnmarket_prices?sort=code&q=date:2026-12-17&size=500"
    },
    {
      "label": "Stockbiz • HOSE ngày 17/12",
      "url": "https://web.stockbiz.vn/News/2026/12/17/1933469/hose-diem-tin-giao-dich-ngay-17-12-2026.aspx"
    },
    {
      "label": "NM Quân • Dòng 17/12/2026",
      "url": "https://nmquan.vn/data/chi-so/vn-index/lich-su"
    },
    {
      "label": "Doanh nhân & Pháp luật • 17/12",
      "url": "https://doanhnhan.baophapluat.vn/vn-index-lui-ve-1-648-63-diem-phien-17-12-khoi-ngoai-ban-rong-gan-720-ty-dong-tren-ba-san.html"
    }
  ]
};
 if (store.entries.some(item=>item&&(item.id===entry.id||item.date===entry.date))) throw new Error('Duplicate market brief '+entry.date);
 store.entries.unshift(entry);
 if (!store.updated || store.updated < entry.date) store.updated=entry.date;
})();
