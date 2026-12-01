/* Bản tổng hợp thị trường 30/11/2026 — không thay đổi giao diện. */
(function () {
 const store = window.DAILY_MARKET_INSIGHTS;
 if (!store || !Array.isArray(store.entries)) return;
 const entry = {
  "id": "market-view-20261130",
  "date": "2026-11-30",
  "publishedAt": "01/12/2026 • Dữ liệu phiên 30/11",
  "edition": "Bản ngày 30/11",
  "rulebookVersion": "v3.3.1",
  "sentiment": "cautious",
  "sentimentLabel": "CHƯA ĐÁNH GIÁ",
  "dataStatus": "Dữ liệu chốt phiên 30/11/2026; HOSE công bố 16:56:50. Bản tổng hợp dữ liệu đã kiểm chứng, chưa hoàn tất toàn bộ quy trình v3.3.1: thiếu Sổ gốc, MA dài hạn, chuỗi phân phối, lịch sự kiện và chuỗi dòng vốn. Độ rộng khác nhau theo phạm vi nguồn.",
  "title": "VN-Index giằng co, thanh khoản chưa xác nhận phục hồi",
  "thesis": "VN-Index chốt tháng 11 tại 1.652,64 điểm, giảm 0,08%. Các nhóm vốn hóa trên HOSE vẫn tăng, nhưng giá trị khớp lệnh thấp hơn bình quân 20 phiên theo BSC. Sự phân hóa chưa đủ để xác nhận đảo chiều xu hướng.",
  "author": "Xuân Lê TVS",
  "role": "Nghiên cứu thị trường",
  "readingTime": "3 phút đọc",
  "brief": {
    "headline": "VN-Index giằng co, thanh khoản chưa xác nhận phục hồi",
    "thesis": "VN-Index chốt tháng 11 tại 1.652,64 điểm, giảm 0,08%. Các nhóm vốn hóa trên HOSE vẫn tăng, nhưng giá trị khớp lệnh thấp hơn bình quân 20 phiên theo BSC. Sự phân hóa chưa đủ để xác nhận đảo chiều xu hướng.",
    "evidence": [
      {
        "label": "Diễn biến chỉ số",
        "signal": "1.652,64 điểm",
        "detail": "Giảm 1,26 điểm; VN30 tăng 0,45%, vốn hóa vừa tăng 0,39%, vốn hóa nhỏ tăng 0,35%.",
        "tone": "neutral"
      },
      {
        "label": "Khớp lệnh HOSE",
        "signal": "8.326 tỷ",
        "detail": "BSC ghi nhận 8.299 tỷ, thấp hơn 26,7% so với bình quân 20 phiên theo cùng phương pháp BSC.",
        "tone": "warning"
      },
      {
        "label": "Độ rộng thị trường",
        "signal": "180 tăng / 129 giảm",
        "detail": "51 đứng giá theo bộ đếm VNDIRECT trong hệ thống; các nguồn khác có phạm vi thống kê khác.",
        "tone": "positive",
        "signalParts": [
          {
            "text": "180 tăng",
            "tone": "positive"
          },
          {
            "text": " / ",
            "tone": "neutral"
          },
          {
            "text": "129 giảm",
            "tone": "negative"
          }
        ]
      }
    ],
    "actions": [
      "Đánh giá độ rộng cùng diễn biến chỉ số thay vì chỉ nhìn số điểm tăng giảm.",
      "Phân biệt thanh khoản khớp lệnh, thỏa thuận và tổng giao dịch.",
      "Chưa đủ dữ liệu xác nhận xu hướng dài hạn."
    ],
    "dataIntegrity": {
      "tone": "warning",
      "label": "Dữ liệu chốt phiên 30/11/2026; HOSE công bố 16:56:50. Bản tổng hợp dữ liệu đã kiểm chứng, chưa hoàn tất toàn bộ quy trình v3.3.1: thiếu Sổ gốc, MA dài hạn, chuỗi phân phối, lịch sự kiện và chuỗi dòng vốn. Độ rộng khác nhau theo phạm vi nguồn.",
      "shortLabel": "EOD đã khóa 136/136 • bản tổng hợp rút gọn"
    }
  },
  "metrics": [
    {
      "label": "VN-INDEX",
      "value": "1.652,64",
      "change": "−1,26 • −0,08%",
      "tone": "negative",
      "direction": "down",
      "snapshotState": "price_down"
    },
    {
      "label": "KHỚP LỆNH HOSE",
      "value": "8.326 tỷ",
      "change": "BSC: thấp hơn TB20 26,7%",
      "tone": "warning",
      "direction": "down",
      "snapshotState": "liquidity_below_average"
    },
    {
      "label": "ĐỘ RỘNG HOSE",
      "value": "180 tăng / 129 giảm",
      "change": "51 tham chiếu (VNDIRECT)",
      "tone": "positive",
      "direction": "up",
      "snapshotState": "breadth_positive",
      "valueParts": [
        {
          "text": "180 tăng",
          "tone": "positive"
        },
        {
          "text": " / ",
          "tone": "neutral"
        },
        {
          "text": "129 giảm",
          "tone": "negative"
        }
      ]
    },
    {
      "label": "KHỐI NGOẠI HOSE",
      "value": "−630 tỷ",
      "change": "Bán ròng tổng giao dịch",
      "tone": "negative",
      "direction": "down",
      "snapshotState": "technical_negative"
    }
  ],
  "backdrop": [
    "VN-Index giảm nhẹ sau phiên hồi ngày 27/11. Biên độ ngày 30/11 là 1.638,18–1.666,50 điểm, mở cửa 1.660,65 và kết phiên 1.652,64. Chỉ số lấy lại 14,46 điểm từ đáy trong ngày nhưng vẫn thấp hơn giá mở cửa.",
    "HOSE ghi nhận 8.326 tỷ đồng khớp lệnh và 11.264 tỷ đồng tổng giao dịch. BSC thống kê 8.299 tỷ đồng khớp lệnh, giảm 10,40% so với phiên trước và thấp hơn 26,7% so với bình quân 20 phiên. Hai bộ số liệu được giữ riêng, không trộn phạm vi.",
    "Công nghệ thông tin tăng 3,71%, tài chính tăng 0,75%, bất động sản giảm 1,57% theo bộ chỉ số ngành HOSE. BSC ghi nhận 10/18 ngành tăng. VIC và VHM cùng kéo giảm khoảng 9,42 điểm theo BSC, trong khi BID, VCB, VPB, CTG và FPT đóng góp 4,58 điểm. Diễn biến giá ngành chưa phải bằng chứng dòng tiền ròng.",
    "Khối ngoại bán ròng 630 tỷ đồng trên HOSE theo công bố của sở; BSC ghi nhận 629,91 tỷ đồng. Độ rộng VNDIRECT 180 tăng, 51 đứng giá, 129 giảm; BSC 185 tăng, 89 đứng giá, 136 giảm; VNIndex.ai 182 tăng, 87 đứng giá, 135 giảm. Cả ba nguồn đều ghi nhận số mã tăng nhiều hơn giảm, nhưng không thể đồng nhất phạm vi thống kê.",
    "Bản tổng hợp chưa đủ chuỗi lịch sử để xác nhận MA20/50/200, phân phối, xu hướng dòng vốn và mốc vô hiệu theo Sổ gốc. Không suy diễn xác suất, điểm đồng thuận hay khuyến nghị giao dịch từ các dữ liệu thiếu.",
    "Nội dung cung cấp thông tin thị trường, không phải khuyến nghị mua bán chứng khoán."
  ],
  "levels": [
    {
      "label": "Đáy phiên 30/11",
      "value": "1.638,18",
      "note": "VNIndex.ai và BSC."
    },
    {
      "label": "Đóng cửa 30/11",
      "value": "1.652,64",
      "note": "HOSE, BSC, VNDIRECT."
    },
    {
      "label": "Đỉnh phiên 30/11",
      "value": "1.666,50",
      "note": "VNIndex.ai."
    },
    {
      "label": "Đóng cửa 27/11",
      "value": "1.653,90",
      "note": "Tham chiếu phiên trước."
    }
  ],
  "playbook": [
    {
      "state": "positive",
      "if": "Độ rộng và thanh khoản cùng cải thiện.",
      "then": "Đó là bằng chứng bổ sung về mức độ lan tỏa của thị trường."
    },
    {
      "state": "neutral",
      "if": "Giá tiếp tục dao động hẹp với thanh khoản thấp.",
      "then": "Chưa đủ bằng chứng xác nhận xu hướng mới."
    },
    {
      "state": "risk_off",
      "if": "Độ rộng suy yếu đồng thời áp lực bán tăng.",
      "then": "Ghi nhận sự suy giảm chất lượng thị trường; không suy diễn từ một chỉ tiêu riêng lẻ."
    }
  ],
  "focus": "Phân hóa • thanh khoản thấp • khối ngoại bán ròng • xu hướng chưa xác nhận",
  "inference": "Bản tổng hợp rút gọn, chưa hoàn tất kiểm định v3.3.1. Không xác nhận trạng thái giao dịch, không đưa vùng mua bán, tỷ trọng hoặc xác suất kịch bản.",
  "sources": [
    {
      "label": "HOSE — tổng hợp giao dịch 30/11, 16:56:50",
      "url": "https://web.stockbiz.vn/News/2026/11/30/1928402/hose-diem-tin-giao-dich-ngay-30-11-2026.aspx"
    },
    {
      "label": "BSC Research — bản tin 30/11",
      "url": "https://www.bsc.com.vn/bao-cao/16227-bsc-brief-30-11-vn-index-di-ngang-dong-tien-van-de-dat/"
    },
    {
      "label": "VNIndex.ai — dữ liệu phiên 30/11",
      "url": "https://vnindex.ai/vn-index/phien/30-11-2026"
    },
    {
      "label": "VNDIRECT Finfo — dữ liệu chỉ số và độ rộng EOD",
      "url": "https://api-finfo.vndirect.com.vn/v4/vnmarket_prices?sort=code&q=date:2026-11-30&size=500"
    }
  ]
};
 const i = store.entries.findIndex(item => item && item.id === entry.id);
 if (i >= 0) store.entries[i] = entry;
 else store.entries.unshift(entry);
 if (!store.updated || store.updated < entry.date) store.updated = entry.date;
})();
