import React, { useMemo, useState } from 'react';
import { GLOSSARY_CATEGORY_LABELS, GLOSSARY_TERMS } from '../data/glossary';
import { CompanyReport, DataMeta } from '../data/types';
import {
  formatMarketCap,
  formatPct,
  formatPrice,
  formatRatio,
  formatTodayHeaderVi,
} from '../utils/format';
import { DailyChecklistState } from '../utils/storage';
import { IconCheck, IconRefresh, IconStar } from '../components/Icons';

interface HomePageProps {
  meta: DataMeta | null;
  companies: CompanyReport[];
  loading: boolean;
  refreshing: boolean;
  error: string | null;
  onRefresh: () => void;
  watchlist: string[];
  onToggleWatchlist: (ticker: string) => void;
  completedChapters: number[];
  checklist: DailyChecklistState;
  onToggleStep: (stepId: string) => void;
  onNavigate: (hash: string) => void;
}

const DAILY_STEPS = [
  {
    id: 'step-macro',
    title: 'Bước 1 (3 phút): Kiểm tra Watchlist & BCTC vừa cập nhật',
    detail: 'Quét qua biến động giá, kỳ báo cáo mới nhất và dòng tiền của 2–3 mã đang theo dõi.',
  },
  {
    id: 'step-learn',
    title: 'Bước 2 (7 phút): Đọc 1 chương Lộ trình A–Z hoặc Playbook Ngành',
    detail: 'Củng cố nguyên lý đọc Bảng Cân đối, KQKD, LCTT hoặc bẫy kế toán đặc thù ngành.',
  },
  {
    id: 'step-drill',
    title: 'Bước 3 (5 phút): Soi sâu 1 doanh nghiệp & đối chiếu Thuật ngữ',
    detail: 'Mở bảng KQKD/BCĐKT/LCTT nhiều quý, kiểm tra CFO/LNST và tỷ lệ Nợ vay trên VCSH.',
  },
];

export const HomePage: React.FC<HomePageProps> = ({
  meta,
  companies,
  loading,
  refreshing,
  error,
  onRefresh,
  watchlist,
  onToggleWatchlist,
  completedChapters,
  checklist,
  onToggleStep,
  onNavigate,
}) => {
  const [marketFilter, setMarketFilter] = useState<'ALL' | 'VN' | 'US'>('ALL');

  const todayTerm = useMemo(() => {
    if (!GLOSSARY_TERMS.length) return null;
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const dayOfYear = Math.floor((now.getTime() - start.getTime()) / 86400000);
    return GLOSSARY_TERMS[dayOfYear % GLOSSARY_TERMS.length];
  }, []);

  const watchlistCompanies = useMemo(() => {
    const map = new Map(companies.map((c) => [c.ticker, c]));
    return watchlist
      .map((t) => map.get(t))
      .filter((c): c is CompanyReport => Boolean(c));
  }, [companies, watchlist]);

  const filteredCompanies = useMemo(() => {
    if (marketFilter === 'ALL') {
      const vn = companies.filter((c) => c.market === 'VN').slice(0, 8);
      const us = companies.filter((c) => c.market === 'US').slice(0, 4);
      return [...vn, ...us];
    }
    return companies.filter((c) => c.market === marketFilter);
  }, [companies, marketFilter]);

  const chapterPct = Math.round((completedChapters.length / 6) * 100);
  const stepsDoneCount = checklist.steps.length;

  return (
    <div>
      <section className="page-masthead">
        <div>
          <span className="page-kicker">Bản tin đọc BCTC mỗi ngày · {formatTodayHeaderVi()}</span>
          <h1>Nhật ký Đọc BCTC Hôm nay</h1>
          <p className="page-subtitle">
            Duy trì thói quen 15 phút đọc báo cáo tài chính chuẩn mực: học nền tảng từ A–Z và soi
            số liệu niêm yết Việt Nam (HOSE) &amp; Quốc tế (SEC EDGAR).
          </p>
        </div>

        <div className="masthead-actions">
          <div className="sync-meta-block">
            <div>Cập nhật tự động hàng ngày (07:30 GMT+7)</div>
            <div className="mono" style={{ color: 'var(--ink)', fontWeight: 600 }}>
              {meta?.updatedAtVn || (loading ? 'Đang tải dữ liệu...' : 'Chưa có mốc đồng bộ')}
            </div>
          </div>
          <button
            id="refresh-data-btn"
            type="button"
            className="btn btn-primary"
            onClick={onRefresh}
            disabled={refreshing}
          >
            <IconRefresh size={15} />
            <span>{refreshing ? 'Đang cập nhật...' : 'Cập nhật ngay'}</span>
          </button>
        </div>
      </section>

      {error && (
        <div className="callout callout--warn" style={{ marginBottom: '20px' }}>
          <div className="callout-title">Lưu ý đồng bộ dữ liệu</div>
          <div className="callout-body">{error}</div>
        </div>
      )}

      {/* Top asymmetric editorial workspace */}
      <section className="grid-asymmetric section-block">
        {/* Left: Daily 3-step reading habit + streak */}
        <div className="paper-card paper-card--ruled">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '12px',
              flexWrap: 'wrap',
            }}
          >
            <div>
              <h2 style={{ fontSize: '1.22rem' }}>Thói quen đọc BCTC 15 phút hôm nay</h2>
              <span style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                Hoàn thành {stepsDoneCount}/3 bước để duy trì chuỗi ngày đọc liên tiếp
              </span>
            </div>
            <span className="badge badge-brass mono">
              Chuỗi {checklist.streak} ngày
            </span>
          </div>

          <div className="progress-track" style={{ marginBottom: '14px' }}>
            <div
              className="progress-fill"
              style={{ width: `${Math.round((stepsDoneCount / 3) * 100)}%` }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {DAILY_STEPS.map((step) => {
              const isDone = checklist.steps.includes(step.id);
              return (
                <button
                  key={step.id}
                  id={`daily-${step.id}`}
                  type="button"
                  className={`checklist-item ${isDone ? 'is-done' : ''}`}
                  onClick={() => onToggleStep(step.id)}
                  aria-pressed={isDone}
                >
                  <span className="check-box">{isDone && <IconCheck size={14} />}</span>
                  <span>
                    <span
                      style={{
                        display: 'block',
                        fontWeight: 600,
                        fontSize: '0.9rem',
                        color: 'var(--ink)',
                        textDecoration: isDone ? 'line-through' : 'none',
                      }}
                    >
                      {step.title}
                    </span>
                    <span
                      style={{
                        display: 'block',
                        fontSize: '0.82rem',
                        color: 'var(--ink-secondary)',
                        marginTop: '2px',
                      }}
                    >
                      {step.detail}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Learning Progress + Term of the Day */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="paper-card paper-card--brass">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '8px',
              }}
            >
              <h2 style={{ fontSize: '1.1rem' }}>Tiến độ Học A–Z</h2>
              <span className="mono" style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent)' }}>
                {completedChapters.length}/6 chương ({chapterPct}%)
              </span>
            </div>
            <div className="progress-track" style={{ marginBottom: '12px' }}>
              <div className="progress-fill" style={{ width: `${chapterPct}%` }} />
            </div>
            <p style={{ fontSize: '0.85rem', marginBottom: '12px' }}>
              {completedChapters.length === 6
                ? 'Bạn đã hoàn thành toàn bộ 6 chương A–Z! Hãy thực hành soi BCTC 8 ngành.'
                : 'Học có hệ thống 4 bộ BCTC, 18 dòng mẫu tương tác và 12 cảnh báo đỏ tại Việt Nam.'}
            </p>
            <button
              id="home-go-learn-btn"
              type="button"
              className="btn btn-sm"
              onClick={() => onNavigate('#/learn')}
            >
              {completedChapters.length > 0 ? 'Tiếp tục Lộ trình A–Z' : 'Bắt đầu Học từ A–Z'}
            </button>
          </div>

          {todayTerm && (
            <div className="paper-card">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '6px',
                }}
              >
                <span className="badge badge-good">Thuật ngữ hôm nay</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }}>
                  {GLOSSARY_CATEGORY_LABELS[todayTerm.category]}
                </span>
              </div>
              <h3 style={{ fontSize: '1.08rem', marginBottom: '4px' }}>
                {todayTerm.term}
                {todayTerm.shortCode ? ` (${todayTerm.shortCode})` : ''}
              </h3>
              <p style={{ fontSize: '0.86rem', marginBottom: '10px' }}>{todayTerm.summary}</p>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <button
                  id="home-open-glossary-btn"
                  type="button"
                  className="btn btn-sm"
                  onClick={() => onNavigate('#/glossary')}
                >
                  Tra cứu Thuật ngữ
                </button>
                {todayTerm.calculatorId && (
                  <button
                    id="home-open-term-calc-btn"
                    type="button"
                    className="btn btn-sm btn-ghost"
                    onClick={() =>
                      onNavigate(`#/glossary?calc=${todayTerm.calculatorId}`)
                    }
                  >
                    Mở máy tính thực hành
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Watchlist quick bar */}
      <section className="section-block">
        <div className="section-header">
          <h2 style={{ fontSize: '1.2rem' }}>Danh sách Theo dõi (Watchlist)</h2>
          <button
            id="home-manage-watchlist-btn"
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => onNavigate('#/corps')}
          >
            Chọn thêm mã →
          </button>
        </div>

        {watchlistCompanies.length === 0 ? (
          <div className="paper-muted">
            <p>
              Chưa có mã nào trong Watchlist. Bấm biểu tượng ngôi sao ở danh sách doanh nghiệp bên
              dưới để ghim mã bạn đọc hàng ngày.
            </p>
          </div>
        ) : (
          <div className="chip-row">
            {watchlistCompanies.map((c) => {
              const chg = c.priceChangePct;
              const isPos = typeof chg === 'number' && chg >= 0;
              return (
                <button
                  key={c.ticker}
                  id={`watchlist-pill-${c.ticker}`}
                  type="button"
                  className="chip"
                  onClick={() => onNavigate(`#/corps/${c.ticker}`)}
                >
                  <span className="ticker-code">{c.ticker}</span>
                  <span className="mono" style={{ fontSize: '0.8rem' }}>
                    {formatPrice(c.price, c.currency)}
                  </span>
                  {typeof chg === 'number' && (
                    <span
                      className={`mono ${isPos ? 'pos-text' : 'neg-text'}`}
                      style={{ fontSize: '0.78rem', fontWeight: 600 }}
                    >
                      {formatPct(chg, { withSign: true, decimals: 2 })}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Recently Updated BCTC table */}
      <section className="section-block">
        <div className="section-header" style={{ flexWrap: 'wrap' }}>
          <div>
            <h2 style={{ fontSize: '1.25rem' }}>
              BCTC Doanh nghiệp Mới Cập nhật ({meta?.totalCompanies ?? companies.length})
            </h2>
            <span className="section-meta">
              {meta
                ? `${meta.vnCount} mã Việt Nam (HOSE) · ${meta.usCount} mã Quốc tế (SEC EDGAR)`
                : 'Nguồn dữ liệu niêm yết Việt Nam & Mỹ'}
            </span>
          </div>

          <div className="segmented-tabs" role="tablist" aria-label="Lọc thị trường">
            <button
              id="home-filter-all"
              type="button"
              role="tab"
              aria-selected={marketFilter === 'ALL'}
              className={`segmented-tab ${marketFilter === 'ALL' ? 'is-active' : ''}`}
              onClick={() => setMarketFilter('ALL')}
            >
              Tất cả ({companies.length})
            </button>
            <button
              id="home-filter-vn"
              type="button"
              role="tab"
              aria-selected={marketFilter === 'VN'}
              className={`segmented-tab ${marketFilter === 'VN' ? 'is-active' : ''}`}
              onClick={() => setMarketFilter('VN')}
            >
              Việt Nam ({companies.filter((c) => c.market === 'VN').length})
            </button>
            <button
              id="home-filter-us"
              type="button"
              role="tab"
              aria-selected={marketFilter === 'US'}
              className={`segmented-tab ${marketFilter === 'US' ? 'is-active' : ''}`}
              onClick={() => setMarketFilter('US')}
            >
              Quốc tế ({companies.filter((c) => c.market === 'US').length})
            </button>
          </div>
        </div>

        {loading && companies.length === 0 ? (
          <div className="paper-card">
            <p>Đang tải dữ liệu BCTC niêm yết...</p>
          </div>
        ) : (
          <div className="table-scroll">
            <table className="ledger-table ledger-table--sticky" id="home-recent-table">
              <thead>
                <tr>
                  <th scope="col">Mã &amp; Doanh nghiệp</th>
                  <th scope="col">Kỳ mới nhất</th>
                  <th scope="col">Giá</th>
                  <th scope="col">Vốn hóa</th>
                  <th scope="col">P/E</th>
                  <th scope="col">ROE</th>
                  <th scope="col">TT Doanh thu</th>
                  <th scope="col">Theo dõi</th>
                </tr>
              </thead>
              <tbody>
                {filteredCompanies.map((c) => {
                  const isStar = watchlist.includes(c.ticker);
                  const chg = c.priceChangePct;
                  const revYoY = c.ratios.revenueYoY;
                  return (
                    <tr key={c.ticker}>
                      <td>
                        <button
                          id={`home-open-corp-${c.ticker}`}
                          type="button"
                          onClick={() => onNavigate(`#/corps/${c.ticker}`)}
                          style={{
                            background: 'transparent',
                            border: 'none',
                            padding: 0,
                            textAlign: 'left',
                            display: 'block',
                            width: '100%',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span className="ticker-code" style={{ color: 'var(--accent)' }}>
                              {c.ticker}
                            </span>
                            <span className="badge">{c.exchange}</span>
                          </div>
                          <div style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)', marginTop: '2px' }}>
                            {c.nameVi}
                          </div>
                        </button>
                      </td>
                      <td className="mono">{c.latestPeriod}</td>
                      <td className="num">
                        <div>{formatPrice(c.price, c.currency)}</div>
                        {typeof chg === 'number' && (
                          <div
                            style={{ fontSize: '0.75rem' }}
                            className={chg >= 0 ? 'pos-text' : 'neg-text'}
                          >
                            {formatPct(chg, { withSign: true, decimals: 2 })}
                          </div>
                        )}
                      </td>
                      <td className="num">
                        {formatMarketCap(c.marketCap, c.currency, c.statementUnit)}
                      </td>
                      <td className="num">{formatRatio(c.ratios.pe, 'x', 1)}</td>
                      <td className="num">{formatPct(c.ratios.roe)}</td>
                      <td
                        className={`num ${
                          typeof revYoY === 'number'
                            ? revYoY >= 0
                              ? 'pos-text'
                              : 'neg-text'
                            : ''
                        }`}
                      >
                        {formatPct(revYoY, { withSign: true })}
                      </td>
                      <td>
                        <button
                          id={`home-star-${c.ticker}`}
                          type="button"
                          className="btn btn-ghost btn-icon"
                          onClick={() => onToggleWatchlist(c.ticker)}
                          aria-label={
                            isStar
                              ? `Bỏ ${c.ticker} khỏi Watchlist`
                              : `Thêm ${c.ticker} vào Watchlist`
                          }
                          style={{ color: isStar ? 'var(--brass)' : 'var(--ink-muted)' }}
                        >
                          <IconStar size={16} filled={isStar} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <div style={{ marginTop: '14px', display: 'flex', justifyContent: 'flex-end' }}>
          <button
            id="home-view-all-corps-btn"
            type="button"
            className="btn"
            onClick={() => onNavigate('#/corps')}
          >
            Mở toàn bộ {companies.length} Doanh nghiệp →
          </button>
        </div>
      </section>
    </div>
  );
};
