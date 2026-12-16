/* Bản nhận định lịch sử rút gọn — 11/12/2026. */
(function () {
 const store=window.DAILY_MARKET_INSIGHTS;
 if (!store || !Array.isArray(store.entries)) return;
 const entry={
  "id": "market-view-20261211",
  "date": "2026-12-11",
  "publishedAt": "11/12/2026 • Bổ sung 16/12/2026",
  "edition": "Bản lịch sử cuối phiên",
  "rulebookVersion": "v3.3.1",
  "sentiment": "cautious",
  "sentimentLabel": "CHƯA ĐÁNH GIÁ",
  "dataStatus": "CHẾ ĐỘ RÚT GỌN — thiếu chuỗi MA20, MA50, độ dốc MA20, bình quân khớp lệnh 20 phiên và số phiên phân phối đạt chuẩn. Chưa đánh giá nền xu hướng; chưa có Sổ dữ liệu gốc. Điểm mô hình -3/7, dựa trên độ rộng, mức độ phân tán áp lực bán và bối cảnh vĩ mô; trạng thái lịch sử KHÔNG mở mới (R2), không phải lệnh bán.",
  "title": "VN-Index lùi về 1.660,10 điểm: sức bán lan rộng, lực cầu còn thận trọng",
  "thesis": "VN-Index giảm 11,93 điểm (-0,71%) xuống 1.660,10. Số mã giảm áp đảo số mã tăng; nhóm vốn hóa lớn giảm mạnh hơn nhóm vừa và nhỏ. Khớp lệnh toàn thị trường theo bản tin HOSE là 8.013 tỷ đồng, chỉ một nguồn cùng phạm vi được xác định. Không đánh đồng với giá trị giao dịch có thỏa thuận.",
  "author": "Xuân Lê TVS",
  "role": "Nghiên cứu thị trường",
  "readingTime": "3 phút đọc",
  "brief": {
    "headline": "VN-Index lùi về 1.660,10 điểm: sức bán lan rộng, lực cầu còn thận trọng",
    "thesis": "VN-Index giảm 11,93 điểm (-0,71%) xuống 1.660,10. Số mã giảm áp đảo số mã tăng; nhóm vốn hóa lớn giảm mạnh hơn nhóm vừa và nhỏ. Khớp lệnh toàn thị trường theo bản tin HOSE là 8.013 tỷ đồng, chỉ một nguồn cùng phạm vi được xác định. Không đánh đồng với giá trị giao dịch có thỏa thuận.",
    "evidence": [
      {
        "label": "Chỉ số",
        "signal": "1.660,10 điểm",
        "detail": "Giảm 11,93 điểm (-0,71%).",
        "tone": "negative"
      },
      {
        "label": "Khớp lệnh toàn thị trường HOSE",
        "signal": "8.013 tỷ",
        "detail": "Một nguồn cùng phạm vi: bản tin HOSE. Không dùng tổng giá trị có thỏa thuận.",
        "tone": "warning"
      },
      {
        "label": "Độ rộng VNDIRECT",
        "signal": "108 tăng / 192 giảm",
        "detail": "68 đứng giá; tỷ lệ tăng/giảm 0,5625.",
        "tone": "negative",
        "signalParts": [
          {
            "text": "108 tăng",
            "tone": "positive"
          },
          {
            "text": " / ",
            "tone": "neutral"
          },
          {
            "text": "192 giảm",
            "tone": "negative"
          }
        ],
        "detailParts": [
          {
            "text": "68 đứng giá",
            "tone": "neutral"
          },
          {
            "text": "; tỷ lệ tăng/giảm 0,5625.",
            "tone": "neutral"
          }
        ]
      }
    ],
    "actions": [
      "Trạng thái mô hình lịch sử: KHÔNG mở mới (R2); không phải tín hiệu bán đồng loạt.",
      "Quan sát diễn biến giá, sức mua và độ rộng quanh hai mốc phiên.",
      "Chưa xác lập vùng mua, tỷ trọng cá nhân, mốc vô hiệu kế thừa hoặc R:R."
    ],
    "dataIntegrity": {
      "tone": "warning",
      "label": "CHẾ ĐỘ RÚT GỌN — thiếu chuỗi MA20, MA50, độ dốc MA20, bình quân khớp lệnh 20 phiên và số phiên phân phối đạt chuẩn. Chưa đánh giá nền xu hướng; chưa có Sổ dữ liệu gốc. Điểm mô hình -3/7, dựa trên độ rộng, mức độ phân tán áp lực bán và bối cảnh vĩ mô; trạng thái lịch sử KHÔNG mở mới (R2), không phải lệnh bán.",
      "shortLabel": "Rút gọn • số khớp toàn HOSE một nguồn"
    }
  },
  "metrics": [
    {
      "label": "VN-INDEX",
      "value": "1.660,10",
      "change": "−11,93 • −0,71%",
      "tone": "negative",
      "direction": "down",
      "snapshotState": "price_down"
    },
    {
      "label": "KHỚP LỆNH TOÀN THỊ TRƯỜNG HOSE",
      "value": "8.013 tỷ",
      "change": "Một nguồn cùng phạm vi",
      "tone": "warning",
      "direction": "neutral",
      "snapshotState": "neutral"
    },
    {
      "label": "ĐỘ RỘNG VNDIRECT",
      "value": "108 tăng / 192 giảm",
      "change": "68 đứng giá",
      "tone": "negative",
      "direction": "down",
      "snapshotState": "breadth_negative",
      "valueParts": [
        {
          "text": "108 tăng",
          "tone": "positive"
        },
        {
          "text": " / ",
          "tone": "neutral"
        },
        {
          "text": "192 giảm",
          "tone": "negative"
        }
      ]
    },
    {
      "label": "KHỐI NGOẠI KHỚP LỆNH",
      "value": "—",
      "change": "Chưa xác minh riêng khớp lệnh",
      "tone": "neutral",
      "direction": "neutral",
      "snapshotState": "neutral"
    }
  ],
  "backdrop": [
    "Phiên 11/12/2026 khép lại tại 1.660,10 điểm, giảm 11,93 điểm (-0,71%). Thị trường hồi lên trong phiên nhưng không giữ được thành quả. Điều cần chú ý không chỉ là mức giảm của chỉ số, mà là sức bán trải rộng: 108 mã tăng, 192 mã giảm và 68 mã đứng giá theo bộ đếm VNDIRECT.",
    "Bản tin HOSE ghi nhận 8.013 tỷ đồng khớp lệnh toàn thị trường; các nguồn theo dõi VN-Index có số khác. Vì vậy, không lấy tổng giao dịch có thỏa thuận để đánh giá sức mua chủ động. Khối ngoại bán ròng xét cả hai phương thức giao dịch, trong đó có giao dịch thỏa thuận lớn. Chưa tách được dòng vốn ngoại riêng qua khớp lệnh.",
    "Nhóm dầu khí và tài nguyên cơ bản chịu sức ép rõ; ngân hàng cũng phân hóa. Xây dựng và vật liệu có một số điểm sáng, nhưng chưa đủ bằng chứng về dòng tiền lan tỏa bền vững. Chênh lệch giữa các nhóm vốn hóa cho thấy cổ phiếu lớn đang chịu áp lực mạnh hơn.",
    "Hai mốc quan sát ngắn hạn là đáy 1.655,86 và đỉnh 1.673,21 của chính phiên 11/12. Nếu chỉ số lấy lại vùng đỉnh cùng sức mua và độ rộng cải thiện, đó là bằng chứng cần đánh giá lại. Nếu xuyên đáy, rủi ro suy yếu tăng lên. Không xem một lần vượt hoặc thủng mốc là bảo đảm cho diễn biến tiếp theo.",
    "Trạng thái mô hình tại thời điểm này là KHÔNG mở vị thế mới. Đây là đánh giá lịch sử dựa trên các dấu hiệu bất lợi đã ghi nhận, không phải tín hiệu bán đồng loạt. Chưa đủ chuỗi dữ liệu để xác lập xu hướng trung hạn, mốc vô hiệu kế thừa hoặc tỷ trọng phù hợp cho từng tài khoản. Ưu tiên kiểm tra rủi ro và không sử dụng đòn bẩy để bù lỗ.",
    "Nội dung mang tính tham khảo, không phải khuyến nghị mua/bán; nhà đầu tư tự chịu trách nhiệm quyết định.",
    "Đối chiếu các nhóm vốn hóa từ bản tin HOSE: VN30 -0,95%, VNMIDCAP -0,48%, VNSMALLCAP -0,16%.",
    "Chấm điểm rút gọn: giá/MA 0 (thiếu chuỗi chuẩn); thanh khoản 0 (thiếu bình quân cùng phạm vi); độ rộng -1 (108/192); chất lượng dòng tiền -1 (BSC: VCB -1,12; GAS -1,02; BSR -0,81; VPL -0,81; HPG -0,69 điểm, tổng 4,45/11,93 = 37,30% mức giảm); khối ngoại 0 (chưa tách khớp); sức khỏe xu hướng 0 (chưa có chuỗi phân phối); phái sinh/vĩ mô -1 (Fed tăng lãi suất theo thông cáo 09/12). Tổng -3/7; R2, trần nền chưa đánh giá, chưa kiểm được trạng thái trước. Không suy diễn dữ liệu thiếu thành tín hiệu bán.",
    "Cổng chặn: chưa kiểm được các chặn cần MA50, TB20, chuỗi phân phối, khối ngoại khớp lệnh và Sổ gốc; lịch sự kiện chưa xác minh từ nguồn gốc."
  ],
  "levels": [
    {
      "label": "Thấp nhất phiên 11/12",
      "value": "1.655,86",
      "note": "FireAnt và VNSignal; mốc quan sát lịch sử."
    },
    {
      "label": "Cao nhất phiên 11/12",
      "value": "1.673,21",
      "note": "FireAnt và VNSignal; mốc quan sát lịch sử."
    },
    {
      "label": "Mốc vô hiệu kế thừa",
      "value": "—",
      "note": "Chưa có Sổ dữ liệu gốc; không tự thay đổi."
    }
  ],
  "playbook": [
    {
      "state": "positive",
      "if": "Lấy lại đỉnh 1.673,21 cùng thanh khoản và độ rộng cải thiện.",
      "then": "Đánh giá lại bằng dữ liệu đầy đủ; không tự chuyển thành tín hiệu mua."
    },
    {
      "state": "neutral",
      "if": "Dao động giữa đáy và đỉnh phiên, sức mua chưa lan tỏa.",
      "then": "Theo dõi, không suy diễn thành xác nhận xu hướng."
    },
    {
      "state": "risk_off",
      "if": "Đóng cửa dưới đáy 1.655,86 hoặc sức bán tiếp tục mở rộng.",
      "then": "Rà soát rủi ro, không mặc định đây là mốc vô hiệu của Sổ gốc."
    }
  ],
  "focus": "Độ rộng nghiêng giảm • dòng tiền phân hóa • phân biệt khớp lệnh và thỏa thuận",
  "inference": "CHẾ ĐỘ RÚT GỌN — thiếu chuỗi MA20, MA50, độ dốc MA20, bình quân khớp lệnh 20 phiên và số phiên phân phối đạt chuẩn. Chưa đánh giá nền xu hướng; chưa có Sổ dữ liệu gốc. Điểm mô hình -3/7, dựa trên độ rộng, mức độ phân tán áp lực bán và bối cảnh vĩ mô; trạng thái lịch sử KHÔNG mở mới (R2), không phải lệnh bán. Số liệu khớp lệnh 8.013 tỷ theo bản tin toàn thị trường HOSE khác 7.953 tỷ theo FireAnt/VISC và 7.985 tỷ theo BSC; chưa xác định đầy đủ nguyên nhân lệch, không trộn chuỗi. Nội dung là bản lịch sử, không phải tư vấn đầu tư cá nhân.",
  "sources": [
    {
      "label": "HOSE — điểm tin giao dịch 11/12/2026 (Stockbiz)",
      "url": "https://web.stockbiz.vn/News/2026/12/11/1931913/hose-diem-tin-giao-dich-ngay-11-12-2026.aspx"
    },
    {
      "label": "VNDIRECT — La bàn thị trường 11/12/2026",
      "url": "https://www.vndirect.com.vn/la-ban-thi-truong-11-12-2026-vn-index-giam-07-dong-tien-duy-tri-than-trong/"
    },
    {
      "label": "BSC — Bản tin 11/12/2026",
      "url": "https://www.bsc.com.vn/bao-cao/16280-bsc-brief-11-12-vn-index-chua-the-but-pha-dong-tien-tiep-tuc-than-trong/"
    },
    {
      "label": "VISC — Bản tin thị trường 11/12/2026",
      "url": "https://visc.com.vn/filemanager.ashx?action=download&path=YmFuLXRpbi1uZ2F5LTExLjEyLjIwMjYucGRm&root=b4127b375d1b50c18cdf212c9beded9e&username=duydt#page=1"
    },
    {
      "label": "FireAnt — dữ liệu phiên 11/12/2026",
      "url": "https://fireant.vn/thi-truong/phien/2026-12-11"
    },
    {
      "label": "VNSignal — bảng giá lịch sử, chỉ dùng dòng phiên 11/12 trở về trước",
      "url": "https://vnsignal.vn/chi-so/vnindex/lich-su-gia"
    },
    {
      "label": "Fed — thông cáo 09/12/2026",
      "url": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm"
    },
    {
      "label": "Stockfly — phạm vi giao dịch khối ngoại, gồm thỏa thuận",
      "url": "https://stockfly.me/khoi-ngoai/2026-12-11"
    },
    {
      "label": "Kho EOD 11/12 — VNDIRECT, giá và độ rộng",
      "url": "https://github.com/Sunflower1509/xuan-le-investment-research/blob/708a3aea68bebe767dbefc40e3c766ac398becb2/src/data/research-data.js"
    }
  ]
};
 if (store.entries.some(item=>item&&(item.id===entry.id||item.date===entry.date))) throw new Error('Duplicate market brief '+entry.date);
 store.entries.unshift(entry);
 if (!store.updated || store.updated < entry.date) store.updated=entry.date;
})();
