import React, { useState } from 'react';
import { StatementLine } from '../data/types';
import { formatStatementNumber } from '../utils/format';

interface StatementTableProps {
  lines: StatementLine[];
  periods: string[];
  unit: string;
  tableId: string;
}

export const StatementTable: React.FC<StatementTableProps> = ({
  lines,
  periods,
  unit,
  tableId,
}) => {
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});

  const toggleHint = (key: string) => {
    setOpenHints((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  if (!lines || lines.length === 0) {
    return (
      <div className="paper-muted">
        <p>Chưa có dòng dữ liệu cho báo cáo này trong kỳ hiện tại.</p>
      </div>
    );
  }

  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '8px',
          marginBottom: '8px',
          fontSize: '0.8rem',
          color: 'var(--ink-muted)',
        }}
      >
        <span>
          Đơn vị: <strong style={{ color: 'var(--ink)' }}>{unit}</strong> · Kỳ xếp từ cũ đến mới
        </span>
        <span>Chạm nút [?] để xem giải thích từng dòng</span>
      </div>

      <div className="table-scroll">
        <table className="ledger-table ledger-table--sticky" id={tableId}>
          <thead>
            <tr>
              <th scope="col">Chỉ tiêu kế toán</th>
              {periods.map((p) => (
                <th scope="col" key={p} className="mono">
                  {p}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {lines.map((line, rowIdx) => {
              const rowKey = `${line.key}-${rowIdx}`;
              const isHintOpen = Boolean(openHints[rowKey]);
              return (
                <React.Fragment key={rowKey}>
                  <tr className={line.isHighlight ? 'is-highlight' : undefined}>
                    <td>
                      <div className="line-label-wrap">
                        <div>
                          <div style={{ lineHeight: 1.32 }}>{line.labelVi}</div>
                          {line.labelEn && (
                            <div
                              style={{
                                fontSize: '0.72rem',
                                color: 'var(--ink-muted)',
                                fontWeight: 400,
                              }}
                            >
                              {line.labelEn}
                            </div>
                          )}
                        </div>
                        {line.hintVi && (
                          <button
                            id={`${tableId}-hint-${line.key}-${rowIdx}`}
                            type="button"
                            className={`hint-trigger ${isHintOpen ? 'is-open' : ''}`}
                            onClick={() => toggleHint(rowKey)}
                            aria-expanded={isHintOpen}
                            aria-label={`Giải thích ${line.labelVi}`}
                            title="Xem giải thích cho người mới"
                          >
                            ?
                          </button>
                        )}
                      </div>
                    </td>
                    {periods.map((period, colIdx) => {
                      const val = line.values[colIdx] ?? null;
                      const isNeg = typeof val === 'number' && val < 0;
                      return (
                        <td
                          key={`${rowKey}-${period}`}
                          className={`num ${isNeg ? 'neg-text' : ''}`}
                        >
                          {formatStatementNumber(val)}
                        </td>
                      );
                    })}
                  </tr>
                  {line.hintVi && isHintOpen && (
                    <tr className="hint-row">
                      <td colSpan={periods.length + 1}>
                        <div className="hint-sticky-box">
                          <strong>Giải thích:</strong> {line.hintVi}
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
