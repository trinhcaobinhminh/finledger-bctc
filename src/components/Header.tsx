import React from 'react';
import { ThemeMode } from '../utils/storage';
import {
  IconBook,
  IconBookmark,
  IconBuilding,
  IconHome,
  IconMoon,
  IconSmartphone,
  IconSun,
} from './Icons';

export type NavTabKey = 'home' | 'learn' | 'corps' | 'glossary' | 'mobile';

interface HeaderProps {
  activeTab: NavTabKey;
  onNavigate: (hash: string) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  updatedAtVn?: string;
  isOffline: boolean;
}

const NAV_ITEMS: {
  key: NavTabKey;
  label: string;
  mobileLabel: string;
  hash: string;
  renderIcon: (size: number) => React.ReactNode;
}[] = [
  {
    key: 'home',
    label: 'Hôm nay',
    mobileLabel: 'Hôm nay',
    hash: '#/home',
    renderIcon: (s) => <IconHome size={s} />,
  },
  {
    key: 'learn',
    label: 'Học A-Z',
    mobileLabel: 'Học A-Z',
    hash: '#/learn',
    renderIcon: (s) => <IconBook size={s} />,
  },
  {
    key: 'corps',
    label: 'BCTC Doanh nghiệp',
    mobileLabel: 'BCTC',
    hash: '#/corps',
    renderIcon: (s) => <IconBuilding size={s} />,
  },
  {
    key: 'glossary',
    label: 'Thuật ngữ',
    mobileLabel: 'Thuật ngữ',
    hash: '#/glossary',
    renderIcon: (s) => <IconBookmark size={s} />,
  },
  {
    key: 'mobile',
    label: 'Cài App',
    mobileLabel: 'Cài App',
    hash: '#/mobile',
    renderIcon: (s) => <IconSmartphone size={s} />,
  },
];

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onNavigate,
  theme,
  onToggleTheme,
  updatedAtVn,
  isOffline,
}) => {
  return (
    <header className="app-header">
      <div className="header-inner">
        <button
          id="brand-home-btn"
          type="button"
          className="brand-btn"
          onClick={() => onNavigate('#/home')}
          aria-label="FinLedger Trang chủ"
        >
          <img
            src="./icons/icon-192.png"
            alt="Biểu tượng FinLedger"
            className="brand-mark"
            width={34}
            height={34}
          />
          <span className="brand-text">
            <span className="brand-title">FinLedger</span>
            <span className="brand-sub">Sổ Tay BCTC</span>
          </span>
        </button>

        <nav className="desktop-nav" aria-label="Điều hướng chính">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.key}
              id={`nav-desktop-${item.key}`}
              type="button"
              className={`nav-tab ${activeTab === item.key ? 'is-active' : ''}`}
              onClick={() => onNavigate(item.hash)}
              aria-current={activeTab === item.key ? 'page' : undefined}
            >
              {item.renderIcon(16)}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="header-actions">
          <div
            className={`sync-status-pill ${isOffline ? 'is-offline' : ''}`}
            title={
              isOffline
                ? 'Đang dùng bản lưu offline'
                : `Đồng bộ dữ liệu: ${updatedAtVn || 'Đang tải...'}`
            }
          >
            <span className="mono" style={{ fontSize: '0.73rem' }}>
              {isOffline
                ? 'Offline'
                : updatedAtVn
                  ? updatedAtVn.replace(/\s*\(GMT\+7\)/, '')
                  : 'Đang tải'}
            </span>
          </div>

          <button
            id="theme-toggle-btn"
            type="button"
            className="btn btn-icon"
            onClick={onToggleTheme}
            aria-label={
              theme === 'light'
                ? 'Chuyển sang giao diện Dark Ledger'
                : 'Chuyển sang giao diện Light Paper'
            }
            title={theme === 'light' ? 'Bật Dark Ledger' : 'Bật Light Paper'}
          >
            {theme === 'light' ? <IconMoon size={17} /> : <IconSun size={17} />}
          </button>
        </div>
      </div>
    </header>
  );
};

export const MobileBottomNav: React.FC<{
  activeTab: NavTabKey;
  onNavigate: (hash: string) => void;
}> = ({ activeTab, onNavigate }) => {
  return (
    <nav className="mobile-bottom-nav" aria-label="Thanh điều hướng di động">
      {NAV_ITEMS.map((item) => (
        <button
          key={item.key}
          id={`nav-mobile-${item.key}`}
          type="button"
          className={`mobile-tab-btn ${activeTab === item.key ? 'is-active' : ''}`}
          onClick={() => onNavigate(item.hash)}
          aria-current={activeTab === item.key ? 'page' : undefined}
        >
          {item.renderIcon(19)}
          <span>{item.mobileLabel}</span>
        </button>
      ))}
    </nav>
  );
};
