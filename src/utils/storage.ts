import { getTodayDateKey, getYesterdayDateKey } from './format';

export type ThemeMode = 'light' | 'dark';

export interface DailyChecklistState {
  date: string;
  steps: string[];
  streak: number;
  lastCompletedDate: string | null;
}

const KEYS = {
  theme: 'finledger_theme',
  watchlist: 'finledger_watchlist',
  bookmarks: 'finledger_bookmarks',
  chapters: 'finledger_chapters_done',
  quiz: 'finledger_quiz_answers',
  checklist: 'finledger_daily_checklist',
  lastSync: 'finledger_last_sync_at',
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private mode restrictions
  }
}

export function loadTheme(): ThemeMode {
  try {
    const val = localStorage.getItem(KEYS.theme);
    return val === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function saveTheme(theme: ThemeMode): void {
  try {
    localStorage.setItem(KEYS.theme, theme);
  } catch {
    // ignore
  }
  document.documentElement.setAttribute('data-theme', theme);
}

export function loadWatchlist(): string[] {
  return readJson<string[]>(KEYS.watchlist, ['FPT', 'VCB', 'HPG', 'AAPL']);
}

export function saveWatchlist(tickers: string[]): void {
  writeJson(KEYS.watchlist, tickers);
}

export function loadBookmarks(): string[] {
  return readJson<string[]>(KEYS.bookmarks, []);
}

export function saveBookmarks(ids: string[]): void {
  writeJson(KEYS.bookmarks, ids);
}

export function loadCompletedChapters(): number[] {
  return readJson<number[]>(KEYS.chapters, []);
}

export function saveCompletedChapters(chapters: number[]): void {
  writeJson(KEYS.chapters, chapters);
}

export function loadQuizAnswers(): Record<string, number> {
  return readJson<Record<string, number>>(KEYS.quiz, {});
}

export function saveQuizAnswers(answers: Record<string, number>): void {
  writeJson(KEYS.quiz, answers);
}

export function loadDailyChecklist(): DailyChecklistState {
  const today = getTodayDateKey();
  const yesterday = getYesterdayDateKey();
  const saved = readJson<DailyChecklistState | null>(KEYS.checklist, null);

  if (!saved) {
    return {
      date: today,
      steps: [],
      streak: 0,
      lastCompletedDate: null,
    };
  }

  if (saved.date === today) {
    return saved;
  }

  // New day: preserve streak if user completed yesterday, otherwise reset streak
  const keepStreak =
    saved.lastCompletedDate === yesterday || saved.lastCompletedDate === today;

  return {
    date: today,
    steps: [],
    streak: keepStreak ? saved.streak : 0,
    lastCompletedDate: saved.lastCompletedDate,
  };
}

export function saveDailyChecklist(state: DailyChecklistState): void {
  writeJson(KEYS.checklist, state);
}

export function loadLastSyncClient(): string | null {
  try {
    return localStorage.getItem(KEYS.lastSync);
  } catch {
    return null;
  }
}

export function saveLastSyncClient(iso: string): void {
  try {
    localStorage.setItem(KEYS.lastSync, iso);
  } catch {
    // ignore
  }
}
