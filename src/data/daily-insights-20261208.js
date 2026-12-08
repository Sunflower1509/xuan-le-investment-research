/* Thông tin thị trường 08/12/2026 — không phải nhận định đạt cổng dữ liệu. */
(function () {
 const store = window.DAILY_MARKET_INSIGHTS;
 if (!store || !Array.isArray(store.entries)) return;
 const entry = {
  "id": "market-view-20261208",
  "date": "2026-12-08",
  "publishedAt": "08/12/2026 • Bổ sung ngày 09/12",
  "edition": "Thông tin cuối phiên 08/12",
  "rulebookVersion": "v3.3.1",
  "sentiment": "cautious",
  "sentimentLabel": "CHƯA ĐÁNH GIÁ",
  "dataStatus": "Thông tin cuối phiên 08/12/2026, bổ sung ngày 09/12. Chỉ số và độ rộng từ dữ liệu EOD đã khóa trong kho mã; BSC ngày 08/12 đã mở được văn bản PDF, ảnh trang không truy xuất được. Bản công bố HOSE và các nguồn đối chiếu thanh khoản toàn sàn không mở trực tiếp được. KHÔNG ĐỦ DỮ LIỆU — KHÔNG NHẬN ĐỊNH theo cổng dữ liệu v3.3.1. Chưa có Sổ gốc, chưa kiểm định chuỗi lịch sử và giao dịch ngoại riêng khớp lệnh.",
  "title": "VN-Index giảm 14,84 điểm, khớp lệnh tăng mạnh",
  "thesis": "VN-Index đóng cửa tại 1.642,96 điểm. Số mã giảm chiếm ưu thế, đồng thời giá trị khớp lệnh VN-Index theo BSC tăng mạnh so với phiên trước. Đây là dữ kiện mô tả sức ép bán trong phiên, chưa phải kết luận xu hướng hoặc khuyến nghị giao dịch.",
  "author": "Xuân Lê TVS",
  "role": "Nghiên cứu thị trường",
  "readingTime": "3 phút đọc",
  "brief": {
    "headline": "VN-Index giảm 14,84 điểm, khớp lệnh tăng mạnh",
    "thesis": "VN-Index đóng cửa tại 1.642,96 điểm. Số mã giảm chiếm ưu thế, đồng thời giá trị khớp lệnh VN-Index theo BSC tăng mạnh so với phiên trước. Đây là dữ kiện mô tả sức ép bán trong phiên, chưa phải kết luận xu hướng hoặc khuyến nghị giao dịch.",
    "evidence": [
      {
        "label": "Diễn biến chỉ số",
        "signal": "1.642,96 điểm",
        "detail": "VN30 −0,99%; VNMIDCAP −1,22%; VNSMALLCAP −1,00%.",
        "tone": "negative"
      },
      {
        "label": "Khớp lệnh VN-Index (BSC)",
        "signal": "10.941 tỷ",
        "detail": "Tăng 34,71% so với phiên trước, cao hơn bình quân 20 phiên 10,6% theo BSC.",
        "tone": "warning"
      },
      {
        "label": "Độ rộng VNDIRECT",
        "signal": "73 tăng / 231 giảm",
        "detail": "43 mã đứng giá; phạm vi bộ đếm VNDIRECT trong kho EOD.",
        "tone": "negative",
        "signalParts": [
          {
            "text": "73 tăng",
            "tone": "positive"
          },
          {
            "text": " / ",
            "tone": "neutral"
          },
          {
            "text": "231 giảm",
            "tone": "negative"
          }
        ],
        "detailParts": [
          {
            "text": "43 mã đứng giá",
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
      "Phân biệt khớp lệnh VN-Index với khớp lệnh toàn HOSE.",
      "Tách giao dịch ròng tổng thể khỏi giao dịch ròng riêng khớp lệnh.",
      "Chưa đủ dữ liệu để hoàn thành nhận định theo v3.3.1."
    ],
    "dataIntegrity": {
      "tone": "warning",
      "label": "Thông tin cuối phiên 08/12/2026, bổ sung ngày 09/12. Chỉ số và độ rộng từ dữ liệu EOD đã khóa trong kho mã; BSC ngày 08/12 đã mở được văn bản PDF, ảnh trang không truy xuất được. Bản công bố HOSE và các nguồn đối chiếu thanh khoản toàn sàn không mở trực tiếp được. KHÔNG ĐỦ DỮ LIỆU — KHÔNG NHẬN ĐỊNH theo cổng dữ liệu v3.3.1. Chưa có Sổ gốc, chưa kiểm định chuỗi lịch sử và giao dịch ngoại riêng khớp lệnh.",
      "shortLabel": "Thông tin EOD • chưa đạt cổng dữ liệu"
    }
  },
  "metrics": [
    {
      "label": "VN-INDEX",
      "value": "1.642,96",
      "change": "−14,84 • −0,90%",
      "tone": "negative",
      "direction": "down",
      "snapshotState": "price_down"
    },
    {
      "label": "KHỚP LỆNH VN-INDEX (BSC)",
      "value": "10.941 tỷ",
      "change": "BSC: +34,71% so với phiên trước",
      "tone": "warning",
      "direction": "up",
      "snapshotState": "neutral"
    },
    {
      "label": "ĐỘ RỘNG VNDIRECT",
      "value": "73 tăng / 231 giảm",
      "change": "43 đứng giá",
      "tone": "negative",
      "direction": "down",
      "snapshotState": "breadth_negative",
      "valueParts": [
        {
          "text": "73 tăng",
          "tone": "positive"
        },
        {
          "text": " / ",
          "tone": "neutral"
        },
        {
          "text": "231 giảm",
          "tone": "negative"
        }
      ]
    },
    {
      "label": "KHỐI NGOẠI HOSE (BSC)",
      "value": "−1.990,28 tỷ",
      "change": "Ròng theo BSC; chưa xác minh riêng khớp lệnh",
      "tone": "negative",
      "direction": "down",
      "snapshotState": "neutral"
    }
  ],
  "backdrop": [
    "VN-Index giảm 14,84 điểm, VN30 giảm 17,57 điểm xuống 1.749,72; HNX-Index giảm 3,12 điểm xuống 223,39. BSC ghi nhận vốn hóa vừa giảm 1,22% và vốn hóa nhỏ giảm 1,00%.",
    "Khớp lệnh VN-Index theo BSC đạt 10.941 tỷ đồng, tăng 34,71% so với phiên trước và cao hơn bình quân 20 phiên 10,6%. Không sử dụng số này thay cho khớp lệnh toàn HOSE trong phép tính theo Prompt.",
    "Độ rộng VNDIRECT là 73 tăng, 231 giảm, 43 đứng giá. BSC ghi nhận 80 tăng, 239 giảm và 91 đứng giá; phạm vi đếm chưa được làm rõ đồng nhất. Cả hai bộ đếm đều nghiêng về phía giảm.",
    "BSC ghi nhận VCB, MCH, VHM, VPB và BSR kéo giảm lần lượt 3,27; 2,49; 1,52; 0,92 và 0,71 điểm. VIC, GAS, MSB, VPL và GVR đóng góp theo chiều tăng. Nhóm công nghệ thông tin tăng 1,25%, ngân hàng giảm 1,56%, dịch vụ tài chính giảm 1,84% và thực phẩm đồ uống giảm 2,64% theo BSC. Biến động giá ngành không đồng nghĩa dòng tiền ròng.",
    "BSC ghi nhận khối ngoại bán ròng 1.990,28 tỷ đồng trên HOSE, trong đó MCH bán ròng 1.881,41 tỷ. Chưa xác minh được phần riêng khớp lệnh; số phiên bán ròng liên tiếp có mâu thuẫn giữa các phần trong báo cáo nên không công bố.",
    "MA20 theo biểu đồ BSC là 1.689,07 điểm; đây là số liệu của nguồn, chưa phải MA tự tính trên chuỗi lịch sử theo Prompt. Chưa xác lập số phiên phân phối, nền xu hướng hoặc mốc vô hiệu.",
    "Thông tin mô tả dữ liệu lịch sử, không phải khuyến nghị mua bán."
  ],
  "levels": [
    {
      "label": "Đóng cửa 08/12",
      "value": "1.642,96",
      "note": "Kho EOD và BSC."
    },
    {
      "label": "Đóng cửa 07/12",
      "value": "1.657,80",
      "note": "Mốc tham chiếu phiên trước; dữ liệu đã khóa."
    },
    {
      "label": "MA20 theo BSC",
      "value": "1.689,07",
      "note": "BSC trang 3; chưa tự tính theo chuỗi lịch sử."
    }
  ],
  "playbook": [
    {
      "state": "positive",
      "if": "Độ rộng và các nhóm vốn hóa cùng cải thiện.",
      "then": "Ghi nhận bằng chứng về mức lan tỏa, không suy diễn từ riêng chỉ số."
    },
    {
      "state": "neutral",
      "if": "Chỉ số dao động trong khi độ rộng chưa cải thiện.",
      "then": "Chưa có đủ căn cứ để xác định xu hướng mới."
    },
    {
      "state": "risk_off",
      "if": "Sắc đỏ lan rộng cùng thanh khoản khớp lệnh tăng.",
      "then": "Ghi nhận sức ép bán; chưa quy đổi thành trạng thái giao dịch."
    }
  ],
  "focus": "Sắc đỏ lan rộng • khớp lệnh VN-Index tăng • khối ngoại bán ròng theo BSC",
  "inference": "Bản thông tin lịch sử, chưa đạt cổng dữ liệu v3.3.1. Không xác lập điểm đồng thuận, trạng thái giao dịch, vùng mua bán hoặc tỷ trọng.",
  "sources": [
    {
      "label": "Kho dữ liệu EOD 08/12 — chỉ số và độ rộng VNDIRECT",
      "url": "https://github.com/Sunflower1509/xuan-le-investment-research/blob/299eaeb4c32bf077617bfa17e4ce6c6edb5d1191/src/data/research-data.js"
    },
    {
      "label": "BSC Research — báo cáo ngày 08/12, trang 1–3",
      "url": "https://www.bsc.com.vn/Report/ReportFile/16266"
    }
  ]
};
 if (store.entries.some(item => item && (item.id === entry.id || item.date === entry.date))) throw new Error('Duplicate market brief '+entry.date);
 store.entries.unshift(entry);
 if (!store.updated || store.updated < entry.date) store.updated = entry.date;
})();
