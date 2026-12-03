/* Bản tổng hợp thông tin thị trường 03/12/2026 — giữ nguyên giao diện. */
(function () {
 const store = window.DAILY_MARKET_INSIGHTS;
 if (!store || !Array.isArray(store.entries)) return;
 const entry = {
  "id": "market-view-20261203",
  "date": "2026-12-03",
  "publishedAt": "03/12/2026 • Bổ sung ngày 04/12",
  "edition": "Bản ngày 03/12",
  "rulebookVersion": "v3.3.1",
  "sentiment": "cautious",
  "sentimentLabel": "CHƯA ĐÁNH GIÁ",
  "dataStatus": "Bản tổng hợp thông tin cuối phiên 03/12/2026, bổ sung 04/12. Chỉ số và độ rộng lấy từ EOD VNDIRECT đã khóa trong kho mã; báo cáo HOSE, BSC và VNIndex.ai được truy xuất qua văn bản lập chỉ mục, URL gốc không mở được trực tiếp. Chưa đạt cổng đọc toàn văn v3.3.1; không có Sổ gốc và chưa kiểm định MA, phân phối hoặc khối ngoại riêng khớp lệnh.",
  "title": "VN-Index mất 20 điểm, áp lực giảm lan rộng",
  "thesis": "VN-Index lùi về 1.649,74 điểm khi cả ba nhóm vốn hóa cùng suy yếu. Thanh khoản khớp lệnh tăng so với phiên trước, nhưng theo BSC vẫn dưới bình quân 20 phiên. Diễn biến cho thấy sức ép bán gia tăng; chưa đủ chuỗi dữ liệu để xác nhận số phiên phân phối hoặc xu hướng trung hạn.",
  "author": "Xuân Lê TVS",
  "role": "Nghiên cứu thị trường",
  "readingTime": "3 phút đọc",
  "brief": {
    "headline": "VN-Index mất 20 điểm, áp lực giảm lan rộng",
    "thesis": "VN-Index lùi về 1.649,74 điểm khi cả ba nhóm vốn hóa cùng suy yếu. Thanh khoản khớp lệnh tăng so với phiên trước, nhưng theo BSC vẫn dưới bình quân 20 phiên. Diễn biến cho thấy sức ép bán gia tăng; chưa đủ chuỗi dữ liệu để xác nhận số phiên phân phối hoặc xu hướng trung hạn.",
    "evidence": [
      {
        "label": "Diễn biến chỉ số",
        "signal": "1.649,74 điểm",
        "detail": "VN30 −1,09%; VNMIDCAP −0,84%; VNSMALLCAP −0,63%.",
        "tone": "negative"
      },
      {
        "label": "Khớp lệnh toàn HOSE",
        "signal": "9.827 tỷ",
        "detail": "BSC: khớp lệnh VN-Index thấp hơn bình quân 20 phiên 9,2%; khác phạm vi.",
        "tone": "warning"
      },
      {
        "label": "Độ rộng VNDIRECT",
        "signal": "70 tăng / 227 giảm",
        "detail": "53 mã đứng giá; phạm vi thống kê VNDIRECT.",
        "tone": "negative",
        "signalParts": [
          {
            "text": "70 tăng",
            "tone": "positive"
          },
          {
            "text": " / ",
            "tone": "neutral"
          },
          {
            "text": "227 giảm",
            "tone": "negative"
          }
        ],
        "detailParts": [
          {
            "text": "53 mã đứng giá",
            "tone": "neutral"
          },
          {
            "text": "; phạm vi thống kê VNDIRECT.",
            "tone": "neutral"
          }
        ]
      }
    ],
    "actions": [
      "Đánh giá riêng biến động chỉ số và sức lan tỏa thị trường.",
      "Phân biệt thanh khoản khớp lệnh với tổng giao dịch.",
      "Không suy diễn xu hướng dài hạn từ một phiên."
    ],
    "dataIntegrity": {
      "tone": "warning",
      "label": "Bản tổng hợp thông tin cuối phiên 03/12/2026, bổ sung 04/12. Chỉ số và độ rộng lấy từ EOD VNDIRECT đã khóa trong kho mã; báo cáo HOSE, BSC và VNIndex.ai được truy xuất qua văn bản lập chỉ mục, URL gốc không mở được trực tiếp. Chưa đạt cổng đọc toàn văn v3.3.1; không có Sổ gốc và chưa kiểm định MA, phân phối hoặc khối ngoại riêng khớp lệnh.",
      "shortLabel": "Tổng hợp EOD • chưa kiểm định toàn văn"
    }
  },
  "metrics": [
    {
      "label": "VN-INDEX",
      "value": "1.649,74",
      "change": "−20,00 • −1,20%",
      "tone": "negative",
      "direction": "down",
      "snapshotState": "price_down"
    },
    {
      "label": "KHỚP LỆNH HOSE",
      "value": "9.827 tỷ",
      "change": "BSC: khớp VN-Index dưới TB20 9,2%",
      "tone": "warning",
      "direction": "down",
      "snapshotState": "liquidity_below_average"
    },
    {
      "label": "ĐỘ RỘNG VNDIRECT",
      "value": "70 tăng / 227 giảm",
      "change": "53 đứng giá",
      "tone": "negative",
      "direction": "down",
      "snapshotState": "breadth_negative",
      "valueParts": [
        {
          "text": "70 tăng",
          "tone": "positive"
        },
        {
          "text": " / ",
          "tone": "neutral"
        },
        {
          "text": "227 giảm",
          "tone": "negative"
        }
      ]
    },
    {
      "label": "KHỐI NGOẠI HOSE",
      "value": "−974 tỷ",
      "change": "Ròng tổng giao dịch",
      "tone": "negative",
      "direction": "neutral",
      "snapshotState": "neutral"
    }
  ],
  "backdrop": [
    "VN-Index mở cửa tại 1.660,89 điểm, dao động trong khoảng 1.634,41–1.661,18 và đóng cửa tại 1.649,74. HNX-Index giảm 0,23% xuống 224,84 điểm. Nguồn EOD VNDIRECT và bảng lịch sử VNIndex.ai.",
    "HOSE báo cáo 9.827 tỷ đồng khớp lệnh và 12.954 tỷ đồng tổng giao dịch. So với số HOSE ngày 02/12 là 9.333 tỷ, khớp lệnh tăng 5,29% (tự tính). BSC ghi nhận 9.767 tỷ khớp lệnh VN-Index, thấp hơn 9,2% so với bình quân 20 phiên của BSC; không trộn hai phạm vi.",
    "Độ rộng VNDIRECT: 70 tăng, 227 giảm, 53 đứng giá. BSC thống kê 74 tăng, 233 giảm và 103 đứng giá; phạm vi đếm khác nhau hoặc chưa được làm rõ. Hai nguồn cùng ghi nhận số mã giảm chiếm ưu thế.",
    "Theo nhóm chỉ số ngành HOSE, bất động sản giảm 1,60%, tài chính giảm 1,30%, công nghệ thông tin tăng 1,18%. BSC ghi nhận VHM và VIC kéo giảm lần lượt 6,44 và 2,77 điểm; tổng 9,21 điểm, bằng 46,05% mức giảm chỉ số (tự tính).",
    "HOSE ghi nhận khối ngoại bán ròng khoảng 974 tỷ đồng, BSC ghi nhận 973,54 tỷ đồng. Đây là tổng giao dịch, không phải số ròng riêng khớp lệnh. BSC ghi nhận phiên bán ròng thứ tư liên tiếp.",
    "Chưa kiểm định đầy đủ nguồn toàn văn, chuỗi MA, số phiên phân phối và Sổ dữ liệu. Nội dung chỉ mô tả thị trường, không đưa ra khuyến nghị giao dịch."
  ],
  "levels": [
    {
      "label": "Đáy phiên 03/12",
      "value": "1.634,41",
      "note": "VNIndex.ai, mốc quan sát lịch sử."
    },
    {
      "label": "Đóng cửa 03/12",
      "value": "1.649,74",
      "note": "VNDIRECT, HOSE, BSC."
    },
    {
      "label": "Đỉnh phiên 03/12",
      "value": "1.661,18",
      "note": "VNIndex.ai, mốc quan sát lịch sử."
    }
  ],
  "playbook": [
    {
      "state": "positive",
      "if": "Chỉ số và độ rộng cùng cải thiện.",
      "then": "Ghi nhận thêm bằng chứng về sức lan tỏa."
    },
    {
      "state": "neutral",
      "if": "Chỉ số dao động với thanh khoản dưới bình quân.",
      "then": "Chưa có đủ bằng chứng xác nhận xu hướng mới."
    },
    {
      "state": "risk_off",
      "if": "Độ rộng tiếp tục suy yếu cùng áp lực bán.",
      "then": "Ghi nhận chất lượng cung cầu suy giảm, phân biệt ảnh hưởng riêng của nhóm trụ."
    }
  ],
  "focus": "Áp lực giảm lan rộng • thanh khoản dưới bình quân theo BSC • khối ngoại bán ròng",
  "inference": "Bản tổng hợp thông tin, không phải nhận định đạt toàn bộ Prompt v3.3.1. Không xác lập điểm đồng thuận, xác suất, vùng mua bán hoặc tỷ trọng.",
  "sources": [
    {
      "label": "VNDIRECT Finfo — EOD chỉ số và độ rộng trong kho mã",
      "url": "https://api-finfo.vndirect.com.vn/v4/vnmarket_prices?sort=code&q=date:2026-12-03&size=500"
    },
    {
      "label": "HOSE — báo cáo 03/12, văn bản lập chỉ mục 16:52:05",
      "url": "https://web.stockbiz.vn/News/2026/12/3/1929566/hose-diem-tin-giao-dich-ngay-03-12-2026.aspx"
    },
    {
      "label": "BSC — bản tin 03/12, văn bản lập chỉ mục",
      "url": "https://www.bsc.com.vn/bao-cao/16248-bsc-brief-03-12-vn-index-tiep-tuc-suy-yeu-dong-luc-hoi-phuc-chua-xuat-hien/"
    },
    {
      "label": "VNIndex.ai — OHLC 03/12, văn bản lập chỉ mục",
      "url": "https://vnindex.ai/vn-index/phien/03-12-2026"
    }
  ]
};
 if (store.entries.some(item => item && (item.id === entry.id || item.date === entry.date))) throw new Error('Duplicate market brief '+entry.date);
 store.entries.unshift(entry);
 if (!store.updated || store.updated < entry.date) store.updated = entry.date;
})();
