import React from 'react';
import { GuideChapter } from '../data/types';

interface DiagramProps {
  type: GuideChapter['diagramType'];
}

export const GuideDiagram: React.FC<DiagramProps> = ({ type }) => {
  if (type === 'flow4') {
    return (
      <div className="diagram-frame">
        <svg
          viewBox="0 0 720 198"
          width="100%"
          style={{ minWidth: 540, display: 'block' }}
          role="img"
          aria-label="Sơ đồ liên kết 4 bộ Báo cáo Tài chính"
        >
          <defs>
            <marker
              id="arrow-accent"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
            </marker>
          </defs>

          <rect x="12" y="20" width="146" height="94" rx="6" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x="85" y="44" textAnchor="middle" fill="var(--brass)" fontSize="10" fontWeight="700">CHỤP ẢNH ĐẦU KỲ</text>
          <text x="85" y="65" textAnchor="middle" fill="var(--ink)" fontSize="13" fontWeight="700">BCĐKT (t0)</text>
          <text x="85" y="84" textAnchor="middle" fill="var(--ink-secondary)" fontSize="11">Tiền · Tài sản · Nợ</text>
          <text x="85" y="100" textAnchor="middle" fill="var(--ink-secondary)" fontSize="11">Vốn chủ sở hữu</text>

          <line x1="158" y1="67" x2="196" y2="67" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#arrow-accent)" />

          <rect x="202" y="12" width="160" height="54" rx="6" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="282" y="34" textAnchor="middle" fill="var(--accent)" fontSize="12" fontWeight="700">KQKD (Trong kỳ)</text>
          <text x="282" y="52" textAnchor="middle" fill="var(--ink-secondary)" fontSize="11">Doanh thu - Chi phí = LNST</text>

          <rect x="202" y="78" width="160" height="54" rx="6" fill="var(--surface)" stroke="var(--brass)" strokeWidth="1.5" />
          <text x="282" y="100" textAnchor="middle" fill="var(--brass)" fontSize="12" fontWeight="700">LCTT (Tiền thực)</text>
          <text x="282" y="118" textAnchor="middle" fill="var(--ink-secondary)" fontSize="11">CFO + CFI + CFF = Δ Tiền</text>

          <line x1="362" y1="39" x2="404" y2="60" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#arrow-accent)" />
          <line x1="362" y1="105" x2="404" y2="80" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#arrow-accent)" />

          <rect x="410" y="20" width="152" height="94" rx="6" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x="486" y="44" textAnchor="middle" fill="var(--accent)" fontSize="10" fontWeight="700">CHỤP ẢNH CUỐI KỲ</text>
          <text x="486" y="65" textAnchor="middle" fill="var(--ink)" fontSize="13" fontWeight="700">BCĐKT (t1)</text>
          <text x="486" y="84" textAnchor="middle" fill="var(--ink-secondary)" fontSize="11">Tiền mới = Tiền cũ + Δ</text>
          <text x="486" y="100" textAnchor="middle" fill="var(--ink-secondary)" fontSize="11">LNST - Cổ tức → LN giữ lại</text>

          <rect x="578" y="20" width="130" height="94" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" />
          <text x="643" y="48" textAnchor="middle" fill="var(--accent)" fontSize="12" fontWeight="700">Thuyết minh</text>
          <text x="643" y="68" textAnchor="middle" fill="var(--ink-secondary)" fontSize="11">Giải trình chi tiết</text>
          <text x="643" y="84" textAnchor="middle" fill="var(--ink-secondary)" fontSize="11">Nợ vay, Phải thu,</text>
          <text x="643" y="100" textAnchor="middle" fill="var(--ink-secondary)" fontSize="11">Tồn kho &amp; Rủi ro</text>

          <text x="360" y="158" textAnchor="middle" fill="var(--ink-muted)" fontSize="11">
            Nguyên tắc vàng: KQKD cho biết lãi trên sổ, LCTT xác nhận tiền thật vào két,
          </text>
          <text x="360" y="176" textAnchor="middle" fill="var(--ink-muted)" fontSize="11">
            BCĐKT đo sức khỏe tích lũy và Thuyết minh kiểm tra độ sạch từng khoản mục.
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'balance_eq') {
    return (
      <div className="diagram-frame">
        <svg
          viewBox="0 0 720 218"
          width="100%"
          style={{ minWidth: 520, display: 'block' }}
          role="img"
          aria-label="Phương trình cân đối kế toán Tài sản bằng Nợ phải trả cộng Vốn chủ sở hữu"
        >
          <rect x="16" y="14" width="312" height="188" rx="6" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.6" />
          <text x="172" y="38" textAnchor="middle" fill="var(--accent)" fontSize="11.5" fontWeight="700">
            TỔNG TÀI SẢN (CÔNG TY ĐANG CẦM GÌ?)
          </text>

          <rect x="30" y="50" width="284" height="64" rx="4" fill="var(--accent-soft)" stroke="var(--border)" />
          <text x="42" y="70" fill="var(--ink)" fontSize="11.5" fontWeight="700">Tài sản ngắn hạn (&lt; 12 tháng)</text>
          <text x="42" y="88" fill="var(--ink-secondary)" fontSize="10.5">Tiền mặt &amp; Tiền gửi ngắn hạn</text>
          <text x="42" y="103" fill="var(--ink-secondary)" fontSize="10.5">Phải thu khách hàng · Hàng tồn kho</text>

          <rect x="30" y="124" width="284" height="64" rx="4" fill="var(--surface-muted)" stroke="var(--border)" />
          <text x="42" y="144" fill="var(--ink)" fontSize="11.5" fontWeight="700">Tài sản dài hạn (&gt; 12 tháng)</text>
          <text x="42" y="162" fill="var(--ink-secondary)" fontSize="10.5">Nhà máy, máy móc thiết bị (TSCĐ)</text>
          <text x="42" y="177" fill="var(--ink-secondary)" fontSize="10.5">XDCB dở dang · Lợi thế thương mại</text>

          <text x="360" y="114" textAnchor="middle" fill="var(--ink)" fontSize="24" fontWeight="700">=</text>

          <rect x="392" y="14" width="312" height="188" rx="6" fill="var(--surface)" stroke="var(--brass)" strokeWidth="1.6" />
          <text x="548" y="38" textAnchor="middle" fill="var(--brass)" fontSize="11.5" fontWeight="700">
            NGUỒN VỐN (TIỀN ĐÂU MÀ CÓ?)
          </text>

          <rect x="406" y="50" width="284" height="64" rx="4" fill="var(--negative-soft)" stroke="var(--border)" />
          <text x="418" y="70" fill="var(--negative)" fontSize="11.5" fontWeight="700">Nợ phải trả (Vay &amp; Chiếm dụng)</text>
          <text x="418" y="88" fill="var(--ink-secondary)" fontSize="10.5">Vay ngân hàng &amp; Trái phiếu phát hành</text>
          <text x="418" y="103" fill="var(--ink-secondary)" fontSize="10.5">Phải trả NCC · Người mua trả tiền trước</text>

          <rect x="406" y="124" width="284" height="64" rx="4" fill="var(--brass-soft)" stroke="var(--border)" />
          <text x="418" y="144" fill="var(--ink)" fontSize="11.5" fontWeight="700">Vốn chủ sở hữu (Vốn của cổ đông)</text>
          <text x="418" y="162" fill="var(--ink-secondary)" fontSize="10.5">Vốn góp điều lệ + Thặng dư vốn</text>
          <text x="418" y="177" fill="var(--ink-secondary)" fontSize="10.5">Lợi nhuận sau thuế giữ lại tích lũy</text>
        </svg>
      </div>
    );
  }

  if (type === 'income_waterfall') {
    return (
      <div className="diagram-frame">
        <svg
          viewBox="0 0 720 202"
          width="100%"
          style={{ minWidth: 520, display: 'block' }}
          role="img"
          aria-label="Thác lợi nhuận trong Báo cáo Kết quả Kinh doanh"
        >
          <rect x="20" y="20" width="112" height="128" rx="4" fill="var(--accent)" />
          <text x="76" y="78" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">Doanh thu</text>
          <text x="76" y="96" textAnchor="middle" fill="#fff" fontSize="11" fontFamily="var(--font-mono)">100%</text>

          <rect x="148" y="20" width="116" height="58" rx="4" fill="var(--negative-soft)" stroke="var(--negative)" strokeDasharray="3 2" />
          <text x="206" y="45" textAnchor="middle" fill="var(--negative)" fontSize="11" fontWeight="700">- Giá vốn (COGS)</text>
          <text x="206" y="63" textAnchor="middle" fill="var(--ink-secondary)" fontSize="10.5">Chi phí trực tiếp</text>

          <rect x="148" y="78" width="116" height="70" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
          <text x="206" y="110" textAnchor="middle" fill="var(--accent)" fontSize="11.5" fontWeight="700">LN Gộp</text>
          <text x="206" y="127" textAnchor="middle" fill="var(--ink-secondary)" fontSize="10.5">Biên lợi thế giá</text>

          <rect x="280" y="78" width="124" height="28" rx="4" fill="var(--negative-soft)" stroke="var(--negative)" strokeDasharray="3 2" />
          <text x="342" y="96" textAnchor="middle" fill="var(--negative)" fontSize="10.5" fontWeight="700">- CP Bán hàng &amp; QL</text>

          <rect x="280" y="106" width="124" height="42" rx="4" fill="var(--brass-soft)" stroke="var(--brass)" />
          <text x="342" y="125" textAnchor="middle" fill="var(--ink)" fontSize="11" fontWeight="700">LN Hoạt động</text>
          <text x="342" y="140" textAnchor="middle" fill="var(--ink-secondary)" fontSize="10">EBIT từ lõi KD</text>

          <rect x="420" y="106" width="126" height="22" rx="4" fill="var(--warning-soft)" stroke="var(--warning)" strokeDasharray="3 2" />
          <text x="483" y="121" textAnchor="middle" fill="var(--warning)" fontSize="10" fontWeight="700">± Tài chính &amp; - Thuế</text>

          <rect x="562" y="120" width="138" height="28" rx="4" fill="var(--positive)" />
          <text x="631" y="138" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="700">LN Sau Thuế (LNST)</text>

          <line x1="16" y1="152" x2="704" y2="152" stroke="var(--border-strong)" strokeWidth="1" />
          <text x="360" y="172" textAnchor="middle" fill="var(--ink-muted)" fontSize="10.5">
            Mẹo đọc nhanh: Luôn so sánh LNST với EBIT — nếu LNST tăng đột biến nhờ bán đất hay
          </text>
          <text x="360" y="188" textAnchor="middle" fill="var(--ink-muted)" fontSize="10.5">
            lãi tài chính một lần thì lợi nhuận đó khó lặp lại ở các quý sau.
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'cashflow_lifecycle') {
    const stages = [
      { title: '1. Khởi nghiệp', cfo: 'Âm (-)', cfi: 'Âm (-)', cff: 'Dương (+)', note: 'Đốt tiền gọi vốn đầu tư' },
      { title: '2. Tăng trưởng', cfo: 'Dương (+)', cfi: 'Âm (-)', cff: 'Dương (+)', note: 'Bán có tiền + vay mở rộng' },
      { title: '3. Sung mãn', cfo: 'Dương mạnh', cfi: 'Âm vừa', cff: 'Âm (-)', note: 'Tự trả nợ & trả cổ tức' },
      { title: '4. Suy thoái', cfo: 'Âm (-)', cfi: 'Dương (+)', cff: 'Âm (-)', note: 'Bán tài sản để trả nợ' },
    ];
    return (
      <div className="diagram-frame">
        <svg
          viewBox="0 0 720 175"
          width="100%"
          style={{ minWidth: 540, display: 'block' }}
          role="img"
          aria-label="Chu kỳ 3 dòng tiền CFO CFI CFF qua 4 giai đoạn doanh nghiệp"
        >
          {stages.map((s, idx) => {
            const x = 14 + idx * 176;
            const isGold = idx === 2;
            return (
              <g key={s.title}>
                <rect
                  x={x}
                  y="14"
                  width="164"
                  height="142"
                  rx="6"
                  fill={isGold ? 'var(--accent-soft)' : 'var(--surface)'}
                  stroke={isGold ? 'var(--accent)' : 'var(--border-strong)'}
                  strokeWidth={isGold ? '1.8' : '1.2'}
                />
                <text x={x + 82} y="36" textAnchor="middle" fill="var(--ink)" fontSize="11.5" fontWeight="700">
                  {s.title}
                </text>
                <text x={x + 12} y="62" fill="var(--ink-secondary)" fontSize="10.5">CFO (KD):</text>
                <text x={x + 152} y="62" textAnchor="end" fill={s.cfo.includes('Dương') ? 'var(--positive)' : 'var(--negative)'} fontSize="10.5" fontWeight="700">{s.cfo}</text>
                <text x={x + 12} y="84" fill="var(--ink-secondary)" fontSize="10.5">CFI (Đầu tư):</text>
                <text x={x + 152} y="84" textAnchor="end" fill={s.cfi.includes('Âm') ? 'var(--ink)' : 'var(--warning)'} fontSize="10.5" fontWeight="700">{s.cfi}</text>
                <text x={x + 12} y="106" fill="var(--ink-secondary)" fontSize="10.5">CFF (Tài chính):</text>
                <text x={x + 152} y="106" textAnchor="end" fill="var(--ink)" fontSize="10.5" fontWeight="700">{s.cff}</text>
                <line x1={x + 12} y1="118" x2={x + 152} y2="118" stroke="var(--border)" />
                <text x={x + 82} y="138" textAnchor="middle" fill="var(--ink-muted)" fontSize="10">
                  {s.note}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  if (type === 'red_flags') {
    const flags = [
      { title: '1. Lãi giấy', body: 'LNST tăng nhưng CFO âm liên tục; Phải thu tăng nhanh hơn Doanh thu.' },
      { title: '2. Ùn ứ kho', body: 'Hàng tồn kho phình to bất thường, trích lập dự phòng giảm giá thấp.' },
      { title: '3. Đòn bẩy ẩn', body: 'Nợ vay ngắn hạn nuôi TS dài hạn, chi phí lãi vay ăn mòn hết EBIT.' },
      { title: '4. Giao dịch liên quan', body: 'Ủy thác, cho công ty sân sau vay hoặc chuyển giá qua bên liên quan.' },
    ];
    return (
      <div className="diagram-frame">
        <svg
          viewBox="0 0 720 152"
          width="100%"
          style={{ minWidth: 540, display: 'block' }}
          role="img"
          aria-label="4 nhóm Cảnh báo Đỏ khi đọc BCTC tại Việt Nam"
        >
          {flags.map((f, idx) => {
            const x = 14 + idx * 176;
            return (
              <g key={f.title}>
                <rect x={x} y="12" width="164" height="124" rx="6" fill="var(--surface)" stroke="var(--negative)" strokeWidth="1.2" />
                <rect x={x} y="12" width="164" height="28" rx="6" fill="var(--negative-soft)" />
                <text x={x + 82} y="30" textAnchor="middle" fill="var(--negative)" fontSize="11.5" fontWeight="700">
                  {f.title}
                </text>
                <foreignObject x={x + 10} y="46" width="144" height="82">
                  <div style={{ fontSize: '11px', lineHeight: 1.4, color: 'var(--ink-secondary)' }}>
                    {f.body}
                  </div>
                </foreignObject>
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  return (
    <div className="diagram-frame">
      <svg
        viewBox="0 0 720 140"
        width="100%"
        style={{ minWidth: 520, display: 'block' }}
        role="img"
        aria-label="Quy trình 15 phút đọc BCTC hàng ngày"
      >
        <rect x="16" y="20" width="210" height="96" rx="6" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.5" />
        <text x="30" y="44" fill="var(--accent)" fontSize="11" fontWeight="700">PHÚT 1 – 4 · SINH TỒN</text>
        <text x="30" y="66" fill="var(--ink)" fontSize="12.5" fontWeight="700">Tiền mặt &amp; Nợ vay</text>
        <text x="30" y="86" fill="var(--ink-secondary)" fontSize="11">Tiền đủ trả nợ ngắn hạn?</text>
        <text x="30" y="102" fill="var(--ink-secondary)" fontSize="11">Nợ / VCSH có an toàn?</text>

        <rect x="255" y="20" width="210" height="96" rx="6" fill="var(--surface)" stroke="var(--brass)" strokeWidth="1.5" />
        <text x="269" y="44" fill="var(--brass)" fontSize="11" fontWeight="700">PHÚT 5 – 9 · CHẤT LƯỢNG</text>
        <text x="269" y="66" fill="var(--ink)" fontSize="12.5" fontWeight="700">Biên LN &amp; Dòng tiền CFO</text>
        <text x="269" y="86" fill="var(--ink-secondary)" fontSize="11">Biên gộp giữ vững hay giảm?</text>
        <text x="269" y="102" fill="var(--ink-secondary)" fontSize="11">CFO / LNST có &gt;= 0,8x?</text>

        <rect x="494" y="20" width="210" height="96" rx="6" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
        <text x="508" y="44" fill="var(--ink-muted)" fontSize="11" fontWeight="700">PHÚT 10 – 15 · GIÁ &amp; NGÀNH</text>
        <text x="508" y="66" fill="var(--ink)" fontSize="12.5" fontWeight="700">ROE, Thuyết minh &amp; P/E</text>
        <text x="508" y="86" fill="var(--ink-secondary)" fontSize="11">So chỉ số đặc thù ngành</text>
        <text x="508" y="102" fill="var(--ink-secondary)" fontSize="11">Giá hiện tại đắt hay rẻ?</text>
      </svg>
    </div>
  );
};
