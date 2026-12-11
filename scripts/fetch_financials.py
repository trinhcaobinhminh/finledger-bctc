#!/usr/bin/env python3
"""
FinLedger BCTC — Daily Financial Data Pipeline (VN HOSE + US SEC EDGAR).

Pure Python 3 stdlib only. Fetches:
  - 18 Vietnamese HOSE leaders via Simplize Summary API + VNDirect Finfo v4 API
  - 8 US Megacaps via Official SEC EDGAR XBRL CompanyFacts + Yahoo Finance Chart API

Outputs atomically to:
  - public/data/reports.json  (CompanyReport[])
  - public/data/meta.json     (DataMeta)
"""

from __future__ import annotations

import datetime as dt
import html
import json
import math
import os
import re
import sys
import tempfile
import time
import urllib.error
import urllib.request
from pathlib import Path
from typing import Any, Optional

ROOT_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT_DIR / "public" / "data"
REPORTS_PATH = DATA_DIR / "reports.json"
META_PATH = DATA_DIR / "meta.json"
APP_VERSION = "1.0.0"

SEC_HEADERS = {
    "User-Agent": "FinLedgerApp/1.0 (contact@finledger.vn)",
    "Accept-Encoding": "gzip, deflate",
}
WEB_HEADERS = {
    "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
    "Accept": "application/json, text/plain, */*",
}

SECTOR_NAMES_VI: dict[str, str] = {
    "banking": "Ngân hàng & Tổ chức tín dụng",
    "manufacturing": "Sản xuất & Vật liệu cơ bản",
    "consumer_retail": "Tiêu dùng & Bán lẻ",
    "technology": "Công nghệ, Phần mềm & Bán dẫn",
    "real_estate": "Bất động sản dân cư & Khu công nghiệp",
    "securities": "Chứng khoán & Ngân hàng đầu tư",
    "energy_utilities": "Năng lượng, Điện & Hạ tầng Tiện ích",
    "logistics_insurance": "Logistics, Cảng biển & Bảo hiểm",
}

VN_COMPANIES: list[tuple[str, str]] = [
    ("FPT", "technology"),
    ("VCB", "banking"),
    ("TCB", "banking"),
    ("MBB", "banking"),
    ("ACB", "banking"),
    ("HPG", "manufacturing"),
    ("DGC", "manufacturing"),
    ("VNM", "consumer_retail"),
    ("MSN", "consumer_retail"),
    ("MWG", "consumer_retail"),
    ("PNJ", "consumer_retail"),
    ("VHM", "real_estate"),
    ("NLG", "real_estate"),
    ("SSI", "securities"),
    ("VCI", "securities"),
    ("GAS", "energy_utilities"),
    ("REE", "energy_utilities"),
    ("GMD", "logistics_insurance"),
]

US_COMPANIES: list[dict[str, str]] = [
    {
        "ticker": "AAPL",
        "cik": "0000320193",
        "sector": "technology",
        "exchange": "NASDAQ",
        "nameVi": "Apple Inc. (Hệ sinh thái Thiết bị & Dịch vụ)",
        "nameEn": "Apple Inc.",
        "industryDetailVi": "Phần cứng tiêu dùng, Hệ điều hành & Dịch vụ số",
        "summaryVi": (
            "Tập đoàn công nghệ tiêu dùng giá trị hàng đầu thế giới với hệ sinh thái iPhone, Mac, iPad "
            "và mảng Dịch vụ (App Store, iCloud, Apple Pay) mang lại biên lợi nhuận gộp rất cao và dòng tiền tự do dồi dào."
        ),
    },
    {
        "ticker": "MSFT",
        "cik": "0000789019",
        "sector": "technology",
        "exchange": "NASDAQ",
        "nameVi": "Microsoft Corporation (Phần mềm & Đám mây Azure)",
        "nameEn": "Microsoft Corporation",
        "industryDetailVi": "Phần mềm doanh nghiệp, Điện toán đám mây & AI",
        "summaryVi": (
            "Nhà cung cấp hạ tầng đám mây Azure, bộ phần mềm văn phòng Microsoft 365 và hệ điều hành Windows toàn cầu, "
            "nổi bật với doanh thu định kỳ (Recurring Revenue) ổn định và biên lợi nhuận hoạt động vượt 45%."
        ),
    },
    {
        "ticker": "NVDA",
        "cik": "0001045810",
        "sector": "technology",
        "exchange": "NASDAQ",
        "nameVi": "NVIDIA Corporation (Chip AI & Trung tâm Dữ liệu)",
        "nameEn": "NVIDIA Corporation",
        "industryDetailVi": "Bán dẫn thiết kế (Fabless), GPU & Hạ tầng AI",
        "summaryVi": (
            "Công ty dẫn đầu toàn cầu về bộ xử lý đồ họa (GPU) và nền tảng tính toán tăng tốc AI cho trung tâm dữ liệu "
            "với mô hình không sở hữu nhà máy đúc (fabless) giúp đạt biên gộp trên 70%."
        ),
    },
    {
        "ticker": "GOOGL",
        "cik": "0001652044",
        "sector": "technology",
        "exchange": "NASDAQ",
        "nameVi": "Alphabet Inc. (Google Search, YouTube & Cloud)",
        "nameEn": "Alphabet Inc.",
        "industryDetailVi": "Quảng cáo số, Tìm kiếm, Video & Điện toán đám mây",
        "summaryVi": (
            "Công ty mẹ của Google Search, YouTube, Android và Google Cloud; sở hữu vị thế thống lĩnh tìm kiếm trực tuyến "
            "cùng bảng cân đối dồi dào tiền mặt tài trợ mạnh cho hạ tầng AI."
        ),
    },
    {
        "ticker": "AMZN",
        "cik": "0001018724",
        "sector": "consumer_retail",
        "exchange": "NASDAQ",
        "nameVi": "Amazon.com, Inc. (Thương mại điện tử & AWS)",
        "nameEn": "Amazon.com, Inc.",
        "industryDetailVi": "Bán lẻ trực tuyến, Logistics & Điện toán đám mây AWS",
        "summaryVi": (
            "Đế chế thương mại điện tử và hạ tầng giao nhận lớn nhất phương Tây kết hợp cùng động cơ lợi nhuận cốt lõi "
            "từ điện toán đám mây AWS và quảng cáo số."
        ),
    },
    {
        "ticker": "META",
        "cik": "0001326801",
        "sector": "technology",
        "exchange": "NASDAQ",
        "nameVi": "Meta Platforms, Inc. (Facebook, Instagram & WhatsApp)",
        "nameEn": "Meta Platforms, Inc.",
        "industryDetailVi": "Mạng xã hội & Quảng cáo kỹ thuật số",
        "summaryVi": (
            "Tập đoàn vận hành hệ sinh thái mạng xã hội lớn nhất hành tinh (Facebook, Instagram, WhatsApp) với hơn 3 tỷ "
            "người dùng hoạt động hàng ngày, biên lợi nhuận gộp xấp xỉ 80% và đầu tư mạnh vào AI quảng cáo."
        ),
    },
    {
        "ticker": "JPM",
        "cik": "0000019617",
        "sector": "banking",
        "exchange": "NYSE",
        "nameVi": "JPMorgan Chase & Co. (Ngân hàng lớn nhất Hoa Kỳ)",
        "nameEn": "JPMorgan Chase & Co.",
        "industryDetailVi": "Ngân hàng bán lẻ, Ngân hàng đầu tư & Quản lý tài sản",
        "summaryVi": (
            "Định chế tài chính hàng đầu Hoa Kỳ với tổng tài sản trên 5.000 tỷ USD, cân bằng giữa thu nhập lãi thuần (NII) "
            "từ tiền gửi chi phí thấp và phí ngân hàng đầu tư, quản lý tài sản."
        ),
    },
    {
        "ticker": "BRK-B",
        "cik": "0001067983",
        "sector": "logistics_insurance",
        "exchange": "NYSE",
        "nameVi": "Berkshire Hathaway Inc. (Bảo hiểm, Hạ tầng & Đầu tư)",
        "nameEn": "Berkshire Hathaway Inc.",
        "industryDetailVi": "Bảo hiểm/Tái bảo hiểm, Đường sắt, Năng lượng & Đầu tư",
        "summaryVi": (
            "Tập đoàn đa ngành do Warren Buffett xây dựng, sử dụng nguồn tiền nổi (Float) từ mảng bảo hiểm (GEICO, tái bảo hiểm) "
            "cùng dòng tiền từ đường sắt BNSF và năng lượng BHE để đầu tư dài hạn."
        ),
    },
]


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

def clean_num(val: Any, decimals: Optional[int] = None) -> Optional[float]:
    if val is None or isinstance(val, bool):
        return None
    try:
        num = float(val)
    except (TypeError, ValueError):
        return None
    if not math.isfinite(num):
        return None
    if decimals is not None:
        num = round(num, decimals)
        if num == -0.0:
            num = 0.0
    return num


def scale_bil(val: Any) -> Optional[float]:
    n = clean_num(val)
    if n is None:
        return None
    return clean_num(n / 1e9, 1)


def scale_mil(val: Any) -> Optional[float]:
    n = clean_num(val)
    if n is None:
        return None
    return clean_num(n / 1e6, 1)


def safe_div(a: Optional[float], b: Optional[float], mult: float = 1.0, decimals: int = 2) -> Optional[float]:
    if a is None or b is None or b == 0:
        return None
    return clean_num((a / b) * mult, decimals)


def sum_last_n(vals: list[Optional[float]], n: int = 4) -> Optional[float]:
    if len(vals) < n:
        return None
    chunk = vals[-n:]
    if any(v is None for v in chunk):
        return None
    return clean_num(sum(v for v in chunk if v is not None), 2)


def yoy_pct(vals: list[Optional[float]]) -> Optional[float]:
    """Compare latest quarter [-1] vs same quarter prior year [-5] in a 6-quarter array."""
    if len(vals) < 5:
        return None
    curr = vals[-1]
    prev = vals[-5]
    if curr is None or prev is None or abs(prev) < 0.01:
        return None
    if prev < 0 and curr > 0:
        # Turnaround from loss to profit: YoY % is distorted, return None or cap cleanly
        return None
    if prev < 0 and curr < 0:
        return None
    return clean_num(((curr - prev) / abs(prev)) * 100.0, 1)


def fiscal_date_to_period(date_str: str) -> str:
    """
    Map a quarter end date (even 52-week Saturday or late-month fiscal calendars like AAPL/NVDA)
    to its calendar quarter label 'Q{1..4}/{YYYY}' by looking at the midpoint (end - 45 days).
    """
    d = dt.datetime.strptime(date_str, "%Y-%m-%d").date()
    mid = d - dt.timedelta(days=45)
    q = (mid.month - 1) // 3 + 1
    return f"Q{q}/{mid.year}"


def strip_html(raw: str) -> str:
    if not raw:
        return ""
    txt = html.unescape(raw)
    txt = re.sub(r"<[^>]+>", " ", txt)
    txt = re.sub(r"\s+", " ", txt).strip()
    return txt


def summarize_vi(text: str, max_chars: int = 280) -> str:
    clean = strip_html(text)
    if not clean:
        return ""
    if len(clean) <= max_chars:
        return clean
    cut = clean[:max_chars]
    last_dot = cut.rfind(".")
    if last_dot > 100:
        return cut[: last_dot + 1]
    return cut.rsplit(" ", 1)[0].rstrip(",;") + "..."


def _decode_response(resp: Any) -> str:
    raw_bytes = resp.read()
    enc = (resp.headers.get("Content-Encoding") or "").lower()
    if "gzip" in enc:
        import gzip
        raw_bytes = gzip.decompress(raw_bytes)
    elif "deflate" in enc:
        import zlib
        raw_bytes = zlib.decompress(raw_bytes)
    return raw_bytes.decode("utf-8", errors="ignore")


def fetch_json(url: str, headers: dict[str, str], retries: int = 3, timeout: int = 12) -> Any:
    last_err: Optional[Exception] = None
    for attempt in range(retries):
        try:
            req = urllib.request.Request(url, headers=headers)
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                return json.loads(_decode_response(resp))
        except Exception as exc:
            last_err = exc
            if attempt < retries - 1:
                time.sleep(0.5 * (attempt + 1))
    raise RuntimeError(f"GET {url} failed after {retries} attempts: {last_err}")


def fetch_text(url: str, headers: dict[str, str], timeout: int = 12) -> str:
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return _decode_response(resp)


def format_vn_num(val: Optional[float], decimals: int = 1) -> str:
    if val is None:
        return "—"
    if abs(val) >= 100:
        return f"{val:,.0f}".replace(",", ".")
    s = f"{val:,.{decimals}f}"
    # Vietnamese decimal separator style: 1.234,5
    return s.replace(",", "_").replace(".", ",").replace("_", ".")


def build_takeaways(
    ticker: str,
    sector: str,
    currency: str,
    unit: str,
    latest_period: str,
    ratios: dict[str, Any],
    rev_vals: list[Optional[float]],
    ni_vals: list[Optional[float]],
    cfo_vals: list[Optional[float]],
    extra_ctx: dict[str, Optional[float]],
) -> list[dict[str, str]]:
    items: list[dict[str, str]] = []
    rev_yoy = ratios.get("revenueYoY")
    ni_yoy = ratios.get("netIncomeYoY")
    roe = ratios.get("roe")
    pe = ratios.get("pe")
    pb = ratios.get("pb")
    gross_m = ratios.get("grossMargin")
    net_m = ratios.get("netMargin")
    de = ratios.get("debtToEquity")
    cfo_ni = ratios.get("cfoToNetIncome")

    # 1. Growth & Scale takeaway
    rev_latest = rev_vals[-1] if rev_vals else None
    ni_latest = ni_vals[-1] if ni_vals else None
    rev_label = "Tổng thu nhập hoạt động (TOI)" if sector == "banking" else (
        "Doanh thu hoạt động" if sector == "securities" else "Doanh thu thuần"
    )
    if rev_latest is not None and ni_latest is not None:
        if rev_yoy is not None and ni_yoy is not None:
            if rev_yoy >= 10 and ni_yoy >= 10:
                status = "good"
                title = f"Tăng trưởng tích cực trong {latest_period}"
            elif ni_yoy < -10 or rev_yoy < -10:
                status = "warn"
                title = f"Lợi nhuận/Doanh thu suy giảm trong {latest_period}"
            else:
                status = "neutral"
                title = f"Kết quả kinh doanh ổn định ({latest_period})"
            items.append({
                "status": status,
                "title": title,
                "detail": (
                    f"{rev_label} đạt {format_vn_num(rev_latest)} {unit} "
                    f"({rev_yoy:+.1f}% YoY) và LNST đạt {format_vn_num(ni_latest)} {unit} "
                    f"({ni_yoy:+.1f}% YoY so với cùng kỳ năm trước)."
                ),
            })
        else:
            items.append({
                "status": "good" if ni_latest > 0 else "warn",
                "title": f"Quy mô kinh doanh {latest_period}",
                "detail": (
                    f"{rev_label} đạt {format_vn_num(rev_latest)} {unit}; "
                    f"lợi nhuận sau thuế đạt {format_vn_num(ni_latest)} {unit}."
                ),
            })

    # 2. Sector-specific quality / margin takeaway
    if sector == "banking":
        cir = extra_ctx.get("cir")
        ldr = extra_ctx.get("ldr")
        prov_toi = extra_ctx.get("prov_toi")
        if cir is not None and ldr is not None:
            cir_status = "good" if cir < 38 else ("warn" if cir > 48 else "neutral")
            prov_note = f", chi phí dự phòng/TOI ở mức {prov_toi:.1f}%" if prov_toi is not None else ""
            items.append({
                "status": cir_status,
                "title": f"Hiệu quả vận hành CIR {cir:.1f}% & LDR {ldr:.1f}%",
                "detail": (
                    f"Chi phí hoạt động chiếm {cir:.1f}% tổng thu nhập (CIR càng thấp càng tinh gọn), "
                    f"tỷ lệ cho vay/tiền gửi (LDR) đạt {ldr:.1f}%{prov_note}."
                ),
            })
    elif sector == "securities":
        margin_eq = extra_ctx.get("margin_eq")
        fvtpl_assets = extra_ctx.get("fvtpl_assets")
        if margin_eq is not None:
            st = "good" if margin_eq <= 150 else ("warn" if margin_eq > 180 else "neutral")
            fvtpl_txt = f" Danh mục tự doanh FVTPL chiếm {fvtpl_assets:.1f}% tổng tài sản." if fvtpl_assets is not None else ""
            items.append({
                "status": st,
                "title": f"Dư nợ Margin / VCSH đạt {margin_eq:.1f}%",
                "detail": (
                    f"Trần cho vay ký quỹ tại Việt Nam là 200% VCSH; tỷ lệ {margin_eq:.1f}% cho thấy "
                    f"{'còn dư địa mở rộng cho vay' if margin_eq <= 155 else 'đang tiệm cận ngưỡng trần vốn'}.{fvtpl_txt}"
                ),
            })
    else:
        if gross_m is not None and net_m is not None:
            m_status = "good" if net_m >= 12 else ("warn" if net_m < 3 else "neutral")
            items.append({
                "status": m_status,
                "title": f"Biên gộp {gross_m:.1f}% · Biên ròng {net_m:.1f}%",
                "detail": (
                    f"Mỗi 100 đồng doanh thu giữ lại được {gross_m:.1f} đồng lãi gộp và "
                    f"{net_m:.1f} đồng lợi nhuận sau thuế trong kỳ {latest_period}."
                ),
            })

    # 3. Cash flow quality or Balance Sheet safety
    if sector != "banking" and cfo_ni is not None:
        cfo_st = "good" if cfo_ni >= 0.9 else ("warn" if cfo_ni < 0.4 else "neutral")
        items.append({
            "status": cfo_st,
            "title": f"Chất lượng dòng tiền CFO/LNST = {cfo_ni:.2f}x",
            "detail": (
                f"Tổng dòng tiền kinh doanh 4 quý gần nhất bằng {cfo_ni:.2f} lần lợi nhuận sau thuế — "
                + (
                    "cho thấy lợi nhuận thu được tiền mặt thực chất."
                    if cfo_ni >= 0.9
                    else "cần theo dõi thêm vốn lưu động (phải thu/hàng tồn kho) đang giữ tiền."
                )
            ),
        })
    elif de is not None:
        de_st = "good" if de <= 0.7 else ("warn" if de > 1.3 else "neutral")
        net_cash = extra_ctx.get("net_cash")
        nc_txt = (
            f" Tiền mặt ròng đang ở mức {format_vn_num(net_cash)} {unit}."
            if net_cash is not None
            else ""
        )
        items.append({
            "status": de_st,
            "title": f"Đòn bẩy nợ vay / VCSH ở mức {de:.2f}x",
            "detail": (
                f"Tỷ lệ tổng nợ vay chịu lãi trên vốn chủ sở hữu là {de:.2f}x.{nc_txt}"
            ),
        })

    # 4. Capital efficiency (ROE) & Valuation snapshot
    if roe is not None:
        roe_st = "good" if roe >= 16 else ("warn" if roe < 8 else "neutral")
        val_parts = []
        if pe is not None and pe > 0:
            val_parts.append(f"P/E {pe:.1f}x")
        if pb is not None and pb > 0:
            val_parts.append(f"P/B {pb:.2f}x")
        val_txt = " và định giá hiện tại (" + ", ".join(val_parts) + ")" if val_parts else ""
        items.append({
            "status": roe_st,
            "title": f"Hiệu quả sinh lời ROE đạt {roe:.1f}%",
            "detail": (
                f"Hiệu suất sinh lời trên vốn chủ sở hữu (ROE 4 quý) đạt {roe:.1f}%{val_txt}; "
                + (
                    "mức sinh lời hấp dẫn vượt chi phí vốn."
                    if roe >= 16
                    else "cần theo dõi cải thiện biên lợi nhuận và vòng quay tài sản."
                )
            ),
        })

    return items[:4]


# ---------------------------------------------------------------------------
# Vietnamese Companies (Simplize + VNDirect Finfo)
# ---------------------------------------------------------------------------

# Official line-item definitions & beginner hints for VN Standard, Banking, Securities
VN_STANDARD_IS = [
    ("revenue", 21001, "Doanh thu thuần", "Net Revenue", True,
     "Tổng tiền thu về từ bán hàng/dịch vụ sau khi trừ chiết khấu, hàng trả lại."),
    ("cogs", 22100, "Giá vốn hàng bán", "Cost of Goods Sold", False,
     "Chi phí trực tiếp tạo ra sản phẩm/dịch vụ (nguyên vật liệu, nhân công trực tiếp, khấu hao nhà máy)."),
    ("grossProfit", 23100, "Lợi nhuận gộp", "Gross Profit", True,
     "Doanh thu thuần trừ Giá vốn hàng bán — phản ánh sức mạnh sản phẩm cốt lõi."),
    ("financialIncome", 21500, "Doanh thu hoạt động tài chính", "Financial Income", False,
     "Lãi tiền gửi ngân hàng, cổ tức nhận được hoặc lãi chênh lệch tỷ giá."),
    ("interestExpense", 22510, "Chi phí lãi vay", "Interest Expense", False,
     "Tiền lãi phải trả cho ngân hàng và trái chủ trong kỳ."),
    ("sellingExpense", 22110, "Chi phí bán hàng", "Selling Expenses", False,
     "Chi phí marketing, vận chuyển, lương nhân viên bán hàng và thuê mặt bằng."),
    ("adminExpense", 22200, "Chi phí quản lý doanh nghiệp", "G&A Expenses", False,
     "Chi phí bộ máy điều hành, văn phòng, kiểm toán và nhân sự quản lý."),
    ("operatingIncome", 23110, "Lợi nhuận thuần từ HĐKD", "Operating Profit", True,
     "Lợi nhuận tạo ra từ hoạt động kinh doanh chính trước thu nhập/chi phí khác và thuế."),
    ("pretaxProfit", 23800, "Lợi nhuận trước thuế", "Pretax Profit", False,
     "Tổng lợi nhuận kế toán làm căn cứ tính thuế thu nhập doanh nghiệp."),
    ("netIncome", 23003, "Lợi nhuận sau thuế", "Net Profit After Tax", True,
     "Phần lợi nhuận còn lại sau khi nộp thuế TNDN."),
    ("netIncomeParent", 23000, "LNST của cổ đông công ty mẹ", "Parent Net Profit", False,
     "Phần lợi nhuận thực sự thuộc về cổ đông công ty niêm yết sau khi trừ lợi ích cổ đông thiểu số."),
]

VN_STANDARD_BS = [
    ("totalAssets", 12700, "Tổng cộng tài sản", "Total Assets", True,
     "Toàn bộ nguồn lực kinh tế doanh nghiệp đang nắm giữ tại thời điểm chốt sổ."),
    ("currentAssets", 11000, "Tài sản ngắn hạn", "Current Assets", False,
     "Tài sản có thể chuyển thành tiền mặt hoặc sử dụng hết trong vòng 12 tháng."),
    ("cashAndEquivalents", 11100, "Tiền & tương đương tiền", "Cash & Equivalents", False,
     "Tiền mặt, tiền gửi không kỳ hạn và tiền gửi ngắn hạn dưới 3 tháng."),
    ("shortTermInvestments", 11200, "Đầu tư tài chính ngắn hạn", "Short-term Investments", False,
     "Chủ yếu là tiền gửi tiết kiệm kỳ hạn 3–12 tháng tại ngân hàng (lớp đệm tiền mặt an toàn)."),
    ("receivables", 11300, "Các khoản phải thu ngắn hạn", "Short-term Receivables", False,
     "Tiền khách hàng còn nợ hoặc ứng trước cho nhà cung cấp; tăng quá nhanh dễ thành nợ xấu."),
    ("inventory", 11400, "Hàng tồn kho", "Inventories", False,
     "Nguyên vật liệu, thành phẩm hoặc dự án BĐS đang xây dựng chờ bán/bàn giao."),
    ("nonCurrentAssets", 12000, "Tài sản dài hạn", "Non-current Assets", False,
     "Nhà máy, máy móc, đất đai, đầu tư dài hạn phục vụ hoạt động nhiều năm."),
    ("fixedAssets", 12200, "Tài sản cố định", "Fixed Assets", False,
     "Giá trị còn lại của nhà xưởng, máy móc, thiết bị, hạ tầng công nghệ sau khấu hao."),
    ("totalLiabilities", 13000, "Nợ phải trả", "Total Liabilities", True,
     "Tổng nghĩa vụ tài chính doanh nghiệp phải thanh toán cho chủ nợ, nhà cung cấp và Nhà nước."),
    ("currentLiabilities", 13100, "Nợ ngắn hạn", "Current Liabilities", False,
     "Các khoản nợ và phải trả đến hạn thanh toán trong vòng 12 tháng tới."),
    ("shortTermDebt", 13110, "Vay & nợ thuê tài chính ngắn hạn", "Short-term Debt", False,
     "Nợ vay ngân hàng và trái phiếu đến hạn trả trong 1 năm — áp lực thanh khoản trực tiếp."),
    ("longTermDebt", 13340, "Vay & nợ thuê tài chính dài hạn", "Long-term Debt", False,
     "Các khoản vay dài hạn và trái phiếu đáo hạn trên 1 năm để tài trợ dự án, nhà máy."),
    ("equity", 14000, "Vốn chủ sở hữu", "Shareholders' Equity", True,
     "Tài sản ròng thuộc về cổ đông (= Tổng Tài sản − Tổng Nợ phải trả)."),
]

VN_STANDARD_CF = [
    ("cfo", 32000, "Lưu chuyển tiền thuần từ HĐKD (CFO)", "Operating Cash Flow", True,
     "Tiền mặt thực tế thu vào/chi ra từ hoạt động kinh doanh lõi — thước đo chất lượng lợi nhuận."),
    ("depreciation", 22230, "Khấu hao TSCĐ", "Depreciation & Amortization", False,
     "Chi phí phi tiền mặt được cộng lại khi tính CFO; dùng để tính EBITDA = EBIT + Khấu hao."),
    ("capex", 32100, "Chi mua sắm TSCĐ (CapEx)", "Capital Expenditures", False,
     "Tiền chi đầu tư xây dựng nhà máy, mua sắm máy móc, hạ tầng mới (thường ghi số âm)."),
    ("cfi", 33000, "Lưu chuyển tiền thuần từ HĐ đầu tư (CFI)", "Investing Cash Flow", False,
     "Tiền chi mua tài sản dài hạn, gửi/rút tiền gửi có kỳ hạn hoặc đầu tư góp vốn."),
    ("cff", 34000, "Lưu chuyển tiền thuần từ HĐ tài chính (CFF)", "Financing Cash Flow", False,
     "Tiền vay mới, trả nợ gốc, phát hành cổ phiếu hoặc trả cổ tức tiền mặt cho cổ đông."),
    ("netCashChange", 35000, "Lưu chuyển tiền thuần trong kỳ", "Net Change in Cash", False,
     "Tổng hợp CFO + CFI + CFF làm tăng hoặc giảm lượng tiền mặt cuối kỳ."),
    ("endingCash", 37000, "Tiền & tương đương tiền cuối kỳ", "Ending Cash Balance", True,
     "Khớp trực tiếp với dòng Tiền & tương đương tiền trên Bảng Cân đối Kế toán."),
]

VN_BANK_IS = [
    ("interestIncome", 421100, "Thu nhập lãi và tương tự", "Interest Income", False,
     "Tổng tiền lãi ngân hàng thu được từ cho vay khách hàng và đầu tư trái phiếu."),
    ("interestExpense", 422100, "Chi phí lãi và tương tự", "Interest Expense", False,
     "Tiền lãi ngân hàng trả cho người gửi tiền tiết kiệm và trái chủ."),
    ("netInterestIncome", 421900, "Thu nhập lãi thuần (NII)", "Net Interest Income", True,
     "Thu nhập lãi trừ Chi phí lãi — nguồn thu cốt lõi chiếm 70–85% thu nhập ngân hàng."),
    ("netFeeIncome", 423200, "Lãi thuần từ hoạt động dịch vụ", "Net Fee & Commission", False,
     "Thu nhập ròng từ phí chuyển khoản, thẻ, thanh toán quốc tế và phân phối bảo hiểm."),
    ("toi", 421701, "Tổng thu nhập hoạt động (TOI)", "Total Operating Income", True,
     "Tương đương 'Doanh thu' của ngân hàng: gồm NII + thu nhập dịch vụ + ngoại hối + chứng khoán."),
    ("opex", 22200, "Chi phí hoạt động (OPEX)", "Operating Expenses", False,
     "Lương nhân viên, chi phí công nghệ số, thuê mặt bằng chi nhánh và vận hành."),
    ("ppop", 88888, "LN thuần trước dự phòng (PPOP)", "Pre-Provision Operating Profit", True,
     "Năng lực kiếm tiền lõi của ngân hàng trước khi trích lập dự phòng rủi ro tín dụng."),
    ("provision", 422900, "Chi phí dự phòng rủi ro tín dụng", "Credit Loss Provision", False,
     "Khoản trích lập bù đắp rủi ro nợ xấu; ảnh hưởng trực tiếp lên lợi nhuận cuối cùng."),
    ("pretaxProfit", 23800, "Lợi nhuận trước thuế", "Pretax Profit", False,
     "Chỉ tiêu lợi nhuận kế hoạch được giới phân tích ngân hàng theo dõi sát nhất."),
    ("netIncome", 23003, "Lợi nhuận sau thuế", "Net Profit After Tax", True,
     "Lợi nhuận ròng sau thuế TNDN."),
    ("netIncomeParent", 23000, "LNST cổ đông ngân hàng mẹ", "Parent Net Profit", False,
     "Phần lợi nhuận ròng thuộc về cổ đông phổ thông của ngân hàng."),
]

VN_BANK_BS = [
    ("totalAssets", 12700, "Tổng tài sản", "Total Assets", True,
     "Quy mô toàn bảng cân đối của ngân hàng (gồm dư nợ cho vay, tiền gửi TCTD và trái phiếu)."),
    ("cashAndCentralBank", 411100, "Tiền mặt, vàng bạc, đá quý", "Cash & Bullion", False,
     "Tiền mặt tại quỹ và chi nhánh ngân hàng."),
    ("sbvBalances", 411200, "Tiền gửi tại Ngân hàng Nhà nước", "Balances at Central Bank", False,
     "Dự trữ bắt buộc và thanh khoản tại NHNN."),
    ("interbankLoans", 411400, "Tiền gửi & cho vay TCTD khác", "Interbank Placements", False,
     "Thanh khoản liên ngân hàng gửi và cho các ngân hàng khác vay ngắn hạn."),
    ("customerLoansGross", 412100, "Cho vay khách hàng (Gộp)", "Gross Customer Loans", False,
     "Tổng dư nợ tín dụng cấp cho doanh nghiệp và cá nhân trước dự phòng."),
    ("loanLossReserve", 412200, "Dự phòng rủi ro cho vay KH", "Loan Loss Allowance", False,
     "Bộ đệm quỹ dự phòng đã trích lập để xử lý nợ xấu (số âm)."),
    ("customerLoansNet", 412000, "Cho vay khách hàng (Ròng)", "Net Customer Loans", True,
     "Tài sản sinh lời lớn nhất trên bảng cân đối ngân hàng."),
    ("investmentSecurities", 412300, "Chứng khoán đầu tư", "Investment Securities", False,
     "Chủ yếu là trái phiếu Chính phủ và trái phiếu doanh nghiệp/TCTD."),
    ("totalLiabilities", 13000, "Tổng nợ phải trả", "Total Liabilities", True,
     "Phần lớn là tiền gửi của khách hàng và tiền vay liên ngân hàng/giấy tờ có giá."),
    ("customerDeposits", 413300, "Tiền gửi của khách hàng", "Customer Deposits", True,
     "Nguồn vốn huy động cốt lõi từ dân cư và doanh nghiệp (gồm CASA và tiết kiệm có kỳ hạn)."),
    ("debtSecuritiesIssued", 413600, "Phát hành giấy tờ có giá", "Certificates & Bonds Issued", False,
     "Chứng chỉ tiền gửi và trái phiếu dài hạn ngân hàng phát hành để bổ sung vốn cấp 2."),
    ("equity", 14000, "Vốn chủ sở hữu", "Shareholders' Equity", True,
     "Vốn điều lệ, quỹ dự trữ và lợi nhuận giữ lại làm nền tảng hệ số an toàn vốn CAR."),
]

VN_BANK_CF = [
    ("cfoBeforeChanges", 431375, "LCTT thuần trước thay đổi TS & VLĐ", "Operating CF Before WC", False,
     "Dòng tiền lãi thu trừ lãi chi và chi phí hoạt động trước biến động tăng trưởng cho vay/huy động."),
    ("cfo", 32000, "Lưu chuyển tiền thuần từ HĐKD (CFO)", "Operating Cash Flow", True,
     "Với ngân hàng, khi tăng trưởng cho vay mạnh trong quý thì CFO thường mang dấu âm (xuất tiền cho vay)."),
    ("capex", 32100, "Chi mua sắm TSCĐ (CapEx)", "Capital Expenditures", False,
     "Đầu tư hạ tầng công nghệ lõi, chi nhánh và thiết bị ngân hàng."),
    ("cfi", 33000, "Lưu chuyển tiền thuần từ HĐ đầu tư (CFI)", "Investing Cash Flow", False,
     "Chi đầu tư hạ tầng và góp vốn liên doanh/công ty con."),
    ("cff", 34000, "Lưu chuyển tiền thuần từ HĐ tài chính (CFF)", "Financing Cash Flow", False,
     "Phát hành cổ phiếu, tăng vốn hoặc chi trả cổ tức tiền mặt."),
    ("endingCash", 37000, "Tiền & tương đương tiền cuối kỳ", "Ending Cash & Equivalents", True,
     "Tổng tiền mặt, tiền gửi NHNN và tiền gửi liên ngân hàng thanh khoản cao cuối kỳ."),
]

VN_SEC_IS = [
    ("operatingRevenue", 21001, "Doanh thu hoạt động", "Operating Revenue", True,
     "Tổng doanh thu từ tự doanh (FVTPL), lãi cho vay Margin, môi giới và tư vấn tài chính."),
    ("fvtplIncome", 700039, "Lãi từ tài sản tài chính FVTPL", "Gain from FVTPL Assets", False,
     "Lãi bán chứng khoán và chênh lệch tăng đánh giá lại danh mục tự doanh cuối quý."),
    ("marginIncome", 700044, "Lãi từ cho vay & phải thu (Margin)", "Margin Lending Income", False,
     "Nguồn thu ổn định từ lãi cho nhà đầu tư vay ký quỹ và ứng trước tiền bán."),
    ("brokerageRevenue", 621110, "Doanh thu môi giới chứng khoán", "Brokerage Revenue", False,
     "Phí giao dịch cổ phiếu/phái sinh thu từ khách hàng cá nhân và tổ chức."),
    ("operatingExpenses", 622100, "Chi phí hoạt động kinh doanh CK", "Operating Expenses", False,
     "Lỗ/đánh giá giảm danh mục FVTPL, chi phí môi giới và chi phí lưu ký."),
    ("grossProfit", 23100, "Lợi nhuận gộp hoạt động", "Gross Operating Profit", True,
     "Doanh thu hoạt động trừ Chi phí hoạt động kinh doanh chứng khoán."),
    ("interestExpense", 22509, "Chi phí lãi vay", "Interest Expense", False,
     "Chi phí trả lãi cho ngân hàng và trái chủ để lấy nguồn vốn cấp Margin."),
    ("adminExpense", 22200, "Chi phí quản lý CTCK", "G&A Expenses", False,
     "Chi phí quản trị doanh nghiệp và hệ thống công nghệ giao dịch."),
    ("operatingIncome", 23110, "Lợi nhuận từ HĐKD", "Operating Profit", True,
     "Kết quả kinh doanh cốt lõi trước thu nhập khác và thuế."),
    ("pretaxProfit", 23800, "Lợi nhuận trước thuế", "Pretax Profit", False,
     "Gồm cả phần lãi đã thực hiện và lãi/lỗ đánh giá lại chưa thực hiện (FVTPL)."),
    ("netIncome", 23003, "Lợi nhuận sau thuế", "Net Profit After Tax", True,
     "Lợi nhuận ròng sau thuế TNDN."),
    ("netIncomeParent", 23000, "LNST cổ đông công ty mẹ", "Parent Net Profit", False,
     "Lợi nhuận phân bổ cho cổ đông công ty chứng khoán."),
]

VN_SEC_BS = [
    ("totalAssets", 12700, "Tổng cộng tài sản", "Total Assets", True,
     "Quy mô tài sản gồm tự doanh FVTPL, dư nợ cho vay Margin và tiền gửi."),
    ("cashAndEquivalents", 11100, "Tiền & tương đương tiền", "Cash & Equivalents", False,
     "Tiền mặt và tiền gửi ngân hàng của chính công ty chứng khoán."),
    ("fvtplAssets", 11210, "Tài sản tài chính FVTPL (Tự doanh)", "FVTPL Financial Assets", True,
     "Danh mục tự doanh (trái phiếu, chứng chỉ tiền gửi, cổ phiếu) ghi nhận biến động giá vào KQKD."),
    ("marginLoans", 700001, "Các khoản cho vay (Dư nợ Margin)", "Margin Loans Receivable", True,
     "Dư nợ cho nhà đầu tư vay ký quỹ và ứng trước — động cơ sinh lời ổn định nhất."),
    ("htmInvestments", 412320, "Đầu tư giữ đến đáo hạn (HTM)", "Held-to-Maturity", False,
     "Tiền gửi có kỳ hạn và trái phiếu nắm giữ hưởng lãi cố định."),
    ("afsAssets", 700002, "Tài sản tài chính sẵn sàng để bán (AFS)", "Available-for-Sale Assets", False,
     "Danh mục đầu tư ghi nhận biến động giá vào Vốn chủ sở hữu tới khi chốt bán."),
    ("totalLiabilities", 13000, "Nợ phải trả", "Total Liabilities", True,
     "Tổng nợ vay ngân hàng, phát hành trái phiếu và phải trả khác."),
    ("shortTermDebt", 13110, "Vay & nợ thuê TC ngắn hạn", "Short-term Borrowings", False,
     "Nguồn vốn vay ngắn hạn tài trợ cho danh mục cho vay Margin và tự doanh."),
    ("equity", 14000, "Vốn chủ sở hữu", "Shareholders' Equity", True,
     "Quyết định trực tiếp hạn mức trần cho vay Margin tối đa (= 200% VCSH)."),
]

VN_SEC_CF = [
    ("cfo", 32000, "Lưu chuyển tiền thuần từ HĐKD (CFO)", "Operating Cash Flow", True,
     "Biến động mạnh theo việc giải ngân/thu hồi Margin và mua/bán danh mục tự doanh FVTPL trong quý."),
    ("depreciation", 22230, "Khấu hao TSCĐ", "Depreciation & Amortization", False,
     "Khấu hao hệ thống giao dịch, phần mềm và văn phòng."),
    ("capex", 610006, "Chi mua sắm TSCĐ (CapEx)", "Capital Expenditures", False,
     "Đầu tư hạ tầng công nghệ thông tin và hệ thống core chứng khoán."),
    ("cfi", 33000, "Lưu chuyển tiền thuần từ HĐ đầu tư (CFI)", "Investing Cash Flow", False,
     "Tiền chi đầu tư tài sản cố định hoặc góp vốn dài hạn."),
    ("cff", 34000, "Lưu chuyển tiền thuần từ HĐ tài chính (CFF)", "Financing Cash Flow", False,
     "Tiền vay mới, trả nợ vay ngắn hạn và phát hành tăng vốn/trả cổ tức."),
    ("endingCash", 37000, "Tiền & tương đương tiền cuối kỳ", "Ending Cash Balance", True,
     "Khớp với dòng Tiền và tương đương tiền trên BCĐKT."),
]


def fetch_vn_company(ticker: str, sector: str, date_gte: str) -> dict[str, Any]:
    summary_raw = fetch_json(f"https://api.simplize.vn/api/company/summary/{ticker}", WEB_HEADERS)
    s = summary_raw.get("data") or {}

    fs_url = (
        f"https://api-finfo.vndirect.com.vn/v4/financial_statements"
        f"?q=code:{ticker}~reportType:QUARTER~fiscalDate:gte:{date_gte}&sort=fiscalDate:desc&size=5000"
    )
    fs_raw = fetch_json(fs_url, WEB_HEADERS)
    rows = fs_raw.get("data") or []

    # Map fiscalDate -> {itemCode: numericValue}
    by_date: dict[str, dict[int, float]] = {}
    for r in rows:
        fdate = r.get("fiscalDate")
        ic = r.get("itemCode")
        val = clean_num(r.get("numericValue"))
        if fdate and ic is not None and val is not None:
            by_date.setdefault(fdate, {})[int(ic)] = val

    # Pick latest 6 quarters ordered oldest -> newest
    dates_sorted = sorted(by_date.keys())
    if len(dates_sorted) > 6:
        dates_sorted = dates_sorted[-6:]
    if len(dates_sorted) < 4:
        raise ValueError(f"{ticker}: only {len(dates_sorted)} quarters available")

    periods = [fiscal_date_to_period(d) for d in dates_sorted]
    latest_date = dates_sorted[-1]
    latest_period = periods[-1]

    def build_lines(spec: list[tuple[str, int, str, str, bool, str]]) -> list[dict[str, Any]]:
        lines = []
        for key, code, lvi, len_, hl, hint in spec:
            vals = [scale_bil(by_date[d].get(code)) for d in dates_sorted]
            lines.append({
                "key": key,
                "labelVi": lvi,
                "labelEn": len_,
                "values": vals,
                "isHighlight": hl,
                "hintVi": hint,
            })
        return lines

    if sector == "banking":
        is_spec, bs_spec, cf_spec = VN_BANK_IS, VN_BANK_BS, VN_BANK_CF
    elif sector == "securities":
        is_spec, bs_spec, cf_spec = VN_SEC_IS, VN_SEC_BS, VN_SEC_CF
    else:
        is_spec, bs_spec, cf_spec = VN_STANDARD_IS, VN_STANDARD_BS, VN_STANDARD_CF

    income_lines = build_lines(is_spec)
    balance_lines = build_lines(bs_spec)
    cash_lines = build_lines(cf_spec)

    # Helper to lookup built line values
    line_map: dict[str, list[Optional[float]]] = {
        ln["key"]: ln["values"] for ln in (income_lines + balance_lines + cash_lines)
    }

    # Add derived FCF line for non-banks
    if sector != "banking":
        cfo_vals = line_map.get("cfo", [])
        capex_vals = line_map.get("capex", [])
        fcf_vals = []
        for c, cx in zip(cfo_vals, capex_vals):
            if c is not None and cx is not None:
                # CapEx in VNDirect is negative when cash outflow; if positive (asset disposal > purchase), subtract max(0, -cx) or add cx
                fcf_vals.append(clean_num(c + cx if cx <= 0 else c - cx, 1))
            else:
                fcf_vals.append(None)
        cash_lines.append({
            "key": "fcf",
            "labelVi": "Dòng tiền tự do ước tính (FCF)",
            "labelEn": "Free Cash Flow (CFO - CapEx)",
            "values": fcf_vals,
            "isHighlight": False,
            "hintVi": "Tiền mặt còn lại sau khi chi trả cho hoạt động kinh doanh và mua sắm tài sản cố định.",
        })
        line_map["fcf"] = fcf_vals

    # Compute derived ratios
    rev_key = "toi" if sector == "banking" else ("operatingRevenue" if sector == "securities" else "revenue")
    rev_vals = line_map.get(rev_key, [])
    ni_vals = line_map.get("netIncome", [])
    cfo_vals = line_map.get("cfo", [])
    gp_vals = line_map.get("grossProfit", [])
    eq_vals = line_map.get("equity", [])

    latest_rev = rev_vals[-1]
    latest_ni = ni_vals[-1]
    latest_gp = gp_vals[-1] if gp_vals else None
    latest_eq = eq_vals[-1] if eq_vals else None

    gross_margin = safe_div(latest_gp, latest_rev, 100.0, 1) if sector != "banking" else None
    net_margin = safe_div(latest_ni, latest_rev, 100.0, 1)

    if sector == "banking":
        debt_to_equity = None
        current_ratio = None
        cfo_to_ni = None
    else:
        st_debt = line_map.get("shortTermDebt", [None])[-1] or 0.0
        lt_debt = line_map.get("longTermDebt", [None])[-1] or 0.0
        has_debt = (
            line_map.get("shortTermDebt", [None])[-1] is not None
            or line_map.get("longTermDebt", [None])[-1] is not None
        )
        debt_to_equity = safe_div(st_debt + lt_debt, latest_eq, 1.0, 2) if has_debt else None
        ca = line_map.get("currentAssets", [None])[-1]
        cl = line_map.get("currentLiabilities", [None])[-1]
        current_ratio = safe_div(ca, cl, 1.0, 2)
        ttm_cfo = sum_last_n(cfo_vals, 4)
        ttm_ni = sum_last_n(ni_vals, 4)
        cfo_to_ni = safe_div(ttm_cfo, ttm_ni, 1.0, 2) if (ttm_ni is not None and ttm_ni > 0) else None

    rev_yoy = yoy_pct(rev_vals)
    ni_yoy = yoy_pct(ni_vals)

    # Sector-specific extra KPIs
    extras: list[dict[str, str]] = []
    extra_ctx: dict[str, Optional[float]] = {}

    if sector == "banking":
        ttm_toi = sum_last_n(rev_vals, 4)
        ttm_opex = sum_last_n(line_map.get("opex", []), 4)
        ttm_prov = sum_last_n(line_map.get("provision", []), 4)
        cir = safe_div(ttm_opex, ttm_toi, 100.0, 1)
        loans_gross = line_map.get("customerLoansGross", [None])[-1]
        deposits = line_map.get("customerDeposits", [None])[-1]
        ldr = safe_div(loans_gross, deposits, 100.0, 1)
        prov_toi = safe_div(ttm_prov, ttm_toi, 100.0, 1)
        extra_ctx.update({"cir": cir, "ldr": ldr, "prov_toi": prov_toi})
        if cir is not None:
            extras.append({
                "label": "CIR (Chi phí/Thu nhập)",
                "value": f"{cir:.1f}%",
                "status": "good" if cir < 38 else ("warn" if cir > 48 else "neutral"),
            })
        if ldr is not None:
            extras.append({
                "label": "LDR (Cho vay/Tiền gửi)",
                "value": f"{ldr:.1f}%",
                "status": "good" if ldr <= 96 else ("warn" if ldr > 108 else "neutral"),
            })
        if prov_toi is not None:
            extras.append({
                "label": "Dự phòng / TOI",
                "value": f"{prov_toi:.1f}%",
                "status": "good" if prov_toi < 24 else ("warn" if prov_toi > 38 else "neutral"),
            })
    elif sector == "securities":
        margin_loans = line_map.get("marginLoans", [None])[-1]
        fvtpl = line_map.get("fvtplAssets", [None])[-1]
        total_assets = line_map.get("totalAssets", [None])[-1]
        margin_eq = safe_div(margin_loans, latest_eq, 100.0, 1)
        fvtpl_assets = safe_div(fvtpl, total_assets, 100.0, 1)
        extra_ctx.update({"margin_eq": margin_eq, "fvtpl_assets": fvtpl_assets})
        if margin_eq is not None:
            extras.append({
                "label": "Margin / VCSH (Trần 200%)",
                "value": f"{margin_eq:.1f}%",
                "status": "good" if margin_eq <= 150 else ("warn" if margin_eq > 180 else "neutral"),
            })
        if fvtpl_assets is not None:
            extras.append({
                "label": "FVTPL / Tổng tài sản",
                "value": f"{fvtpl_assets:.1f}%",
                "status": "good" if fvtpl_assets < 35 else ("warn" if fvtpl_assets > 55 else "neutral"),
            })
        if debt_to_equity is not None:
            extras.append({
                "label": "Nợ vay / VCSH",
                "value": f"{debt_to_equity:.2f}x",
                "status": "good" if debt_to_equity < 1.3 else ("warn" if debt_to_equity > 1.8 else "neutral"),
            })
    else:
        ttm_opinc = sum_last_n(line_map.get("operatingIncome", []), 4)
        ttm_rev = sum_last_n(rev_vals, 4)
        ebit_margin = safe_div(ttm_opinc, ttm_rev, 100.0, 1)
        cash = line_map.get("cashAndEquivalents", [None])[-1] or 0.0
        st_inv = line_map.get("shortTermInvestments", [None])[-1] or 0.0
        st_debt = line_map.get("shortTermDebt", [None])[-1] or 0.0
        lt_debt = line_map.get("longTermDebt", [None])[-1] or 0.0
        net_cash = clean_num(cash + st_inv - st_debt - lt_debt, 1)
        extra_ctx["net_cash"] = net_cash
        if ebit_margin is not None:
            extras.append({
                "label": "Biên HĐKD (4 quý)",
                "value": f"{ebit_margin:.1f}%",
                "status": "good" if ebit_margin >= 15 else ("warn" if ebit_margin < 6 else "neutral"),
            })
        if net_cash is not None:
            nc_st = "good" if net_cash > 0 else ("warn" if (latest_eq and net_cash < -0.5 * latest_eq) else "neutral")
            prefix = "+" if net_cash > 0 else ""
            extras.append({
                "label": "Tiền mặt ròng",
                "value": f"{prefix}{format_vn_num(net_cash, 0)} tỷ",
                "status": nc_st,
            })
        if sector == "real_estate":
            prepaid = scale_bil(by_date[latest_date].get(13130, 0.0) + by_date[latest_date].get(13311, 0.0))
            prepaid_rev = safe_div(prepaid, ttm_rev, 1.0, 2)
            if prepaid_rev is not None:
                extras.append({
                    "label": "Người mua trả trước / DT",
                    "value": f"{prepaid_rev:.2f}x",
                    "status": "good" if prepaid_rev >= 0.4 else ("warn" if prepaid_rev < 0.15 else "neutral"),
                })

    pe = clean_num(s.get("peRatio"), 2)
    if pe is not None and pe <= 0:
        pe = None
    pb = clean_num(s.get("pbRatio"), 2)
    ev_ebitda = clean_num(s.get("evEbitdaRatio"), 2) if sector not in ("banking", "securities") else None
    if ev_ebitda is not None and ev_ebitda <= 0:
        ev_ebitda = None

    ratios: dict[str, Any] = {
        "pe": pe,
        "pb": pb,
        "evEbitda": ev_ebitda,
        "roe": clean_num(s.get("roe"), 1),
        "roa": clean_num(s.get("roa"), 1),
        "grossMargin": gross_margin,
        "netMargin": net_margin,
        "debtToEquity": debt_to_equity,
        "currentRatio": current_ratio,
        "eps": clean_num(s.get("epsRatio"), 0),
        "bvps": clean_num(s.get("bookValue"), 0),
        "dividendYield": clean_num(s.get("dividendYieldCurrent"), 2),
        "revenueYoY": rev_yoy,
        "netIncomeYoY": ni_yoy,
        "cfoToNetIncome": cfo_to_ni,
        "extra": extras,
    }

    takeaways = build_takeaways(
        ticker=ticker,
        sector=sector,
        currency="VND",
        unit="tỷ VND",
        latest_period=latest_period,
        ratios=ratios,
        rev_vals=rev_vals,
        ni_vals=ni_vals,
        cfo_vals=cfo_vals,
        extra_ctx=extra_ctx,
    )

    name_vi = (s.get("nameVi") or ticker).strip()
    name_en = (s.get("nameEn") or name_vi).strip()
    summary = summarize_vi(s.get("businessOverall") or "")
    if not summary:
        summary = f"{name_vi} hoạt động trong lĩnh vực {s.get('industryActivity') or SECTOR_NAMES_VI[sector]}."

    return {
        "ticker": ticker,
        "nameVi": name_vi,
        "nameEn": name_en,
        "market": "VN",
        "exchange": (s.get("stockExchange") or "HOSE").strip(),
        "sectorKey": sector,
        "sectorNameVi": SECTOR_NAMES_VI[sector],
        "industryDetailVi": (s.get("industryActivity") or SECTOR_NAMES_VI[sector]).strip(),
        "currency": "VND",
        "statementUnit": "tỷ VND",
        "price": clean_num(s.get("priceClose"), 0),
        "priceChangePct": clean_num(s.get("pctChange"), 2),
        "marketCap": scale_bil(s.get("marketCap")),
        "latestPeriod": latest_period,
        "latestFiscalDate": latest_date,
        "reportType": "QUARTER",
        "sourceName": "Simplize & VNDirect Finfo",
        "officialUrl": f"https://simplize.vn/co-phieu/{ticker}/bao-cao-tai-chinh",
        "summaryVi": summary,
        "beginnerTakeaways": takeaways,
        "ratios": ratios,
        "periods": periods,
        "incomeStatement": income_lines,
        "balanceSheet": balance_lines,
        "cashFlow": cash_lines,
    }


# ---------------------------------------------------------------------------
# US Companies (SEC EDGAR XBRL + Yahoo Finance Chart)
# ---------------------------------------------------------------------------

def _parse_date(s: str) -> dt.date:
    return dt.datetime.strptime(s, "%Y-%m-%d").date()


def sec_instant_map(us_gaap: dict[str, Any], tag: str, unit_pref: str = "USD") -> dict[str, float]:
    if tag not in us_gaap:
        return {}
    units = us_gaap[tag].get("units", {})
    uk = unit_pref if unit_pref in units else next(iter(units), None)
    if not uk:
        return {}
    best: dict[str, tuple[str, float]] = {}
    for x in units[uk]:
        if x.get("form") not in ("10-Q", "10-K") or x.get("start"):
            continue
        end = x.get("end")
        val = clean_num(x.get("val"))
        if not end or val is None:
            continue
        filed = x.get("filed", "")
        if end not in best or filed >= best[end][0]:
            best[end] = (filed, val)
    return {k: v[1] for k, v in best.items()}


def sec_pick_instant_series(
    us_gaap: dict[str, Any],
    candidate_tags: list[str],
    target_ends: list[str],
    unit_pref: str = "USD",
) -> dict[str, float]:
    """Pick the single best tag with highest quarter coverage across target_ends, filling gaps if needed."""
    maps = [(tag, sec_instant_map(us_gaap, tag, unit_pref)) for tag in candidate_tags]
    maps.sort(key=lambda pair: sum(1 for d in target_ends if d in pair[1]), reverse=True)
    out: dict[str, float] = {}
    for d in target_ends:
        d_date = _parse_date(d)
        for _, mp in maps:
            if d in mp:
                out[d] = mp[d]
                break
            # Allow +/- 3 days tolerance for 52-week calendars
            near = [(abs((_parse_date(k) - d_date).days), v) for k, v in mp.items() if abs((_parse_date(k) - d_date).days) <= 3]
            if near:
                near.sort()
                out[d] = near[0][1]
                break
    return out


def sec_quarterly_flow_map(
    us_gaap: dict[str, Any],
    tag: str,
    target_ends: list[str],
    unit_pref: str = "USD",
) -> dict[str, float]:
    """
    Extract exact standalone 3-month quarterly flow values for target_ends:
      1) Direct 55..115 day duration ending at target_end (+/- 4 days).
      2) When standalone quarter is missing (e.g. Q4 on 10-K or Q2/Q3 on Cash Flow),
         subtract preceding cumulative YTD with identical fiscal year start date:
         Q2 = 6M - Q1, Q3 = 9M - 6M, Q4 = 12M (10-K) - 9M.
      Never mix 10-Q TTM (364-day AMZN facts) or 9M YTD into quarterly series!
    """
    if tag not in us_gaap:
        return {}
    units = us_gaap[tag].get("units", {})
    uk = unit_pref if unit_pref in units else next(iter(units), None)
    if not uk:
        return {}

    by_span: dict[tuple[str, str], tuple[str, float, int, str]] = {}
    for x in units[uk]:
        form = x.get("form")
        if form not in ("10-Q", "10-K"):
            continue
        s_str = x.get("start")
        e_str = x.get("end")
        val = clean_num(x.get("val"))
        if not s_str or not e_str or val is None:
            continue
        s_date = _parse_date(s_str)
        e_date = _parse_date(e_str)
        days = (e_date - s_date).days
        # Ignore AMZN-style TTM 12M facts reported inside 10-Q
        if days > 300 and form != "10-K":
            continue
        key = (s_str, e_str)
        filed = x.get("filed", "")
        if key not in by_span or filed >= by_span[key][0]:
            by_span[key] = (filed, val, days, form)

    result: dict[str, float] = {}
    for q_end in target_ends:
        qe_date = _parse_date(q_end)

        # 1. Direct standalone 3-month quarter (55..115 days)
        standalone = []
        for (s_str, e_str), (filed, val, days, _) in by_span.items():
            e_date = _parse_date(e_str)
            diff = abs((e_date - qe_date).days)
            if diff <= 4 and 55 <= days <= 115:
                filed_num = int(filed.replace("-", "") or "0")
                standalone.append((diff, -filed_num, abs(days - 91), val))
        if standalone:
            standalone.sort()
            result[q_end] = standalone[0][3]
            continue

        # 2. YTD subtraction: find cumulative YTD ending on q_end (145..385 days)
        ytd_cands = []
        for (s_str, e_str), (filed, val, days, _) in by_span.items():
            e_date = _parse_date(e_str)
            diff = abs((e_date - qe_date).days)
            if diff <= 4 and 145 <= days <= 385:
                filed_num = int(filed.replace("-", "") or "0")
                ytd_cands.append((diff, -filed_num, s_str, e_str, val, days))
        if not ytd_cands:
            continue
        ytd_cands.sort()
        _, _, y_start, y_end, y_val, _ = ytd_cands[0]
        ys_date = _parse_date(y_start)
        ye_date = _parse_date(y_end)

        # Preceding YTD with matching fiscal-year start date (+/- 4 days) and ~1 quarter earlier
        prev_cands = []
        for (s_str, e_str), (filed, val, days, _) in by_span.items():
            s_date = _parse_date(s_str)
            e_date = _parse_date(e_str)
            end_gap = (ye_date - e_date).days
            if abs((s_date - ys_date).days) <= 4 and 55 <= end_gap <= 115:
                filed_num = int(filed.replace("-", "") or "0")
                prev_cands.append((abs(s_date - ys_date).days, -filed_num, val))
        if prev_cands:
            prev_cands.sort()
            result[q_end] = y_val - prev_cands[0][2]

    return result


def sec_pick_flow_series(
    us_gaap: dict[str, Any],
    candidate_tags: list[str],
    target_ends: list[str],
    unit_pref: str = "USD",
) -> dict[str, float]:
    maps = [(tag, sec_quarterly_flow_map(us_gaap, tag, target_ends, unit_pref)) for tag in candidate_tags]
    maps.sort(key=lambda pair: sum(1 for d in target_ends if d in pair[1]), reverse=True)
    out: dict[str, float] = {}
    for d in target_ends:
        for _, mp in maps:
            if d in mp:
                out[d] = mp[d]
                break
    return out


def sec_period_average_map(
    us_gaap: dict[str, Any],
    tag: str,
    target_ends: list[str],
    unit_pref: str = "shares",
) -> dict[str, float]:
    """
    Extract period-average share counts WITHOUT YTD subtraction.
    Prefer direct standalone 3M (55..115 days), then 10-K full-year average (320..385 days),
    then any positive period-average ending on target_end.
    """
    if tag not in us_gaap:
        return {}
    units = us_gaap[tag].get("units", {})
    uk = unit_pref if unit_pref in units else next(iter(units), None)
    if not uk:
        return {}

    entries: list[tuple[dt.date, int, int, float]] = []
    for x in units[uk]:
        form = x.get("form")
        if form not in ("10-Q", "10-K"):
            continue
        s_str = x.get("start")
        e_str = x.get("end")
        val = clean_num(x.get("val"))
        if not s_str or not e_str or val is None or val <= 0:
            continue
        days = (_parse_date(e_str) - _parse_date(s_str)).days
        if days > 300 and form != "10-K":
            continue
        filed_num = int((x.get("filed") or "").replace("-", "") or "0")
        entries.append((_parse_date(e_str), days, filed_num, val))

    result: dict[str, float] = {}
    for q_end in target_ends:
        qe_date = _parse_date(q_end)
        cands = []
        for e_date, days, filed_num, val in entries:
            diff = abs((e_date - qe_date).days)
            if diff <= 4:
                if 55 <= days <= 115:
                    tier = 0
                elif 320 <= days <= 385:
                    tier = 1
                else:
                    tier = 2
                cands.append((tier, diff, -filed_num, val))
        if cands:
            cands.sort()
            result[q_end] = cands[0][3]
    return result


def sec_pick_period_average_series(
    us_gaap: dict[str, Any],
    candidate_tags: list[str],
    target_ends: list[str],
    unit_pref: str = "shares",
) -> dict[str, float]:
    maps = [(tag, sec_period_average_map(us_gaap, tag, target_ends, unit_pref)) for tag in candidate_tags]
    maps.sort(key=lambda pair: sum(1 for d in target_ends if d in pair[1]), reverse=True)
    out: dict[str, float] = {}
    for d in target_ends:
        for _, mp in maps:
            if d in mp:
                out[d] = mp[d]
                break
    return out


def fetch_yahoo_quote(ticker: str) -> tuple[Optional[float], Optional[float]]:
    yf_headers = {"User-Agent": "Mozilla/5.0"}
    for host in ("query1.finance.yahoo.com", "query2.finance.yahoo.com"):
        try:
            url = f"https://{host}/v8/finance/chart/{ticker}?interval=1d&range=5d"
            data = fetch_json(url, yf_headers, retries=2, timeout=12)
            meta = data["chart"]["result"][0]["meta"]
            price = clean_num(meta.get("regularMarketPrice"), 2)
            chg = clean_num(meta.get("regularMarketChangePercent"), 2)
            if chg is None and price is not None:
                closes = data["chart"]["result"][0].get("indicators", {}).get("quote", [{}])[0].get("close", [])
                valid_closes = [clean_num(c) for c in closes if clean_num(c) is not None]
                if len(valid_closes) >= 2 and valid_closes[-2]:
                    chg = clean_num(((price - valid_closes[-2]) / valid_closes[-2]) * 100.0, 2)
            time.sleep(0.25)
            return price, chg
        except Exception:
            time.sleep(0.4)
    return None, None


def fetch_brkb_equiv_shares(cik: str) -> Optional[float]:
    """Parse Class A + Class B share counts from Berkshire Hathaway's latest 10-Q/10-K cover R1.htm."""
    try:
        sub = fetch_json(f"https://data.sec.gov/submissions/CIK{cik}.json", SEC_HEADERS)
        time.sleep(0.15)
        recent = sub["filings"]["recent"]
        for i, form in enumerate(recent["form"]):
            if form in ("10-Q", "10-K"):
                acc = recent["accessionNumber"][i].replace("-", "")
                cik_int = str(int(cik))
                r1 = fetch_text(f"https://www.sec.gov/Archives/edgar/data/{cik_int}/{acc}/R1.htm", SEC_HEADERS)
                time.sleep(0.15)
                txt = strip_html(r1)
                m_a = re.search(r"Common Class A.*?Entity Common Stock, Shares Outstanding\s+([\d,]+)", txt)
                m_b = re.search(r"Common Class B.*?Entity Common Stock, Shares Outstanding\s+([\d,]+)", txt)
                if m_a and m_b:
                    sh_a = float(m_a.group(1).replace(",", ""))
                    sh_b = float(m_b.group(1).replace(",", ""))
                    return sh_a * 1500.0 + sh_b
                break
    except Exception:
        pass
    return None


def fetch_us_company(cfg: dict[str, str]) -> dict[str, Any]:
    ticker = cfg["ticker"]
    cik = cfg["cik"]
    sector = cfg["sector"]

    sec = fetch_json(f"https://data.sec.gov/api/xbrl/companyfacts/CIK{cik}.json", SEC_HEADERS)
    time.sleep(0.15)
    facts = sec.get("facts", {})
    us_gaap = facts.get("us-gaap", {})
    dei = facts.get("dei", {})

    assets_map = sec_instant_map(us_gaap, "Assets")
    target_ends = sorted(assets_map.keys())[-6:]
    if len(target_ends) < 4:
        raise ValueError(f"{ticker}: only {len(target_ends)} SEC quarters found")

    periods = [fiscal_date_to_period(d) for d in target_ends]
    latest_date = target_ends[-1]
    latest_period = periods[-1]

    # Yahoo live quote
    price, price_chg = fetch_yahoo_quote(ticker)

    # Share count (raw shares)
    shares_out: Optional[float] = None
    if ticker == "BRK-B":
        shares_out = fetch_brkb_equiv_shares(cik)
    else:
        dei_items = dei.get("EntityCommonStockSharesOutstanding", {}).get("units", {}).get("shares", [])
        if dei_items:
            latest_dei = sorted(dei_items, key=lambda x: (x.get("end", ""), x.get("filed", "")))[-1]
            shares_out = clean_num(latest_dei.get("val"))
        if not shares_out:
            cs_map = sec_instant_map(us_gaap, "CommonStockSharesOutstanding", "shares")
            if cs_map:
                shares_out = cs_map[sorted(cs_map.keys())[-1]]

    basic_shares_map = sec_pick_period_average_series(
        us_gaap,
        ["WeightedAverageNumberOfSharesOutstandingBasic"],
        target_ends,
        "shares",
    )
    diluted_shares_map = sec_pick_period_average_series(
        us_gaap,
        ["WeightedAverageNumberOfDilutedSharesOutstanding", "WeightedAverageNumberOfSharesOutstandingBasic"],
        target_ends,
        "shares",
    )
    latest_diluted_shares = diluted_shares_map.get(latest_date) or shares_out
    if not shares_out:
        shares_out = basic_shares_map.get(latest_date) or latest_diluted_shares

    # Extract statements per company type
    is_bank = sector == "banking"
    is_brk = ticker == "BRK-B"

    if is_bank:
        # JPM Banking statements
        ii_m = sec_pick_flow_series(us_gaap, ["InterestIncomeOperating", "InterestAndDividendIncomeOperating"], target_ends)
        ie_m = sec_pick_flow_series(us_gaap, ["InterestExpenseOperating", "InterestExpense"], target_ends)
        nii_m = sec_pick_flow_series(us_gaap, ["InterestIncomeExpenseNet"], target_ends)
        nonii_m = sec_pick_flow_series(us_gaap, ["NoninterestIncome"], target_ends)
        toi_m = sec_pick_flow_series(us_gaap, ["RevenuesNetOfInterestExpense", "Revenues"], target_ends)
        opex_m = sec_pick_flow_series(us_gaap, ["NoninterestExpense"], target_ends)
        prov_m = sec_pick_flow_series(us_gaap, ["ProvisionForLoanLeaseAndOtherLosses", "ProvisionForLoanLossesExpensed"], target_ends)
        pretax_m = sec_pick_flow_series(us_gaap, ["IncomeLossFromContinuingOperationsBeforeIncomeTaxesExtraordinaryItemsNoncontrollingInterest"], target_ends)
        ni_m = sec_pick_flow_series(us_gaap, ["NetIncomeLoss", "ProfitLoss"], target_ends)

        ppop_m = {
            d: (toi_m[d] - opex_m[d]) for d in target_ends if d in toi_m and d in opex_m
        }

        income_lines = [
            {"key": "interestIncome", "labelVi": "Thu nhập lãi & tương tự", "labelEn": "Interest Income",
             "values": [scale_mil(ii_m.get(d)) for d in target_ends], "isHighlight": False,
             "hintVi": "Thu nhập lãi từ cho vay, tiền gửi liên ngân hàng và chứng khoán nợ."},
            {"key": "interestExpense", "labelVi": "Chi phí lãi", "labelEn": "Interest Expense",
             "values": [scale_mil(ie_m.get(d)) for d in target_ends], "isHighlight": False,
             "hintVi": "Chi phí lãi trả cho người gửi tiền và trái chủ."},
            {"key": "netInterestIncome", "labelVi": "Thu nhập lãi thuần (NII)", "labelEn": "Net Interest Income",
             "values": [scale_mil(nii_m.get(d)) for d in target_ends], "isHighlight": True,
             "hintVi": "Chênh lệch lãi cho vay trừ lãi huy động — nguồn thu xương sống của ngân hàng."},
            {"key": "netFeeIncome", "labelVi": "Thu nhập ngoài lãi", "labelEn": "Noninterest Income",
             "values": [scale_mil(nonii_m.get(d)) for d in target_ends], "isHighlight": False,
             "hintVi": "Phí dịch vụ ngân hàng đầu tư, quản lý tài sản, thẻ và giao dịch thị trường."},
            {"key": "toi", "labelVi": "Tổng thu nhập hoạt động (TOI)", "labelEn": "Total Net Revenue",
             "values": [scale_mil(toi_m.get(d)) for d in target_ends], "isHighlight": True,
             "hintVi": "Bằng Thu nhập lãi thuần (NII) cộng Thu nhập ngoài lãi."},
            {"key": "opex", "labelVi": "Chi phí hoạt động (OPEX)", "labelEn": "Noninterest Expense",
             "values": [scale_mil(opex_m.get(d)) for d in target_ends], "isHighlight": False,
             "hintVi": "Chi phí nhân sự, công nghệ, vận hành chi nhánh của ngân hàng."},
            {"key": "ppop", "labelVi": "LN trước dự phòng (PPOP)", "labelEn": "Pre-Provision Profit",
             "values": [scale_mil(ppop_m.get(d)) for d in target_ends], "isHighlight": True,
             "hintVi": "Lợi nhuận kinh doanh lõi trước khi trích lập dự phòng rủi ro tín dụng."},
            {"key": "provision", "labelVi": "Dự phòng rủi ro tín dụng", "labelEn": "Provision for Credit Losses",
             "values": [scale_mil(prov_m.get(d)) for d in target_ends], "isHighlight": False,
             "hintVi": "Dự phòng rủi ro cho vay và thẻ tín dụng theo chuẩn mực CECL của Mỹ."},
            {"key": "pretaxProfit", "labelVi": "Lợi nhuận trước thuế", "labelEn": "Pretax Income",
             "values": [scale_mil(pretax_m.get(d)) for d in target_ends], "isHighlight": False,
             "hintVi": "Lợi nhuận trước thuế thu nhập liên bang và tiểu bang."},
            {"key": "netIncome", "labelVi": "Lợi nhuận sau thuế", "labelEn": "Net Income",
             "values": [scale_mil(ni_m.get(d)) for d in target_ends], "isHighlight": True,
             "hintVi": "Lợi nhuận ròng sau thuế thuộc về ngân hàng."},
        ]

        cash_m = sec_pick_instant_series(us_gaap, ["CashCashEquivalentsRestrictedCashAndRestrictedCashEquivalents", "CashAndDueFromBanks"], target_ends)
        loans_coll = sec_pick_instant_series(us_gaap, ["FinancingReceivableCollectivelyEvaluatedForImpairment"], target_ends)
        loans_ind = sec_pick_instant_series(us_gaap, ["FinancingReceivableIndividuallyEvaluatedForImpairment"], target_ends)
        loans_gross_m = {
            d: (loans_coll.get(d, 0.0) + loans_ind.get(d, 0.0))
            for d in target_ends if d in loans_coll
        }
        sec_inv_m = sec_pick_instant_series(us_gaap, ["DebtSecuritiesAvailableForSaleExcludingAccruedInterest"], target_ends)
        liab_m = sec_pick_instant_series(us_gaap, ["Liabilities"], target_ends)
        dep_m = sec_pick_instant_series(us_gaap, ["Deposits"], target_ends)
        eq_m = sec_pick_instant_series(us_gaap, ["StockholdersEquity"], target_ends)

        balance_lines = [
            {"key": "totalAssets", "labelVi": "Tổng tài sản", "labelEn": "Total Assets",
             "values": [scale_mil(assets_map.get(d)) for d in target_ends], "isHighlight": True,
             "hintVi": "Tổng quy mô bảng cân đối tài sản của tập đoàn ngân hàng."},
            {"key": "cashAndEquivalents", "labelVi": "Tiền & tiền gửi tại Fed/NH", "labelEn": "Cash & Due from Banks",
             "values": [scale_mil(cash_m.get(d)) for d in target_ends], "isHighlight": False,
             "hintVi": "Tiền mặt và tiền gửi dự trữ thanh khoản tại Cục Dự trữ Liên bang (Fed)."},
            {"key": "customerLoansGross", "labelVi": "Tổng dư nợ cho vay (Gộp)", "labelEn": "Total Loans (Gross)",
             "values": [scale_mil(loans_gross_m.get(d)) for d in target_ends], "isHighlight": True,
             "hintVi": "Tổng danh mục cho vay doanh nghiệp, thẻ tín dụng và bất động sản."},
            {"key": "investmentSecurities", "labelVi": "Chứng khoán đầu tư (AFS)", "labelEn": "Investment Securities",
             "values": [scale_mil(sec_inv_m.get(d)) for d in target_ends], "isHighlight": False,
             "hintVi": "Danh mục trái phiếu Kho bạc Mỹ và chứng khoán nợ sẵn sàng để bán."},
            {"key": "totalLiabilities", "labelVi": "Tổng nợ phải trả", "labelEn": "Total Liabilities",
             "values": [scale_mil(liab_m.get(d)) for d in target_ends], "isHighlight": True,
             "hintVi": "Bao gồm tiền gửi khách hàng, nợ repo và trái phiếu phát hành."},
            {"key": "customerDeposits", "labelVi": "Tiền gửi của khách hàng", "labelEn": "Total Deposits",
             "values": [scale_mil(dep_m.get(d)) for d in target_ends], "isHighlight": True,
             "hintVi": "Nguồn tiền gửi huy động từ khách hàng cá nhân và định chế toàn cầu."},
            {"key": "equity", "labelVi": "Vốn chủ sở hữu", "labelEn": "Stockholders' Equity",
             "values": [scale_mil(eq_m.get(d)) for d in target_ends], "isHighlight": True,
             "hintVi": "Lớp đệm vốn tự có bảo vệ ngân hàng trước biến động tín dụng."},
        ]

        cfo_m = sec_pick_flow_series(us_gaap, ["NetCashProvidedByUsedInOperatingActivities"], target_ends)
        cfi_m = sec_pick_flow_series(us_gaap, ["NetCashProvidedByUsedInInvestingActivities"], target_ends)
        cff_m = sec_pick_flow_series(us_gaap, ["NetCashProvidedByUsedInFinancingActivities"], target_ends)

        cash_lines = [
            {"key": "cfo", "labelVi": "Lưu chuyển tiền thuần từ HĐKD (CFO)", "labelEn": "Operating Cash Flow",
             "values": [scale_mil(cfo_m.get(d)) for d in target_ends], "isHighlight": True,
             "hintVi": "Thường biến động mạnh do dòng tiền danh mục chứng khoán kinh doanh (trading assets)."},
            {"key": "cfi", "labelVi": "Lưu chuyển tiền thuần từ HĐ đầu tư (CFI)", "labelEn": "Investing Cash Flow",
             "values": [scale_mil(cfi_m.get(d)) for d in target_ends], "isHighlight": False,
             "hintVi": "Thay đổi ròng cho vay khách hàng và mua bán trái phiếu đầu tư."},
            {"key": "cff", "labelVi": "Lưu chuyển tiền thuần từ HĐ tài chính (CFF)", "labelEn": "Financing Cash Flow",
             "values": [scale_mil(cff_m.get(d)) for d in target_ends], "isHighlight": False,
             "hintVi": "Biến động tiền gửi, vay ngắn hạn, mua lại cổ phiếu quỹ và chia cổ tức."},
            {"key": "endingCash", "labelVi": "Tiền & tương đương tiền cuối kỳ", "labelEn": "Ending Cash Balance",
             "values": [scale_mil(cash_m.get(d)) for d in target_ends], "isHighlight": True,
             "hintVi": "Thanh khoản tiền mặt và tiền gửi tại các ngân hàng trung ương cuối kỳ."},
        ]
    else:
        # Standard US Corporates + BRK-B
        rev_candidates = (
            ["RevenueFromContractWithCustomerExcludingAssessedTax", "Revenues", "SalesRevenueNet"]
            if ticker in ("AAPL", "MSFT", "AMZN", "META")
            else ["Revenues", "RevenueFromContractWithCustomerExcludingAssessedTax", "SalesRevenueNet"]
        )
        rev_m = sec_pick_flow_series(us_gaap, rev_candidates, target_ends)
        if is_brk:
            cogs_m = sec_pick_flow_series(us_gaap, ["CostsAndExpenses"], target_ends)
        else:
            cogs_m = sec_pick_flow_series(
                us_gaap,
                ["CostOfGoodsAndServicesSold", "CostOfRevenue", "CostOfGoodsSold"],
                target_ends,
            )
        gp_m = sec_pick_flow_series(us_gaap, ["GrossProfit"], target_ends)
        if not gp_m:
            gp_m = {d: (rev_m[d] - cogs_m[d]) for d in target_ends if d in rev_m and d in cogs_m}

        if is_brk:
            opinc_m = dict(gp_m)  # Core revenue minus core costs & expenses before investment gains
        else:
            opinc_m = sec_pick_flow_series(us_gaap, ["OperatingIncomeLoss"], target_ends)

        pretax_m = sec_pick_flow_series(
            us_gaap,
            [
                "IncomeLossFromContinuingOperationsBeforeIncomeTaxesExtraordinaryItemsNoncontrollingInterest",
                "IncomeLossFromContinuingOperationsBeforeIncomeTaxesMinorityInterestAndIncomeLossFromEquityMethodInvestments",
            ],
            target_ends,
        )
        tax_m = sec_pick_flow_series(us_gaap, ["IncomeTaxExpenseBenefit"], target_ends)
        ni_m = sec_pick_flow_series(us_gaap, ["NetIncomeLoss", "ProfitLoss"], target_ends)
        if not pretax_m and ni_m and tax_m:
            pretax_m = {d: (ni_m[d] + tax_m[d]) for d in target_ends if d in ni_m and d in tax_m}

        income_lines = [
            {"key": "revenue", "labelVi": "Doanh thu thuần", "labelEn": "Revenue",
             "values": [scale_mil(rev_m.get(d)) for d in target_ends], "isHighlight": True,
             "hintVi": "Tổng doanh thu ghi nhận trong quý độc lập (đã loại trừ lũy kế YTD)."},
            {"key": "cogs", "labelVi": "Chi phí hoạt động / Giá vốn" if is_brk else "Giá vốn hàng bán",
             "labelEn": "Total Costs & Expenses" if is_brk else "Cost of Revenue",
             "values": [scale_mil(cogs_m.get(d)) for d in target_ends], "isHighlight": False,
             "hintVi": "Chi phí trực tiếp tạo ra hàng hóa/dịch vụ (hoặc tổng chi phí vận hành & bồi thường)."},
            {"key": "grossProfit", "labelVi": "Lợi nhuận kinh doanh cốt lõi" if is_brk else "Lợi nhuận gộp",
             "labelEn": "Core Operating Margin" if is_brk else "Gross Profit",
             "values": [scale_mil(gp_m.get(d)) for d in target_ends], "isHighlight": True,
             "hintVi": "Doanh thu trừ giá vốn trực tiếp — thể hiện lợi thế cạnh tranh định giá."},
            {"key": "operatingIncome", "labelVi": "Lợi nhuận hoạt động (EBIT)", "labelEn": "Operating Income",
             "values": [scale_mil(opinc_m.get(d)) for d in target_ends], "isHighlight": True,
             "hintVi": "Lợi nhuận tạo ra từ hoạt động kinh doanh chính trước thu nhập tài chính và thuế."},
            {"key": "pretaxProfit", "labelVi": "Lợi nhuận trước thuế", "labelEn": "Pretax Income",
             "values": [scale_mil(pretax_m.get(d)) for d in target_ends], "isHighlight": False,
             "hintVi": "Bao gồm cả lãi/lỗ tài chính hoặc đánh giá lại danh mục đầu tư (với BRK-B)."},
            {"key": "taxExpense", "labelVi": "Chi phí thuế TNDN", "labelEn": "Income Tax Expense",
             "values": [scale_mil(tax_m.get(d)) for d in target_ends], "isHighlight": False,
             "hintVi": "Thuế thu nhập doanh nghiệp phải nộp trong kỳ."},
            {"key": "netIncome", "labelVi": "Lợi nhuận sau thuế", "labelEn": "Net Income",
             "values": [scale_mil(ni_m.get(d)) for d in target_ends], "isHighlight": True,
             "hintVi": "Lợi nhuận ròng cuối cùng thuộc về cổ đông công ty mẹ."},
        ]

        cash_st_m = sec_pick_instant_series(us_gaap, ["CashCashEquivalentsAndShortTermInvestments"], target_ends)
        pure_cash_m = sec_pick_instant_series(
            us_gaap,
            ["CashAndCashEquivalentsAtCarryingValue", "CashCashEquivalentsRestrictedCashAndRestrictedCashEquivalents"],
            target_ends,
        )
        mkt_sec_m = sec_pick_instant_series(us_gaap, ["MarketableSecuritiesCurrent"], target_ends)
        if cash_st_m:
            cash_m = cash_st_m
        elif pure_cash_m and mkt_sec_m:
            cash_m = {d: (pure_cash_m.get(d, 0.0) + mkt_sec_m.get(d, 0.0)) for d in target_ends if d in pure_cash_m}
        else:
            cash_m = pure_cash_m
        ca_m = sec_pick_instant_series(us_gaap, ["AssetsCurrent"], target_ends)
        ar_m = sec_pick_instant_series(us_gaap, ["AccountsReceivableNetCurrent"], target_ends)
        inv_m = sec_pick_instant_series(us_gaap, ["InventoryNet"], target_ends)
        liab_m = sec_pick_instant_series(us_gaap, ["Liabilities"], target_ends)
        eq_m = sec_pick_instant_series(us_gaap, ["StockholdersEquity"], target_ends)
        if not liab_m:
            liab_m = {d: (assets_map[d] - eq_m[d]) for d in target_ends if d in assets_map and d in eq_m}
        cl_m = sec_pick_instant_series(us_gaap, ["LiabilitiesCurrent"], target_ends)
        st_debt_m = sec_pick_instant_series(us_gaap, ["LongTermDebtCurrent", "ShortTermBorrowings", "DebtCurrent"], target_ends)
        lt_debt_m = sec_pick_instant_series(us_gaap, ["LongTermDebtNoncurrent", "LongTermDebt"], target_ends)

        balance_lines = [
            {"key": "totalAssets", "labelVi": "Tổng cộng tài sản", "labelEn": "Total Assets",
             "values": [scale_mil(assets_map.get(d)) for d in target_ends], "isHighlight": True,
             "hintVi": "Tổng tài sản ngắn hạn và dài hạn tại ngày kết thúc quý."},
            {"key": "cashAndEquivalents", "labelVi": "Tiền & đầu tư ngắn hạn", "labelEn": "Cash & Short-Term Investments",
             "values": [scale_mil((cash_m or pure_cash_m).get(d)) for d in target_ends], "isHighlight": False,
             "hintVi": "Tiền mặt và chứng khoán thanh khoản cao (bao gồm trái phiếu Kho bạc ngắn hạn)."},
        ]
        if ca_m:
            balance_lines.append({
                "key": "currentAssets", "labelVi": "Tài sản ngắn hạn", "labelEn": "Current Assets",
                "values": [scale_mil(ca_m.get(d)) for d in target_ends], "isHighlight": False,
                "hintVi": "Tổng tài sản luân chuyển trong vòng 12 tháng.",
            })
        if ar_m:
            balance_lines.append({
                "key": "receivables", "labelVi": "Phải thu khách hàng", "labelEn": "Accounts Receivable",
                "values": [scale_mil(ar_m.get(d)) for d in target_ends], "isHighlight": False,
                "hintVi": "Công nợ phải thu từ khách hàng doanh nghiệp và đối tác.",
            })
        if inv_m:
            balance_lines.append({
                "key": "inventory", "labelVi": "Hàng tồn kho", "labelEn": "Inventory",
                "values": [scale_mil(inv_m.get(d)) for d in target_ends], "isHighlight": False,
                "hintVi": "Thành phẩm, linh kiện hoặc hàng hóa sẵn sàng giao bán.",
            })
        if is_brk:
            eq_sec_m = sec_pick_instant_series(us_gaap, ["EquitySecuritiesFvNi"], target_ends)
            if eq_sec_m:
                balance_lines.append({
                    "key": "equityPortfolio", "labelVi": "Danh mục đầu tư cổ phiếu", "labelEn": "Equity Securities Portfolio",
                    "values": [scale_mil(eq_sec_m.get(d)) for d in target_ends], "isHighlight": False,
                    "hintVi": "Giá trị thị trường danh mục cổ phiếu niêm yết Berkshire nắm giữ.",
                })
        balance_lines.append({
            "key": "totalLiabilities", "labelVi": "Tổng nợ phải trả", "labelEn": "Total Liabilities",
            "values": [scale_mil(liab_m.get(d)) for d in target_ends], "isHighlight": True,
            "hintVi": "Tổng nghĩa vụ nợ ngắn hạn, dài hạn và thuế hoãn lại.",
        })
        if cl_m:
            balance_lines.append({
                "key": "currentLiabilities", "labelVi": "Nợ ngắn hạn", "labelEn": "Current Liabilities",
                "values": [scale_mil(cl_m.get(d)) for d in target_ends], "isHighlight": False,
                "hintVi": "Các khoản phải trả và nợ vay đáo hạn trong 12 tháng tới.",
            })
        if lt_debt_m:
            balance_lines.append({
                "key": "longTermDebt", "labelVi": "Nợ vay dài hạn", "labelEn": "Long-Term Debt",
                "values": [scale_mil(lt_debt_m.get(d)) for d in target_ends], "isHighlight": False,
                "hintVi": "Trái phiếu doanh nghiệp và nợ vay dài hạn của tập đoàn.",
            })
        balance_lines.append({
            "key": "equity", "labelVi": "Vốn chủ sở hữu", "labelEn": "Stockholders' Equity",
            "values": [scale_mil(eq_m.get(d)) for d in target_ends], "isHighlight": True,
            "hintVi": "Giá trị sổ sách thuộc về cổ đông (= Tổng Tài sản − Tổng Nợ phải trả).",
        })

        cfo_m = sec_pick_flow_series(us_gaap, ["NetCashProvidedByUsedInOperatingActivities"], target_ends)
        capex_m = sec_pick_flow_series(
            us_gaap,
            ["PaymentsToAcquirePropertyPlantAndEquipment", "PaymentsToAcquireProductiveAssets"],
            target_ends,
        )
        # Negate US CapEx so cash outflow is negative, matching VN convention
        capex_neg_m = {d: -abs(v) for d, v in capex_m.items()}
        cfi_m = sec_pick_flow_series(us_gaap, ["NetCashProvidedByUsedInInvestingActivities"], target_ends)
        cff_m = sec_pick_flow_series(us_gaap, ["NetCashProvidedByUsedInFinancingActivities"], target_ends)
        da_m = sec_pick_flow_series(us_gaap, ["DepreciationDepletionAndAmortization", "DepreciationAndAmortization"], target_ends)

        fcf_vals = [
            scale_mil(cfo_m[d] - abs(capex_m[d])) if (d in cfo_m and d in capex_m) else None
            for d in target_ends
        ]

        cash_lines = [
            {"key": "cfo", "labelVi": "Lưu chuyển tiền thuần từ HĐKD (CFO)", "labelEn": "Operating Cash Flow",
             "values": [scale_mil(cfo_m.get(d)) for d in target_ends], "isHighlight": True,
             "hintVi": "Dòng tiền mặt thực sự thu về từ hoạt động kinh doanh lõi từng quý (đã tách YTD)."},
        ]
        if da_m:
            cash_lines.append({
                "key": "depreciation", "labelVi": "Khấu hao tài sản", "labelEn": "Depreciation & Amortization",
                "values": [scale_mil(da_m.get(d)) for d in target_ends], "isHighlight": False,
                "hintVi": "Chi phí khấu hao cộng lại vào dòng tiền; dùng để tính EBITDA.",
            })
        cash_lines.extend([
            {"key": "capex", "labelVi": "Chi đầu tư TSCĐ & Hạ tầng (CapEx)", "labelEn": "Capital Expenditures",
             "values": [scale_mil(capex_neg_m.get(d)) for d in target_ends], "isHighlight": False,
             "hintVi": "Tiền chi đầu tư nhà máy, máy chủ AI, trung tâm dữ liệu (số âm biểu thị tiền chi ra)."},
            {"key": "fcf", "labelVi": "Dòng tiền tự do (FCF)", "labelEn": "Free Cash Flow",
             "values": fcf_vals, "isHighlight": True,
             "hintVi": "FCF = CFO − CapEx: lượng tiền mặt tự do dùng để mua lại cổ phiếu, trả cổ tức hoặc M&A."},
            {"key": "cfi", "labelVi": "Lưu chuyển tiền thuần từ HĐ đầu tư (CFI)", "labelEn": "Investing Cash Flow",
             "values": [scale_mil(cfi_m.get(d)) for d in target_ends], "isHighlight": False,
             "hintVi": "Bao gồm CapEx và hoạt động mua/bán trái phiếu, thâu tóm công ty."},
            {"key": "cff", "labelVi": "Lưu chuyển tiền thuần từ HĐ tài chính (CFF)", "labelEn": "Financing Cash Flow",
             "values": [scale_mil(cff_m.get(d)) for d in target_ends], "isHighlight": False,
             "hintVi": "Chủ yếu là chi mua lại cổ phiếu quỹ (buyback), trả cổ tức và phát hành/trả nợ."},
            {"key": "endingCash", "labelVi": "Tiền mặt cuối kỳ", "labelEn": "Ending Cash & Equivalents",
             "values": [scale_mil(pure_cash_m.get(d)) for d in target_ends], "isHighlight": True,
             "hintVi": "Số dư tiền và tương đương tiền tại cuối mỗi quý."},
        ])

    # Build ratios
    line_map = {ln["key"]: ln["values"] for ln in (income_lines + balance_lines + cash_lines)}
    rev_key = "toi" if is_bank else "revenue"
    rev_vals = line_map[rev_key]
    ni_vals = line_map["netIncome"]
    cfo_vals = line_map["cfo"]
    eq_vals = line_map["equity"]
    asset_vals = line_map["totalAssets"]
    gp_vals = line_map.get("grossProfit", [])

    ttm_ni = sum_last_n(ni_vals, 4)
    ttm_rev = sum_last_n(rev_vals, 4)
    ttm_cfo = sum_last_n(cfo_vals, 4)

    latest_eq = eq_vals[-1]
    prev_yr_eq = eq_vals[-5] if len(eq_vals) >= 5 else None
    avg_eq = ((latest_eq + prev_yr_eq) / 2.0) if (latest_eq is not None and prev_yr_eq is not None) else latest_eq

    latest_assets = asset_vals[-1]
    prev_yr_assets = asset_vals[-5] if len(asset_vals) >= 5 else None
    avg_assets = ((latest_assets + prev_yr_assets) / 2.0) if (latest_assets is not None and prev_yr_assets is not None) else latest_assets

    market_cap = clean_num((price * shares_out) / 1e6, 1) if (price is not None and shares_out) else None
    eps_ttm = clean_num((ttm_ni * 1e6) / latest_diluted_shares, 2) if (ttm_ni is not None and latest_diluted_shares) else None
    bvps = clean_num((latest_eq * 1e6) / shares_out, 2) if (latest_eq is not None and shares_out) else None

    pe = safe_div(market_cap, ttm_ni, 1.0, 2) if (ttm_ni is not None and ttm_ni > 0) else None
    pb = safe_div(market_cap, latest_eq, 1.0, 2) if (latest_eq is not None and latest_eq > 0) else None
    roe = safe_div(ttm_ni, avg_eq, 100.0, 1)
    roa = safe_div(ttm_ni, avg_assets, 100.0, 1)

    gross_margin = safe_div(gp_vals[-1], rev_vals[-1], 100.0, 1) if (not is_bank and gp_vals) else None
    net_margin = safe_div(ni_vals[-1], rev_vals[-1], 100.0, 1)

    if is_bank or is_brk:
        debt_to_equity = None
        current_ratio = None
    else:
        st_d = (line_map.get("shortTermDebt", [None])[-1] or 0.0) if "shortTermDebt" in line_map else 0.0
        # Add short-term debt directly from st_debt_m if not separate line
        if st_d == 0.0 and latest_date in st_debt_m:
            st_d = scale_mil(st_debt_m[latest_date]) or 0.0
        lt_d = line_map.get("longTermDebt", [None])[-1] or 0.0
        debt_to_equity = safe_div(st_d + lt_d, latest_eq, 1.0, 2) if latest_eq else None
        ca = line_map.get("currentAssets", [None])[-1]
        cl = line_map.get("currentLiabilities", [None])[-1]
        current_ratio = safe_div(ca, cl, 1.0, 2)

    cfo_to_ni = safe_div(ttm_cfo, ttm_ni, 1.0, 2) if (not is_bank and ttm_ni is not None and ttm_ni > 0) else None

    # EV/EBITDA for non-financial US
    ev_ebitda = None
    if not is_bank and not is_brk and market_cap is not None:
        ttm_opinc = sum_last_n(line_map.get("operatingIncome", []), 4)
        ttm_da = sum_last_n(line_map.get("depreciation", []), 4)
        if ttm_opinc is not None and ttm_da is not None and (ttm_opinc + ttm_da) > 0:
            st_d_val = scale_mil(st_debt_m.get(latest_date, 0.0)) or 0.0
            lt_d_val = line_map.get("longTermDebt", [None])[-1] or 0.0
            cash_val = line_map.get("cashAndEquivalents", [None])[-1] or 0.0
            ev = market_cap + st_d_val + lt_d_val - cash_val
            ev_ebitda = safe_div(ev, ttm_opinc + ttm_da, 1.0, 2)

    # Dividend Yield from SEC cash dividends (last 4 quarters)
    div_m = sec_pick_flow_series(us_gaap, ["PaymentsOfDividends", "PaymentsOfDividendsCommonStock"], target_ends)
    div_vals = [scale_mil(div_m.get(d)) for d in target_ends]
    ttm_div = sum_last_n(div_vals, 4)
    div_yield = safe_div(ttm_div, market_cap, 100.0, 2) if (ttm_div is not None and ttm_div > 0 and market_cap) else 0.0
    if ticker in ("AMZN", "BRK-B"):
        div_yield = 0.0

    rev_yoy = yoy_pct(rev_vals)
    ni_yoy = yoy_pct(ni_vals)

    # Sector extra KPIs
    extras: list[dict[str, str]] = []
    extra_ctx: dict[str, Optional[float]] = {}
    if is_bank:
        ttm_opex = sum_last_n(line_map.get("opex", []), 4)
        ttm_prov = sum_last_n(line_map.get("provision", []), 4)
        cir = safe_div(ttm_opex, ttm_rev, 100.0, 1)
        loans_g = line_map.get("customerLoansGross", [None])[-1]
        deps = line_map.get("customerDeposits", [None])[-1]
        ldr = safe_div(loans_g, deps, 100.0, 1)
        prov_toi = safe_div(ttm_prov, ttm_rev, 100.0, 1)
        extra_ctx.update({"cir": cir, "ldr": ldr, "prov_toi": prov_toi})
        if cir is not None:
            extras.append({
                "label": "CIR (Chi phí/Thu nhập)",
                "value": f"{cir:.1f}%",
                "status": "good" if cir < 56 else ("warn" if cir > 65 else "neutral"),
            })
        if ldr is not None:
            extras.append({
                "label": "LDR (Cho vay/Tiền gửi)",
                "value": f"{ldr:.1f}%",
                "status": "good" if ldr <= 85 else ("warn" if ldr > 100 else "neutral"),
            })
        if prov_toi is not None:
            extras.append({
                "label": "Dự phòng / TOI",
                "value": f"{prov_toi:.1f}%",
                "status": "good" if prov_toi < 10 else ("warn" if prov_toi > 20 else "neutral"),
            })
    else:
        ttm_opinc = sum_last_n(line_map.get("operatingIncome", []), 4)
        ebit_margin = safe_div(ttm_opinc, ttm_rev, 100.0, 1)
        cash_val = line_map.get("cashAndEquivalents", [None])[-1] or 0.0
        st_d_val = (scale_mil(st_debt_m.get(latest_date, 0.0)) or 0.0) if not is_brk else 0.0
        lt_d_val = (line_map.get("longTermDebt", [None])[-1] or 0.0) if not is_brk else 0.0
        net_cash = clean_num(cash_val - st_d_val - lt_d_val, 1)
        extra_ctx["net_cash"] = net_cash
        if ebit_margin is not None:
            extras.append({
                "label": "Biên EBIT (4 quý)",
                "value": f"{ebit_margin:.1f}%",
                "status": "good" if ebit_margin >= 15 else ("warn" if ebit_margin < 6 else "neutral"),
            })
        if not is_brk and net_cash is not None:
            nc_st = "good" if net_cash > 0 else ("warn" if (latest_eq and net_cash < -0.5 * latest_eq) else "neutral")
            prefix = "+" if net_cash > 0 else ("-" if net_cash < 0 else "")
            extras.append({
                "label": "Tiền mặt ròng",
                "value": f"{prefix}${abs(net_cash)/1000:.1f}B" if abs(net_cash) >= 1000 else f"{prefix}${abs(net_cash):.0f}M",
                "status": nc_st,
            })
        if is_brk:
            eq_port = line_map.get("equityPortfolio", [None])[-1]
            if eq_port is not None:
                extras.append({
                    "label": "Danh mục cổ phiếu",
                    "value": f"${eq_port/1000:.1f}B",
                    "status": "good",
                })
        ttm_fcf = sum_last_n(line_map.get("fcf", []), 4)
        if ttm_fcf is not None:
            fcf_sign = "-" if ttm_fcf < 0 else ""
            extras.append({
                "label": "FCF (4 quý)",
                "value": f"{fcf_sign}${abs(ttm_fcf)/1000:.1f}B" if abs(ttm_fcf) >= 1000 else f"{fcf_sign}${abs(ttm_fcf):.0f}M",
                "status": "good" if ttm_fcf > 0 else "warn",
            })

    ratios: dict[str, Any] = {
        "pe": pe,
        "pb": pb,
        "evEbitda": ev_ebitda,
        "roe": roe,
        "roa": roa,
        "grossMargin": gross_margin,
        "netMargin": net_margin,
        "debtToEquity": debt_to_equity,
        "currentRatio": current_ratio,
        "eps": eps_ttm,
        "bvps": bvps,
        "dividendYield": div_yield,
        "revenueYoY": rev_yoy,
        "netIncomeYoY": ni_yoy,
        "cfoToNetIncome": cfo_to_ni,
        "extra": extras,
    }

    takeaways = build_takeaways(
        ticker=ticker,
        sector=sector,
        currency="USD",
        unit="triệu USD",
        latest_period=latest_period,
        ratios=ratios,
        rev_vals=rev_vals,
        ni_vals=ni_vals,
        cfo_vals=cfo_vals,
        extra_ctx=extra_ctx,
    )

    return {
        "ticker": ticker,
        "nameVi": cfg["nameVi"],
        "nameEn": cfg["nameEn"],
        "market": "US",
        "exchange": cfg["exchange"],
        "sectorKey": sector,
        "sectorNameVi": SECTOR_NAMES_VI[sector],
        "industryDetailVi": cfg["industryDetailVi"],
        "currency": "USD",
        "statementUnit": "triệu USD",
        "price": price,
        "priceChangePct": price_chg,
        "marketCap": market_cap,
        "latestPeriod": latest_period,
        "latestFiscalDate": latest_date,
        "reportType": "QUARTER",
        "sourceName": "SEC EDGAR XBRL & Yahoo Finance",
        "officialUrl": f"https://www.sec.gov/edgar/browse/?CIK={cik}",
        "summaryVi": cfg["summaryVi"],
        "beginnerTakeaways": takeaways,
        "ratios": ratios,
        "periods": periods,
        "incomeStatement": income_lines,
        "balanceSheet": balance_lines,
        "cashFlow": cash_lines,
    }


# ---------------------------------------------------------------------------
# Atomic Write & Entrypoint
# ---------------------------------------------------------------------------

def atomic_write_json(path: Path, payload: Any) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    fd, tmp_path = tempfile.mkstemp(prefix=f".{path.name}.", dir=str(path.parent))
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as f:
            json.dump(payload, f, ensure_ascii=False, indent=2, allow_nan=False)
            f.write("\n")
        os.chmod(tmp_path, 0o644)
        os.replace(tmp_path, path)
    except Exception:
        if os.path.exists(tmp_path):
            os.unlink(tmp_path)
        raise


def load_previous_reports() -> dict[str, dict[str, Any]]:
    if not REPORTS_PATH.exists():
        return {}
    try:
        with REPORTS_PATH.open("r", encoding="utf-8") as f:
            data = json.load(f)
        if isinstance(data, dict) and "companies" in data:
            data = data["companies"]
        if isinstance(data, list):
            return {c["ticker"]: c for c in data if isinstance(c, dict) and "ticker" in c}
    except Exception:
        pass
    return {}


def main() -> int:
    prev_map = load_previous_reports()
    now_utc = dt.datetime.now(dt.timezone.utc)
    now_vn = now_utc + dt.timedelta(hours=7)
    date_gte = (now_utc.date() - dt.timedelta(days=900)).strftime("%Y-%m-%d")

    reports: list[dict[str, Any]] = []
    failures: list[str] = []

    print(f"[FinLedger] Starting data refresh at {now_vn.strftime('%d/%m/%Y %H:%M (GMT+7)')}...", flush=True)

    # 1. Vietnam HOSE (18 companies)
    for ticker, sector in VN_COMPANIES:
        try:
            rep = fetch_vn_company(ticker, sector, date_gte)
            reports.append(rep)
            print(f"  [OK]   {ticker:5s} ({rep['latestPeriod']})", flush=True)
        except Exception as exc:
            failures.append(f"{ticker}: {exc}")
            if ticker in prev_map:
                print(f"  [WARN] {ticker} failed ({exc}); preserving previous snapshot.", flush=True)
                reports.append(prev_map[ticker])
            else:
                print(f"  [ERR]  {ticker} failed ({exc}) with no cached fallback.", flush=True)
        time.sleep(0.08)

    # 2. US Megacaps SEC EDGAR (8 companies)
    for cfg in US_COMPANIES:
        ticker = cfg["ticker"]
        try:
            rep = fetch_us_company(cfg)
            reports.append(rep)
            print(f"  [OK]   {ticker:5s} ({rep['latestPeriod']})", flush=True)
        except Exception as exc:
            failures.append(f"{ticker}: {exc}")
            if ticker in prev_map:
                print(f"  [WARN] {ticker} failed ({exc}); preserving previous snapshot.", flush=True)
                reports.append(prev_map[ticker])
            else:
                print(f"  [ERR]  {ticker} failed ({exc}) with no cached fallback.", flush=True)

    vn_count = sum(1 for r in reports if r.get("market") == "VN")
    us_count = sum(1 for r in reports if r.get("market") == "US")

    meta = {
        "appVersion": APP_VERSION,
        "updatedAt": now_utc.strftime("%Y-%m-%dT%H:%M:%SZ"),
        "updatedAtVn": now_vn.strftime("%d/%m/%Y %H:%M (GMT+7)"),
        "totalCompanies": len(reports),
        "vnCount": vn_count,
        "usCount": us_count,
        "sources": [
            {"name": "Simplize Company API (HOSE)", "url": "https://simplize.vn"},
            {"name": "VNDirect Finfo Financial Statements v4", "url": "https://www.vndirect.com.vn"},
            {"name": "SEC EDGAR XBRL CompanyFacts", "url": "https://www.sec.gov/edgar"},
            {"name": "Yahoo Finance Market Quotes", "url": "https://finance.yahoo.com"},
        ],
        "autoUpdateSchedule": "Tự động cập nhật hàng ngày lúc 07:30 GMT+7 qua GitHub Actions",
    }

    if reports:
        atomic_write_json(REPORTS_PATH, reports)
        atomic_write_json(META_PATH, meta)

    # Print summary verification table
    print("\n" + "=" * 102)
    print(f"{'TICKER':6s} {'MKT':3s} {'SECTOR':20s} {'PERIOD':7s} {'QTRS':4s} {'PRICE':10s} {'REV/TOI':11s} {'NET_INC':10s} {'CFO':10s} {'P/E':6s} {'ROE%':6s}")
    print("-" * 102)
    for r in reports:
        is_lines = {ln["key"]: ln["values"] for ln in r["incomeStatement"]}
        cf_lines = {ln["key"]: ln["values"] for ln in r["cashFlow"]}
        rev_v = (is_lines.get("revenue") or is_lines.get("toi") or is_lines.get("operatingRevenue") or [None])[-1]
        ni_v = (is_lines.get("netIncome") or [None])[-1]
        cfo_v = (cf_lines.get("cfo") or [None])[-1]
        pr = r.get("price")
        pr_s = f"{pr:,.0f}" if r["currency"] == "VND" and pr is not None else (f"${pr:.2f}" if pr is not None else "—")
        pe = r["ratios"].get("pe")
        roe = r["ratios"].get("roe")
        print(
            f"{r['ticker']:6s} {r['market']:3s} {r['sectorKey']:20s} {r['latestPeriod']:7s} "
            f"{len(r['periods']):4d} {pr_s:10s} "
            f"{str(rev_v) if rev_v is not None else '—':>11s} "
            f"{str(ni_v) if ni_v is not None else '—':>10s} "
            f"{str(cfo_v) if cfo_v is not None else '—':>10s} "
            f"{f'{pe:.1f}' if pe is not None else '—':>6s} "
            f"{f'{roe:.1f}' if roe is not None else '—':>6s}"
        )
    print("=" * 102)
    print(f"Summary: total={len(reports)} (VN={vn_count}, US={us_count}), failures={len(failures)}")
    if failures:
        print("Failures:", "; ".join(failures))
    return 0 if len(reports) >= 24 else 1


if __name__ == "__main__":
    sys.exit(main())
