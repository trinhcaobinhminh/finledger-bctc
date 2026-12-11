import React, { useMemo, useState } from 'react';
import { SECTOR_PLAYBOOKS } from '../data/sectors';
import { CompanyReport, SectorKey } from '../data/types';
import {
  formatMarketCap,
  formatPct,
  formatPrice,
  formatRatio,
  parsePeriodSortValue,
} from '../utils/format';
import { matchesSearch } from '../utils/search';
import { IconSearch, IconStar, IconX } from '../components/Icons';

type SortOption = 'marketCap' | 'roe' | 'pe' | 'period';

interface CorpsPageProps {
  companies: CompanyReport[];
  loading: boolean;
  watchlist: string[];
  onToggleWatchlist: (ticker: string) => void;
  onNavigate: (hash: string) => void;
}

export const CorpsPage: React.FC<CorpsPageProps> = ({
  companies,
  loading,
  watchlist,
  onToggleWatchlist,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');
  const [market, setMarket] = useState<'ALL' | 'VN' | 'US'>('ALL');
  const [sector, setSector] = useState<'ALL' | SectorKey>('ALL');
  const [onlyWatchlist, setOnlyWatchlist] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('marketCap');

  const filtered = useMemo(() => {
    const list = companies.filter((c) => {
      if (market !== 'ALL' && c.market !== market) return false;
      if (sector !== 'ALL' && c.sectorKey !== sector) return false;
      if (onlyWatchlist && !watchlist.includes(c.ticker)) return false;
      return matchesSearch(
        query,
        c.ticker,
        c.nameVi,
        c.nameEn,
        c.sectorNameVi,
        c.industryDetailVi,
        c.exchange
      );
    });

    const sorted = [...list];
    sorted.sort((a, b) => {
      if (sortBy === 'roe') {
        return (b.ratios.roe ?? -9999) - (a.ratios.roe ?? -9999);
      }
      if (sortBy === 'pe') {
        const pa = a.ratios.pe !== null && a.ratios.pe > 0 ? a.ratios.pe : 99999;
        const pb = b.ratios.pe !== null && b.ratios.pe > 0 ? b.ratios.pe : 99999;
        return pa - pb;
      }
      if (sortBy === 'period') {
        return (
          parsePeriodSortValue(b.latestPeriod) - parsePeriodSortValue(a.latestPeriod)
        );
      }
      // marketCap: convert USD million to approximate tỷ VND for unified sort, or keep VND/USD rough order
      const capA = (a.marketCap ?? 0) * (a.currency === 'USD' ? 25.4 : 1);
      const capB = (b.marketCap ?? 0) * (b.currency === 'USD' ? 25.4 : 1);
      return capB - capA;
    });
    return sorted;
  }, [companies, market, sector, onlyWatchlist, watchlist, query, sortBy]);

  return (
    <div>
      <section className="page-masthead">
        <div>
          <span className="page-kicker">Báo cáo Tài chính Niêm yết Đa quý</span>
          <h1>Thư viện BCTC Doanh nghiệp</h1>
          <p className="page-subtitle">
            Tra cứu nhanh KQKD, Bảng Cân đối Kế toán, Lưu chuyển Tiền tệ và phân tích cho người mới
            của {companies.length} doanh nghiệp đầu ngành tại Việt Nam (HOSE) và Mỹ (SEC EDGAR).
          </p>
        </div>
        <div className="masthead-actions">
          <span className="badge mono">{filtered.length} kết quả</span>
        </div>
      </section>

      {/* Search & Filter Toolbar */}
      <div className="paper-card section-block" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
          <div className="search-box">
            <span className="search-box-icon">
              <IconSearch size={17} />
            </span>
            <input
              id="corps-search-input"
              type="search"
              className="input"
              placeholder="Tìm mã CP, tên công ty, ngành (vd: FPT, ngan hang, ban le, Apple)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <button
                id="corps-search-clear"
                type="button"
                className="search-clear-btn"
                onClick={() => setQuery('')}
                aria-label="Xóa từ khóa"
              >
                <IconX size={15} />
              </button>
            )}
          </div>

          <div style={{ minWidth: '190px' }}>
            <select
              id="corps-sector-select"
              className="select"
              aria-label="Lọc theo ngành"
              value={sector}
              onChange={(e) => setSector(e.target.value as 'ALL' | SectorKey)}
            >
              <option value="ALL">Tất cả 8 ngành</option>
              {SECTOR_PLAYBOOKS.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.nameVi}
                </option>
              ))}
            </select>
          </div>

          <div style={{ minWidth: '185px' }}>
            <select
              id="corps-sort-select"
              className="select"
              aria-label="Sắp xếp doanh nghiệp"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
            >
              <option value="marketCap">Sắp xếp: Vốn hóa lớn nhất</option>
              <option value="roe">Sắp xếp: ROE cao nhất</option>
              <option value="pe">Sắp xếp: P/E thấp nhất</option>
              <option value="period">Sắp xếp: Kỳ mới nhất</option>
            </select>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', justifyContent: 'space-between' }}>
          <div className="chip-row">
            <button
              id="corps-market-all"
              type="button"
              className={`chip ${market === 'ALL' ? 'is-active' : ''}`}
              onClick={() => setMarket('ALL')}
            >
              Tất cả ({companies.length})
            </button>
            <button
              id="corps-market-vn"
              type="button"
              className={`chip ${market === 'VN' ? 'is-active' : ''}`}
              onClick={() => setMarket('VN')}
            >
              Việt Nam HOSE ({companies.filter((c) => c.market === 'VN').length})
            </button>
            <button
              id="corps-market-us"
              type="button"
              className={`chip ${market === 'US' ? 'is-active' : ''}`}
              onClick={() => setMarket('US')}
            >
              Quốc tế SEC ({companies.filter((c) => c.market === 'US').length})
            </button>
          </div>

          <button
            id="corps-watchlist-toggle"
            type="button"
            className={`chip ${onlyWatchlist ? 'is-active' : ''}`}
            onClick={() => setOnlyWatchlist((prev) => !prev)}
          >
            <IconStar size={14} filled={onlyWatchlist} />
            <span>Chỉ xem Watchlist ({watchlist.length})</span>
          </button>
        </div>
      </div>

      {loading && companies.length === 0 ? (
        <div className="paper-card">
          <p>Đang tải danh sách doanh nghiệp...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="paper-card">
          <h3>Không tìm thấy doanh nghiệp phù hợp</h3>
          <p style={{ marginTop: '6px' }}>
            Thử xóa bộ lọc ngành hoặc gõ lại mã cổ phiếu như FPT, VCB, HPG, SSI, AAPL.
          </p>
        </div>
      ) : (
        <div className="corp-grid">
          {filtered.map((c) => {
            const isStar = watchlist.includes(c.ticker);
            const chg = c.priceChangePct;
            return (
              <article key={c.ticker} className="corp-card">
                <div className="corp-card-top">
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '7px', flexWrap: 'wrap' }}>
                      <span className="ticker-code" style={{ fontSize: '1.05rem' }}>
                        {c.ticker}
                      </span>
                      <span className="badge">{c.exchange}</span>
                      <span className="badge badge-brass mono">{c.latestPeriod}</span>
                    </div>
                    <h2
                      style={{
                        fontSize: '1rem',
                        fontFamily: 'var(--font-sans)',
                        fontWeight: 600,
                        marginTop: '6px',
                      }}
                    >
                      {c.nameVi}
                    </h2>
                    <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', marginTop: '2px' }}>
                      {c.sectorNameVi}
                    </div>
                  </div>

                  <button
                    id={`corps-star-${c.ticker}`}
                    type="button"
                    className="btn btn-ghost btn-icon"
                    onClick={() => onToggleWatchlist(c.ticker)}
                    aria-label={isStar ? `Bỏ theo dõi ${c.ticker}` : `Theo dõi ${c.ticker}`}
                    style={{ color: isStar ? 'var(--brass)' : 'var(--ink-muted)' }}
                  >
                    <IconStar size={17} filled={isStar} />
                  </button>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <div>
                    <span className="mono" style={{ fontSize: '1.05rem', fontWeight: 700 }}>
                      {formatPrice(c.price, c.currency)}
                    </span>
                    {typeof chg === 'number' && (
                      <span
                        className={`mono ${chg >= 0 ? 'pos-text' : 'neg-text'}`}
                        style={{ marginLeft: '8px', fontSize: '0.8rem', fontWeight: 600 }}
                      >
                        {formatPct(chg, { withSign: true, decimals: 2 })}
                      </span>
                    )}
                  </div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }} className="mono">
                    {formatMarketCap(c.marketCap, c.currency, c.statementUnit)}
                  </span>
                </div>

                <p
                  style={{
                    fontSize: '0.83rem',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {c.summaryVi}
                </p>

                <div className="corp-card-metrics">
                  <div>
                    <div className="metric-mini-label">P/E</div>
                    <div className="metric-mini-val">{formatRatio(c.ratios.pe, 'x', 1)}</div>
                  </div>
                  <div>
                    <div className="metric-mini-label">ROE</div>
                    <div className="metric-mini-val">{formatPct(c.ratios.roe)}</div>
                  </div>
                  <div>
                    <div className="metric-mini-label">TT DT YoY</div>
                    <div
                      className={`metric-mini-val ${
                        typeof c.ratios.revenueYoY === 'number'
                          ? c.ratios.revenueYoY >= 0
                            ? 'pos-text'
                            : 'neg-text'
                          : ''
                      }`}
                    >
                      {formatPct(c.ratios.revenueYoY, { withSign: true })}
                    </div>
                  </div>
                </div>

                <button
                  id={`corps-open-${c.ticker}`}
                  type="button"
                  className="btn"
                  style={{ width: '100%', marginTop: 'auto' }}
                  onClick={() => onNavigate(`#/corps/${c.ticker}`)}
                >
                  Đọc BCTC chi tiết →
                </button>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
