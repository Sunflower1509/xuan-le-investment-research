/* Thông tin thị trường 07/12/2026 — không phải nhận định đạt cổng dữ liệu. */
(function () {
 const store = window.DAILY_MARKET_INSIGHTS;
 if (!store || !Array.isArray(store.entries)) return;
 const entry = {
  "id": "market-view-20261207",
  "date": "2026-12-07",
  "publishedAt": "07/12/2026 • Bổ sung ngày 08/12",
  "edition": "Thông tin cuối phiên 07/12",
  "rulebookVersion": "v3.3.1",
  "sentiment": "cautious",
  "sentimentLabel": "CHƯA ĐÁNH GIÁ",
  "dataStatus": "Thông tin cuối phiên 07/12/2026, bổ sung ngày 08/12. Chỉ số và độ rộng từ kho EOD đã khóa; báo cáo PDF BSC và Rồng Việt đã mở được phần văn bản. Không mở được bản công bố HOSE trực tiếp, nên chưa xác minh giá trị khớp lệnh toàn HOSE theo đúng phạm vi Prompt. KHÔNG ĐỦ DỮ LIỆU — KHÔNG NHẬN ĐỊNH theo v3.3.1. Không có Sổ gốc; chưa xác minh đủ chuỗi lịch sử.",
  "title": "VN-Index giảm nhẹ, thanh khoản khớp lệnh thu hẹp",
  "thesis": "VN-Index kết phiên tại 1.657,80 điểm, giảm 1,75 điểm. Số mã giảm nhiều hơn số mã tăng theo dữ liệu đã khóa. BSC ghi nhận thanh khoản khớp lệnh của VN-Index giảm so với phiên trước và thấp hơn bình quân 20 phiên. Bản tổng hợp mô tả dữ kiện cuối phiên, chưa xác lập nhận định giao dịch.",
  "author": "Xuân Lê TVS",
  "role": "Nghiên cứu thị trường",
  "readingTime": "3 phút đọc",
  "brief": {
    "headline": "VN-Index giảm nhẹ, thanh khoản khớp lệnh thu hẹp",
    "thesis": "VN-Index kết phiên tại 1.657,80 điểm, giảm 1,75 điểm. Số mã giảm nhiều hơn số mã tăng theo dữ liệu đã khóa. BSC ghi nhận thanh khoản khớp lệnh của VN-Index giảm so với phiên trước và thấp hơn bình quân 20 phiên. Bản tổng hợp mô tả dữ kiện cuối phiên, chưa xác lập nhận định giao dịch.",
    "evidence": [
      {
        "label": "Diễn biến chỉ số",
        "signal": "1.657,80 điểm",
        "detail": "VN30 +0,02%; HNX-Index +0,37%.",
        "tone": "negative"
      },
      {
        "label": "Khớp lệnh VN-Index (BSC)",
        "signal": "8.122 tỷ",
        "detail": "BSC ghi nhận giảm 10,84% so với phiên trước và thấp hơn TB20 20,7%; không thay cho số toàn HOSE.",
        "tone": "warning"
      },
      {
        "label": "Độ rộng VNDIRECT",
        "signal": "128 tăng / 181 giảm",
        "detail": "59 mã đứng giá; phạm vi bộ đếm VNDIRECT trong kho EOD.",
        "tone": "negative",
        "signalParts": [
          {
            "text": "128 tăng",
            "tone": "positive"
          },
          {
            "text": " / ",
            "tone": "neutral"
          },
          {
            "text": "181 giảm",
            "tone": "negative"
          }
        ],
        "detailParts": [
          {
            "text": "59 mã đứng giá",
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
      "Phân biệt giá trị khớp lệnh với tổng giao dịch.",
      "Phân biệt mức đóng góp vào chỉ số với dòng vốn ròng.",
      "Chưa có đủ dữ liệu để hoàn tất nhận định theo v3.3.1."
    ],
    "dataIntegrity": {
      "tone": "warning",
      "label": "Thông tin cuối phiên 07/12/2026, bổ sung ngày 08/12. Chỉ số và độ rộng từ kho EOD đã khóa; báo cáo PDF BSC và Rồng Việt đã mở được phần văn bản. Không mở được bản công bố HOSE trực tiếp, nên chưa xác minh giá trị khớp lệnh toàn HOSE theo đúng phạm vi Prompt. KHÔNG ĐỦ DỮ LIỆU — KHÔNG NHẬN ĐỊNH theo v3.3.1. Không có Sổ gốc; chưa xác minh đủ chuỗi lịch sử.",
      "shortLabel": "Thông tin EOD • chưa đạt cổng dữ liệu"
    }
  },
  "metrics": [
    {
      "label": "VN-INDEX",
      "value": "1.657,80",
      "change": "−1,75 • −0,11%",
      "tone": "negative",
      "direction": "down",
      "snapshotState": "price_down"
    },
    {
      "label": "KHỚP LỆNH VN-INDEX (BSC)",
      "value": "8.122 tỷ",
      "change": "Thấp hơn TB20 20,7%",
      "tone": "warning",
      "direction": "down",
      "snapshotState": "liquidity_below_average"
    },
    {
      "label": "ĐỘ RỘNG VNDIRECT",
      "value": "128 tăng / 181 giảm",
      "change": "59 đứng giá",
      "tone": "negative",
      "direction": "down",
      "snapshotState": "breadth_negative",
      "valueParts": [
        {
          "text": "128 tăng",
          "tone": "positive"
        },
        {
          "text": " / ",
          "tone": "neutral"
        },
        {
          "text": "181 giảm",
          "tone": "negative"
        }
      ]
    },
    {
      "label": "KHỐI NGOẠI HOSE (BSC)",
      "value": "+50,69 tỷ",
      "change": "Ròng theo BSC; chưa xác minh riêng khớp lệnh",
      "tone": "positive",
      "direction": "up",
      "snapshotState": "neutral"
    }
  ],
  "backdrop": [
    "Chỉ số VN-Index giảm 1,75 điểm, VN30 tăng 0,32 điểm lên 1.767,29 và HNX-Index tăng 0,84 điểm lên 226,51. Đây là số cuối phiên đã khóa trong kho mã và khớp báo cáo BSC.",
    "Theo Rồng Việt, phiên 07/12 mở cửa 1.652,58 và xuống thấp nhất 1.646,67 trước khi đóng cửa 1.657,80. Chỉ sử dụng số liệu lịch sử của phiên 07/12 trong báo cáo sáng 08/12, không sử dụng dự báo ngày 08/12.",
    "BSC ghi nhận giá trị khớp lệnh của VN-Index đạt 8.122 tỷ đồng, thấp hơn phiên trước 10,84% và thấp hơn bình quân 20 phiên 20,7%. Chưa xác minh được giá trị toàn HOSE theo phạm vi yêu cầu; không đồng nhất hai phạm vi.",
    "Độ rộng theo VNDIRECT là 128 tăng, 181 giảm và 59 đứng giá. BSC ghi nhận 132 tăng, 185 giảm, 93 đứng giá; giữ riêng hai bộ đếm vì phạm vi chưa được xác định đồng nhất.",
    "BSC ghi nhận VIC và MCH đóng góp tăng lần lượt 2,43 và 2,08 điểm, trong khi VHM và BID kéo giảm lần lượt 3,42 và 0,87 điểm. Không tính tỷ lệ đóng góp khi chỉ số thay đổi dưới 2 điểm. Bảo hiểm tăng 2,20%, thực phẩm và đồ uống tăng 1,93% theo BSC; biến động giá ngành không phải bằng chứng dòng tiền ròng.",
    "BSC ghi nhận khối ngoại mua ròng 50,69 tỷ đồng trên HOSE và Rồng Việt ghi nhận 54,67 tỷ đồng. Chưa làm rõ nguyên nhân chênh lệch và phạm vi riêng khớp lệnh; không dùng các giá trị này làm khối ngoại khớp lệnh.",
    "BSC công bố MA20 ở 1.692,64 điểm trên biểu đồ ngày 07/12; đây là số nguồn báo cáo, không phải chuỗi MA tự tính đã kiểm định theo Prompt. Chưa có MA50, độ dốc MA20, chuỗi phân phối hoặc Sổ gốc đủ điều kiện.",
    "Thông tin mô tả dữ kiện thị trường, không phải khuyến nghị mua bán."
  ],
  "levels": [
    {
      "label": "Thấp nhất phiên 07/12",
      "value": "1.646,67",
      "note": "Rồng Việt — dữ kiện phiên đã qua."
    },
    {
      "label": "Đóng cửa 07/12",
      "value": "1.657,80",
      "note": "Kho EOD, BSC, Rồng Việt."
    },
    {
      "label": "MA20 theo BSC",
      "value": "1.692,64",
      "note": "BSC trang 3; chưa tự tính từ chuỗi lịch sử."
    }
  ],
  "playbook": [
    {
      "state": "positive",
      "if": "Độ rộng và khớp lệnh cải thiện đồng thời.",
      "then": "Ghi nhận thêm bằng chứng về sức lan tỏa."
    },
    {
      "state": "neutral",
      "if": "Điểm số dao động và khớp lệnh thấp.",
      "then": "Chưa đủ căn cứ xác nhận xu hướng."
    },
    {
      "state": "risk_off",
      "if": "Độ rộng suy giảm cùng áp lực bán gia tăng.",
      "then": "Ghi nhận dấu hiệu suy yếu cung cầu; không tự quy đổi thành khuyến nghị."
    }
  ],
  "focus": "Chỉ số giảm nhẹ • độ rộng nghiêng giảm • khớp lệnh thu hẹp theo BSC",
  "inference": "Không đạt cổng dữ liệu theo v3.3.1; đây chỉ là bản thông tin lịch sử, không phải nhận định giao dịch, không chấm điểm hay xác lập trạng thái giao dịch.",
  "sources": [
    {
      "label": "Kho EOD đã khóa 07/12 — VNDIRECT Finfo",
      "url": "https://github.com/Sunflower1509/xuan-le-investment-research/blob/47a81761bbe984834c3295899563c474cb3c43d2/src/data/research-data.js"
    },
    {
      "label": "BSC Research — PDF bản tin 07/12, trang 1–3",
      "url": "https://www.bsc.com.vn/Report/ReportFile/16260"
    },
    {
      "label": "Rồng Việt — bản tin 08/12, số liệu phiên 07/12 tại trang 2",
      "url": "https://www.vdsc.com.vn/data/api/app/file-storage/23f412e7-358d-4982-05e0-08df5473441f"
    }
  ]
};
 if (store.entries.some(item => item && (item.id === entry.id || item.date === entry.date))) throw new Error('Duplicate market brief '+entry.date);
 store.entries.unshift(entry);
 if (!store.updated || store.updated < entry.date) store.updated = entry.date;
})();
