/* Bản tổng hợp thông tin thị trường 04/12/2026 — giữ nguyên giao diện. */
(function () {
 const store = window.DAILY_MARKET_INSIGHTS;
 if (!store || !Array.isArray(store.entries)) return;
 const entry = {
  "id": "market-view-20261204",
  "date": "2026-12-04",
  "publishedAt": "04/12/2026 • Dữ liệu cuối phiên",
  "edition": "Bản ngày 04/12",
  "rulebookVersion": "v3.3.1",
  "sentiment": "cautious",
  "sentimentLabel": "CHƯA ĐÁNH GIÁ",
  "dataStatus": "Tổng hợp thông tin cuối phiên 04/12/2026. Chỉ số, độ rộng và giá 136 mã đã khóa trong kho mã qua quy trình EOD. Số liệu HOSE, BSC, VISC và VNIndex.ai được đọc từ nội dung văn bản lập chỉ mục; công cụ mở URL gốc không thành công. Chưa đạt điều kiện đọc toàn văn và kiểm định đầy đủ v3.3.1; không có Sổ gốc, chuỗi MA và khối ngoại riêng khớp lệnh chưa xác minh.",
  "title": "VN-Index hồi 9,81 điểm, thanh khoản vẫn thấp",
  "thesis": "VN-Index đóng cửa 1.659,55 điểm, tăng 0,59%. Sắc xanh trở lại ở cả ba nhóm vốn hóa trên HOSE, nhưng độ rộng chỉ nghiêng nhẹ về phía tăng và giá trị khớp lệnh giảm. Khối ngoại chuyển sang mua ròng trên tổng giao dịch; chưa đủ căn cứ xác nhận xu hướng phục hồi bền vững.",
  "author": "Xuân Lê TVS",
  "role": "Nghiên cứu thị trường",
  "readingTime": "3 phút đọc",
  "brief": {
    "headline": "VN-Index hồi 9,81 điểm, thanh khoản vẫn thấp",
    "thesis": "VN-Index đóng cửa 1.659,55 điểm, tăng 0,59%. Sắc xanh trở lại ở cả ba nhóm vốn hóa trên HOSE, nhưng độ rộng chỉ nghiêng nhẹ về phía tăng và giá trị khớp lệnh giảm. Khối ngoại chuyển sang mua ròng trên tổng giao dịch; chưa đủ căn cứ xác nhận xu hướng phục hồi bền vững.",
    "evidence": [
      {
        "label": "Diễn biến chỉ số",
        "signal": "1.659,55 điểm",
        "detail": "VN30 +0,78%; VNMIDCAP +0,64%; VNSMALLCAP +0,11%.",
        "tone": "positive"
      },
      {
        "label": "Khớp lệnh toàn HOSE",
        "signal": "9.143 tỷ",
        "detail": "BSC: khớp lệnh VN-Index thấp hơn bình quân 20 phiên 13,1%; khác phạm vi.",
        "tone": "warning"
      },
      {
        "label": "Độ rộng VNDIRECT",
        "signal": "148 tăng / 139 giảm",
        "detail": "67 mã đứng giá; phạm vi thống kê VNDIRECT.",
        "tone": "neutral",
        "signalParts": [
          {
            "text": "148 tăng",
            "tone": "positive"
          },
          {
            "text": " / ",
            "tone": "neutral"
          },
          {
            "text": "139 giảm",
            "tone": "negative"
          }
        ],
        "detailParts": [
          {
            "text": "67 mã đứng giá",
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
      "Phân biệt nhịp hồi chỉ số với mức độ lan tỏa của thị trường.",
      "Tách giá trị khớp lệnh khỏi tổng giao dịch và thỏa thuận.",
      "Chưa đủ dữ liệu kiểm định xu hướng nền."
    ],
    "dataIntegrity": {
      "tone": "warning",
      "label": "Tổng hợp thông tin cuối phiên 04/12/2026. Chỉ số, độ rộng và giá 136 mã đã khóa trong kho mã qua quy trình EOD. Số liệu HOSE, BSC, VISC và VNIndex.ai được đọc từ nội dung văn bản lập chỉ mục; công cụ mở URL gốc không thành công. Chưa đạt điều kiện đọc toàn văn và kiểm định đầy đủ v3.3.1; không có Sổ gốc, chuỗi MA và khối ngoại riêng khớp lệnh chưa xác minh.",
      "shortLabel": "Tổng hợp EOD • chưa kiểm định toàn văn"
    }
  },
  "metrics": [
    {
      "label": "VN-INDEX",
      "value": "1.659,55",
      "change": "+9,81 • +0,59%",
      "tone": "positive",
      "direction": "up",
      "snapshotState": "price_up"
    },
    {
      "label": "KHỚP LỆNH HOSE",
      "value": "9.143 tỷ",
      "change": "BSC: khớp VN-Index dưới TB20 13,1%",
      "tone": "warning",
      "direction": "down",
      "snapshotState": "liquidity_below_average"
    },
    {
      "label": "ĐỘ RỘNG VNDIRECT",
      "value": "148 tăng / 139 giảm",
      "change": "67 đứng giá",
      "tone": "neutral",
      "direction": "neutral",
      "snapshotState": "neutral",
      "valueParts": [
        {
          "text": "148 tăng",
          "tone": "positive"
        },
        {
          "text": " / ",
          "tone": "neutral"
        },
        {
          "text": "139 giảm",
          "tone": "negative"
        }
      ]
    },
    {
      "label": "KHỐI NGOẠI HOSE",
      "value": "+165 tỷ",
      "change": "Ròng tổng giao dịch",
      "tone": "positive",
      "direction": "up",
      "snapshotState": "neutral"
    }
  ],
  "backdrop": [
    "Chỉ số kết phiên tại 1.659,55 điểm; biên độ quan sát 1.644,07–1.661,84 điểm theo VNIndex.ai. VN30 tăng 0,78%, HNX-Index tăng 0,37% lên 225,67 điểm.",
    "HOSE ghi nhận 9.143 tỷ đồng khớp lệnh, 4.499 tỷ thỏa thuận và 13.643 tỷ tổng giao dịch theo số đã làm tròn của Sở. BSC thống kê 9.109 tỷ đồng khớp lệnh VN-Index, giảm 6,94% so với phiên trước và dưới bình quân 20 phiên 13,1%. VISC ghi nhận 9.094 tỷ đồng; giữ riêng từng bộ số liệu vì phạm vi chưa được đối chiếu hoàn toàn.",
    "VNDIRECT ghi nhận 148 mã tăng, 139 mã giảm và 67 đứng giá. BSC ghi nhận 157 tăng, 147 giảm và 106 đứng giá; VNIndex.ai ghi nhận 154 tăng, 144 giảm và 106 đứng giá trên 404 mã. Cả ba bộ đếm đều cho thấy số mã tăng nhỉnh hơn số mã giảm.",
    "Theo bộ chỉ số ngành HOSE, công nghệ thông tin tăng 2,74%, tiêu dùng không thiết yếu tăng 1,98%, tài chính tăng 0,75%, bất động sản tăng 0,03%; y tế giảm 1,11%. Đây là diễn biến giá ngành, không phải đo lường dòng tiền ròng.",
    "BSC ghi nhận MCH, VCB, TCB, GAS và STB đóng góp lần lượt 1,39; 1,04; 0,89; 0,55 và 0,51 điểm. Tổng 4,38 điểm, tương đương 44,65% mức tăng chỉ số (tự tính). VNM là mã kéo giảm nhiều nhất theo BSC, −0,30 điểm.",
    "HOSE ghi nhận khối ngoại mua ròng 165 tỷ đồng trên tổng giao dịch; BSC ghi nhận 164,65 tỷ. Không dùng số này thay cho mua ròng riêng khớp lệnh.",
    "Chưa có đủ chuỗi giá và thanh khoản đồng nhất để kiểm định MA20/50/200, độ dốc, phân phối và Sổ dữ liệu theo v3.3.1. Nội dung chỉ cung cấp thông tin thị trường, không phải khuyến nghị mua bán."
  ],
  "levels": [
    {
      "label": "Đáy phiên 04/12",
      "value": "1.644,07",
      "note": "VNIndex.ai — mốc quan sát lịch sử."
    },
    {
      "label": "Đóng cửa 04/12",
      "value": "1.659,55",
      "note": "VNDIRECT, HOSE, BSC."
    },
    {
      "label": "Đỉnh phiên 04/12",
      "value": "1.661,84",
      "note": "VNIndex.ai — mốc quan sát lịch sử."
    }
  ],
  "playbook": [
    {
      "state": "positive",
      "if": "Chỉ số, độ rộng và thanh khoản cùng cải thiện.",
      "then": "Có thêm bằng chứng về mức độ lan tỏa của nhịp hồi."
    },
    {
      "state": "neutral",
      "if": "Chỉ số dao động với khớp lệnh thấp.",
      "then": "Chưa đủ căn cứ xác nhận xu hướng mới."
    },
    {
      "state": "risk_off",
      "if": "Số mã giảm tăng trở lại và thanh khoản tăng cùng áp lực bán.",
      "then": "Ghi nhận chất lượng cung cầu suy yếu; phân biệt tác động của nhóm trụ."
    }
  ],
  "focus": "Hồi phục điểm số • khớp lệnh thấp • độ rộng cân bằng • khối ngoại mua ròng tổng giao dịch",
  "inference": "Bản tổng hợp dữ liệu cuối phiên, chưa đạt toàn bộ cổng kiểm định v3.3.1. Không xác lập điểm đồng thuận, xác suất, vùng mua bán hoặc tỷ trọng.",
  "sources": [
    {
      "label": "VNDIRECT Finfo — chỉ số và độ rộng EOD đã khóa",
      "url": "https://api-finfo.vndirect.com.vn/v4/vnmarket_prices?sort=code&q=date:2026-12-04&size=500"
    },
    {
      "label": "HOSE — tổng hợp giao dịch 04/12, công bố qua CafeF",
      "url": "https://cafef.vn/du-lieu/hose-3035293/hose-diem-tin-giao-dich-ngay-04122026.chn"
    },
    {
      "label": "BSC Research — bản tin cuối phiên 04/12",
      "url": "https://www.bsc.com.vn/en/bao-cao/16255-bsc-brief-04-12-vn-index-remains-range-bound-as-the-short-term-direction-stays-unclear/"
    },
    {
      "label": "VISC — bản tin 04/12",
      "url": "https://visc.com.vn/vi/news/ban-tin-ngay-3161/ban-tin-thi-truong-ngay-04122026-1590.spp"
    },
    {
      "label": "VNIndex.ai — dữ liệu phiên 04/12",
      "url": "https://vnindex.ai/vn-index/phien/04-12-2026"
    }
  ]
};
 if (store.entries.some(item => item && (item.id === entry.id || item.date === entry.date))) throw new Error('Duplicate market brief '+entry.date);
 store.entries.unshift(entry);
 if (!store.updated || store.updated < entry.date) store.updated = entry.date;
})();
