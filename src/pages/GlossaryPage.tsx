import React, { useEffect, useMemo, useState } from 'react';
import { GLOSSARY_CATEGORY_LABELS, GLOSSARY_TERMS } from '../data/glossary';
import { GlossaryCategory } from '../data/types';
import { matchesSearch } from '../utils/search';
import { CalculatorId, CalculatorsPanel } from '../components/CalculatorsPanel';
import {
  IconBookmark,
  IconCalculator,
  IconChevronDown,
  IconSearch,
  IconX,
} from '../components/Icons';

interface GlossaryPageProps {
  bookmarks: string[];
  onToggleBookmark: (id: string) => void;
  initialCalc?: CalculatorId | null;
}

const CATEGORIES: GlossaryCategory[] = [
  'valuation',
  'profitability',
  'solvency',
  'cashflow',
  'sector_special',
  'market_trading',
];

export const GlossaryPage: React.FC<GlossaryPageProps> = ({
  bookmarks,
  onToggleBookmark,
  initialCalc = null,
}) => {
  const [viewMode, setViewMode] = useState<'terms' | 'calc'>(
    initialCalc ? 'calc' : 'terms'
  );
  const [activeCalc, setActiveCalc] = useState<CalculatorId>(
    initialCalc || 'valuation'
  );
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'ALL' | GlossaryCategory>('ALL');
  const [onlySaved, setOnlySaved] = useState(false);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (initialCalc) {
      setActiveCalc(initialCalc);
      setViewMode('calc');
    }
  }, [initialCalc]);

  const filteredTerms = useMemo(() => {
    return GLOSSARY_TERMS.filter((t) => {
      if (category !== 'ALL' && t.category !== category) return false;
      if (onlySaved && !bookmarks.includes(t.id)) return false;
      return matchesSearch(
        query,
        t.term,
        t.termEn,
        t.shortCode,
        t.summary,
        t.deepExplain,
        GLOSSARY_CATEGORY_LABELS[t.category]
      );
    });
  }, [query, category, onlySaved, bookmarks]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const openCalculatorFor = (calcId: CalculatorId) => {
    setActiveCalc(calcId);
    setViewMode('calc');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      <section className="page-masthead">
        <div>
          <span className="page-kicker">Từ điển Đầu tư &amp; Công cụ Tính nhanh</span>
          <h1>Thuật ngữ &amp; Máy tính Tài chính</h1>
          <p className="page-subtitle">
            Tra cứu không dấu {GLOSSARY_TERMS.length} thuật ngữ BCTC cốt lõi kèm ví dụ thực tế Việt
            Nam và thực hành ngay với 4 máy tính tài chính.
          </p>
        </div>

        <div className="segmented-tabs" role="tablist" aria-label="Chế độ Thuật ngữ hoặc Máy tính">
          <button
            id="glossary-mode-terms"
            type="button"
            role="tab"
            aria-selected={viewMode === 'terms'}
            className={`segmented-tab ${viewMode === 'terms' ? 'is-active' : ''}`}
            onClick={() => setViewMode('terms')}
          >
            Từ điển ({GLOSSARY_TERMS.length})
          </button>
          <button
            id="glossary-mode-calc"
            type="button"
            role="tab"
            aria-selected={viewMode === 'calc'}
            className={`segmented-tab ${viewMode === 'calc' ? 'is-active' : ''}`}
            onClick={() => setViewMode('calc')}
          >
            4 Máy tính Đầu tư
          </button>
        </div>
      </section>

      {viewMode === 'calc' ? (
        <CalculatorsPanel activeCalc={activeCalc} onSelectCalc={setActiveCalc} />
      ) : (
        <div>
          <div
            className="paper-card section-block"
            style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
              <div className="search-box">
                <span className="search-box-icon">
                  <IconSearch size={17} />
                </span>
                <input
                  id="glossary-search-input"
                  type="search"
                  className="input"
                  placeholder="Tìm thuật ngữ không dấu (vd: roe, bien rong, no xau, fcf, p/e)..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                {query && (
                  <button
                    id="glossary-search-clear"
                    type="button"
                    className="search-clear-btn"
                    onClick={() => setQuery('')}
                    aria-label="Xóa từ khóa"
                  >
                    <IconX size={15} />
                  </button>
                )}
              </div>

              <button
                id="glossary-saved-filter"
                type="button"
                className={`chip ${onlySaved ? 'is-active' : ''}`}
                onClick={() => setOnlySaved((p) => !p)}
              >
                <IconBookmark size={14} />
                <span>Đã lưu ({bookmarks.length})</span>
              </button>
            </div>

            <div className="chip-row">
              <button
                id="glossary-cat-ALL"
                type="button"
                className={`chip ${category === 'ALL' ? 'is-active' : ''}`}
                onClick={() => setCategory('ALL')}
              >
                Tất cả ({GLOSSARY_TERMS.length})
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  id={`glossary-cat-${cat}`}
                  type="button"
                  className={`chip ${category === cat ? 'is-active' : ''}`}
                  onClick={() => setCategory(cat)}
                >
                  {GLOSSARY_CATEGORY_LABELS[cat]}
                </button>
              ))}
            </div>
          </div>

          <div
            style={{
              fontSize: '0.82rem',
              color: 'var(--ink-muted)',
              marginBottom: '12px',
            }}
          >
            Hiển thị <strong style={{ color: 'var(--ink)' }}>{filteredTerms.length}</strong> thuật ngữ
          </div>

          {filteredTerms.length === 0 ? (
            <div className="paper-card">
              <h3>Không có thuật ngữ khớp bộ lọc</h3>
              <p style={{ marginTop: '6px' }}>
                Thử tìm từ khóa ngắn hơn hoặc bỏ chế độ lọc danh mục.
              </p>
            </div>
          ) : (
            <div className="glossary-list">
              {filteredTerms.map((term) => {
                const isOpen = Boolean(expandedIds[term.id]);
                const isBookmarked = bookmarks.includes(term.id);
                return (
                  <article key={term.id} className="glossary-card">
                    <div className="glossary-head">
                      <button
                        id={`glossary-term-${term.id}`}
                        type="button"
                        className="glossary-expand-btn"
                        aria-expanded={isOpen}
                        onClick={() => toggleExpand(term.id)}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                          <span className="badge badge-brass">
                            {GLOSSARY_CATEGORY_LABELS[term.category]}
                          </span>
                          {term.shortCode && (
                            <span className="badge mono">{term.shortCode}</span>
                          )}
                        </div>
                        <h2
                          style={{
                            fontSize: '1.08rem',
                            fontFamily: 'var(--font-sans)',
                            fontWeight: 600,
                            marginTop: '6px',
                          }}
                        >
                          {term.term}{' '}
                          <span style={{ fontWeight: 400, color: 'var(--ink-muted)', fontSize: '0.85rem' }}>
                            · {term.termEn}
                          </span>
                        </h2>
                        <p style={{ fontSize: '0.88rem', marginTop: '4px' }}>
                          {term.summary}
                        </p>
                      </button>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <button
                          id={`glossary-bookmark-${term.id}`}
                          type="button"
                          className="btn btn-ghost btn-icon"
                          onClick={() => onToggleBookmark(term.id)}
                          aria-label={isBookmarked ? `Bỏ lưu ${term.term}` : `Lưu ${term.term}`}
                          style={{
                            color: isBookmarked ? 'var(--accent)' : 'var(--ink-muted)',
                          }}
                        >
                          <IconBookmark size={16} />
                        </button>
                        <button
                          id={`glossary-expand-icon-${term.id}`}
                          type="button"
                          className="btn btn-ghost btn-icon"
                          onClick={() => toggleExpand(term.id)}
                          aria-label={`Mở chi tiết ${term.term}`}
                        >
                          <IconChevronDown
                            size={17}
                            className={`chevron-icon ${isOpen ? 'rotated-icon' : ''}`}
                          />
                        </button>
                      </div>
                    </div>

                    {isOpen && (
                      <div className="glossary-detail">
                        <div>
                          <div className="field-label">Giải thích chuyên sâu</div>
                          <p style={{ fontSize: '0.9rem' }}>{term.deepExplain}</p>
                        </div>

                        <div className="paper-muted">
                          <div className="field-label">Ví dụ đời thường dễ nhớ</div>
                          <p style={{ fontSize: '0.88rem' }}>{term.analogy}</p>
                        </div>

                        {term.formula && (
                          <div className="equation-banner" style={{ marginTop: 0 }}>
                            {term.formula}
                          </div>
                        )}

                        <div className="callout callout--example" style={{ marginTop: 0 }}>
                          <div className="callout-title">Ví dụ tại doanh nghiệp Việt Nam</div>
                          <div className="callout-body">{term.exampleVi}</div>
                        </div>

                        {(term.benchmarkGood || term.benchmarkWarn) && (
                          <div className="grid-2">
                            {term.benchmarkGood && (
                              <div className="callout" style={{ marginTop: 0 }}>
                                <div className="callout-title">Ngưỡng tốt tham khảo</div>
                                <div className="callout-body">{term.benchmarkGood}</div>
                              </div>
                            )}
                            {term.benchmarkWarn && (
                              <div className="callout callout--warn" style={{ marginTop: 0 }}>
                                <div className="callout-title">Ngưỡng cần thận trọng</div>
                                <div className="callout-body">{term.benchmarkWarn}</div>
                              </div>
                            )}
                          </div>
                        )}

                        {term.sectorNote && (
                          <div style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                            <strong>Lưu ý theo ngành:</strong> {term.sectorNote}
                          </div>
                        )}

                        {term.calculatorId && (
                          <div>
                            <button
                              id={`glossary-calc-link-${term.id}`}
                              type="button"
                              className="btn btn-primary btn-sm"
                              onClick={() => openCalculatorFor(term.calculatorId!)}
                            >
                              <IconCalculator size={15} />
                              <span>Mở máy tính thực hành ngay</span>
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
