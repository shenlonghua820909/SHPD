import React, { useEffect, useState } from 'react';
import { useLibrary } from '../context/LibraryContext';
import { PageId } from '../data/libraryData';

interface LibraryLayoutProps {
  children: React.ReactNode;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: '首页' },
  { id: 'catalog', label: '馆藏与数字资源' },
  { id: 'events', label: '活动与讲座' },
  { id: 'spaces', label: '空间与分馆' },
  { id: 'reader', label: '读者中心' },
];

export const LibraryLayout: React.FC<LibraryLayoutProps> = ({ children }) => {
  const { currentPage, navigate, currentVisitors, setQrModalOpen, toasts, pendingHash, clearPendingHash } =
    useLibrary();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (pendingHash) {
      const timer = setTimeout(() => {
        const el = document.getElementById(pendingHash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
        clearPendingHash();
      }, 60);
      return () => clearTimeout(timer);
    }
  }, [pendingHash, currentPage, clearPendingHash]);

  const handleNavClick = (page: PageId) => {
    setMobileMenuOpen(false);
    navigate(page);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      {/* 顶部开馆状态条 */}
      <div className="bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 py-2 flex flex-wrap items-center justify-between gap-2 md:gap-4">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span
              role="status"
              aria-label="今日开馆中"
              className="inline-block w-2.5 h-2.5 rounded-full bg-success shrink-0"
            />
            <span className="font-label text-label-md text-on-surface tabular-nums">
              今日开馆 09:00–20:00（周二至周日）
            </span>
            <span className="text-outline-variant hidden sm:inline" aria-hidden="true">
              |
            </span>
            <span className="font-label text-label-md text-on-surface-variant hidden sm:inline">
              浦东新区前程路88号
            </span>
          </div>
          <div className="flex items-center gap-4 md:gap-6">
            <span className="font-label text-label-md text-on-surface-variant tabular-nums">
              当前在馆人数 <strong className="text-primary font-mono text-mono-md">{currentVisitors.toLocaleString()}</strong> / 3,200
            </span>
            <button
              type="button"
              onClick={() => navigate('spaces', { hash: 'guide' })}
              className="font-label text-label-md text-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              入馆须知与办证
            </button>
          </div>
        </div>
      </div>

      {/* 主导航栏 */}
      <header className="bg-surface-container-lowest border-b border-outline-variant sticky top-0 z-30">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 h-20 flex items-center justify-between gap-4 md:gap-8">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 shrink-0 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-primary rounded"
          >
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <rect x="2" y="4" width="28" height="24" rx="2" stroke="#072457" strokeWidth="2" />
              <line x1="10" y1="4" x2="10" y2="28" stroke="#072457" strokeWidth="1.5" />
              <line x1="22" y1="4" x2="22" y2="28" stroke="#072457" strokeWidth="1.5" />
              <path
                d="M13 22L16 12L19 22"
                stroke="#B5893B"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="flex flex-col">
              <span className="font-headline text-title-lg text-primary tracking-tight whitespace-nowrap">
                上海浦东图书馆
              </span>
              <span className="font-label text-label-md text-on-surface-variant whitespace-nowrap hidden sm:block">
                浦东新区公共文化中心
              </span>
            </div>
          </button>

          <nav aria-label="主导航" className="hidden lg:flex items-center gap-8 h-full">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`font-label text-label-lg h-full inline-flex items-center border-b-2 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'border-primary text-primary'
                      : 'border-transparent text-on-surface-variant hover:text-primary'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setQrModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-surface-container-lowest text-primary border border-outline-variant hover:bg-surface-container-low transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                qr_code_2
              </span>
              <span className="font-label text-label-lg">电子读者证</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? '关闭导航菜单' : '打开导航菜单'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-outline-variant text-primary hover:bg-surface-container-low cursor-pointer"
            >
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* 移动端折叠导航 */}
        {mobileMenuOpen && (
          <nav
            aria-label="移动端主导航"
            className="lg:hidden border-t border-outline-variant bg-surface-container-lowest px-5 py-3 flex flex-col gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-3 py-2.5 rounded font-label text-label-lg transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:bg-surface-container-low hover:text-primary'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}
      </header>

      {/* 页面主体 */}
      <main className="flex-1">{children}</main>

      {/* 共享页脚 */}
      <footer className="bg-surface-container-lowest border-t border-outline-variant py-12">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 flex flex-col gap-3">
            <span className="font-headline text-title-lg text-primary">上海浦东图书馆</span>
            <p className="font-body text-body-md text-on-surface-variant">
              地址：上海市浦东新区前程路88号（近地铁7号线锦绣路站）
              <br />
              读者服务热线：021-38829588 · 电子邮箱：service@pdlib.sh.cn
            </p>
          </div>
          <div className="md:col-span-4 flex flex-col gap-2">
            <span className="font-title text-title-md text-on-surface">开放时间</span>
            <p className="font-body text-body-md text-on-surface-variant tabular-nums">
              周二至周日：09:00–20:00（周一闭馆）
              <br />
              少儿图书馆：09:00–18:00 · 24小时自助还书机全天开放
            </p>
          </div>
          <div className="md:col-span-3 flex flex-col gap-2">
            <span className="font-title text-title-md text-on-surface">常用入口</span>
            <div className="flex flex-col items-start gap-1.5">
              <button
                type="button"
                onClick={() => handleNavClick('catalog')}
                className="font-body text-body-md text-primary hover:underline cursor-pointer"
              >
                馆藏书目与数字检索
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('spaces')}
                className="font-body text-body-md text-primary hover:underline cursor-pointer"
              >
                座位预约与城市书房
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('reader')}
                className="font-body text-body-md text-primary hover:underline cursor-pointer"
              >
                我的借阅与电子读者证
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* 全局操作反馈提示 */}
      {toasts.length > 0 && (
        <div
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0"
        >
          {toasts.map((toast) => (
            <div
              key={toast.id}
              className={`pointer-events-auto rounded-md border px-4 py-3 shadow-lg flex items-center gap-3 transition-all ${
                toast.tone === 'success'
                  ? 'bg-success text-on-success border-success'
                  : toast.tone === 'error'
                  ? 'bg-error text-on-error border-error'
                  : 'bg-inverse-surface text-inverse-on-surface border-outline-variant'
              }`}
            >
              <span className="material-symbols-outlined text-title-lg shrink-0" aria-hidden="true">
                {toast.tone === 'success' ? 'check_circle' : toast.tone === 'error' ? 'error' : 'info'}
              </span>
              <span className="font-label text-label-lg leading-snug">{toast.text}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
