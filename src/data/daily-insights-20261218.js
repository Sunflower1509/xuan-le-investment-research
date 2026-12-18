/* Bản nhận định lịch sử rút gọn — 18/12/2026. */
(function () {
 const store=window.DAILY_MARKET_INSIGHTS;
 if (!store || !Array.isArray(store.entries)) return;
 const entry={
  "id": "market-view-20261218",
  "date": "2026-12-18",
  "publishedAt": "18/12/2026 • Sau phiên",
  "edition": "Bản tin cuối phiên",
  "rulebookVersion": "v3.3.1",
  "sentiment": "cautious",
  "sentimentLabel": "CHƯA ĐÁNH GIÁ",
  "dataStatus": "Bản tin dữ kiện rút gọn; chưa đủ chuỗi kỹ thuật, thanh khoản bình quân, số phiên phân phối và Sổ dữ liệu gốc. Không xác lập trạng thái giao dịch.",
  "title": "VN-Index sát đáy đóng cửa tháng 12, dòng tiền tập trung ở dầu khí",
  "thesis": "VN-Index giảm 5,30 điểm (−0,32%) về 1.643,33, chỉ cao hơn đáy đóng cửa ngày 08/12 đúng 0,37 điểm. HOSE có 195 mã giảm so với 120 mã tăng. Trong danh sách theo dõi, 11/12 mã năng lượng tăng, nổi bật là PVP, PVT và BSR.",
  "author": "Xuân Lê TVS",
  "role": "Nghiên cứu thị trường",
  "readingTime": "3 phút đọc",
  "brief": {
    "headline": "VN-Index sát đáy đóng cửa tháng 12, dòng tiền tập trung ở dầu khí",
    "thesis": "VN-Index giảm 5,30 điểm (−0,32%) về 1.643,33, chỉ cao hơn đáy đóng cửa ngày 08/12 đúng 0,37 điểm. HOSE có 195 mã giảm so với 120 mã tăng. Trong danh sách theo dõi, 11/12 mã năng lượng tăng, nổi bật là PVP, PVT và BSR.",
    "evidence": [
      {
        "label": "Chỉ số",
        "signal": "1.643,33",
        "detail": "−5,30 • −0,32%",
        "tone": "negative"
      },
      {
        "label": "Khớp lệnh toàn HOSE",
        "signal": "Chưa xác minh",
        "detail": "Chưa đủ dữ liệu khớp lệnh cùng phạm vi cho toàn HOSE.",
        "tone": "warning"
      },
      {
        "label": "Độ rộng thị trường",
        "signal": "120 tăng • 195 giảm",
        "detail": "46 đứng giá • 4 giảm sàn",
        "signalParts": [
          {
            "text": "120 tăng",
            "tone": "positive"
          },
          {
            "text": " • ",
            "tone": "neutral"
          },
          {
            "text": "195 giảm",
            "tone": "negative"
          }
        ],
        "detailParts": [
          {
            "text": "46 đứng giá",
            "tone": "neutral"
          },
          {
            "text": " • 4 giảm sàn",
            "tone": "negative"
          }
        ],
        "tone": "neutral"
      }
    ],
    "actions": [
      "Theo dõi phản ứng quanh 1.643 điểm.",
      "So sánh PVT, BSR và PVP với VN-Index.",
      "Chờ độ rộng xác nhận trước khi kết luận xu hướng."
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
      "value": "1.643,33",
      "change": "−5,30 • −0,32%",
      "tone": "negative",
      "direction": "down",
      "snapshotState": "price_down"
    },
    {
      "label": "KHỚP LỆNH TOÀN HOSE",
      "value": "—",
      "change": "Chưa xác minh",
      "tone": "warning",
      "direction": "neutral",
      "snapshotState": "neutral"
    },
    {
      "label": "ĐỘ RỘNG THỊ TRƯỜNG",
      "value": "120 tăng • 195 giảm",
      "change": "46 đứng giá • 4 giảm sàn",
      "valueParts": [
        {
          "text": "120 tăng",
          "tone": "positive"
        },
        {
          "text": " • ",
          "tone": "neutral"
        },
        {
          "text": "195 giảm",
          "tone": "negative"
        }
      ],
      "tone": "neutral",
      "direction": "neutral",
      "snapshotState": "neutral",
      "changeParts": [
        {
          "text": "46 đứng giá",
          "tone": "neutral"
        },
        {
          "text": " • 4 giảm sàn",
          "tone": "negative"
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
    "VN-Index giảm 5,30 điểm (−0,32%) về 1.643,33, chỉ cao hơn đáy đóng cửa ngày 08/12 đúng 0,37 điểm. HOSE có 195 mã giảm so với 120 mã tăng. Trong danh sách theo dõi, 11/12 mã năng lượng tăng, nổi bật là PVP, PVT và BSR.",
    "VN30 giảm 0,48% về 1.735,84 điểm, còn HNX-Index tăng 1,42% lên 239,75. VN-Index giảm bốn phiên liên tiếp từ 1.662,02 ngày 14/12. Chênh lệch số mã giảm và tăng trên HOSE mở rộng từ 31 lên 75 mã dù mức giảm của chỉ số thu hẹp.",
    "VN-Index thấp hơn trung bình 5 phiên (1.654,15) và 15 phiên (1.658,89). Các mức này là bình quân đơn giản của giá đóng cửa đến 18/12. Vùng 1.643 là mốc kiểm tra theo giá đóng cửa thấp nhất từ 01/12, chưa chứng minh được lực đỡ trong phiên.",
    "Trong 136 mã theo dõi có 40 tăng, 87 giảm và 9 đứng giá. PVP tăng 6,94%, PVT tăng 6,85% và BSR tăng 5,52%. Khối lượng tương ứng gấp 2,19, 3,81 và 2,75 lần bình quân 15 phiên trước (27/11–17/12). PVT có mức mở rộng khối lượng lớn nhất trong ba mã. Đây là so sánh trong danh sách theo dõi, chưa đo được dòng vốn ròng toàn ngành.",
    "Trong 1–3 tuần tới, theo dõi khả năng giữ giá của PVT, BSR và PVP khi khối lượng hạ nhiệt. Nếu giá mất phần tăng ngày 18/12 với khối lượng cao, luận điểm về sức mạnh tương đối suy yếu. Một phiên tăng mạnh chưa đủ xác nhận điểm mua.",
    "Nguồn EOD lúc 17h55 ngày 18/12, giờ Việt Nam. Chưa đủ chuỗi liên tục để công bố MA20, MA50 và bình quân thanh khoản toàn sàn. Khối lượng CEO và SHS lệch giữa hai nguồn nên loại khỏi phân tích khối lượng."
  ],
  "levels": [
    {
      "label": "Đáy đóng cửa 08/12",
      "value": "1.642,96",
      "note": "Mốc kiểm tra sức bán khi đóng cửa."
    },
    {
      "label": "Vùng MA5–MA15",
      "value": "1.654,15–1.658,89",
      "note": "Vùng cần lấy lại để đánh giá khả năng hồi phục."
    }
  ],
  "playbook": [
    {
      "state": "positive",
      "if": "Đóng trên 1.658,89 và HOSE có số mã tăng vượt số mã giảm.",
      "then": "Theo dõi độ lan tỏa ngoài dầu khí. Hủy kịch bản khi đóng dưới 1.654,15."
    },
    {
      "state": "neutral",
      "if": "Đóng trong vùng 1.642,96–1.658,89, độ rộng còn phân hóa.",
      "then": "Chờ xác nhận, tránh mua đuổi nhịp tăng riêng lẻ. Đánh giá lại khi đóng ngoài vùng."
    },
    {
      "state": "risk_off",
      "if": "Đóng dưới 1.642,96 và số mã giảm tiếp tục vượt số mã tăng.",
      "then": "Rà soát giới hạn rủi ro từng vị thế. Hủy kịch bản khi lấy lại 1.654,15 với độ rộng dương."
    }
  ],
  "focus": "Dầu khí • Độ rộng HOSE • Đáy đóng cửa tháng 12",
  "inference": "Bản tin dữ kiện rút gọn; chưa đủ chuỗi kỹ thuật, thanh khoản bình quân, số phiên phân phối và Sổ dữ liệu gốc. Không xác lập trạng thái giao dịch.",
  "sources": [
    {
      "label": "VNDIRECT Finfo — chỉ số & độ rộng EOD 18/12/2026",
      "url": "https://api-finfo.vndirect.com.vn/v4/vnmarket_prices?sort=code&q=date:2026-12-18&size=500"
    },
    {
      "label": "Đối soát giá EOD 136 mã",
      "url": "https://github.com/Sunflower1509/xuan-le-investment-research/actions/runs/50280423241"
    },
    {
      "label": "Lịch sử các phiên đã khóa",
      "url": "https://github.com/Sunflower1509/xuan-le-investment-research/commits/main/src/data/research-data.js"
    },
    {
      "label": "BSR • VNDIRECT",
      "url": "https://api-finfo.vndirect.com.vn/v4/stock_prices?sort=date&q=code:BSR~date:2026-12-18&size=10"
    },
    {
      "label": "PVP • VNDIRECT",
      "url": "https://api-finfo.vndirect.com.vn/v4/stock_prices?sort=date&q=code:PVP~date:2026-12-18&size=10"
    },
    {
      "label": "PVT • VNDIRECT",
      "url": "https://api-finfo.vndirect.com.vn/v4/stock_prices?sort=date&q=code:PVT~date:2026-12-18&size=10"
    }
  ]
};
 if (store.entries.some(item=>item&&(item.id===entry.id||item.date===entry.date))) throw new Error('Duplicate market brief '+entry.date);
 store.entries.unshift(entry);
 if (!store.updated || store.updated < entry.date) store.updated=entry.date;
})();
