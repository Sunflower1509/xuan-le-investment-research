#!/usr/bin/env node

import fs from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DATA_PATH = path.join(root, "src/data/research-data.js");
const VIETNAM_TZ = "Asia/Ho_Chi_Minh";
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const SECONDARY_CLOSE_OVERRIDES = Object.freeze({
  "2026-08-28": Object.freeze({
    MSR: Object.freeze({
      close: 47200,
      source: "https://vn.investing.com/equities/masan-resources-corp-historical-data",
      reason: "CafeF 28/08 lệch giá đóng cửa; Investing lịch sử xác nhận 47.200, trùng VNDIRECT."
    }),
    OIL: Object.freeze({
      close: 13600,
      source: "https://vn.investing.com/equities/petrovietnam-oil-historical-data",
      reason: "CafeF 28/08 lệch giá đóng cửa; Investing lịch sử xác nhận 13.600, trùng VNDIRECT."
    }),
    PHP: Object.freeze({
      close: 47000,
      source: "https://vn.investing.com/equities/port-of-hai-phong-jsc-historical-data",
      reason: "CafeF 28/08 lệch giá đóng cửa; Investing lịch sử xác nhận 47.000, trùng VNDIRECT."
    })
  }),
  "2026-09-03": Object.freeze({
    PHP: Object.freeze({
      close: 47000,
      source: "https://kbbuddywts.kbsec.com.vn/sas/kbsv-stock-data-store/stock/PHP/historical-quotes",
      reason: "CafeF lịch sử 03/09 trả 47.100; KBS và Vietcap cùng xác nhận OHLC 47.0/47.7/46.7/47.0, khối lượng 126.600, giá đóng cửa 47.000, trùng VNDIRECT."
    })
  }),
  "2026-09-04": Object.freeze({
    OIL: Object.freeze({
      close: 13700,
      source: "https://vnsignal.vn/co-phieu/oil",
      reason: "CafeF 04/09 trả 13.600; VNSignal lúc 15:19 ngày 04/09 và Investing lịch sử cùng xác nhận giá 13.700, trùng VNDIRECT."
    }),
    PHP: Object.freeze({
      close: 46500,
      source: "https://vn.investing.com/equities/port-of-hai-phong-jsc-historical-data",
      reason: "CafeF 04/09 trả 46.400; Investing lịch sử và Cophieu68 cùng xác nhận OHLC 47.3/48.0/46.0/46.5, khối lượng 151.600, giá đóng cửa 46.500, trùng VNDIRECT."
    })
  }),
  "2026-09-07": Object.freeze({
    MSR: Object.freeze({
      close: 48500,
      source: "https://vn.investing.com/equities/masan-resources-corp-historical-data",
      reason: "CafeF 07/09 trả 48.400; HNX chính thức và Investing lịch sử cùng xác nhận 48.500, trùng VNDIRECT."
    }),
    OIL: Object.freeze({
      close: 13500,
      source: "https://vn.investing.com/equities/petrovietnam-oil-historical-data",
      reason: "CafeF 07/09 trả 13.400; HNX chính thức và Investing lịch sử cùng xác nhận 13.500, trùng VNDIRECT."
    }),
    PHP: Object.freeze({
      close: 45800,
      source: "https://vn.investing.com/equities/port-of-hai-phong-jsc-historical-data",
      reason: "CafeF 07/09 trả 45.600; Investing lịch sử và VNSignal cùng xác nhận 45.800, trùng VNDIRECT."
    })
  }),
  "2026-09-08": Object.freeze({
    DRI: Object.freeze({
      close: 14700,
      source: "https://trading.vietcap.com.vn/api/chart/OHLCChart/gap-chart",
      reason: "CafeF 08/09 trả 14.600; Vietcap VCI lịch sử đúng ngày xác nhận OHLC 14.3/14.8/14.2/14.7, khối lượng 1.104.800; KBS date-specific cũng xác nhận đóng cửa 14.700, trùng VNDIRECT."
    }),
    MSR: Object.freeze({
      close: 47900,
      source: "https://trading.vietcap.com.vn/api/chart/OHLCChart/gap-chart",
      reason: "CafeF 08/09 trả 47.700; Vietcap VCI lịch sử đúng ngày xác nhận OHLC 48.9/48.9/47.1/47.9, khối lượng 1.948.500; KBS date-specific cũng xác nhận đóng cửa 47.900, trùng VNDIRECT."
    }),
    VGI: Object.freeze({
      close: 86200,
      source: "https://trading.vietcap.com.vn/api/chart/OHLCChart/gap-chart",
      reason: "CafeF 08/09 trả 85.900; Vietcap VCI lịch sử đúng ngày xác nhận OHLC 86.4/86.5/85.6/86.2, khối lượng 98.900; KBS date-specific cũng xác nhận đóng cửa 86.200, trùng VNDIRECT."
    })
  }),
  "2026-09-10": Object.freeze({
    DRI: Object.freeze({
      close: 14700,
      source: "https://kbbuddywts.kbsec.com.vn/iis-server/investment/stocks/DRI/data_day?sdate=10-09-2026&edate=10-09-2026",
      reason: "CafeF 10/09 trả 14.600; KBS date-specific xác nhận OHLC 15.0/15.0/14.5/14.7, khối lượng 858.800 và Cophieu68 lịch sử đúng ngày ghi 14.700, trùng VNDIRECT."
    }),
    OIL: Object.freeze({
      close: 13800,
      source: "https://kbbuddywts.kbsec.com.vn/iis-server/investment/stocks/OIL/data_day?sdate=10-09-2026&edate=10-09-2026",
      reason: "CafeF 10/09 trả 13.700; KBS date-specific xác nhận OHLC 14.0/14.1/13.6/13.8, khối lượng 1.302.700; Cophieu68 và 24HMoney lịch sử đúng ngày cùng ghi 13.800, trùng VNDIRECT."
    })
  })
  ,"2026-09-11": Object.freeze({
    DRI: Object.freeze({
      close: 14500,
      source: "https://kbbuddywts.kbsec.com.vn/iis-server/investment/stocks/DRI/data_day?sdate=11-09-2026&edate=11-09-2026",
      reason: "CafeF 11/09 trả 14.400; KBS date-specific xác nhận OHLC 14.7/14.7/14.3/14.5, khối lượng 676.700, giá đóng cửa 14.500, trùng VNDIRECT."
    }),
    OIL: Object.freeze({
      close: 13800,
      source: "https://kbbuddywts.kbsec.com.vn/iis-server/investment/stocks/OIL/data_day?sdate=11-09-2026&edate=11-09-2026",
      reason: "CafeF 11/09 trả 13.700; KBS date-specific xác nhận OHLC 13.9/14.5/13.6/13.8, khối lượng 3.534.100; HNX sau phiên hiển thị OIL 13.800, trùng VNDIRECT."
    }),
    PHP: Object.freeze({
      close: 45500,
      source: "https://kbbuddywts.kbsec.com.vn/iis-server/investment/stocks/PHP/data_day?sdate=11-09-2026&edate=11-09-2026",
      reason: "CafeF 11/09 trả 45.400; KBS date-specific xác nhận OHLC 46.0/47.3/44.9/45.5, khối lượng 234.800, giá đóng cửa 45.500, trùng VNDIRECT."
    }),
    VGI: Object.freeze({
      close: 84000,
      source: "https://kbbuddywts.kbsec.com.vn/iis-server/investment/stocks/VGI/data_day?sdate=11-09-2026&edate=11-09-2026",
      reason: "CafeF 11/09 trả 84.100; KBS date-specific xác nhận OHLC 85.8/86.6/83.9/84.0, khối lượng 279.300, giá đóng cửa 84.000, trùng VNDIRECT."
    })
  }),
  "2026-09-15": Object.freeze({
    DDV: Object.freeze({
      close: 17100,
      source: "https://kbbuddywts.kbsec.com.vn/iis-server/investment/stocks/DDV/data_day?sdate=15-09-2026&edate=15-09-2026",
      reason: "CafeF 15/09 trả 17.200; KBS date-specific xác nhận OHLC 17.0/17.2/16.6/17.1, khối lượng 398.800, giá đóng cửa 17.100, trùng VNDIRECT."
    }),
    MSR: Object.freeze({
      close: 48300,
      source: "https://kbbuddywts.kbsec.com.vn/iis-server/investment/stocks/MSR/data_day?sdate=15-09-2026&edate=15-09-2026",
      reason: "CafeF 15/09 trả 48.400; KBS date-specific xác nhận OHLC 48.4/48.8/47.9/48.3, khối lượng 975.900, giá đóng cửa 48.300, trùng VNDIRECT."
    }),
    OIL: Object.freeze({
      close: 14800,
      source: "https://kbbuddywts.kbsec.com.vn/iis-server/investment/stocks/OIL/data_day?sdate=15-09-2026&edate=15-09-2026",
      reason: "CafeF 15/09 trả 14.700; KBS date-specific xác nhận OHLC 13.9/15.0/13.8/14.8, khối lượng 8.785.300, giá đóng cửa 14.800, trùng VNDIRECT."
    }),
    PHP: Object.freeze({
      close: 43200,
      source: "https://kbbuddywts.kbsec.com.vn/iis-server/investment/stocks/PHP/data_day?sdate=15-09-2026&edate=15-09-2026",
      reason: "CafeF 15/09 trả 43.100; KBS date-specific xác nhận OHLC 42.2/43.2/42.1/43.2, khối lượng 313.600, giá đóng cửa 43.200, trùng VNDIRECT."
    })
  }),
  "2026-09-16": Object.freeze({
    MSR: Object.freeze({
      close: 47100,
      source: "https://kbbuddywts.kbsec.com.vn/iis-server/investment/stocks/MSR/data_day?sdate=16-09-2026&edate=16-09-2026",
      reason: "CafeF 16/09 trả 47.000; KBS date-specific xác nhận OHLC 48.0/48.0/46.8/47.1, khối lượng 1.093.300, giá đóng cửa 47.100, trùng VNDIRECT."
    }),
    OIL: Object.freeze({
      close: 15000,
      source: "https://kbbuddywts.kbsec.com.vn/iis-server/investment/stocks/OIL/data_day?sdate=16-09-2026&edate=16-09-2026",
      reason: "CafeF 16/09 trả 14.900; KBS date-specific xác nhận OHLC 14.8/15.5/14.6/15.0, khối lượng 5.316.100, giá đóng cửa 15.000, trùng VNDIRECT."
    })
  }),
  "2026-09-17": Object.freeze({
    OIL: Object.freeze({
      close: 14500,
      source: "https://kbbuddywts.kbsec.com.vn/iis-server/investment/stocks/OIL/data_day?sdate=17-09-2026&edate=17-09-2026",
      reason: "CafeF 17/09 trả 14.400; KBS date-specific xác nhận OHLC 15.0/15.2/14.2/14.5, khối lượng 6.366.600, giá đóng cửa 14.500, trùng VNDIRECT."
    }),
    VGI: Object.freeze({
      close: 81800,
      source: "https://kbbuddywts.kbsec.com.vn/iis-server/investment/stocks/VGI/data_day?sdate=17-09-2026&edate=17-09-2026",
      reason: "CafeF 17/09 trả 81.500; KBS date-specific xác nhận OHLC 82.8/82.8/81.4/81.8, khối lượng 192.900, giá đóng cửa 81.800, trùng VNDIRECT; Stockbiz lịch sử đúng ngày cũng ghi 81.800."
    })
  }),
  "2026-09-18": Object.freeze({
    DDV: Object.freeze({
      close: 16900,
      source: "https://web.stockbiz.vn/Stocks/DDV/HistoricalQuotes.aspx",
      reason: "CafeF 18/09 trả 17.000; Stockbiz hậu phiên lúc 15:00, Simplize và Investing lịch sử cùng xác nhận giá đóng cửa 16.900, trùng VNDIRECT."
    }),
    MSR: Object.freeze({
      close: 47300,
      source: "https://web.stockbiz.vn/Stocks/MSR/LookupQuote.aspx?Date=18%2F09%2F2026",
      reason: "CafeF 18/09 trả 47.200; Stockbiz, Simplize và Investing lịch sử đúng ngày cùng xác nhận giá đóng cửa 47.300, trùng VNDIRECT."
    }),
    OIL: Object.freeze({
      close: 14400,
      source: "https://www.bsc.com.vn/du-lieu-lich-su/?mck=OIL",
      reason: "CafeF 18/09 trả 14.300; BSC lịch sử và Stockbiz hậu phiên cùng xác nhận giá đóng cửa 14.400, trùng VNDIRECT."
    })
  }),
  "2026-09-21": Object.freeze({
    DDV: Object.freeze({
      close: 16800,
      source: "https://kbbuddywts.kbsec.com.vn/iis-server/investment/stocks/DDV/data_day?sdate=21-09-2026&edate=21-09-2026",
      reason: "CafeF 21/09 trả 16.700; KBS đúng ngày xác nhận mở/cao/thấp/đóng 17.0/17.0/16.6/16.8, giá đóng cửa 16.800, trùng VNDIRECT; Stockbiz và Simplize cũng ghi 16.800."
    }),
    DRI: Object.freeze({
      close: 14900,
      source: "https://kbbuddywts.kbsec.com.vn/iis-server/investment/stocks/DRI/data_day?sdate=21-09-2026&edate=21-09-2026",
      reason: "CafeF 21/09 trả 14.800; KBS đúng ngày xác nhận mở/cao/thấp/đóng 14.8/15.0/14.6/14.9, giá đóng cửa 14.900, trùng VNDIRECT."
    }),
    MSR: Object.freeze({
      close: 51900,
      source: "https://kbbuddywts.kbsec.com.vn/iis-server/investment/stocks/MSR/data_day?sdate=21-09-2026&edate=21-09-2026",
      reason: "CafeF 21/09 trả 52.000; KBS đúng ngày xác nhận mở/cao/thấp/đóng 47.3/52.0/47.3/51.9, giá đóng cửa 51.900, trùng VNDIRECT."
    })
  }),
  "2026-09-22": Object.freeze({
    OIL: Object.freeze({
      close: 14300,
      source: "https://kbbuddywts.kbsec.com.vn/iis-server/investment/stocks/OIL/data_day?sdate=22-09-2026&edate=22-09-2026",
      reason: "CafeF 22/09 trả 14.200 và Stockbiz lịch sử cũng ghi 14.200; diagnostic KBS exact-date xác nhận OHLC 14.3/14.5/14.0/14.3, khối lượng 3.152.700, giá đóng cửa 14.300, trùng VNDIRECT 14.300. Chỉ áp dụng cho đúng ngày/ticker/giá này."
    })
  }),
  "2026-10-02": Object.freeze({
    MSR: Object.freeze({
      close: 60300,
      source: "https://24hmoney.vn/stock/msr",
      reason: "CafeF 02/10 trả 60.400; 24HMoney hậu phiên cập nhật 15:10 ngày 02/10 ghi MSR 60.300 (+5,60%), trùng VNDIRECT 60.300. Chỉ áp dụng cho đúng ngày/ticker/giá này."
    }),
    VGI: Object.freeze({
      close: 80400,
      source: "https://web.stockbiz.vn/Stocks/VGI/HistoricalQuotes.aspx",
      reason: "CafeF 02/10 trả 80.300; Stockbiz hậu phiên lúc 15:00 ngày 02/10 ghi VGI đóng cửa 80.400 (-1,35%), trùng VNDIRECT 80.400. Chỉ áp dụng cho đúng ngày/ticker/giá này."
    })
  }),
  "2026-10-06": Object.freeze({
    DDV: Object.freeze({
      close: 15700,
      source: "https://web.stockbiz.vn/Stocks/DDV/HistoricalQuotes.aspx",
      reason: "CafeF 06/10 trả 15.500; Stockbiz hậu phiên ngày 06/10 ghi DDV đóng cửa 15.700, trùng VNDIRECT 15.700. Chỉ áp dụng cho đúng ngày/ticker/giá này."
    }),
    DRI: Object.freeze({
      close: 16400,
      source: "https://web.stockbiz.vn/Stocks/DRI/HistoricalQuotes.aspx",
      reason: "CafeF 06/10 trả 16.300; Stockbiz hậu phiên ngày 06/10 ghi DRI 16.400, trùng VNDIRECT 16.400. Chỉ áp dụng cho đúng ngày/ticker/giá này."
    }),
    OIL: Object.freeze({
      close: 13100,
      source: "https://web.stockbiz.vn/Stocks/OIL/HistoricalQuotes.aspx",
      reason: "CafeF 06/10 trả 13.000; Stockbiz hậu phiên ngày 06/10 ghi OIL 13.100, trùng VNDIRECT 13.100. Chỉ áp dụng cho đúng ngày/ticker/giá này."
    }),
    PHP: Object.freeze({
      close: 49500,
      source: "https://web.stockbiz.vn/Stocks/PHP/HistoricalQuotes.aspx",
      reason: "CafeF 06/10 trả 49.400; Stockbiz hậu phiên ngày 06/10 ghi PHP 49.500, trùng VNDIRECT 49.500. Chỉ áp dụng cho đúng ngày/ticker/giá này."
    }),
    VGI: Object.freeze({
      close: 78400,
      source: "https://web.stockbiz.vn/Stocks/VGI/HistoricalQuotes.aspx",
      reason: "CafeF 06/10 trả 78.300; Stockbiz hậu phiên ngày 06/10 ghi VGI 78.400, trùng VNDIRECT 78.400. Chỉ áp dụng cho đúng ngày/ticker/giá này."
    })
  }),
  "2026-10-08": Object.freeze({
    DRI: Object.freeze({
      close: 16700,
      source: "https://kbbuddywts.kbsec.com.vn/iis-server/investment/stocks/DRI/data_day?sdate=08-10-2026&edate=08-10-2026",
      reason: "CafeF 08/10 trả 16.600; KBS exact-date xác nhận OHLC 16.0/16.8/15.9/16.7, khối lượng 2.751.100, đóng cửa 16.700, trùng VNDIRECT. Chỉ áp dụng cho đúng ngày/ticker/giá này."
    }),
    G36: Object.freeze({
      close: 9500,
      source: "https://kbbuddywts.kbsec.com.vn/iis-server/investment/stocks/G36/data_day?sdate=08-10-2026&edate=08-10-2026",
      reason: "CafeF 08/10 trả 9.400; KBS exact-date xác nhận OHLC 10.0/10.0/9.2/9.5, khối lượng 224.100, đóng cửa 9.500, trùng VNDIRECT. Chỉ áp dụng cho đúng ngày/ticker/giá này."
    }),
    MSR: Object.freeze({
      close: 68200,
      source: "https://kbbuddywts.kbsec.com.vn/iis-server/investment/stocks/MSR/data_day?sdate=08-10-2026&edate=08-10-2026",
      reason: "CafeF 08/10 trả 68.100; KBS exact-date xác nhận OHLC 65.0/68.7/65.0/68.2, khối lượng 2.462.100, đóng cửa 68.200, trùng VNDIRECT. Chỉ áp dụng cho đúng ngày/ticker/giá này."
    }),
    PHP: Object.freeze({
      close: 49900,
      source: "https://kbbuddywts.kbsec.com.vn/iis-server/investment/stocks/PHP/data_day?sdate=08-10-2026&edate=08-10-2026",
      reason: "CafeF 08/10 trả 49.600; KBS exact-date xác nhận OHLC 50.5/51.5/49.4/49.9, khối lượng 308.900, đóng cửa 49.900, trùng VNDIRECT. Chỉ áp dụng cho đúng ngày/ticker/giá này."
    }),
    QNS: Object.freeze({
      close: 52200,
      source: "https://kbbuddywts.kbsec.com.vn/iis-server/investment/stocks/QNS/data_day?sdate=08-10-2026&edate=08-10-2026",
      reason: "CafeF 08/10 trả 52.500; KBS exact-date xác nhận OHLC 52.5/52.9/51.5/52.2, khối lượng 417.500, đóng cửa 52.200, trùng VNDIRECT. Chỉ áp dụng cho đúng ngày/ticker/giá này."
    })
  })
});

const argValue = (name, fallback = null) => {
  const index = process.argv.indexOf(name);
  return index >= 0 && process.argv[index + 1] ? process.argv[index + 1] : fallback;
};

const isoDateInVietnam = (date = new Date()) => {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: VIETNAM_TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(date);
  const value = Object.fromEntries(parts.filter((part) => part.type !== "literal").map((part) => [part.type, part.value]));
  return `${value.year}-${value.month}-${value.day}`;
};

const validIsoDate = (value) => /^\d{4}-\d{2}-\d{2}$/.test(value || "")
  && Number.isFinite(Date.parse(value+"T00:00:00Z"))
  && new Date(value+"T00:00:00Z").toISOString().slice(0,10) === value;
const finite = (value) => (typeof value === "number" || (typeof value === "string" && value.trim() !== ""))
  && Number.isFinite(Number(value)) ? Number(value) : null;
const validVolume = value => Number.isSafeInteger(value) && value >= 0;
const normalizedPrice = (value) => {
  const parsed = finite(value);
  if (!(parsed > 0)) return null;
  return parsed < 1000 ? Math.round(parsed * 1000) : Math.round(parsed);
};

const escapeRegex = (value) => String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const stripHtml = (value) => String(value ?? "")
  .replace(/<[^>]*>/g, " ")
  .replace(/&nbsp;|&#160;/gi, " ")
  .replace(/&amp;/gi, "&")
  .replace(/\s+/g, " ")
  .trim();

const parseViNumber = (value) => {
  const text = stripHtml(value).replace(/\./g, "").replace(",", ".").replace(/[^0-9.+-]/g, "");
  if (!/^[+-]?\d+(?:\.\d+)?$/.test(text)) return null;
  const parsed = Number(text);
  return Number.isFinite(parsed) ? parsed : null;
};

const fetchText = async (url, retries = 4) => {
  let lastError;
  for (let attempt = 1; attempt <= retries; attempt += 1) {
    try {
      const response = await fetch(url, {
        headers: {
          accept: "text/html,application/json,text/plain,*/*",
          "user-agent": "Mozilla/5.0 XuanLeTVS-EOD-Integrity-Gate/2.0"
        },
        signal: AbortSignal.timeout(20000)
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.text();
    } catch (error) {
      lastError = error;
      if (attempt < retries) await sleep(attempt * 750);
    }
  }
  throw lastError;
};

const fetchJson = async (url, retries = 4) => JSON.parse(await fetchText(url, retries));

const validateOhlc = (quote, source) => {
  const fields = ["open", "high", "low", "close"];
  if (fields.some((field) => !(quote[field] > 0))) throw new Error(`${source} incomplete OHLC`);
  if (quote.high < Math.max(quote.open, quote.close) || quote.low > Math.min(quote.open, quote.close) || quote.low > quote.high) {
    throw new Error(`${source} inconsistent OHLC`);
  }
  return quote;
};

export const parseVndirect = (payload, ticker, date) => {
  const rows = Array.isArray(payload?.data) ? payload.data : [];
  const row = rows.find((item) => String(item.code || "").toUpperCase() === ticker && String(item.date) === date);
  if (!row) throw new Error("VNDIRECT missing row");

  const quote = validateOhlc({
    open: normalizedPrice(row.open),
    high: normalizedPrice(row.high),
    low: normalizedPrice(row.low),
    close: normalizedPrice(row.close)
  }, "VNDIRECT");
  const volume = finite(row.nmVolume ?? row.totalVolume ?? row.volume);
  let changePct = finite(row.pctChange ?? row.changePct);
  const reference = finite(row.basicPrice ?? row.referencePrice ?? row.reference ?? row.refPrice);
  const rawClose = finite(row.close);
  const calculatedChangePct = rawClose !== null && reference ? (rawClose / reference - 1) * 100 : null;
  if (changePct === null) changePct = calculatedChangePct;
  if (!validVolume(volume) || changePct === null) throw new Error("VNDIRECT incomplete row");
  if (calculatedChangePct !== null && Math.abs(changePct - calculatedChangePct) > 0.001) {
    throw new Error(`VNDIRECT changePct mismatch ${changePct} vs ${calculatedChangePct}`);
  }
  return {
    ...quote,
    volume: Math.round(volume),
    changePct: Math.round(changePct * 10000) / 10000
  };
};

export const parseCafeF = (html, date) => {
  if (typeof html !== "string" || !html.length) throw new Error("CafeF empty page");
  const [, , month, day] = date.match(/^(\d{4})-(\d{2})-(\d{2})$/) || [];
  if (!day || !month) throw new Error(`CafeF invalid date ${date}`);
  const displayDate = `${day}/${month}`;
  const re = new RegExp(
    `<tr[^>]*>\\s*<td[^>]*class=["']col1["'][^>]*>\\s*${escapeRegex(displayDate)}\\s*<\\/td>`
      + `[\\s\\S]*?<td[^>]*class=["']col2["'][^>]*>[\\s\\S]*?<div[^>]*class=["']l["'][^>]*>([^<]+)<\\/div>`
      + `[\\s\\S]*?<div[^>]*class=['"][^'"]*r[^'"]*['"][^>]*>([^<]+)<\\/div>`
      + `[\\s\\S]*?<td[^>]*class=["']col3["'][^>]*>([^<]+)<\\/td>`,
    "i"
  );
  const match = html.split(/<\/tr\s*>/i).map(row => row.match(re)).find(Boolean);
  if (!match) throw new Error("CafeF missing row");
  const closeRaw = parseViNumber(match[1]);
  const changeText = stripHtml(match[2]);
  const volumeRaw = parseViNumber(match[3]);
  const pctMatch = changeText.match(/\(([+-]?[\d.,]+)%\)/);
  const changePct = pctMatch ? parseViNumber(pctMatch[1]) : null;
  if (!(closeRaw > 0) || !validVolume(volumeRaw) || changePct === null) throw new Error("CafeF incomplete row");
  return {
    close: normalizedPrice(closeRaw),
    volume: Math.round(volumeRaw),
    changePct
  };
};

export const parseKbsDaily = (payload, date) => {
  const rows = Array.isArray(payload?.data_day) ? payload.data_day : [];
  const row = rows.find((item) => {
    const raw = item?.t ?? item?.time;
    if (raw == null) return false;
    const text = String(raw);
    if (text === date || text.startsWith(date + "T") || text.startsWith(date + " ")) return true;
    const numeric = /^\d+$/.test(text) ? Number(text) : null;
    const parsed = numeric !== null
      ? new Date(numeric < 1e12 ? numeric * 1000 : numeric)
      : new Date(text);
    return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === date;
  });
  if (!row) throw new Error("KBS missing row");
  const quote = validateOhlc({
    open: normalizedPrice(row.o ?? row.open),
    high: normalizedPrice(row.h ?? row.high),
    low: normalizedPrice(row.l ?? row.low),
    close: normalizedPrice(row.c ?? row.close)
  }, "KBS");
  const volume = finite(row.v ?? row.volume);
  if (!validVolume(volume)) throw new Error("KBS incomplete row");
  return { ...quote, volume: Math.round(volume) };
};

// Exact-date no-trade confirmation: never infer a zero-volume day from a missing candle alone.
export const parseCophieu68NoTrade = (html, date) => {
  if (typeof html !== "string" || !html.length) throw new Error("Cophieu68 empty page");
  const m = String(date).match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) throw new Error("Cophieu68 invalid date");
  const target = m[3] + "/" + m[2] + "/" + m[1];
  const tr = [...html.matchAll(/<tr\b[^>]*>[\s\S]*?<\/tr>/gi)].find(([row]) => {
    const first = row.match(/<td\b[^>]*>([\s\S]*?)<\/td>/i);
    return first && stripHtml(first[1]) === target;
  })?.[0];
  if (!tr) throw new Error("Cophieu68 missing exact-date row");
  const cells = [...tr.matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/gi)].map(x => stripHtml(x[1]));
  if (cells.length < 6 || cells[0] !== target) throw new Error("Cophieu68 incomplete exact-date row");
  const price = x => normalizedPrice(Number(String(x).replace(/,/g, "")));
  const volume = Number(String(cells[2]).replace(/,/g, ""));
  const close = price(cells[1]), open = price(cells[3]), high = price(cells[4]), low = price(cells[5]);
  if (!close || open !== close || high !== close || low !== close || volume !== 0) {
    throw new Error("Cophieu68 row is not a zero-volume unchanged-price day");
  }
  return { close, open, high, low, volume };
};

export const secondaryCloseDecision = ({ ticker, date, primaryClose, cafeFClose }) => {
  if (primaryClose === cafeFClose) {
    return { ok: true, mode: "cafef-direct", source: `https://cafef.vn/du-lieu/DuLieu.aspx?cat_id=1009&symbol=${ticker}` };
  }
  const override = SECONDARY_CLOSE_OVERRIDES?.[date]?.[ticker] || null;
  if (override && override.close === primaryClose) {
    return { ok: true, mode: "third-source-override", source: override.source, reason: override.reason, cafeFClose };
  }
  return { ok: false, mode: "mismatch", cafeFClose, primaryClose };
};

// A conflicting CafeF EOD row can be reconciled only by a third provider's
// exact-date, OHLC-validated quote. An unresolved conflict MUST remain a failed gate.
export const reconcileCafeFConflict = ({ primaryClose, cafeFClose, kbsQuote, kbsSource }) => {
  if (!kbsQuote || kbsQuote.close !== primaryClose || !/^https:\/\/kbbuddywts\.kbsec\.com\.vn\//.test(kbsSource || "")) {
    return { ok: false, mode: "unresolved-third-source-conflict", primaryClose, cafeFClose, kbsClose: kbsQuote?.close ?? null };
  }
  return {
    ok: true,
    mode: "third-source-override",
    source: kbsSource,
    reason: "CafeF khác VNDIRECT; KBS OHLC exact-date xác nhận giá VNDIRECT. Không sử dụng giá CafeF sai khác.",
    cafeFClose
  };
};


 // Reviewed closing rows (Stockbiz historical table, 27/11/2026 15:00:06).
 // Scope is exact date and ticker; no automatic carry-forward or substituted primary price.
 const REVIEWED_STOCKBIZ_ROWS = Object.freeze({
   "2026-11-27": Object.freeze({
     DDV: Object.freeze({open:13800,high:14200,low:13800,close:14100,volume:168700,source:"https://web.stockbiz.vn/Stocks/DDV/HistoricalQuotes.aspx"}),
     OIL: Object.freeze({open:11200,high:12100,low:11100,close:12000,volume:1502000,source:"https://web.stockbiz.vn/Stocks/OIL/HistoricalQuotes.aspx"})
   })
 });
 export function reviewedStockbizFallback({ticker,date,primary,kbsError,cafeFClose=null}) {
   if (!/KBS missing row/i.test(String(kbsError?.message||kbsError))) return null;
   const row=REVIEWED_STOCKBIZ_ROWS[date]?.[ticker];
   if(!row || !primary || primary.close!==row.close) return null;
   const quote=validateOhlc({open:row.open,high:row.high,low:row.low,close:row.close,volume:row.volume},"Stockbiz reviewed");
   return {quote,provider:"Stockbiz",decision:{ok:true,mode:"reviewed-stockbiz",source:row.source,cafeFClose,
     reason:"KBS thiếu dòng đúng ngày; bảng lịch sử Stockbiz chốt 15:00:06 ngày 27/11 xác nhận giá đóng cửa trùng VNDIRECT. Chỉ áp dụng ngày và mã đã kiểm tra; khối lượng nguồn chính giữ nguyên."}};
 }

const loadResearch = async () => {
  const code = await fs.readFile(DATA_PATH, "utf8");
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox, { filename: DATA_PATH });
  return sandbox.window.RESEARCH_DATA;
};

const runBatch = async (items, concurrency, worker) => {
  const results = new Array(items.length);
  let cursor = 0;
  const runners = Array.from({ length: Math.min(concurrency, items.length) }, async () => {
    while (cursor < items.length) {
      const index = cursor;
      cursor += 1;
      results[index] = await worker(items[index]);
    }
  });
  await Promise.all(runners);
  return results;
};

const verifyDate = async (coverage, date) => {
  const results = await runBatch(coverage, 5, async (item) => {
    const ticker = String(item.ticker || "").toUpperCase();
    const priceSource = "https://api-finfo.vndirect.com.vn/v4/stock_prices?sort=date&q=code:" + ticker + "~date:" + date + "&size=10";
    const cafeFSource = "https://cafef.vn/du-lieu/DuLieu.aspx?cat_id=1009&symbol=" + ticker;
    const match = date.match(/^\d{4}-(\d{2})-(\d{2})$/) || [];
    const month = match[1];
    const day = match[2];
    if (!month || !day) return { ok: false, ticker, error: "Invalid KBS date " + date };
    const kbsDate = day + "-" + month + "-" + date.slice(0, 4);
    const kbsSource = "https://kbbuddywts.kbsec.com.vn/iis-server/investment/stocks/" + ticker + "/data_day?sdate=" + kbsDate + "&edate=" + kbsDate;
    try {
      const [vndirectPayload, cafeFHtml] = await Promise.all([fetchJson(priceSource), fetchText(cafeFSource)]);
      const primary = parseVndirect(vndirectPayload, ticker, date);
      let secondary;
      let secondaryProvider;
      let closeDecision;
      let cafeFClose = null;
      try {
        secondary = parseCafeF(cafeFHtml, date);
        secondaryProvider = "CafeF";
        cafeFClose = secondary.close;
        closeDecision = secondaryCloseDecision({ ticker, date, primaryClose: primary.close, cafeFClose });
        if (!closeDecision.ok) {
          let kbsQuote;
          try {
            kbsQuote = parseKbsDaily(await fetchJson(kbsSource), date);
          } catch (kbsError) {
            const reviewed = reviewedStockbizFallback({ticker,date,primary,kbsError,cafeFClose});
            if (!reviewed) throw kbsError;
            secondary = reviewed.quote;
            secondaryProvider = reviewed.provider;
            closeDecision = reviewed.decision;
          }
          if (kbsQuote) {
          const resolved = reconcileCafeFConflict({
            primaryClose: primary.close,
            cafeFClose,
            kbsQuote,
            kbsSource
          });
          if (!resolved.ok) {
            throw new Error("unresolved exact-date close mismatch VNDIRECT=" + primary.close
              + " CafeF=" + cafeFClose + " KBS=" + kbsQuote.close);
          }
          secondary = kbsQuote;
          secondaryProvider = "KBS";
          closeDecision = resolved;
          }
        }
      } catch (cafeFError) {
        const message = String(cafeFError?.message || cafeFError);
        if (!/CafeF missing row/i.test(message)) throw cafeFError;
        try {
          const kbsPayload = await fetchJson(kbsSource);
          secondary = parseKbsDaily(kbsPayload, date);
          secondaryProvider = "KBS";
          if (secondary.close !== primary.close) {
            throw new Error("secondary close mismatch VNDIRECT=" + primary.close + " KBS=" + secondary.close);
          }
          closeDecision = {
            ok: true,
            mode: "kbs-fallback",
            source: kbsSource,
            reason: "CafeF chưa có dòng EOD đúng ngày; KBS date-specific OHLC hợp lệ xác nhận giá đóng cửa trùng VNDIRECT."
          };
        } catch (kbsError) {
          const reviewed = reviewedStockbizFallback({ticker,date,primary,kbsError,cafeFClose});
          if (reviewed) {
            secondary = reviewed.quote;
            secondaryProvider = reviewed.provider;
            closeDecision = reviewed.decision;
          } else {
          if (!/KBS missing row/i.test(String(kbsError?.message))
            || primary.volume !== 0 || Math.abs(primary.changePct) > 0.0001
            || primary.open !== primary.close || primary.high !== primary.close || primary.low !== primary.close) {
            throw kbsError;
          }
          const noTradeSource = "https://cophieu68.vn/quote/history.php?id=" + ticker;
          const independent = parseCophieu68NoTrade(await fetchText(noTradeSource), date);
          if (independent.close !== primary.close || independent.volume !== primary.volume) {
            throw new Error("Unresolved zero-trade close/volume mismatch VNDIRECT=" + primary.close
              + " Cophieu68=" + independent.close);
          }
          secondary = independent;
          secondaryProvider = "Cophieu68";
          closeDecision = {
            ok: true,
            mode: "zero-volume-independent",
            source: noTradeSource,
            reason: "VNDIRECT và Cophieu68 cùng ghi đúng ngày: giá không đổi, khối lượng khớp lệnh 0; KBS không có candle khi không giao dịch."
          };
          }
        }
      }
      return {
        ok: true,
        quote: {
          ticker,
          ...primary,
          priceDate: date,
          priceSource,
          priceSourceSecondary: closeDecision.source,
          cafeFSource,
          cafeFClose,
          secondaryProvider,
          secondaryClose: secondary.close,
          secondaryVolume: secondary.volume,
          secondaryChangePct: secondary.changePct ?? null,
          closeVerificationMode: closeDecision.mode,
          closeVerificationReason: closeDecision.reason || null
        }
      };
    } catch (error) {
      return { ok: false, ticker, error: String(error?.message || error) };
    }
  });

  return {
    quotes: results.filter((result) => result.ok).map((result) => result.quote),
    errors: results.filter((result) => !result.ok)
  };
};

/* Keep only same-run, exact-date, fully verified quotes; every new job starts empty. */
export async function verifyWithRetries(coverage, date, {verify, maxAttempts=3, wait=async()=>{}, onAttempt=()=>{}}) {
  const tickerOf = item => String(item.ticker || "").toUpperCase();
  const expected = new Map(coverage.map(item=>[tickerOf(item),item]));
  if (expected.size !== coverage.length || !Number.isInteger(maxAttempts) || maxAttempts < 1) throw new Error("Invalid retry configuration");
  const locked = new Map();
  let errors = [];
  for (let attempt=1; attempt<=maxAttempts; attempt++) {
    const pending = coverage.filter(item=>!locked.has(tickerOf(item)));
    const pendingSet = new Set(pending.map(tickerOf));
    const result = await verify(pending,date);
    const seen = new Set();
    for (const quote of result.quotes) {
      const ticker=tickerOf(quote);
      if (!pendingSet.has(ticker) || seen.has(ticker) || quote.priceDate !== date) throw new Error("Invalid retry quote "+ticker);
      seen.add(ticker);
      locked.set(ticker,quote);
    }
    errors=result.errors;
    for (const error of errors) {
      const ticker=tickerOf(error);
      if (!pendingSet.has(ticker) || seen.has(ticker)) throw new Error("Invalid retry error "+ticker);
      seen.add(ticker);
    }
    if (seen.size!==pending.length) throw new Error("Incomplete retry result");
    onAttempt({attempt,requested:pending.length,verified:locked.size,total:coverage.length});
    if (locked.size===coverage.length || attempt===maxAttempts) break;
    await wait();
  }
  return {quotes:coverage.filter(item=>locked.has(tickerOf(item))).map(item=>locked.get(tickerOf(item))),errors};
}

const immutableProjection = (input) => {
  const clone = structuredClone(input);
  delete clone.meta.updated;
  delete clone.meta.release;
  delete clone.meta.note;
  for (const item of clone.coverage || []) {
    for (const key of ["close", "changePct", "volume", "priceDate", "priceSource", "priceSourceSecondary"]) delete item[key];
  }
  return JSON.stringify(clone);
};

const isHttpsUrl = (value) => {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
};

export const isCoverageCurrent = (coverage, date) => Array.isArray(coverage)
  && validIsoDate(date) && coverage.length > 0
  && coverage.every((item) => item?.priceDate === date
    && finite(item.close) > 0
    && item.changePct != null
    && finite(item.changePct) !== null
    && item.volume != null
    && validVolume(finite(item.volume))
    && isHttpsUrl(item.priceSource)
    && isHttpsUrl(item.priceSourceSecondary));

const writeOutput = async (key, value) => {
  if (!process.env.GITHUB_OUTPUT) return;
  await fs.appendFile(process.env.GITHUB_OUTPUT, `${key}=${String(value)}\n`, "utf8");
};

const writeStatus = async (statusFile, payload) => {
  if (!statusFile) return;
  await fs.writeFile(path.resolve(root, statusFile), `${JSON.stringify(payload, null, 2)}\n`, "utf8");
};

const run = async () => {
  const targetDate = argValue("--date", isoDateInVietnam());
  const statusFile = argValue("--status-file", null);
  const maxAttempts = Number(argValue("--max-attempts", "3"));
  const waitMs = Number(argValue("--wait-ms", "30000"));
  if (!validIsoDate(targetDate)) throw new Error(`Ngày mục tiêu không hợp lệ: ${targetDate}`);

  const before = await loadResearch();
  if (!before || !Array.isArray(before.coverage) || !before.coverage.length) throw new Error("Coverage trống hoặc không đọc được.");
  const tickers = before.coverage.map((item) => String(item.ticker || "").toUpperCase());
  if (new Set(tickers).size !== tickers.length || tickers.some((ticker) => !/^[A-Z0-9]{2,8}$/.test(ticker))) {
    throw new Error("Coverage có ticker trùng hoặc sai định dạng.");
  }
  if (targetDate < before.meta.updated) throw new Error(`Không cho phép cập nhật lùi ngày ${targetDate} < ${before.meta.updated}.`);
  // Refresh an already-locked date only when explicitly requested by verified EOD workflow.
  // This prevents an early successful ATC snapshot from permanently blocking late vendor corrections.
  const recheckCurrent = process.argv.includes("--recheck-current");
  if (!recheckCurrent && targetDate === before.meta.updated && isCoverageCurrent(before.coverage, targetDate)) {
    const payload = { status: "already-current", date: targetDate, coverageCount: tickers.length };
    await writeStatus(statusFile, payload);
    await writeOutput("status", payload.status);
    await writeOutput("date", targetDate);
    console.log(JSON.stringify(payload));
    return;
  }

  const verified = await verifyWithRetries(before.coverage, targetDate, {
    verify: verifyDate, maxAttempts, wait: () => sleep(waitMs),
    onAttempt: ({attempt,requested,verified,total}) => console.log(`EOD verification attempt ${attempt}/${maxAttempts}: ${verified}/${total}; requested ${requested}`)
  });
  if (verified.quotes.length !== tickers.length || verified.errors.length) {
    const onlyMissingRows = verified.quotes.length === 0 && verified.errors.length === tickers.length
      && verified.errors.every((entry) => /missing row/i.test(entry.error));
    if (onlyMissingRows) {
      const payload = { status: "not-ready", date: targetDate, coverageCount: tickers.length, errors: verified.errors };
      await writeStatus(statusFile, payload);
      await writeOutput("status", payload.status);
      await writeOutput("date", targetDate);
      console.log(JSON.stringify(payload));
      return;
    }
    throw new Error(`EOD ${targetDate} không vượt Data Gate: verified=${verified.quotes.length}/${tickers.length}; ${JSON.stringify(verified.errors)}`);
  }

  const quoteMap = new Map(verified.quotes.map((quote) => [quote.ticker, quote]));
  if (quoteMap.size !== tickers.length || tickers.some((ticker) => !quoteMap.has(ticker))) throw new Error("Tập quote không khớp coverage.");

  const after = structuredClone(before);
  const volumeMismatches = [];
  const closeOverrides = [];
  const kbsFallbacks = [];
  const reviewedStockbiz = [];
  const zeroVolumeConfirmed = [];
  for (const item of after.coverage) {
    const quote = quoteMap.get(String(item.ticker).toUpperCase());
    item.close = quote.close;
    item.changePct = quote.changePct;
    item.volume = quote.volume;
    item.priceDate = quote.priceDate;
    item.priceSource = quote.priceSource;
    item.priceSourceSecondary = quote.priceSourceSecondary;
    if (quote.secondaryVolume !== quote.volume) {
      volumeMismatches.push({
        ticker: quote.ticker,
        vndirect: quote.volume,
        secondary: quote.secondaryVolume,
        provider: quote.secondaryProvider,
        diff: quote.volume - quote.secondaryVolume
      });
    }
    if (quote.closeVerificationMode === "third-source-override") {
      closeOverrides.push({
        ticker: quote.ticker,
        vndirect: quote.close,
        cafef: quote.cafeFClose,
        source: quote.priceSourceSecondary,
        reason: quote.closeVerificationReason
      });
    }
    if (quote.closeVerificationMode === "zero-volume-independent") {
      zeroVolumeConfirmed.push({ ticker: quote.ticker, close: quote.close, volume: quote.volume, source: quote.priceSourceSecondary });
    }
    if (quote.closeVerificationMode === "reviewed-stockbiz") {
      reviewedStockbiz.push({ticker:quote.ticker,close:quote.close,source:quote.priceSourceSecondary,reason:quote.closeVerificationReason});
    }
    if (quote.closeVerificationMode === "kbs-fallback") {
      kbsFallbacks.push({
        ticker: quote.ticker,
        close: quote.close,
        source: quote.priceSourceSecondary,
        reason: quote.closeVerificationReason
      });
    }
  }

  after.meta.updated = targetDate;
  after.meta.release = targetDate;
  const matchedVolumes = tickers.length - volumeMismatches.length;
  const directCloseMatches = tickers.length - closeOverrides.length - kbsFallbacks.length - zeroVolumeConfirmed.length - reviewedStockbiz.length;
  const mismatchText = volumeMismatches.length
    ? volumeMismatches.map((entry) => entry.ticker + ": VNDIRECT " + entry.vndirect.toLocaleString("vi-VN") + " vs " + entry.provider + " " + entry.secondary.toLocaleString("vi-VN") + " (chênh " + Math.abs(entry.diff).toLocaleString("vi-VN") + ")").join("; ")
    : "không có chênh lệch";
  const overrideText = closeOverrides.length
    ? closeOverrides.map((entry) => entry.ticker + ": CafeF " + entry.cafef.toLocaleString("vi-VN") + " khác VNDIRECT " + entry.vndirect.toLocaleString("vi-VN") + "; nguồn thứ ba xác nhận VNDIRECT (" + entry.source + ")").join("; ")
    : "không có ngoại lệ";
  const fallbackText = kbsFallbacks.length
    ? kbsFallbacks.length + "/" + tickers.length + " mã dùng KBS date-specific vì CafeF chưa có dòng EOD đúng ngày; từng dòng KBS có OHLC hợp lệ và giá đóng cửa trùng VNDIRECT"
    : "không dùng fallback KBS";
  const noTradeText = zeroVolumeConfirmed.length
    ? zeroVolumeConfirmed.length + " mã không có khớp lệnh, được Cophieu68 date-specific xác nhận giá không đổi và khối lượng 0 (" + zeroVolumeConfirmed.map(x => x.ticker).join(", ") + ")"
    : "không phát sinh ngoại lệ ngày không có giao dịch";
  after.meta.note = "Giá đóng cửa, biến động và khối lượng khớp lệnh của " + tickers.length + "/" + tickers.length + " mã được khóa tại phiên " + targetDate.split("-").reverse().join("/") + ". VNDIRECT Finfo là nguồn chính và từng dòng được kiểm tra tính hợp lệ OHLC/nmVolume/pctChange. Giá đóng cửa khớp trực tiếp CafeF " + directCloseMatches + "/" + tickers.length + " mã; " + fallbackText + ". Stockbiz đã rà soát đúng phiên: " + reviewedStockbiz.map(x=>x.ticker+" "+x.close+" ("+x.source+")").join("; ") + ". " + noTradeText + ". " + closeOverrides.length + "/" + tickers.length + " ngoại lệ CafeF được nguồn thứ ba độc lập xác nhận trùng VNDIRECT: " + overrideText + ". Khối lượng khớp trực tiếp VNDIRECT-nguồn đối chiếu " + matchedVolumes + "/" + tickers.length + " mã; " + mismatchText + ". Website dùng nmVolume và pctChange từ VNDIRECT theo quy ước nguồn chính; fallback KBS chỉ được phép khi CafeF thiếu đúng dòng ngày mục tiêu, không được dùng để che sai khác giá. Vùng mua, fair value, target, stop, recommendation và điều kiện hành động giữ nguyên theo hồ sơ đang công bố.";

  if (immutableProjection(before) !== immutableProjection(after)) {
    throw new Error("Phát hiện thay đổi ngoài whitelist market fields/meta; hủy cập nhật.");
  }

  await fs.writeFile(DATA_PATH, `window.RESEARCH_DATA = ${JSON.stringify(after, null, 2)};\n`, "utf8");
  const payload = {
    status: "verified",
    date: targetDate,
    coverageCount: tickers.length,
    verifiedCount: verified.quotes.length,
    closeDirectMatched: directCloseMatches,
    kbsFallbackCount: kbsFallbacks.length,
    kbsFallbacks,
    reviewedStockbiz,
    zeroVolumeConfirmed,
    closeOverrides,
    volumeMatched: matchedVolumes,
    volumeMismatches
  };
  await writeStatus(statusFile, payload);
  await writeOutput("status", payload.status);
  await writeOutput("date", targetDate);
  await writeOutput("coverage_count", tickers.length);
  console.log(JSON.stringify(payload, null, 2));
};

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  run().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
