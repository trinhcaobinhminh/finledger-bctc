export type SectorKey =
  | 'banking'
  | 'manufacturing'
  | 'consumer_retail'
  | 'technology'
  | 'real_estate'
  | 'securities'
  | 'energy_utilities'
  | 'logistics_insurance';

export interface DataMeta {
  appVersion: string;
  updatedAt: string;
  updatedAtVn: string;
  totalCompanies: number;
  vnCount: number;
  usCount: number;
  sources: { name: string; url: string }[];
  autoUpdateSchedule: string;
}

export interface StatementLine {
  key: string;
  labelVi: string;
  labelEn: string;
  values: (number | null)[];
  isHighlight?: boolean;
  hintVi?: string;
}

export interface CompanyRatios {
  pe: number | null;
  pb: number | null;
  evEbitda: number | null;
  roe: number | null;
  roa: number | null;
  grossMargin: number | null;
  netMargin: number | null;
  debtToEquity: number | null;
  currentRatio: number | null;
  eps: number | null;
  bvps: number | null;
  dividendYield: number | null;
  revenueYoY: number | null;
  netIncomeYoY: number | null;
  cfoToNetIncome: number | null;
  extra?: { label: string; value: string; status: 'good' | 'neutral' | 'warn' }[];
}

export interface CompanyReport {
  ticker: string;
  nameVi: string;
  nameEn: string;
  market: 'VN' | 'US';
  exchange: string;
  sectorKey: SectorKey;
  sectorNameVi: string;
  industryDetailVi: string;
  currency: 'VND' | 'USD';
  statementUnit: string;
  price: number | null;
  priceChangePct: number | null;
  marketCap: number | null;
  latestPeriod: string;
  latestFiscalDate: string;
  reportType: 'QUARTER' | 'ANNUAL';
  sourceName: string;
  officialUrl: string;
  summaryVi: string;
  beginnerTakeaways: {
    status: 'good' | 'neutral' | 'warn';
    title: string;
    detail: string;
  }[];
  ratios: CompanyRatios;
  periods: string[];
  incomeStatement: StatementLine[];
  balanceSheet: StatementLine[];
  cashFlow: StatementLine[];
}

export interface GuideSection {
  heading: string;
  body: string;
  bullets?: string[];
  callout?: {
    type: 'tip' | 'warn' | 'example';
    title: string;
    text: string;
  };
}

export interface GuideChapter {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  readingMinutes: number;
  keyEquation?: string;
  diagramType:
    | 'flow4'
    | 'balance_eq'
    | 'income_waterfall'
    | 'cashflow_lifecycle'
    | 'red_flags'
    | 'routine_15m';
  sections: GuideSection[];
}

export interface AnnotatedStatementItem {
  id: string;
  statement: 'BS' | 'IS' | 'CF';
  code: string;
  nameVi: string;
  nameEn: string;
  sampleValue: string;
  plainExplain: string;
  goodSign: string;
  redFlag: string;
  linkedTo: string;
}

export interface QuizQuestion {
  id: string;
  chapterNumber: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface SectorPlaybook {
  key: SectorKey;
  nameVi: string;
  nameEn: string;
  tagline: string;
  businessModel: string;
  accountingNote: string;
  coreAttributes: {
    name: string;
    statement: 'BCĐKT' | 'KQKD' | 'LCTT' | 'Thuyết minh';
    whyItMatters: string;
    watchOut: string;
  }[];
  keyMetrics: {
    metric: string;
    formula: string;
    healthyRange: string;
    warningRange: string;
  }[];
  commonTraps: string[];
  exampleTickers: string[];
}

export type GlossaryCategory =
  | 'valuation'
  | 'profitability'
  | 'solvency'
  | 'cashflow'
  | 'sector_special'
  | 'market_trading';

export interface GlossaryTerm {
  id: string;
  term: string;
  termEn: string;
  shortCode?: string;
  category: GlossaryCategory;
  summary: string;
  deepExplain: string;
  analogy: string;
  formula?: string;
  exampleVi: string;
  benchmarkGood?: string;
  benchmarkWarn?: string;
  sectorNote?: string;
  calculatorId?: 'valuation' | 'dupont' | 'margins' | 'compound';
}
