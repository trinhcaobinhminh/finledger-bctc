import React, { useState } from 'react';
import { CompanyReport } from '../data/types';
import {
  formatEPS,
  formatMarketCap,
  formatPct,
  formatPrice,
  formatRatio,
} from '../utils/format';
import { CorpCharts } from '../components/CorpCharts';
import { StatementTable } from '../components/StatementTable';
import { IconArrowLeft, IconExternal, IconStar } from '../components/Icons';

type StmtTab = 'is' | 'bs' | 'cf';

interface CorpDetailProps {
  corp: CompanyReport | undefined;
  loading: boolean;
  watchlist: string[];
  onToggleWatchlist: (ticker: string) => void;
  onNavigate: (hash: string) => void;
}

export const CorpDetail: React.FC<CorpDetailProps> = ({
  corp,
  loading,
  watchlist,
  onToggleWatchlist,
  onNavigate,
}) => {
  const [stmtTab, setStmtTab] = useState<StmtTab>('is');

  if (loading && !corp) {
    return (
      <div className="paper-card">
        <h1>Đang tải BCTC doanh nghiệp...</h1>
        <p style={{ marginTop: '8px' }}>Vui lòng đợi trong giây lát.</p>
      </div>
    );
  }

  if (!corp) {
    return (
      <div className="paper-card">
        <h1>Không tìm thấy mã doanh nghiệp</h1>
        <p style={{ marginTop: '8px', marginBottom: '14px' }}>
          Mã chứng khoán này chưa có trong danh sách 26 doanh nghiệp theo dõi hiện tại.
        </p>
        <button
          id="detail-notfound-back-btn"
          type="button"
          className="btn btn-primary"
          onClick={() => onNavigate('#/corps')}
        >
          <IconArrowLeft size={16} />
          <span>Quay lại Thư viện Doanh nghiệp</span>
        </button>
      </div>
    );
  }

  const isStar = watchlist.includes(corp.ticker);
  const chg = corp.priceChangePct;

  const statusMeta = (status: 'good' | 'neutral' | 'warn') => {
    if (status === 'good') return { label: 'Điểm tích cực', cls: 'badge-good' };
    if (status === 'warn') return { label: 'Điểm cần lưu ý', cls: 'badge-warn' };
    return { label: 'Trung tính', cls: 'badge' };
  };

  return (
    <div>
      {/* Top Action Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '10px',
          marginBottom: '16px',
        }}
      >
        <button
          id="corp-back-btn"
          type="button"
          className="btn btn-sm"
          onClick={() => onNavigate('#/corps')}
        >
          <IconArrowLeft size={15} />
          <span>Danh sách doanh nghiệp</span>
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <button
            id="corp-star-btn"
            type="button"
            className="btn btn-sm"
            onClick={() => onToggleWatchlist(corp.ticker)}
          >
            <IconStar size={15} filled={isStar} />
            <span>{isStar ? 'Đang theo dõi' : 'Thêm Watchlist'}</span>
          </button>

          <a
            id="corp-official-url"
            href={corp.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-sm"
          >
            <span>Nguồn gốc ({corp.sourceName})</span>
            <IconExternal size={14} />
          </a>
        </div>
      </div>

      {/* Editorial Company Masthead */}
      <section className="page-masthead">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '6px' }}>
            <span className="badge badge-brass mono">{corp.exchange}</span>
            <span className="badge mono">Kỳ {corp.latestPeriod}</span>
            <span className="badge mono">{corp.latestFiscalDate}</span>
            <button
              id="corp-sector-link"
              type="button"
              className="badge badge-good"
              style={{ border: 'none', cursor: 'pointer' }}
              onClick={() =>
                onNavigate(`#/learn?sub=sectors&sector=${corp.sectorKey}`)
              }
            >
              Ngành: {corp.sectorNameVi} →
            </button>
          </div>

          <h1>
            <span className="mono" style={{ fontSize: '0.88em', color: 'var(--accent)' }}>
              {corp.ticker}
            </span>{' '}
            — {corp.nameVi}
          </h1>
          <p className="page-subtitle">
            {corp.nameEn} · {corp.industryDetailVi}
          </p>
        </div>

        <div className="corp-price-block">
          <div className="mono" style={{ fontSize: '1.55rem', fontWeight: 700, color: 'var(--ink)' }}>
            {formatPrice(corp.price, corp.currency)}
          </div>
          <div className="corp-price-sub">
            {typeof chg === 'number' && (
              <span className={`mono ${chg >= 0 ? 'pos-text' : 'neg-text'}`} style={{ fontWeight: 600 }}>
                {formatPct(chg, { withSign: true, decimals: 2 })}
              </span>
            )}
            <span style={{ color: 'var(--ink-muted)' }} className="mono">
              Vốn hóa: {formatMarketCap(corp.marketCap, corp.currency, corp.statementUnit)}
            </span>
          </div>
        </div>
      </section>

      {/* Đọc nhanh cho người mới */}
      <section className="section-block">
        <div className="paper-card paper-card--ruled">
          <h2 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>
            Đọc nhanh cho người mới
          </h2>
          <p style={{ marginBottom: '14px', color: 'var(--ink)' }}>{corp.summaryVi}</p>

          <div className="grid-2">
            {corp.beginnerTakeaways.map((tk, idx) => {
              const sm = statusMeta(tk.status);
              return (
                <div key={idx} className="paper-muted">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                    <strong style={{ fontSize: '0.9rem', color: 'var(--ink)' }}>
                      {tk.title}
                    </strong>
                    <span className={`badge ${sm.cls}`}>{sm.label}</span>
                  </div>
                  <p style={{ fontSize: '0.85rem' }}>{tk.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Key Ratios Strip */}
      <section className="section-block">
        <div className="section-header">
          <h2 style={{ fontSize: '1.15rem' }}>Chỉ số Tài chính &amp; Đặc thù Ngành</h2>
          <span className="section-meta">Kỳ mới nhất: {corp.latestPeriod}</span>
        </div>

        <div className="ratios-grid">
          <div className="ratio-cell">
            <div className="ratio-label">P/E</div>
            <div className="ratio-value">{formatRatio(corp.ratios.pe, 'x', 1)}</div>
          </div>
          <div className="ratio-cell">
            <div className="ratio-label">P/B</div>
            <div className="ratio-value">{formatRatio(corp.ratios.pb, 'x', 2)}</div>
          </div>
          <div className="ratio-cell">
            <div className="ratio-label">EV/EBITDA</div>
            <div className="ratio-value">{formatRatio(corp.ratios.evEbitda, 'x', 1)}</div>
          </div>
          <div className="ratio-cell">
            <div className="ratio-label">ROE</div>
            <div className="ratio-value">{formatPct(corp.ratios.roe)}</div>
          </div>
          <div className="ratio-cell">
            <div className="ratio-label">ROA</div>
            <div className="ratio-value">{formatPct(corp.ratios.roa)}</div>
          </div>
          <div className="ratio-cell">
            <div className="ratio-label">Biên LN gộp</div>
            <div className="ratio-value">{formatPct(corp.ratios.grossMargin)}</div>
          </div>
          <div className="ratio-cell">
            <div className="ratio-label">Biên LN ròng</div>
            <div className="ratio-value">{formatPct(corp.ratios.netMargin)}</div>
          </div>
          <div className="ratio-cell">
            <div className="ratio-label">Nợ / VCSH</div>
            <div className="ratio-value">{formatRatio(corp.ratios.debtToEquity)}</div>
          </div>
          <div className="ratio-cell">
            <div className="ratio-label">Thanh toán NH</div>
            <div className="ratio-value">{formatRatio(corp.ratios.currentRatio)}</div>
          </div>
          <div className="ratio-cell">
            <div className="ratio-label">EPS</div>
            <div className="ratio-value">{formatEPS(corp.ratios.eps, corp.currency)}</div>
          </div>
          <div className="ratio-cell">
            <div className="ratio-label">BVPS</div>
            <div className="ratio-value">{formatEPS(corp.ratios.bvps, corp.currency)}</div>
          </div>
          <div className="ratio-cell">
            <div className="ratio-label">Tăng trưởng DT YoY</div>
            <div
              className={`ratio-value ${
                typeof corp.ratios.revenueYoY === 'number'
                  ? corp.ratios.revenueYoY >= 0
                    ? 'pos-text'
                    : 'neg-text'
                  : ''
              }`}
            >
              {formatPct(corp.ratios.revenueYoY, { withSign: true })}
            </div>
          </div>
          <div className="ratio-cell">
            <div className="ratio-label">Tăng trưởng LN YoY</div>
            <div
              className={`ratio-value ${
                typeof corp.ratios.netIncomeYoY === 'number'
                  ? corp.ratios.netIncomeYoY >= 0
                    ? 'pos-text'
                    : 'neg-text'
                  : ''
              }`}
            >
              {formatPct(corp.ratios.netIncomeYoY, { withSign: true })}
            </div>
          </div>
          <div className="ratio-cell">
            <div className="ratio-label">CFO / LNST</div>
            <div
              className={`ratio-value ${
                typeof corp.ratios.cfoToNetIncome === 'number'
                  ? corp.ratios.cfoToNetIncome >= 0.8
                    ? 'pos-text'
                    : 'warn-text'
                  : ''
              }`}
            >
              {formatRatio(corp.ratios.cfoToNetIncome)}
            </div>
          </div>
          <div className="ratio-cell">
            <div className="ratio-label">Tỷ suất cổ tức</div>
            <div className="ratio-value">{formatPct(corp.ratios.dividendYield)}</div>
          </div>

          {corp.ratios.extra?.map((ex) => (
            <div key={ex.label} className="ratio-cell">
              <div className="ratio-label" style={{ display: 'flex', justifyContent: 'space-between', gap: '4px' }}>
                <span>{ex.label}</span>
              </div>
              <div
                className={`ratio-value ${
                  ex.status === 'good'
                    ? 'pos-text'
                    : ex.status === 'warn'
                      ? 'warn-text'
                      : ''
                }`}
              >
                {ex.value}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Multi-quarter Chart */}
      <CorpCharts corp={corp} />

      {/* Full Multi-Quarter Statements */}
      <section className="paper-card section-block">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            marginBottom: '16px',
          }}
        >
          <h2 style={{ fontSize: '1.2rem' }}>Bảng Báo cáo Tài chính Chi tiết</h2>

          <div className="segmented-tabs" role="tablist" aria-label="Chọn báo cáo tài chính">
            <button
              id="stmt-tab-is"
              type="button"
              role="tab"
              aria-selected={stmtTab === 'is'}
              className={`segmented-tab ${stmtTab === 'is' ? 'is-active' : ''}`}
              onClick={() => setStmtTab('is')}
            >
              Kết quả Kinh doanh (KQKD)
            </button>
            <button
              id="stmt-tab-bs"
              type="button"
              role="tab"
              aria-selected={stmtTab === 'bs'}
              className={`segmented-tab ${stmtTab === 'bs' ? 'is-active' : ''}`}
              onClick={() => setStmtTab('bs')}
            >
              Cân đối Kế toán (BCĐKT)
            </button>
            <button
              id="stmt-tab-cf"
              type="button"
              role="tab"
              aria-selected={stmtTab === 'cf'}
              className={`segmented-tab ${stmtTab === 'cf' ? 'is-active' : ''}`}
              onClick={() => setStmtTab('cf')}
            >
              Lưu chuyển Tiền tệ (LCTT)
            </button>
          </div>
        </div>

        {stmtTab === 'is' && (
          <StatementTable
            tableId="corp-table-is"
            lines={corp.incomeStatement}
            periods={corp.periods}
            unit={corp.statementUnit}
          />
        )}
        {stmtTab === 'bs' && (
          <StatementTable
            tableId="corp-table-bs"
            lines={corp.balanceSheet}
            periods={corp.periods}
            unit={corp.statementUnit}
          />
        )}
        {stmtTab === 'cf' && (
          <StatementTable
            tableId="corp-table-cf"
            lines={corp.cashFlow}
            periods={corp.periods}
            unit={corp.statementUnit}
          />
        )}
      </section>
    </div>
  );
};
