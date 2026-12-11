import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { CompanyReport, DataMeta, SectorKey } from './data/types';
import {
  DailyChecklistState,
  loadBookmarks,
  loadCompletedChapters,
  loadDailyChecklist,
  loadQuizAnswers,
  loadTheme,
  loadWatchlist,
  saveBookmarks,
  saveCompletedChapters,
  saveDailyChecklist,
  saveLastSyncClient,
  saveQuizAnswers,
  saveTheme,
  saveWatchlist,
  ThemeMode,
} from './utils/storage';
import { getTodayDateKey } from './utils/format';
import { Header, MobileBottomNav, NavTabKey } from './components/Header';
import { CalculatorId } from './components/CalculatorsPanel';
import { HomePage } from './pages/HomePage';
import { LearnPage } from './pages/LearnPage';
import { CorpsPage } from './pages/CorpsPage';
import { CorpDetail } from './pages/CorpDetail';
import { GlossaryPage } from './pages/GlossaryPage';
import { BeforeInstallPromptEvent, MobileGuidePage } from './pages/MobileGuidePage';

interface ParsedRoute {
  tab: NavTabKey;
  ticker?: string;
  learnSub?: 'az' | 'sample' | 'sectors';
  sector?: SectorKey;
  calc?: CalculatorId;
}

function parseHashRoute(rawHash: string): ParsedRoute {
  const cleaned = rawHash.replace(/^#/, '') || '/home';
  const [pathPart, queryPart] = cleaned.split('?');
  const segments = pathPart.split('/').filter(Boolean);
  const params = new URLSearchParams(queryPart || '');

  const head = (segments[0] || 'home').toLowerCase();

  if (head === 'learn') {
    const subParam = params.get('sub');
    const secParam = params.get('sector') as SectorKey | null;
    return {
      tab: 'learn',
      learnSub:
        subParam === 'sample' || subParam === 'sectors' || subParam === 'az'
          ? subParam
          : undefined,
      sector: secParam || undefined,
    };
  }

  if (head === 'corps') {
    return {
      tab: 'corps',
      ticker: segments[1] ? decodeURIComponent(segments[1]).toUpperCase() : undefined,
    };
  }

  if (head === 'glossary') {
    const calcParam = params.get('calc') as CalculatorId | null;
    const validCalcs: CalculatorId[] = ['valuation', 'dupont', 'margins', 'compound'];
    return {
      tab: 'glossary',
      calc: calcParam && validCalcs.includes(calcParam) ? calcParam : undefined,
    };
  }

  if (head === 'mobile') {
    return { tab: 'mobile' };
  }

  return { tab: 'home' };
}

export const App: React.FC = () => {
  const [hash, setHash] = useState<string>(() => window.location.hash || '#/home');
  const [theme, setTheme] = useState<ThemeMode>(() => loadTheme());
  const [meta, setMeta] = useState<DataMeta | null>(null);
  const [companies, setCompanies] = useState<CompanyReport[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [dataError, setDataError] = useState<string | null>(null);
  const [isOffline, setIsOffline] = useState<boolean>(() => !navigator.onLine);

  const [watchlist, setWatchlist] = useState<string[]>(() => loadWatchlist());
  const [bookmarks, setBookmarks] = useState<string[]>(() => loadBookmarks());
  const [completedChapters, setCompletedChapters] = useState<number[]>(() =>
    loadCompletedChapters()
  );
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>(() =>
    loadQuizAnswers()
  );
  const [checklist, setChecklist] = useState<DailyChecklistState>(() =>
    loadDailyChecklist()
  );

  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(
    null
  );
  const [isStandalone, setIsStandalone] = useState<boolean>(() => {
    const navStandalone =
      typeof (window.navigator as unknown as { standalone?: boolean }).standalone ===
        'boolean' &&
      Boolean((window.navigator as unknown as { standalone?: boolean }).standalone);
    const mediaStandalone =
      window.matchMedia && window.matchMedia('(display-mode: standalone)').matches;
    return navStandalone || mediaStandalone;
  });
  const [swRegistered, setSwRegistered] = useState<boolean>(false);

  const route = useMemo(() => parseHashRoute(hash), [hash]);

  useEffect(() => {
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    const onHashChange = () => {
      setHash(window.location.hash || '#/home');
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const onOnline = () => setIsOffline(false);
    const onOffline = () => setIsOffline(true);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  useEffect(() => {
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    const onAppInstalled = () => {
      setInstallPrompt(null);
      setIsStandalone(true);
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onAppInstalled);

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.ready
        .then(() => setSwRegistered(true))
        .catch(() => {});
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, []);

  const fetchFinancialData = useCallback(async (bustCache: boolean) => {
    if (bustCache) setRefreshing(true);
    else setLoading(true);
    setDataError(null);

    const qs = bustCache ? `?t=${Date.now()}` : '';
    const fetchOpts: RequestInit = bustCache ? { cache: 'no-store' } : {};

    try {
      const [metaRes, reportsRes] = await Promise.all([
        fetch(`./data/meta.json${qs}`, fetchOpts),
        fetch(`./data/reports.json${qs}`, fetchOpts),
      ]);

      if (!metaRes.ok || !reportsRes.ok) {
        throw new Error(
          `Không thể tải dữ liệu BCTC (HTTP ${metaRes.status}/${reportsRes.status})`
        );
      }

      const metaJson = (await metaRes.json()) as DataMeta;
      const reportsJson = await reportsRes.json();
      const parsedReports: CompanyReport[] = Array.isArray(reportsJson)
        ? reportsJson
        : Array.isArray(reportsJson?.companies)
          ? reportsJson.companies
          : [];

      setMeta(metaJson);
      setCompanies(parsedReports);
      saveLastSyncClient(new Date().toISOString());
    } catch (err) {
      setDataError(
        err instanceof Error
          ? `${err.message}. Nếu bạn đang offline, hãy kết nối mạng để tải dữ liệu lần đầu.`
          : 'Không thể tải dữ liệu tài chính.'
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchFinancialData(false);
  }, [fetchFinancialData]);

  const navigate = useCallback((targetHash: string) => {
    if (window.location.hash === targetHash) {
      setHash(targetHash);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.location.hash = targetHash;
  }, []);

  const toggleWatchlist = useCallback((ticker: string) => {
    setWatchlist((prev) => {
      const next = prev.includes(ticker)
        ? prev.filter((t) => t !== ticker)
        : [...prev, ticker];
      saveWatchlist(next);
      return next;
    });
  }, []);

  const toggleBookmark = useCallback((id: string) => {
    setBookmarks((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      saveBookmarks(next);
      return next;
    });
  }, []);

  const toggleChapter = useCallback((chapterNum: number) => {
    setCompletedChapters((prev) => {
      const next = prev.includes(chapterNum)
        ? prev.filter((n) => n !== chapterNum)
        : [...prev, chapterNum].sort((a, b) => a - b);
      saveCompletedChapters(next);
      return next;
    });
  }, []);

  const handleSelectQuizAnswer = useCallback((qId: string, optionIdx: number) => {
    setQuizAnswers((prev) => {
      const next = { ...prev, [qId]: optionIdx };
      saveQuizAnswers(next);
      return next;
    });
  }, []);

  const handleResetQuiz = useCallback(() => {
    setQuizAnswers({});
    saveQuizAnswers({});
  }, []);

  const handleToggleDailyStep = useCallback((stepId: string) => {
    setChecklist((prev) => {
      const today = getTodayDateKey();
      const exists = prev.steps.includes(stepId);
      const nextSteps = exists
        ? prev.steps.filter((s) => s !== stepId)
        : [...prev.steps, stepId];

      let nextStreak = prev.streak;
      let nextLastCompleted = prev.lastCompletedDate;

      if (nextSteps.length === 3 && prev.lastCompletedDate !== today) {
        nextStreak = prev.streak + 1;
        nextLastCompleted = today;
      }

      const nextState: DailyChecklistState = {
        date: today,
        steps: nextSteps,
        streak: nextStreak,
        lastCompletedDate: nextLastCompleted,
      };
      saveDailyChecklist(nextState);
      return nextState;
    });
  }, []);

  const handleTriggerInstall = useCallback(async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    if (choice.outcome === 'accepted') {
      setInstallPrompt(null);
    }
  }, [installPrompt]);

  const activeCorp = useMemo(() => {
    if (!route.ticker) return undefined;
    return companies.find((c) => c.ticker.toUpperCase() === route.ticker);
  }, [companies, route.ticker]);

  return (
    <>
      <Header
        activeTab={route.tab}
        onNavigate={navigate}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        updatedAtVn={meta?.updatedAtVn}
        isOffline={isOffline}
      />

      <main className="app-main">
        {route.tab === 'home' && (
          <HomePage
            meta={meta}
            companies={companies}
            loading={loading}
            refreshing={refreshing}
            error={dataError}
            onRefresh={() => fetchFinancialData(true)}
            watchlist={watchlist}
            onToggleWatchlist={toggleWatchlist}
            completedChapters={completedChapters}
            checklist={checklist}
            onToggleStep={handleToggleDailyStep}
            onNavigate={navigate}
          />
        )}

        {route.tab === 'learn' && (
          <LearnPage
            completedChapters={completedChapters}
            onToggleChapter={toggleChapter}
            quizAnswers={quizAnswers}
            onSelectQuizAnswer={handleSelectQuizAnswer}
            onResetQuiz={handleResetQuiz}
            initialSubTab={route.learnSub}
            initialSector={route.sector}
            onNavigate={navigate}
          />
        )}

        {route.tab === 'corps' && !route.ticker && (
          <CorpsPage
            companies={companies}
            loading={loading}
            watchlist={watchlist}
            onToggleWatchlist={toggleWatchlist}
            onNavigate={navigate}
          />
        )}

        {route.tab === 'corps' && route.ticker && (
          <CorpDetail
            corp={activeCorp}
            loading={loading}
            watchlist={watchlist}
            onToggleWatchlist={toggleWatchlist}
            onNavigate={navigate}
          />
        )}

        {route.tab === 'glossary' && (
          <GlossaryPage
            bookmarks={bookmarks}
            onToggleBookmark={toggleBookmark}
            initialCalc={route.calc || null}
          />
        )}

        {route.tab === 'mobile' && (
          <MobileGuidePage
            installPrompt={installPrompt}
            onTriggerInstall={handleTriggerInstall}
            isStandalone={isStandalone}
            swRegistered={swRegistered}
            isOffline={isOffline}
            meta={meta}
            refreshing={refreshing}
            onRefresh={() => fetchFinancialData(true)}
          />
        )}
      </main>

      <footer className="app-footer">
        <div className="footer-inner">
          <div>
            <strong>FinLedger</strong> — Sổ Tay Đọc Báo Cáo Tài Chính &amp; Dữ Liệu Niêm Yết
          </div>
          <div>
            Số liệu phục vụ giáo dục &amp; tham khảo từ HOSE (Simplize / VNDirect) và SEC EDGAR.
            Không phải khuyến nghị đầu tư.
          </div>
        </div>
      </footer>

      <MobileBottomNav activeTab={route.tab} onNavigate={navigate} />
    </>
  );
};
