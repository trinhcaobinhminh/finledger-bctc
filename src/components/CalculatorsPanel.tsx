import React, { useMemo, useState } from 'react';
import { formatPct, formatRatio, formatStatementNumber } from '../utils/format';

export type CalculatorId = 'valuation' | 'dupont' | 'margins' | 'compound';

interface CalculatorsPanelProps {
  activeCalc: CalculatorId;
  onSelectCalc: (id: CalculatorId) => void;
}

export const CalculatorsPanel: React.FC<CalculatorsPanelProps> = ({
  activeCalc,
  onSelectCalc,
}) => {
  // 1. Valuation P/E & P/B
  const [price, setPrice] = useState<string>('85000');
  const [eps, setEps] = useState<string>('5200');
  const [bvps, setBvps] = useState<string>('32000');
  const [targetPe, setTargetPe] = useState<string>('15');

  // 2. DuPont ROE
  const [netMarginPct, setNetMarginPct] = useState<string>('14');
  const [assetTurnover, setAssetTurnover] = useState<string>('0.95');
  const [leverage, setLeverage] = useState<string>('1.8');

  // 3. Margins & FCF
  const [revenue, setRevenue] = useState<string>('15000');
  const [cogs, setCogs] = useState<string>('10500');
  const [netIncome, setNetIncome] = useState<string>('1800');
  const [cfo, setCfo] = useState<string>('2150');
  const [capex, setCapex] = useState<string>('450');

  // 4. Compounding
  const [initialCap, setInitialCap] = useState<string>('100');
  const [monthlyAdd, setMonthlyAdd] = useState<string>('5');
  const [annualRate, setAnnualRate] = useState<string>('12');
  const [years, setYears] = useState<string>('10');

  const n = (v: string) => {
    const parsed = Number(v);
    return Number.isFinite(parsed) ? parsed : 0;
  };

  // Valuation math
  const pVal = n(price);
  const epsVal = n(eps);
  const bvpsVal = n(bvps);
  const tPeVal = n(targetPe);
  const pe = epsVal > 0 ? pVal / epsVal : null;
  const pb = bvpsVal > 0 ? pVal / bvpsVal : null;
  const earningsYield = pVal > 0 && epsVal > 0 ? (epsVal / pVal) * 100 : null;
  const fairValuePe = epsVal > 0 && tPeVal > 0 ? epsVal * tPeVal : null;

  // DuPont math
  const nm = n(netMarginPct);
  const at = n(assetTurnover);
  const lev = n(leverage);
  const roeDupont = nm * at * lev;
  const roaDupont = nm * at;

  // Margins & FCF math
  const rev = n(revenue);
  const cg = n(cogs);
  const ni = n(netIncome);
  const cfoVal = n(cfo);
  const capexVal = Math.abs(n(capex));
  const grossProfit = rev - cg;
  const grossMargin = rev > 0 ? (grossProfit / rev) * 100 : null;
  const netMargin = rev > 0 ? (ni / rev) * 100 : null;
  const fcf = cfoVal - capexVal;
  const fcfMargin = rev > 0 ? (fcf / rev) * 100 : null;
  const cfoToNi = ni !== 0 ? cfoVal / ni : null;

  // Compounding math (unit: triệu VND)
  const compoundSeries = useMemo(() => {
    const start = Math.max(0, n(initialCap));
    const addM = Math.max(0, n(monthlyAdd));
    const rYear = Math.max(0, Math.min(60, n(annualRate))) / 100;
    const yrs = Math.max(1, Math.min(40, Math.round(n(years))));
    const rMonth = rYear / 12;

    const points: { year: number; contributed: number; total: number }[] = [
      { year: 0, contributed: start, total: start },
    ];
    let balance = start;
    let contributed = start;
    for (let y = 1; y <= yrs; y++) {
      for (let m = 0; m < 12; m++) {
        balance = balance * (1 + rMonth) + addM;
        contributed += addM;
      }
      points.push({ year: y, contributed, total: balance });
    }
    return points;
  }, [initialCap, monthlyAdd, annualRate, years]);

  const lastPoint = compoundSeries[compoundSeries.length - 1];
  const compoundProfit = lastPoint.total - lastPoint.contributed;

  const tabs: { id: CalculatorId; label: string }[] = [
    { id: 'valuation', label: '1. Định giá P/E & P/B' },
    { id: 'dupont', label: '2. DuPont ROE' },
    { id: 'margins', label: '3. Biên LN & FCF' },
    { id: 'compound', label: '4. Lãi kép & Tái đầu tư' },
  ];

  return (
    <div className="paper-card paper-card--ruled">
      <div style={{ marginBottom: '14px' }}>
        <h2 style={{ fontSize: '1.25rem' }}>Bộ 4 Máy Tính Thực Hành Đọc BCTC</h2>
        <p style={{ fontSize: '0.88rem', marginTop: '4px' }}>
          Nhập số liệu từ bảng BCTC để kiểm tra nhanh định giá, động lực sinh lời và dòng tiền thực.
        </p>
      </div>

      <div
        className="segmented-tabs"
        role="tablist"
        aria-label="Chọn máy tính tài chính"
        style={{ marginBottom: '18px' }}
      >
        {tabs.map((t) => (
          <button
            key={t.id}
            id={`calc-tab-${t.id}`}
            type="button"
            role="tab"
            aria-selected={activeCalc === t.id}
            className={`segmented-tab ${activeCalc === t.id ? 'is-active' : ''}`}
            onClick={() => onSelectCalc(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {activeCalc === 'valuation' && (
        <div>
          <div className="calc-grid">
            <div>
              <label className="field-label" htmlFor="calc-val-price">
                Giá cổ phiếu hiện tại (VND)
              </label>
              <input
                id="calc-val-price"
                type="number"
                className="input mono"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </div>
            <div>
              <label className="field-label" htmlFor="calc-val-eps">
                EPS 4 quý gần nhất (VND)
              </label>
              <input
                id="calc-val-eps"
                type="number"
                className="input mono"
                value={eps}
                onChange={(e) => setEps(e.target.value)}
              />
            </div>
            <div>
              <label className="field-label" htmlFor="calc-val-bvps">
                Giá trị sổ sách BVPS (VND)
              </label>
              <input
                id="calc-val-bvps"
                type="number"
                className="input mono"
                value={bvps}
                onChange={(e) => setBvps(e.target.value)}
              />
            </div>
            <div>
              <label className="field-label" htmlFor="calc-val-target-pe">
                P/E mục tiêu hợp lý (x)
              </label>
              <input
                id="calc-val-target-pe"
                type="number"
                className="input mono"
                value={targetPe}
                onChange={(e) => setTargetPe(e.target.value)}
              />
            </div>
          </div>

          <div className="calc-result-strip">
            <div className="ratio-cell">
              <div className="ratio-label">Chỉ số P/E</div>
              <div className="ratio-value">{formatRatio(pe)}</div>
            </div>
            <div className="ratio-cell">
              <div className="ratio-label">Chỉ số P/B</div>
              <div className="ratio-value">{formatRatio(pb)}</div>
            </div>
            <div className="ratio-cell">
              <div className="ratio-label">Lợi suất thu nhập (E/P)</div>
              <div className="ratio-value">{formatPct(earningsYield)}</div>
            </div>
            <div className="ratio-cell">
              <div className="ratio-label">Giá hợp lý theo P/E mục tiêu</div>
              <div className="ratio-value">
                {fairValuePe !== null ? `${formatStatementNumber(fairValuePe, 0)} đ` : '—'}
              </div>
            </div>
          </div>
          <div className="callout">
            <div className="callout-title">Gợi ý diễn giải</div>
            <div className="callout-body">
              So sánh E/P với lãi suất tiết kiệm ngân hàng (~5–6%/năm). Nếu P/E thấp hơn trung bình
              ngành nhưng ROE vẫn duy trì cao (&gt;15%), cổ phiếu thường có biên an toàn tốt hơn.
            </div>
          </div>
        </div>
      )}

      {activeCalc === 'dupont' && (
        <div>
          <div className="calc-grid">
            <div>
              <label className="field-label" htmlFor="calc-dup-margin">
                Biên lợi nhuận ròng (%)
              </label>
              <input
                id="calc-dup-margin"
                type="number"
                step="0.5"
                className="input mono"
                value={netMarginPct}
                onChange={(e) => setNetMarginPct(e.target.value)}
              />
            </div>
            <div>
              <label className="field-label" htmlFor="calc-dup-turnover">
                Vòng quay tổng tài sản (lần)
              </label>
              <input
                id="calc-dup-turnover"
                type="number"
                step="0.05"
                className="input mono"
                value={assetTurnover}
                onChange={(e) => setAssetTurnover(e.target.value)}
              />
            </div>
            <div>
              <label className="field-label" htmlFor="calc-dup-leverage">
                Đòn bẩy TS / VCSH (lần)
              </label>
              <input
                id="calc-dup-leverage"
                type="number"
                step="0.1"
                className="input mono"
                value={leverage}
                onChange={(e) => setLeverage(e.target.value)}
              />
            </div>
          </div>

          <div className="equation-banner">
            ROE = {nm.toFixed(1)}% × {at.toFixed(2)}x × {lev.toFixed(2)}x ={' '}
            <strong>{roeDupont.toFixed(1)}%</strong>
          </div>

          <div className="calc-result-strip">
            <div className="ratio-cell">
              <div className="ratio-label">ROE (DuPont 3 nhân tố)</div>
              <div
                className={`ratio-value ${
                  roeDupont >= 15 ? 'pos-text' : roeDupont < 8 ? 'neg-text' : ''
                }`}
              >
                {formatPct(roeDupont)}
              </div>
            </div>
            <div className="ratio-cell">
              <div className="ratio-label">ROA ước tính (Biên × Vòng quay)</div>
              <div className="ratio-value">{formatPct(roaDupont)}</div>
            </div>
            <div className="ratio-cell">
              <div className="ratio-label">Chất lượng ROE</div>
              <div className="ratio-value" style={{ fontSize: '0.88rem', fontFamily: 'var(--font-sans)' }}>
                {lev > 3
                  ? 'Phụ thuộc đòn bẩy cao'
                  : nm >= 12
                    ? 'Biên lợi nhuận bền vững'
                    : at >= 1.2
                      ? 'Xoay vòng vốn nhanh'
                      : 'Cân bằng trung tính'}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeCalc === 'margins' && (
        <div>
          <div className="calc-grid">
            <div>
              <label className="field-label" htmlFor="calc-m-rev">
                Doanh thu thuần (tỷ VND)
              </label>
              <input
                id="calc-m-rev"
                type="number"
                className="input mono"
                value={revenue}
                onChange={(e) => setRevenue(e.target.value)}
              />
            </div>
            <div>
              <label className="field-label" htmlFor="calc-m-cogs">
                Giá vốn hàng bán (tỷ VND)
              </label>
              <input
                id="calc-m-cogs"
                type="number"
                className="input mono"
                value={cogs}
                onChange={(e) => setCogs(e.target.value)}
              />
            </div>
            <div>
              <label className="field-label" htmlFor="calc-m-ni">
                Lợi nhuận sau thuế (tỷ VND)
              </label>
              <input
                id="calc-m-ni"
                type="number"
                className="input mono"
                value={netIncome}
                onChange={(e) => setNetIncome(e.target.value)}
              />
            </div>
            <div>
              <label className="field-label" htmlFor="calc-m-cfo">
                Tiền từ HĐKD - CFO (tỷ VND)
              </label>
              <input
                id="calc-m-cfo"
                type="number"
                className="input mono"
                value={cfo}
                onChange={(e) => setCfo(e.target.value)}
              />
            </div>
            <div>
              <label className="field-label" htmlFor="calc-m-capex">
                Chi đầu tư TSCĐ - CapEx (tỷ VND)
              </label>
              <input
                id="calc-m-capex"
                type="number"
                className="input mono"
                value={capex}
                onChange={(e) => setCapex(e.target.value)}
              />
            </div>
          </div>

          <div className="calc-result-strip">
            <div className="ratio-cell">
              <div className="ratio-label">Biên LN gộp</div>
              <div className="ratio-value">{formatPct(grossMargin)}</div>
            </div>
            <div className="ratio-cell">
              <div className="ratio-label">Biên LN ròng</div>
              <div className="ratio-value">{formatPct(netMargin)}</div>
            </div>
            <div className="ratio-cell">
              <div className="ratio-label">Dòng tiền tự do (FCF)</div>
              <div className={`ratio-value ${fcf >= 0 ? 'pos-text' : 'neg-text'}`}>
                {formatStatementNumber(fcf)} tỷ
              </div>
            </div>
            <div className="ratio-cell">
              <div className="ratio-label">Biên FCF</div>
              <div className="ratio-value">{formatPct(fcfMargin)}</div>
            </div>
            <div className="ratio-cell">
              <div className="ratio-label">Tỷ lệ CFO / LNST</div>
              <div
                className={`ratio-value ${
                  cfoToNi !== null && cfoToNi >= 0.8 ? 'pos-text' : 'warn-text'
                }`}
              >
                {formatRatio(cfoToNi)}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeCalc === 'compound' && (
        <div>
          <div className="calc-grid">
            <div>
              <label className="field-label" htmlFor="calc-c-init">
                Vốn ban đầu (triệu VND)
              </label>
              <input
                id="calc-c-init"
                type="number"
                className="input mono"
                value={initialCap}
                onChange={(e) => setInitialCap(e.target.value)}
              />
            </div>
            <div>
              <label className="field-label" htmlFor="calc-c-monthly">
                Góp thêm mỗi tháng (triệu VND)
              </label>
              <input
                id="calc-c-monthly"
                type="number"
                className="input mono"
                value={monthlyAdd}
                onChange={(e) => setMonthlyAdd(e.target.value)}
              />
            </div>
            <div>
              <label className="field-label" htmlFor="calc-c-rate">
                Lãi suất kép kỳ vọng (%/năm)
              </label>
              <input
                id="calc-c-rate"
                type="number"
                step="0.5"
                className="input mono"
                value={annualRate}
                onChange={(e) => setAnnualRate(e.target.value)}
              />
            </div>
            <div>
              <label className="field-label" htmlFor="calc-c-years">
                Thời gian nắm giữ (năm)
              </label>
              <input
                id="calc-c-years"
                type="number"
                min="1"
                max="40"
                className="input mono"
                value={years}
                onChange={(e) => setYears(e.target.value)}
              />
            </div>
          </div>

          <div className="calc-result-strip">
            <div className="ratio-cell">
              <div className="ratio-label">Tổng tài sản sau {lastPoint.year} năm</div>
              <div className="ratio-value pos-text">
                {formatStatementNumber(lastPoint.total, 0)} tr
              </div>
            </div>
            <div className="ratio-cell">
              <div className="ratio-label">Tổng vốn tự bỏ ra</div>
              <div className="ratio-value">
                {formatStatementNumber(lastPoint.contributed, 0)} tr
              </div>
            </div>
            <div className="ratio-cell">
              <div className="ratio-label">Lợi nhuận lãi kép sinh ra</div>
              <div className="ratio-value" style={{ color: 'var(--brass)' }}>
                +{formatStatementNumber(compoundProfit, 0)} tr
              </div>
            </div>
          </div>

          {/* Clean SVG Compound Growth Curve */}
          <div className="diagram-frame" style={{ marginTop: '16px' }}>
            {(() => {
              const w = 640;
              const h = 190;
              const pR = 20;
              const pT = 16;
              const pB = 30;
              const maxY = Math.max(lastPoint.total, 10);
              const tickLabels = [0, 0.5, 1].map((r) =>
                formatStatementNumber(maxY * r, 0)
              );
              const maxTickLen = Math.max(...tickLabels.map((s) => s.length), 4);
              const pL = Math.max(68, Math.ceil(maxTickLen * 7.5 + 18));
              const xFor = (i: number) =>
                pL + (i / Math.max(1, compoundSeries.length - 1)) * (w - pL - pR);
              const yFor = (val: number) =>
                pT + ((maxY - val) / maxY) * (h - pT - pB);

              const totalPath = compoundSeries
                .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${xFor(i).toFixed(1)} ${yFor(pt.total).toFixed(1)}`)
                .join(' ');
              const contribPath = compoundSeries
                .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${xFor(i).toFixed(1)} ${yFor(pt.contributed).toFixed(1)}`)
                .join(' ');

              return (
                <svg
                  viewBox={`0 0 ${w} ${h}`}
                  width="100%"
                  style={{ minWidth: 420, display: 'block' }}
                  role="img"
                  aria-label="Biểu đồ tăng trưởng lãi kép theo năm"
                >
                  {[0, 0.5, 1].map((ratio) => {
                    const v = maxY * ratio;
                    const y = yFor(v);
                    return (
                      <g key={ratio}>
                        <line x1={pL} y1={y} x2={w - pR} y2={y} stroke="var(--border)" strokeDasharray="3 3" />
                        <text x={pL - 8} y={y + 4} textAnchor="end" fill="var(--ink-muted)" fontSize="10.5" fontFamily="var(--font-mono)">
                          {formatStatementNumber(v, 0)}
                        </text>
                      </g>
                    );
                  })}
                  <path d={contribPath} fill="none" stroke="var(--brass)" strokeWidth="2" strokeDasharray="5 3" />
                  <path d={totalPath} fill="none" stroke="var(--accent)" strokeWidth="2.6" />
                  <text x={pL} y={h - 8} fill="var(--ink-muted)" fontSize="10.5" fontFamily="var(--font-mono)">
                    Năm 0
                  </text>
                  <text x={w - pR} y={h - 8} textAnchor="end" fill="var(--ink-muted)" fontSize="10.5" fontFamily="var(--font-mono)">
                    Năm {lastPoint.year} ({formatStatementNumber(lastPoint.total, 0)} triệu)
                  </text>
                </svg>
              );
            })()}
            <div className="chart-legend">
              <span>
                <span className="legend-dot" style={{ background: 'var(--accent)' }} />
                Tổng tài sản tích lũy
              </span>
              <span>
                <span className="legend-dot" style={{ background: 'var(--brass)' }} />
                Tổng vốn tự góp
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
