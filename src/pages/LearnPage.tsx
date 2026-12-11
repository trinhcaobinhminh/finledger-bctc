import React, { useEffect, useMemo, useState } from 'react';
import {
  ANNOTATED_STATEMENT_ITEMS,
  GUIDE_CHAPTERS,
  GUIDE_QUIZ,
} from '../data/guideAZ';
import { SECTOR_PLAYBOOKS } from '../data/sectors';
import { AnnotatedStatementItem, SectorKey } from '../data/types';
import { GuideDiagram } from '../components/GuideDiagrams';
import { IconCheck, IconChevronDown } from '../components/Icons';

type LearnSubTab = 'az' | 'sample' | 'sectors';

interface LearnPageProps {
  completedChapters: number[];
  onToggleChapter: (chapterNum: number) => void;
  quizAnswers: Record<string, number>;
  onSelectQuizAnswer: (questionId: string, optionIndex: number) => void;
  onResetQuiz: () => void;
  initialSubTab?: LearnSubTab;
  initialSector?: SectorKey;
  onNavigate: (hash: string) => void;
}

export const LearnPage: React.FC<LearnPageProps> = ({
  completedChapters,
  onToggleChapter,
  quizAnswers,
  onSelectQuizAnswer,
  onResetQuiz,
  initialSubTab = 'az',
  initialSector = 'banking',
  onNavigate,
}) => {
  const [subTab, setSubTab] = useState<LearnSubTab>(initialSubTab);
  const [openChapter, setOpenChapter] = useState<number>(1);
  const [stmtFilter, setStmtFilter] = useState<'ALL' | 'BS' | 'IS' | 'CF'>('ALL');
  const [selectedItemId, setSelectedItemId] = useState<string>(
    ANNOTATED_STATEMENT_ITEMS[0]?.id || ''
  );
  const [activeSectorKey, setActiveSectorKey] = useState<SectorKey>(initialSector);

  useEffect(() => {
    if (initialSubTab) setSubTab(initialSubTab);
  }, [initialSubTab]);

  useEffect(() => {
    if (initialSector) setActiveSectorKey(initialSector);
  }, [initialSector]);

  const filteredItems = useMemo(() => {
    if (stmtFilter === 'ALL') return ANNOTATED_STATEMENT_ITEMS;
    return ANNOTATED_STATEMENT_ITEMS.filter((i) => i.statement === stmtFilter);
  }, [stmtFilter]);

  const selectedItem: AnnotatedStatementItem | undefined = useMemo(() => {
    return (
      filteredItems.find((i) => i.id === selectedItemId) || filteredItems[0]
    );
  }, [filteredItems, selectedItemId]);

  const activeSector = useMemo(() => {
    return (
      SECTOR_PLAYBOOKS.find((s) => s.key === activeSectorKey) ||
      SECTOR_PLAYBOOKS[0]
    );
  }, [activeSectorKey]);

  const quizScore = useMemo(() => {
    let correct = 0;
    let answered = 0;
    for (const q of GUIDE_QUIZ) {
      if (typeof quizAnswers[q.id] === 'number') {
        answered += 1;
        if (quizAnswers[q.id] === q.correctIndex) correct += 1;
      }
    }
    return { correct, answered, total: GUIDE_QUIZ.length };
  }, [quizAnswers]);

  const stmtBadgeLabel = (s: 'BS' | 'IS' | 'CF') => {
    if (s === 'BS') return 'BCĐKT';
    if (s === 'IS') return 'KQKD';
    return 'LCTT';
  };

  return (
    <div>
      <section className="page-masthead">
        <div>
          <span className="page-kicker">Cẩm nang Nền tảng Chuẩn VAS &amp; IFRS</span>
          <h1>Học Đọc BCTC Từ A Đến Z</h1>
          <p className="page-subtitle">
            Lộ trình 6 chương trực quan, 18 dòng BCTC mẫu giải phẫu tương tác và sổ tay đọc 8
            nhóm ngành đặc thù trên sàn chứng khoán.
          </p>
        </div>

        <div className="masthead-actions">
          <span className="badge badge-good mono">
            Đã đọc {completedChapters.length}/{GUIDE_CHAPTERS.length} chương
          </span>
        </div>
      </section>

      <div
        className="segmented-tabs"
        role="tablist"
        aria-label="Phân mục học BCTC"
        style={{ marginBottom: '22px' }}
      >
        <button
          id="learn-tab-az"
          type="button"
          role="tab"
          aria-selected={subTab === 'az'}
          className={`segmented-tab ${subTab === 'az' ? 'is-active' : ''}`}
          onClick={() => setSubTab('az')}
        >
          1. Lộ trình A–Z (6 chương)
        </button>
        <button
          id="learn-tab-sample"
          type="button"
          role="tab"
          aria-selected={subTab === 'sample'}
          className={`segmented-tab ${subTab === 'sample' ? 'is-active' : ''}`}
          onClick={() => setSubTab('sample')}
        >
          2. Bóc tách BCTC mẫu (18 dòng)
        </button>
        <button
          id="learn-tab-sectors"
          type="button"
          role="tab"
          aria-selected={subTab === 'sectors'}
          className={`segmented-tab ${subTab === 'sectors' ? 'is-active' : ''}`}
          onClick={() => setSubTab('sectors')}
        >
          3. Đọc theo 8 Ngành
        </button>
      </div>

      {/* SUB-TAB 1: 6 CHAPTERS + QUIZ */}
      {subTab === 'az' && (
        <div>
          <div className="chapter-list section-block">
            {GUIDE_CHAPTERS.map((ch) => {
              const isOpen = openChapter === ch.number;
              const isDone = completedChapters.includes(ch.number);
              return (
                <article key={ch.id} className="chapter-card">
                  <button
                    id={`chapter-toggle-${ch.number}`}
                    type="button"
                    className="chapter-header-btn"
                    aria-expanded={isOpen}
                    onClick={() => setOpenChapter(isOpen ? 0 : ch.number)}
                  >
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                      <span
                        className={`badge mono ${isDone ? 'badge-good' : 'badge-brass'}`}
                        style={{ marginTop: '3px' }}
                      >
                        Chương {ch.number}
                      </span>
                      <div>
                        <h2 style={{ fontSize: '1.15rem' }}>{ch.title}</h2>
                        <p style={{ fontSize: '0.86rem', marginTop: '3px' }}>{ch.subtitle}</p>
                        <span style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                          Thời lượng: ~{ch.readingMinutes} phút
                          {isDone ? ' · Đã hoàn thành' : ''}
                        </span>
                      </div>
                    </div>
                    <IconChevronDown
                      size={18}
                      className={`chevron-icon ${isOpen ? 'rotated-icon' : ''}`}
                    />
                  </button>

                  {isOpen && (
                    <div className="chapter-body">
                      {ch.keyEquation && (
                        <div className="equation-banner">{ch.keyEquation}</div>
                      )}

                      <GuideDiagram type={ch.diagramType} />

                      {ch.sections.map((sec, idx) => (
                        <div key={idx} className="chapter-section">
                          <h3>{sec.heading}</h3>
                          <p style={{ marginBottom: sec.bullets ? '8px' : 0 }}>
                            {sec.body}
                          </p>
                          {sec.bullets && (
                            <ul>
                              {sec.bullets.map((b, bIdx) => (
                                <li
                                  key={bIdx}
                                  style={{ color: 'var(--ink-secondary)', fontSize: '0.92rem' }}
                                >
                                  {b}
                                </li>
                              ))}
                            </ul>
                          )}
                          {sec.callout && (
                            <div
                              className={`callout ${
                                sec.callout.type === 'warn'
                                  ? 'callout--warn'
                                  : sec.callout.type === 'example'
                                    ? 'callout--example'
                                    : ''
                              }`}
                            >
                              <div className="callout-title">{sec.callout.title}</div>
                              <div className="callout-body">{sec.callout.text}</div>
                            </div>
                          )}
                        </div>
                      ))}

                      <div
                        style={{
                          marginTop: '18px',
                          paddingTop: '14px',
                          borderTop: '1px solid var(--border)',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          flexWrap: 'wrap',
                          gap: '10px',
                        }}
                      >
                        <button
                          id={`chapter-complete-btn-${ch.number}`}
                          type="button"
                          className={`btn ${isDone ? '' : 'btn-primary'}`}
                          onClick={() => onToggleChapter(ch.number)}
                        >
                          <IconCheck size={15} />
                          <span>
                            {isDone
                              ? 'Đã hoàn thành (bấm để bỏ dấu)'
                              : 'Đánh dấu đã hoàn thành chương này'}
                          </span>
                        </button>

                        {ch.number < GUIDE_CHAPTERS.length && (
                          <button
                            id={`chapter-next-btn-${ch.number}`}
                            type="button"
                            className="btn btn-ghost"
                            onClick={() => setOpenChapter(ch.number + 1)}
                          >
                            Sang Chương {ch.number + 1} →
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {/* 10-question Quiz */}
          <section className="paper-card paper-card--brass section-block">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '12px',
                marginBottom: '16px',
              }}
            >
              <div>
                <h2 style={{ fontSize: '1.25rem' }}>
                  Kiểm tra Nhanh Kiến thức BCTC (10 câu hỏi)
                </h2>
                <p style={{ fontSize: '0.86rem', marginTop: '3px' }}>
                  Tự kiểm tra khả năng nhận diện dòng tiền, biên lợi nhuận và bẫy kế toán.
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span className="badge badge-good mono">
                  Điểm: {quizScore.correct}/{quizScore.total} (Đã trả lời {quizScore.answered})
                </span>
                {quizScore.answered > 0 && (
                  <button
                    id="quiz-reset-btn"
                    type="button"
                    className="btn btn-sm"
                    onClick={onResetQuiz}
                  >
                    Làm lại
                  </button>
                )}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {GUIDE_QUIZ.map((q, qIdx) => {
                const chosen = quizAnswers[q.id];
                const hasAnswered = typeof chosen === 'number';
                return (
                  <div
                    key={q.id}
                    style={{
                      paddingTop: qIdx === 0 ? 0 : '16px',
                      borderTop: qIdx === 0 ? 'none' : '1px solid var(--border)',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: '8px',
                        marginBottom: '6px',
                      }}
                    >
                      <strong style={{ fontSize: '0.94rem', color: 'var(--ink)' }}>
                        Câu {qIdx + 1}. {q.question}
                      </strong>
                      <span className="badge" style={{ flexShrink: 0 }}>
                        Chương {q.chapterNumber}
                      </span>
                    </div>

                    <div className="quiz-options">
                      {q.options.map((opt, optIdx) => {
                        let cls = 'quiz-option-btn';
                        if (hasAnswered) {
                          if (optIdx === q.correctIndex) cls += ' is-correct';
                          else if (optIdx === chosen) cls += ' is-wrong';
                        }
                        return (
                          <button
                            key={optIdx}
                            id={`quiz-${q.id}-opt-${optIdx}`}
                            type="button"
                            className={cls}
                            onClick={() => onSelectQuizAnswer(q.id, optIdx)}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {hasAnswered && (
                      <div
                        className={`callout ${
                          chosen === q.correctIndex ? '' : 'callout--warn'
                        }`}
                      >
                        <div className="callout-title">
                          {chosen === q.correctIndex ? 'Chính xác' : 'Chưa chính xác'}
                        </div>
                        <div className="callout-body">{q.explanation}</div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* SUB-TAB 2: INTERACTIVE SAMPLE BCTC */}
      {subTab === 'sample' && (
        <div>
          <div className="chip-row" style={{ marginBottom: '16px' }}>
            {(
              [
                { key: 'ALL', label: `Tất cả (${ANNOTATED_STATEMENT_ITEMS.length})` },
                { key: 'BS', label: 'Bảng Cân đối Kế toán (BCĐKT)' },
                { key: 'IS', label: 'Kết quả Kinh doanh (KQKD)' },
                { key: 'CF', label: 'Lưu chuyển Tiền tệ (LCTT)' },
              ] as const
            ).map((f) => (
              <button
                key={f.key}
                id={`sample-filter-${f.key}`}
                type="button"
                className={`chip ${stmtFilter === f.key ? 'is-active' : ''}`}
                onClick={() => {
                  setStmtFilter(f.key);
                  const first =
                    f.key === 'ALL'
                      ? ANNOTATED_STATEMENT_ITEMS[0]
                      : ANNOTATED_STATEMENT_ITEMS.find((i) => i.statement === f.key);
                  if (first) setSelectedItemId(first.id);
                }}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="annotated-split">
            <div
              className="paper-card"
              style={{ padding: 0, overflow: 'hidden' }}
            >
              {filteredItems.map((item) => {
                const isSel = selectedItem?.id === item.id;
                return (
                  <button
                    key={item.id}
                    id={`sample-item-${item.id}`}
                    type="button"
                    className={`annotated-row ${isSel ? 'is-selected' : ''}`}
                    onClick={() => setSelectedItemId(item.id)}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span className="badge mono">{item.code}</span>
                        <span className="badge badge-brass">
                          {stmtBadgeLabel(item.statement)}
                        </span>
                      </div>
                      <div
                        style={{
                          fontWeight: 600,
                          color: 'var(--ink)',
                          marginTop: '4px',
                          fontSize: '0.9rem',
                        }}
                      >
                        {item.nameVi}
                      </div>
                    </div>
                    <span className="mono" style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', flexShrink: 0 }}>
                      {item.sampleValue}
                    </span>
                  </button>
                );
              })}
            </div>

            {selectedItem && (
              <aside className="paper-card paper-card--ruled" style={{ position: 'sticky', top: '80px' }}>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
                  <span className="badge mono">Mã số {selectedItem.code}</span>
                  <span className="badge badge-brass">
                    {stmtBadgeLabel(selectedItem.statement)}
                  </span>
                  <span className="badge mono">{selectedItem.sampleValue}</span>
                </div>
                <h2 style={{ fontSize: '1.2rem' }}>{selectedItem.nameVi}</h2>
                <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', marginBottom: '12px' }}>
                  {selectedItem.nameEn}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div>
                    <div className="field-label">Giải thích dễ hiểu</div>
                    <p style={{ fontSize: '0.9rem' }}>{selectedItem.plainExplain}</p>
                  </div>

                  <div className="callout">
                    <div className="callout-title">Dấu hiệu tích cực</div>
                    <div className="callout-body">{selectedItem.goodSign}</div>
                  </div>

                  <div className="callout callout--warn">
                    <div className="callout-title">Cảnh báo đỏ cần lưu ý</div>
                    <div className="callout-body">{selectedItem.redFlag}</div>
                  </div>

                  <div className="paper-muted">
                    <div className="field-label">Liên kết chéo giữa các bảng</div>
                    <p style={{ fontSize: '0.86rem' }}>{selectedItem.linkedTo}</p>
                  </div>
                </div>
              </aside>
            )}
          </div>
        </div>
      )}

      {/* SUB-TAB 3: 8 SECTOR PLAYBOOKS */}
      {subTab === 'sectors' && (
        <div>
          <div className="chip-row" style={{ marginBottom: '18px' }}>
            {SECTOR_PLAYBOOKS.map((s) => (
              <button
                key={s.key}
                id={`sector-btn-${s.key}`}
                type="button"
                className={`chip ${activeSector.key === s.key ? 'is-active' : ''}`}
                onClick={() => setActiveSectorKey(s.key)}
              >
                {s.nameVi}
              </button>
            ))}
          </div>

          <div className="paper-card paper-card--ruled section-block">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                flexWrap: 'wrap',
                gap: '12px',
                marginBottom: '12px',
              }}
            >
              <div>
                <span className="page-kicker">{activeSector.nameEn}</span>
                <h2 style={{ fontSize: '1.45rem' }}>{activeSector.nameVi}</h2>
                <p style={{ marginTop: '4px', fontStyle: 'italic' }}>{activeSector.tagline}</p>
              </div>

              <div className="chip-row">
                {activeSector.exampleTickers.map((ticker) => (
                  <button
                    key={ticker}
                    id={`sector-ticker-${ticker}`}
                    type="button"
                    className="btn btn-sm"
                    onClick={() => onNavigate(`#/corps/${ticker}`)}
                  >
                    <span className="ticker-code">{ticker}</span>
                    <span>Xem BCTC →</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid-2" style={{ marginTop: '14px' }}>
              <div className="paper-muted">
                <div className="field-label">Mô hình kinh doanh cốt lõi</div>
                <p style={{ fontSize: '0.88rem' }}>{activeSector.businessModel}</p>
              </div>
              <div className="paper-muted">
                <div className="field-label">Đặc thù kế toán cần nhớ</div>
                <p style={{ fontSize: '0.88rem' }}>{activeSector.accountingNote}</p>
              </div>
            </div>
          </div>

          {/* Core attributes table */}
          <div className="section-block">
            <div className="section-header">
              <h3 style={{ fontSize: '1.1rem' }}>
                Các khoản mục &amp; thuộc tính bắt buộc phải soi
              </h3>
            </div>
            <div className="table-scroll">
              <table className="ledger-table" id="sector-attributes-table">
                <thead>
                  <tr>
                    <th scope="col" style={{ textAlign: 'left' }}>Khoản mục / Thuộc tính</th>
                    <th scope="col" style={{ textAlign: 'left' }}>Thuộc bảng</th>
                    <th scope="col" style={{ textAlign: 'left' }}>Tại sao quan trọng</th>
                    <th scope="col" style={{ textAlign: 'left' }}>Điểm cần cảnh giác</th>
                  </tr>
                </thead>
                <tbody>
                  {activeSector.coreAttributes.map((attr) => (
                    <tr key={attr.name}>
                      <td style={{ textAlign: 'left', fontWeight: 600, color: 'var(--ink)' }}>
                        {attr.name}
                      </td>
                      <td style={{ textAlign: 'left' }}>
                        <span className="badge">{attr.statement}</span>
                      </td>
                      <td style={{ textAlign: 'left', color: 'var(--ink-secondary)' }}>
                        {attr.whyItMatters}
                      </td>
                      <td style={{ textAlign: 'left', color: 'var(--ink-secondary)' }}>
                        {attr.watchOut}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Key metrics table */}
          <div className="section-block">
            <div className="section-header">
              <h3 style={{ fontSize: '1.1rem' }}>Bộ chỉ số đặc thù ngành</h3>
            </div>
            <div className="table-scroll">
              <table className="ledger-table" id="sector-metrics-table">
                <thead>
                  <tr>
                    <th scope="col" style={{ textAlign: 'left' }}>Chỉ số</th>
                    <th scope="col" style={{ textAlign: 'left' }}>Công thức</th>
                    <th scope="col" style={{ textAlign: 'left' }}>Vùng lành mạnh</th>
                    <th scope="col" style={{ textAlign: 'left' }}>Vùng cảnh báo</th>
                  </tr>
                </thead>
                <tbody>
                  {activeSector.keyMetrics.map((km) => (
                    <tr key={km.metric}>
                      <td style={{ textAlign: 'left', fontWeight: 600, color: 'var(--ink)' }}>
                        {km.metric}
                      </td>
                      <td style={{ textAlign: 'left' }} className="mono">
                        {km.formula}
                      </td>
                      <td style={{ textAlign: 'left' }} className="pos-text">
                        {km.healthyRange}
                      </td>
                      <td style={{ textAlign: 'left' }} className="neg-text">
                        {km.warningRange}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Common traps */}
          <div className="callout callout--warn">
            <div className="callout-title">Cạm bẫy thường gặp ở nhóm {activeSector.nameVi}</div>
            <ul style={{ marginTop: '8px' }}>
              {activeSector.commonTraps.map((trap, i) => (
                <li key={i} style={{ color: 'var(--ink-secondary)', fontSize: '0.9rem' }}>
                  {trap}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};
