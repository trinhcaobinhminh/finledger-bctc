import React, { useMemo, useState } from 'react';
import { CompanyReport, StatementLine } from '../data/types';
import { formatPct, formatStatementNumber } from '../utils/format';

type ChartMode = 'rev_profit' | 'margin_cfo' | 'balance';

function pickLine(
  lines: StatementLine[],
  candidateKeys: string[],
  fallbackViTerms: string[] = []
): StatementLine | undefined {
  const lowerKeys = candidateKeys.map((k) => k.toLowerCase());
  for (const ck of lowerKeys) {
    const exact = lines.find((l) => l.key.toLowerCase() === ck);
    if (exact) return exact;
  }
  for (const ck of lowerKeys) {
    const partial = lines.find((l) => l.key.toLowerCase().includes(ck));
    if (partial) return partial;
  }
  for (const term of fallbackViTerms) {
    const t = term.toLowerCase();
    const byVi = lines.find((l) => l.labelVi.toLowerCase().includes(t));
    if (byVi) return byVi;
  }
  return undefined;
}

export const CorpCharts: React.FC<{ corp: CompanyReport }> = ({ corp }) => {
  const [mode, setMode] = useState<ChartMode>('rev_profit');
  const [selectedIdx, setSelectedIdx] = useState<number>(
    Math.max(0, corp.periods.length - 1)
  );

  const series = useMemo(() => {
    const revLine = pickLine(
      corp.incomeStatement,
      ['revenue', 'netRevenue', 'toi', 'operatingRevenue', 'totalOperatingIncome'],
      ['doanh thu thuần', 'tổng thu nhập hoạt động', 'doanh thu hoạt động']
    );
    const grossLine = pickLine(
      corp.incomeStatement,
      ['grossProfit', 'netInterestIncome', 'nii'],
      ['lợi nhuận gộp', 'thu nhập lãi thuần']
    );
    const niLine = pickLine(
      corp.incomeStatement,
      ['netIncome', 'parentNetIncome', 'netProfit', 'profitAfterTax'],
      ['lợi nhuận sau thuế', 'lãi ròng']
    );
    const cfoLine = pickLine(
      corp.cashFlow,
      ['cfo', 'operatingCashFlow', 'netCashFromOperating'],
      ['hoạt động kinh doanh']
    );
    const assetsLine = pickLine(
      corp.balanceSheet,
      ['totalAssets', 'assets'],
      ['tổng tài sản', 'tổng cộng tài sản']
    );
    const liabLine = pickLine(
      corp.balanceSheet,
      ['totalLiabilities', 'liabilities'],
      ['nợ phải trả']
    );
    const equityLine = pickLine(
      corp.balanceSheet,
      ['equity', 'totalEquity', 'ownersEquity'],
      ['vốn chủ sở hữu']
    );

    return {
      revLine,
      grossLine,
      niLine,
      cfoLine,
      assetsLine,
      liabLine,
      equityLine,
    };
  }, [corp]);

  const periods = corp.periods;
  if (!periods || periods.length === 0) {
    return null;
  }

  const safeIdx = Math.min(selectedIdx, periods.length - 1);

  const getVals = (line?: StatementLine): (number | null)[] =>
    periods.map((_, idx) => {
      const v = line?.values?.[idx];
      return typeof v === 'number' && Number.isFinite(v) ? v : null;
    });

  let barA: (number | null)[] = [];
  let barB: (number | null)[] = [];
  let barC: (number | null)[] = [];
  let labelA = '';
  let labelB = '';
  let labelC = '';

  if (mode === 'rev_profit') {
    barA = getVals(series.revLine);
    barB = getVals(series.niLine);
    labelA = series.revLine?.labelVi || 'Doanh thu';
    labelB = series.niLine?.labelVi || 'LN sau thuế';
  } else if (mode === 'margin_cfo') {
    barA = getVals(series.cfoLine);
    barB = getVals(series.niLine);
    labelA = 'Lưu chuyển tiền thuần HĐKD (CFO)';
    labelB = 'Lợi nhuận sau thuế';
  } else {
    barA = getVals(series.assetsLine);
    barB = getVals(series.liabLine);
    barC = getVals(series.equityLine);
    labelA = 'Tổng tài sản';
    labelB = 'Nợ phải trả';
    labelC = 'Vốn chủ sở hữu';
  }

  const allNumeric = [...barA, ...barB, ...barC].filter(
    (v): v is number => typeof v === 'number' && Number.isFinite(v)
  );
  const rawMax = allNumeric.length ? Math.max(...allNumeric, 0) : 100;
  const rawMin = allNumeric.length ? Math.min(...allNumeric, 0) : 0;
  const span = Math.max(rawMax - rawMin, 1);

  const ticks = [rawMax, rawMax * 0.5 + rawMin * 0.5, rawMin];
  const tickLabels = ticks.map((t) => formatStatementNumber(t, 0));
  const maxTickLen = Math.max(...tickLabels.map((s) => s.length), 4);

  const width = 600;
  const height = 225;
  const padLeft = Math.max(64, Math.ceil(maxTickLen * 7.5 + 18));
  const padRight = 16;
  const padTop = 18;
  const padBottom = 34;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const yPos = (val: number) =>
    padTop + ((rawMax - val) / span) * plotH;
  const zeroY = yPos(0);

  const groupW = plotW / periods.length;
  const barCount = mode === 'balance' ? 3 : 2;
  const singleBarW = Math.min(24, Math.max(10, (groupW * 0.64) / barCount));

  // Gross & net margins for selected quarter in margin_cfo mode
  const revAtIdx = series.revLine?.values?.[safeIdx] ?? null;
  const grossAtIdx = series.grossLine?.values?.[safeIdx] ?? null;
  const niAtIdx = series.niLine?.values?.[safeIdx] ?? null;
  const grossMarginAtIdx =
    revAtIdx && revAtIdx !== 0 && grossAtIdx !== null
      ? (grossAtIdx / revAtIdx) * 100
      : null;
  const netMarginAtIdx =
    revAtIdx && revAtIdx !== 0 && niAtIdx !== null
      ? (niAtIdx / revAtIdx) * 100
      : null;

  return (
    <div className="paper-card" style={{ marginBottom: '20px' }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          marginBottom: '14px',
        }}
      >
        <div>
          <h2 style={{ fontSize: '1.15rem' }}>Biểu đồ Xu hướng Nhiều Quý</h2>
          <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
            Đơn vị: {corp.statementUnit} · Chạm cột từng quý để xem số chi tiết
          </span>
        </div>

        <div className="segmented-tabs" role="tablist" aria-label="Chế độ biểu đồ">
          <button
            id="chart-mode-rev-profit"
            type="button"
            role="tab"
            aria-selected={mode === 'rev_profit'}
            className={`segmented-tab ${mode === 'rev_profit' ? 'is-active' : ''}`}
            onClick={() => setMode('rev_profit')}
          >
            Doanh thu &amp; LNST
          </button>
          <button
            id="chart-mode-margin-cfo"
            type="button"
            role="tab"
            aria-selected={mode === 'margin_cfo'}
            className={`segmented-tab ${mode === 'margin_cfo' ? 'is-active' : ''}`}
            onClick={() => setMode('margin_cfo')}
          >
            Biên LN &amp; CFO
          </button>
          <button
            id="chart-mode-balance"
            type="button"
            role="tab"
            aria-selected={mode === 'balance'}
            className={`segmented-tab ${mode === 'balance' ? 'is-active' : ''}`}
            onClick={() => setMode('balance')}
          >
            Tài sản &amp; Nợ-VCSH
          </button>
        </div>
      </div>

      {/* Selected quarter numeric readout */}
      <div
        className="paper-muted"
        style={{
          marginBottom: '12px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          padding: '10px 14px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span className="badge badge-brass mono">{periods[safeIdx]}</span>
          <span style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
            {labelA}:{' '}
            <strong className="mono" style={{ color: 'var(--ink)' }}>
              {formatStatementNumber(barA[safeIdx])}
            </strong>
          </span>
          <span style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
            · {labelB}:{' '}
            <strong
              className={`mono ${(barB[safeIdx] ?? 0) < 0 ? 'neg-text' : ''}`}
            >
              {formatStatementNumber(barB[safeIdx])}
            </strong>
          </span>
          {mode === 'balance' && (
            <span style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
              · {labelC}:{' '}
              <strong className="mono" style={{ color: 'var(--ink)' }}>
                {formatStatementNumber(barC[safeIdx])}
              </strong>
            </span>
          )}
        </div>
        {mode === 'margin_cfo' && (
          <div style={{ display: 'flex', gap: '12px', fontSize: '0.8rem' }}>
            <span>
              Biên gộp/NII:{' '}
              <strong className="mono">{formatPct(grossMarginAtIdx)}</strong>
            </span>
            <span>
              Biên ròng:{' '}
              <strong className="mono">{formatPct(netMarginAtIdx)}</strong>
            </span>
          </div>
        )}
      </div>

      <div className="chart-wrap">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          width="100%"
          style={{ minWidth: 340, display: 'block' }}
          role="img"
          aria-label={`Biểu đồ ${mode} của ${corp.ticker}`}
        >
          {/* Grid lines */}
          {ticks.map((tick, idx) => {
            const y = yPos(tick);
            return (
              <g key={idx}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="var(--border)"
                  strokeDasharray="3 3"
                />
                <text
                  x={padLeft - 8}
                  y={y + 4}
                  textAnchor="end"
                  fill="var(--ink-muted)"
                  fontSize="10.5"
                  fontFamily="var(--font-mono)"
                >
                  {formatStatementNumber(tick, 0)}
                </text>
              </g>
            );
          })}

          {/* Zero baseline */}
          <line
            x1={padLeft}
            y1={zeroY}
            x2={width - padRight}
            y2={zeroY}
            stroke="var(--border-strong)"
            strokeWidth="1.2"
          />

          {/* Bars per period */}
          {periods.map((period, idx) => {
            const centerX = padLeft + groupW * idx + groupW / 2;
            const totalBarsW = barCount * singleBarW + (barCount - 1) * 4;
            const startX = centerX - totalBarsW / 2;
            const isSelected = idx === safeIdx;

            const renderBar = (
              val: number | null,
              offsetIndex: number,
              color: string
            ) => {
              if (val === null) return null;
              const bx = startX + offsetIndex * (singleBarW + 4);
              const byTop = val >= 0 ? yPos(val) : zeroY;
              const bh = Math.max(2, Math.abs(yPos(val) - zeroY));
              return (
                <rect
                  x={bx}
                  y={byTop}
                  width={singleBarW}
                  height={bh}
                  rx="2"
                  fill={color}
                  opacity={isSelected ? 1 : 0.82}
                />
              );
            };

            return (
              <g
                key={period}
                style={{ cursor: 'pointer' }}
                onClick={() => setSelectedIdx(idx)}
              >
                <rect
                  x={padLeft + groupW * idx + 2}
                  y={padTop}
                  width={Math.max(10, groupW - 4)}
                  height={plotH}
                  rx="4"
                  fill={isSelected ? 'var(--surface-muted)' : 'transparent'}
                  opacity={isSelected ? 0.55 : 0}
                />
                {renderBar(barA[idx] ?? null, 0, 'var(--accent)')}
                {renderBar(
                  barB[idx] ?? null,
                  1,
                  (barB[idx] ?? 0) < 0 ? 'var(--negative)' : 'var(--brass)'
                )}
                {mode === 'balance' &&
                  renderBar(barC[idx] ?? null, 2, 'var(--ink-secondary)')}
                <text
                  x={centerX}
                  y={height - 10}
                  textAnchor="middle"
                  fill={isSelected ? 'var(--ink)' : 'var(--ink-muted)'}
                  fontWeight={isSelected ? '700' : '500'}
                  fontSize="11"
                  fontFamily="var(--font-mono)"
                >
                  {period}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="chart-legend">
        <span>
          <span className="legend-dot" style={{ background: 'var(--accent)' }} />
          {labelA}
        </span>
        <span>
          <span className="legend-dot" style={{ background: 'var(--brass)' }} />
          {labelB}
        </span>
        {mode === 'balance' && (
          <span>
            <span
              className="legend-dot"
              style={{ background: 'var(--ink-secondary)' }}
            />
            {labelC}
          </span>
        )}
      </div>
    </div>
  );
};
