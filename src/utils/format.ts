function isValidNum(val: number | null | undefined): val is number {
  return typeof val === 'number' && Number.isFinite(val);
}

export function formatStatementNumber(
  val: number | null | undefined,
  decimals = 1
): string {
  if (!isValidNum(val)) return '—';
  const abs = Math.abs(val);
  const maxFrac = abs >= 1000 ? 0 : decimals;
  return new Intl.NumberFormat('vi-VN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxFrac,
  }).format(val);
}

export function formatPrice(
  price: number | null | undefined,
  currency: 'VND' | 'USD'
): string {
  if (!isValidNum(price)) return '—';
  if (currency === 'USD') {
    return (
      '$' +
      new Intl.NumberFormat('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(price)
    );
  }
  return (
    new Intl.NumberFormat('vi-VN', {
      maximumFractionDigits: 0,
    }).format(price) + ' đ'
  );
}

export function formatMarketCap(
  marketCap: number | null | undefined,
  currency: 'VND' | 'USD',
  statementUnit: string
): string {
  if (!isValidNum(marketCap)) return '—';
  if (currency === 'USD') {
    if (marketCap >= 1_000_000) {
      return `$${(marketCap / 1_000_000).toFixed(2)} nghìn tỷ`;
    }
    if (marketCap >= 1_000) {
      return `$${(marketCap / 1_000).toFixed(1)} tỷ`;
    }
    return `$${Math.round(marketCap)} triệu`;
  }
  if (marketCap >= 1000) {
    return `${new Intl.NumberFormat('vi-VN', {
      maximumFractionDigits: 0,
    }).format(marketCap)} ${statementUnit}`;
  }
  return `${new Intl.NumberFormat('vi-VN', {
    maximumFractionDigits: 1,
  }).format(marketCap)} ${statementUnit}`;
}

export function formatPct(
  val: number | null | undefined,
  options: { withSign?: boolean; decimals?: number } = {}
): string {
  if (!isValidNum(val)) return '—';
  const { withSign = false, decimals = 1 } = options;
  const formatted = new Intl.NumberFormat('vi-VN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(val);
  if (withSign && val > 0) return `+${formatted}%`;
  return `${formatted}%`;
}

export function formatRatio(
  val: number | null | undefined,
  suffix = 'x',
  decimals = 2
): string {
  if (!isValidNum(val)) return '—';
  const formatted = new Intl.NumberFormat('vi-VN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(val);
  return `${formatted}${suffix}`;
}

export function formatEPS(
  val: number | null | undefined,
  currency: 'VND' | 'USD'
): string {
  if (!isValidNum(val)) return '—';
  if (currency === 'USD') {
    return `$${val.toFixed(2)}`;
  }
  return (
    new Intl.NumberFormat('vi-VN', {
      maximumFractionDigits: 0,
    }).format(val) + ' đ'
  );
}

export function getTodayDateKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getYesterdayDateKey(): string {
  const now = new Date();
  now.setDate(now.getDate() - 1);
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatTodayHeaderVi(): string {
  const now = new Date();
  const weekdays = [
    'Chủ Nhật',
    'Thứ Hai',
    'Thứ Ba',
    'Thứ Tư',
    'Thứ Năm',
    'Thứ Sáu',
    'Thứ Bảy',
  ];
  const w = weekdays[now.getDay()];
  const d = String(now.getDate()).padStart(2, '0');
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const y = now.getFullYear();
  return `${w}, ${d}/${m}/${y}`;
}

export function parsePeriodSortValue(period: string): number {
  // Supports 'Q3/2026', '2026-Q3', 'Q4/2025', 'FY2025'
  const m1 = period.match(/Q([1-4])\s*\/\s*(\d{4})/i);
  if (m1) return Number(m1[2]) * 10 + Number(m1[1]);
  const m2 = period.match(/(\d{4})[-/ ]?Q([1-4])/i);
  if (m2) return Number(m2[1]) * 10 + Number(m2[2]);
  const m3 = period.match(/(\d{4})/);
  if (m3) return Number(m3[1]) * 10;
  return 0;
}
