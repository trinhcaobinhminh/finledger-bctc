# FinLedger BCTC — Mini App Học & Đọc Báo Cáo Tài Chính Hàng Ngày

**FinLedger BCTC** là ứng dụng web & PWA (Progressive Web App) chuẩn biên tập tài chính giúp người mới học đọc hiểu Báo cáo Tài chính (BCTC) bài bản từ A–Z và tra cứu số liệu thực tế đa quý của 26 doanh nghiệp niêm yết đầu ngành tại Việt Nam (HOSE) và Hoa Kỳ (SEC EDGAR).

🌐 **Trải nghiệm trực tuyến & Cài đặt PWA:** [https://trinhcaobinhminh.github.io/finledger-bctc/](https://trinhcaobinhminh.github.io/finledger-bctc/)

---

## 1. Tính năng nổi bật

1. **Hôm nay (Nhật ký Đọc BCTC 15 phút):**
   - Quy trình đọc 3 bước mỗi ngày đi kèm bộ đếm chuỗi ngày (Streak) lưu cục bộ trên thiết bị.
   - Watchlist cổ phiếu quan tâm và danh sách BCTC vừa đồng bộ (lọc Việt Nam / Quốc tế) kèm nút **Cập nhật ngay** bỏ qua cache.
   - Góc **Thuật ngữ hôm nay** và thanh tiến độ hoàn thành 6 chương học A–Z.
2. **Học A–Z (Giáo trình chuẩn VAS & US GAAP):**
   - **Lộ trình A–Z:** 6 chương trực quan kèm sơ đồ SVG tương tác và bài trắc nghiệm 10 câu có giải thích chi tiết.
   - **Bóc tách BCTC mẫu:** Bấm trực tiếp vào 18 chỉ tiêu cốt lõi trên BCĐKT, KQKD và LCTT để xem ý nghĩa tiếng Việt dễ hiểu, dấu hiệu tốt, cảnh báo đỏ và liên kết chéo giữa các báo cáo.
   - **Đọc theo 8 Ngành:** Playbook thực chiến cho Ngân hàng, Sản xuất, Tiêu dùng & Bán lẻ, Công nghệ, Bất động sản, Chứng khoán, Năng lượng & Tiện ích, Logistics & Bảo hiểm.
3. **Thư viện BCTC Doanh nghiệp (26 mã Việt Nam & Mỹ):**
   - Tìm kiếm không dấu tiếng Việt, lọc theo thị trường, 8 nhóm ngành, Watchlist và sắp xếp theo Vốn hóa / ROE / P/E / Kỳ mới nhất.
   - Trang chi tiết doanh nghiệp gồm: thẻ **Đọc nhanh cho người mới** sinh trực tiếp từ số liệu thật, dải chỉ số tài chính & chỉ số đặc thù ngành (`CIR`, `LDR`, `Margin/VCSH`, `FVTPL/Tổng TS`, `Biên EBIT`, `Tiền mặt ròng`), biểu đồ SVG 6 quý, và bảng KQKD / BCĐKT / LCTT có nút `[?]` giải thích từng dòng.
4. **Thuật ngữ & 4 Máy tính Tài chính:**
   - Từ điển 62 thuật ngữ đầu tư – kế toán có công thức, ví dụ Việt Nam và ngưỡng tham chiếu.
   - Tích hợp 4 công cụ tính nhanh: Định giá P/E & P/B, Phân tích DuPont ROE, Biên lợi nhuận & FCF, Lãi kép & Tái đầu tư.
5. **Cài App Mobile (PWA & Capacitor):**
   - Hỗ trợ cài đặt thành ứng dụng độc lập trên Android/iOS, chạy offline nhờ Service Worker (`public/sw.js`).

---

## 2. Cài đặt thành App trên Điện thoại (PWA)

Ứng dụng sử dụng Web App Manifest (`public/manifest.webmanifest`) và Service Worker để hoạt động mượt mà ở chế độ toàn màn hình và truy cập offline dữ liệu đã tải.

### Android (Google Chrome / Edge)
1. Mở đường dẫn `https://trinhcaobinhminh.github.io/finledger-bctc/` bằng trình duyệt **Chrome**.
2. Bấm vào nút **Cài App ngay** trong tab **Cài App** (hoặc mở menu `⋮` góc trên phải Chrome).
3. Chọn **Cài đặt ứng dụng (Install app)** → **Cài đặt**.
4. Biểu tượng **FinLedger BCTC** sẽ xuất hiện trên màn hình chính như một ứng dụng Android thực thụ.

### iOS (Safari trên iPhone / iPad)
1. Mở đường dẫn `https://trinhcaobinhminh.github.io/finledger-bctc/` bằng trình duyệt **Safari** (lưu ý dùng Safari, không dùng trình duyệt mở trong ứng dụng khác).
2. Chạm biểu tượng **Chia sẻ (Share)** ở thanh dưới cùng (hình ô vuông có mũi tên hướng lên).
3. Cuộn xuống chọn **Thêm vào Màn hình chính (Add to Home Screen)**.
4. Bấm **Thêm (Add)** ở góc trên bên phải để hoàn tất.

---

## 3. Đóng gói App Native (.APK / .IPA) với Capacitor

File cấu hình [`capacitor.config.json`](./capacitor.config.json) đã được thiết lập sẵn (`appId: "vn.finledger.bctc"`, `appName: "FinLedger BCTC"`, `webDir: "dist"`).

```bash
# 1. Cài đặt Capacitor CLI & platform (nếu chưa cài)
npm install @capacitor/core
npm install -D @capacitor/cli
npm install @capacitor/android @capacitor/ios

# 2. Khởi tạo dự án native lần đầu
npx cap add android
npx cap add ios   # Chỉ chạy trên macOS có Xcode

# 3. Build bundle Vite và đồng bộ vào native project
npx tsc --noEmit && npm run build
npx cap sync

# 4. Mở Android Studio / Xcode để build file .apk / .ipa
npx cap open android
npx cap open ios
```

---

## 4. Pipeline Cập nhật Dữ liệu Tự động

Dữ liệu tài chính được tạo bởi [`scripts/fetch_financials.py`](./scripts/fetch_financials.py) (thuần Python 3 thư viện chuẩn, không phụ thuộc gói ngoài) và ghi nguyên tử ra:
- [`public/data/reports.json`](./public/data/reports.json): Dữ liệu 6 quý gần nhất (xếp từ cũ đến mới) của 26 doanh nghiệp.
- [`public/data/meta.json`](./public/data/meta.json): Thời điểm đồng bộ (UTC & GMT+7) và thống kê nguồn dữ liệu.

### Lịch chạy tự động trên GitHub Actions
- [`.github/workflows/update-financials.yml`](./.github/workflows/update-financials.yml): Tự động chạy mỗi ngày lúc **07:30 GMT+7** (`cron: '30 0 * * *'`) hoặc chạy tay qua `workflow_dispatch`. Nếu `public/data/` có thay đổi, workflow sẽ commit lên nhánh `main` và chạy tiếp job `deploy-pages` để build lại bản sản xuất và xuất bản lên GitHub Pages trực tiếp.
- [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml): Tự động build (`npx tsc --noEmit && npm run build`) và deploy `./dist` lên GitHub Pages mỗi khi có commit đẩy lên `main`.

### Chạy cập nhật dữ liệu cục bộ (Local)
```bash
python3 scripts/fetch_financials.py
npm install
npm run dev
```

---

## 5. Nguồn dữ liệu & Miễn trừ trách nhiệm

- **Thị trường Việt Nam (18 mã HOSE):**
  - *Công nghệ:* `FPT`
  - *Ngân hàng:* `VCB`, `TCB`, `MBB`, `ACB`
  - *Sản xuất & Vật liệu:* `HPG`, `DGC`
  - *Tiêu dùng & Bán lẻ:* `VNM`, `MSN`, `MWG`, `PNJ`
  - *Bất động sản:* `VHM`, `NLG`
  - *Chứng khoán:* `SSI`, `VCI`
  - *Năng lượng & Tiện ích:* `GAS`, `REE`
  - *Logistics & Cảng biển:* `GMD`
  - *Nguồn:* Simplize Company Summary API (`simplize.vn`) & VNDirect Finfo v4 (`api-finfo.vndirect.com.vn`), quy mô BCTC quy đổi theo đơn vị **tỷ VND**.
- **Thị trường Hoa Kỳ (8 mã Megacap):**
  - `AAPL`, `MSFT`, `NVDA`, `GOOGL`, `AMZN`, `META`, `JPM`, `BRK-B`
  - *Nguồn:* Official SEC EDGAR XBRL CompanyFacts (`data.sec.gov`, tách chuẩn quý độc lập & khử lũy kế YTD 6M/9M/12M) và Yahoo Finance Chart API, quy mô BCTC theo đơn vị **triệu USD**.

> **Lưu ý:** Toàn bộ nội dung và số liệu trên FinLedger BCTC phục vụ mục đích học tập, nghiên cứu phân tích báo cáo tài chính và thực hành đọc số liệu niêm yết; không phải lời khuyên đầu tư tài chính.
