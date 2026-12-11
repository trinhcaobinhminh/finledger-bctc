import React from 'react';
import { DataMeta } from '../data/types';
import { IconRefresh, IconSmartphone } from '../components/Icons';

export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

interface MobileGuidePageProps {
  installPrompt: BeforeInstallPromptEvent | null;
  onTriggerInstall: () => void;
  isStandalone: boolean;
  swRegistered: boolean;
  isOffline: boolean;
  meta: DataMeta | null;
  refreshing: boolean;
  onRefresh: () => void;
}

export const MobileGuidePage: React.FC<MobileGuidePageProps> = ({
  installPrompt,
  onTriggerInstall,
  isStandalone,
  swRegistered,
  isOffline,
  meta,
  refreshing,
  onRefresh,
}) => {
  return (
    <div>
      <section className="page-masthead">
        <div>
          <span className="page-kicker">Progressive Web App &amp; Capacitor Native</span>
          <h1>Cài App Mobile &amp; Đồng bộ Offline</h1>
          <p className="page-subtitle">
            Cài FinLedger trực tiếp lên màn hình chính điện thoại Android và iPhone để đọc BCTC
            toàn màn hình, mở tức thì kể cả khi mất mạng và tự động cập nhật số liệu mới mỗi ngày.
          </p>
        </div>

        <div className="masthead-actions">
          {installPrompt && !isStandalone && (
            <button
              id="pwa-install-btn"
              type="button"
              className="btn btn-primary"
              onClick={onTriggerInstall}
            >
              <IconSmartphone size={16} />
              <span>Cài FinLedger lên màn hình chính</span>
            </button>
          )}
        </div>
      </section>

      {/* Diagnostic Status Strip */}
      <section className="paper-card paper-card--ruled section-block">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            marginBottom: '14px',
          }}
        >
          <h2 style={{ fontSize: '1.18rem' }}>Trạng thái Ứng dụng &amp; Bộ nhớ đệm Offline</h2>
          <button
            id="mobile-sync-now-btn"
            type="button"
            className="btn btn-sm"
            onClick={onRefresh}
            disabled={refreshing}
          >
            <IconRefresh size={14} />
            <span>{refreshing ? 'Đang kiểm tra...' : 'Kiểm tra & Tải bản mới nhất'}</span>
          </button>
        </div>

        <div className="ratios-grid">
          <div className="ratio-cell">
            <div className="ratio-label">Chế độ chạy</div>
            <div className="ratio-value" style={{ fontSize: '0.9rem', fontFamily: 'var(--font-sans)' }}>
              {isStandalone ? 'App Độc lập (Standalone)' : 'Trình duyệt Web'}
            </div>
          </div>
          <div className="ratio-cell">
            <div className="ratio-label">Service Worker (Offline)</div>
            <div
              className={`ratio-value ${swRegistered ? 'pos-text' : ''}`}
              style={{ fontSize: '0.9rem', fontFamily: 'var(--font-sans)' }}
            >
              {swRegistered ? 'Đã kích hoạt' : 'Đang khởi tạo'}
            </div>
          </div>
          <div className="ratio-cell">
            <div className="ratio-label">Kết nối mạng</div>
            <div
              className={`ratio-value ${isOffline ? 'warn-text' : 'pos-text'}`}
              style={{ fontSize: '0.9rem', fontFamily: 'var(--font-sans)' }}
            >
              {isOffline ? 'Offline (dùng cache)' : 'Trực tuyến (Online)'}
            </div>
          </div>
          <div className="ratio-cell">
            <div className="ratio-label">Lần đồng bộ dữ liệu</div>
            <div className="ratio-value" style={{ fontSize: '0.84rem' }}>
              {meta?.updatedAtVn || 'Đang tải...'}
            </div>
          </div>
        </div>

        {installPrompt && !isStandalone ? (
          <div className="callout" style={{ marginTop: '14px' }}>
            <div className="callout-title">Trình duyệt hỗ trợ cài đặt trực tiếp 1 chạm</div>
            <div className="callout-body">
              Bạn có thể bấm nút <strong>“Cài FinLedger lên màn hình chính”</strong> ở góc trên để
              tạo biểu tượng FinLedger ngay lập tức trên Android/Desktop Chrome.
            </div>
          </div>
        ) : isStandalone ? (
          <div className="callout" style={{ marginTop: '14px' }}>
            <div className="callout-title">Bạn đang dùng ở chế độ App độc lập</div>
            <div className="callout-body">
              Dữ liệu BCTC sẽ tự động lấy bản mới nhất mỗi khi có mạng và lưu lại để bạn xem ngay
              cả trên máy bay hay khi mạng yếu.
            </div>
          </div>
        ) : null}
      </section>

      {/* Step-by-step OS Guides */}
      <section className="grid-2 section-block">
        <div className="paper-card">
          <span className="badge badge-good" style={{ marginBottom: '8px' }}>
            Android · Chrome / Edge
          </span>
          <h2 style={{ fontSize: '1.22rem', marginBottom: '12px' }}>
            Hướng dẫn cài trên Android
          </h2>

          <ol className="step-list">
            <li className="step-item">
              <span className="step-num">1</span>
              <div>
                <strong style={{ display: 'block', color: 'var(--ink)' }}>
                  Mở bằng Google Chrome hoặc Edge
                </strong>
                <span style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
                  Truy cập địa chỉ FinLedger bằng Chrome trên điện thoại Android.
                </span>
              </div>
            </li>
            <li className="step-item">
              <span className="step-num">2</span>
              <div>
                <strong style={{ display: 'block', color: 'var(--ink)' }}>
                  Chạm menu ba chấm (⋮) góc trên bên phải
                </strong>
                <span style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
                  Hoặc bấm thẳng nút “Cài FinLedger” nếu thanh thông báo phía trên xuất hiện.
                </span>
              </div>
            </li>
            <li className="step-item">
              <span className="step-num">3</span>
              <div>
                <strong style={{ display: 'block', color: 'var(--ink)' }}>
                  Chọn “Cài đặt ứng dụng” / “Thêm vào màn hình chính”
                </strong>
                <span style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
                  Xác nhận nút <strong>Cài đặt (Install)</strong> trên hộp thoại bật lên.
                </span>
              </div>
            </li>
            <li className="step-item">
              <span className="step-num">4</span>
              <div>
                <strong style={{ display: 'block', color: 'var(--ink)' }}>
                  Mở biểu tượng FinLedger trên màn hình chính
                </strong>
                <span style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
                  Ứng dụng chạy toàn màn hình không thanh địa chỉ, lưu sẵn Watchlist và tiến độ học.
                </span>
              </div>
            </li>
          </ol>
        </div>

        <div className="paper-card">
          <span className="badge badge-brass" style={{ marginBottom: '8px' }}>
            iPhone / iPad · Bắt buộc dùng Safari
          </span>
          <h2 style={{ fontSize: '1.22rem', marginBottom: '12px' }}>
            Hướng dẫn cài trên iOS (iPhone)
          </h2>

          <ol className="step-list">
            <li className="step-item">
              <span className="step-num">1</span>
              <div>
                <strong style={{ display: 'block', color: 'var(--ink)' }}>
                  Mở trang web bằng trình duyệt Safari
                </strong>
                <span style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
                  Nếu đang mở từ Zalo/Facebook/Messenger, hãy chọn “Mở bằng Safari” vì iOS chỉ cho
                  phép thêm App từ Safari.
                </span>
              </div>
            </li>
            <li className="step-item">
              <span className="step-num">2</span>
              <div>
                <strong style={{ display: 'block', color: 'var(--ink)' }}>
                  Chạm biểu tượng Chia sẻ (Share ⬆) ở thanh dưới cùng
                </strong>
                <span style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
                  Hình ô vuông có mũi tên hướng lên ở giữa thanh điều hướng Safari.
                </span>
              </div>
            </li>
            <li className="step-item">
              <span className="step-num">3</span>
              <div>
                <strong style={{ display: 'block', color: 'var(--ink)' }}>
                  Cuộn xuống chọn “Thêm vào MH chính” (Add to Home Screen)
                </strong>
                <span style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
                  Kiểm tra biểu tượng sổ cái vàng trên nền xanh lục FinLedger và nhấn{' '}
                  <strong>Thêm (Add)</strong>.
                </span>
              </div>
            </li>
            <li className="step-item">
              <span className="step-num">4</span>
              <div>
                <strong style={{ display: 'block', color: 'var(--ink)' }}>
                  Mở App từ màn hình chính iPhone
                </strong>
                <span style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
                  Giao diện tối ưu notch &amp; thanh tab 5 nút chạm thoải mái bằng ngón cái.
                </span>
              </div>
            </li>
          </ol>
        </div>
      </section>

      {/* Auto-sync & Developer Capacitor Section */}
      <section className="grid-2 section-block">
        <div className="paper-card">
          <h2 style={{ fontSize: '1.15rem', marginBottom: '8px' }}>
            Cơ chế Tự động Cập nhật Hàng ngày
          </h2>
          <p style={{ fontSize: '0.88rem', marginBottom: '10px' }}>
            Hệ thống GitHub Actions chạy tự động vào{' '}
            <strong className="mono">07:30 sáng (GMT+7)</strong> mỗi ngày để tải giá đóng cửa, tỷ số
            định giá và BCTC quý mới nhất từ HOSE (Simplize / VNDirect) &amp; SEC EDGAR (Mỹ).
          </p>
          <p style={{ fontSize: '0.88rem' }}>
            Trên điện thoại, Service Worker áp dụng chiến lược <strong>Network-First</strong> cho{' '}
            <code>./data/reports.json</code> và <code>./data/meta.json</code>: mỗi lần mở app khi
            có mạng bạn luôn nhận số liệu mới nhất mà không phải cài lại app.
          </p>
        </div>

        <div className="paper-card">
          <h2 style={{ fontSize: '1.15rem', marginBottom: '8px' }}>
            Đóng gói file cài đặt Native (.apk / .ipa) bằng Capacitor
          </h2>
          <p style={{ fontSize: '0.86rem', marginBottom: '10px' }}>
            Dự án đã cấu hình sẵn <code>capacitor.config.json</code> (appId{' '}
            <code>vn.finledger.bctc</code>). Nếu muốn xuất file <code>.apk</code> cài trực tiếp:
          </p>
          <pre
            className="paper-muted mono"
            style={{
              margin: 0,
              fontSize: '0.78rem',
              overflowX: 'auto',
              lineHeight: 1.55,
            }}
          >
{`npm install
npm run build
npm i -D @capacitor/cli @capacitor/core @capacitor/android
npx cap add android
npx cap sync android
npx cap open android`}
          </pre>
        </div>
      </section>
    </div>
  );
};
