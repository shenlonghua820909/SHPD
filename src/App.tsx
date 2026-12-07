import React, { useEffect } from 'react';
import { LibraryProvider, useLibrary } from './context/LibraryContext';
import { LibraryLayout } from './components/LibraryLayout';
import { QrPassModal } from './components/QrPassModal';
import { HomePage } from './pages/HomePage';
import { CatalogSearchPage } from './pages/CatalogSearchPage';
import { EventsPage } from './pages/EventsPage';
import { SpacesPage } from './pages/SpacesPage';
import { ReaderCenterPage } from './pages/ReaderCenterPage';

const PAGE_TITLES: Record<string, string> = {
  home: '上海浦东图书馆 — 官方网站',
  catalog: '馆藏检索与数字资源 — 上海浦东图书馆',
  events: '文化活动与讲座预约 — 上海浦东图书馆',
  spaces: '空间预约与馆舍导览 — 上海浦东图书馆',
  reader: '读者中心 · 我的图书馆 — 上海浦东图书馆',
};

const PageRouter: React.FC = () => {
  const { currentPage } = useLibrary();

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage] || PAGE_TITLES.home;
  }, [currentPage]);

  return (
    <LibraryLayout>
      {currentPage === 'home' && <HomePage />}
      {currentPage === 'catalog' && <CatalogSearchPage />}
      {currentPage === 'events' && <EventsPage />}
      {currentPage === 'spaces' && <SpacesPage />}
      {currentPage === 'reader' && <ReaderCenterPage />}
      <QrPassModal />
    </LibraryLayout>
  );
};

export default function App() {
  return (
    <LibraryProvider>
      <PageRouter />
    </LibraryProvider>
  );
}
