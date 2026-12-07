import React, { useEffect, useMemo, useState } from 'react';
import { useLibrary, CATALOG_ITEMS } from '../context/LibraryContext';
import {
  BranchLocation,
  CatalogItem,
  CatalogTabType,
  DisciplineCategory,
} from '../data/libraryData';
import { ResilientImage } from '../components/ResilientImage';

const TABS: { id: CatalogTabType; label: string }[] = [
  { id: 'print', label: '纸质馆藏书目' },
  { id: 'digital', label: '数字期刊与电子书' },
  { id: 'special', label: '浦东地方特藏' },
];

const BRANCH_OPTIONS: BranchLocation[] = ['前程路总馆', '陆家嘴分馆', '张江科学城书房'];
const DISCIPLINE_OPTIONS: { id: DisciplineCategory; label: string }[] = [
  { id: 'TU', label: '建筑科学（TU）' },
  { id: 'K', label: '历史地理（K）' },
  { id: 'I', label: '中国文学（I）' },
];

export const CatalogSearchPage: React.FC = () => {
  const { catalogPreset, reservedBookIds, reserveCatalogBook, pushToast } = useLibrary();

  const [activeTab, setActiveTab] = useState<CatalogTabType>(catalogPreset.tab || 'print');
  const [searchInput, setSearchInput] = useState(catalogPreset.query || '');
  const [appliedQuery, setAppliedQuery] = useState(catalogPreset.query || '');
  const [selectedBranches, setSelectedBranches] = useState<BranchLocation[]>([]);
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [onlyFullText, setOnlyFullText] = useState(false);
  const [selectedDisciplines, setSelectedDisciplines] = useState<DisciplineCategory[]>([]);
  const [sortBy, setSortBy] = useState<'relevance' | 'year' | 'copies'>('relevance');

  const [readerBook, setReaderBook] = useState<CatalogItem | null>(null);
  const [readerChapterIdx, setReaderChapterIdx] = useState(0);
  const [detailBook, setDetailBook] = useState<CatalogItem | null>(null);

  useEffect(() => {
    setActiveTab(catalogPreset.tab || 'print');
    setSearchInput(catalogPreset.query || '');
    setAppliedQuery(catalogPreset.query || '');
  }, [catalogPreset]);

  const toggleBranch = (branch: BranchLocation) => {
    setSelectedBranches((prev) =>
      prev.includes(branch) ? prev.filter((b) => b !== branch) : [...prev, branch]
    );
  };

  const toggleDiscipline = (disc: DisciplineCategory) => {
    setSelectedDisciplines((prev) =>
      prev.includes(disc) ? prev.filter((d) => d !== disc) : [...prev, disc]
    );
  };

  const handleResetFilters = () => {
    setSearchInput('');
    setAppliedQuery('');
    setSelectedBranches([]);
    setOnlyAvailable(false);
    setOnlyFullText(false);
    setSelectedDisciplines([]);
    setSortBy('relevance');
  };

  const tabBaseItems = useMemo(() => {
    return CATALOG_ITEMS.filter((item) => {
      if (activeTab === 'print') {
        return item.tabType === 'print' || item.id === 'book-pudong-03';
      }
      return item.tabType === activeTab;
    });
  }, [activeTab]);

  const branchCounts = useMemo(() => {
    const counts: Record<BranchLocation, number> = {
      前程路总馆: 0,
      陆家嘴分馆: 0,
      张江科学城书房: 0,
    };
    tabBaseItems.forEach((item) => {
      counts[item.location] += 1;
    });
    return counts;
  }, [tabBaseItems]);

  const filteredItems = useMemo(() => {
    const q = appliedQuery.trim().toLowerCase();
    const list = tabBaseItems.filter((item) => {
      if (q) {
        const haystack = [
          item.title,
          item.author,
          item.publisher,
          item.isbn,
          item.callNumber,
          item.summary,
          ...item.keywords,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      if (selectedBranches.length > 0 && !selectedBranches.includes(item.location)) {
        return false;
      }
      if (onlyAvailable && item.availableCopies <= 0) {
        return false;
      }
      if (onlyFullText && !item.hasFullText) {
        return false;
      }
      if (selectedDisciplines.length > 0 && !selectedDisciplines.includes(item.discipline)) {
        return false;
      }
      return true;
    });

    if (sortBy === 'year') {
      return [...list].sort((a, b) => b.year - a.year);
    }
    if (sortBy === 'copies') {
      return [...list].sort((a, b) => b.availableCopies - a.availableCopies);
    }
    return list;
  }, [tabBaseItems, appliedQuery, selectedBranches, onlyAvailable, onlyFullText, selectedDisciplines, sortBy]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedQuery(searchInput);
  };

  const openFullTextReader = (book: CatalogItem) => {
    setReaderChapterIdx(0);
    setReaderBook(book);
  };

  return (
    <>
      {/* 检索头部区 */}
      <section className="bg-surface-container-low border-b border-outline-variant py-10">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-md text-secondary">上海市中心图书馆一卡通联机检索</span>
            <h1 className="font-display text-display-md text-on-surface">馆藏书目与数字文献检索</h1>
          </div>

          {/* 选项卡 + 检索框 */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-5">
            <div role="tablist" aria-label="文献类型" className="flex items-center gap-8 border-b border-outline-variant overflow-x-auto">
              {TABS.map((tab) => {
                const selected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveTab(tab.id)}
                    className={`pb-3 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selected
                        ? 'border-primary text-primary'
                        : 'border-transparent text-on-surface-variant hover:text-primary'
                    }`}
                  >
                    <span className="font-label text-label-lg">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative flex-1 flex items-center">
                <span aria-hidden="true" className="material-symbols-outlined absolute left-3.5 text-on-surface-variant text-title-lg">
                  search
                </span>
                <input
                  type="search"
                  value={searchInput}
                  onChange={(e) => {
                    setSearchInput(e.target.value);
                    setAppliedQuery(e.target.value);
                  }}
                  placeholder="输入书名、作者、ISBN、索书号或关键词（如：上海建筑、繁花、知网）"
                  className="w-full pl-11 pr-4 py-3 rounded border border-outline-variant bg-surface text-body-lg text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-primary text-on-primary hover:bg-primary-container transition-colors duration-150 shrink-0 cursor-pointer"
              >
                <span className="font-label text-label-lg">检索文献</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 主体分栏：左侧筛选 + 右侧检索结果 */}
      <section className="py-10 bg-surface">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* 左侧多维筛选 */}
          <aside className="lg:col-span-3 bg-surface-container-lowest border border-outline-variant rounded-md p-5 flex flex-col gap-6">
            <div className="flex items-center justify-between border-b border-outline-variant pb-3">
              <h2 className="font-title text-title-md text-on-surface">筛选条件</h2>
              <button
                type="button"
                onClick={handleResetFilters}
                className="font-label text-label-md text-primary hover:underline cursor-pointer"
              >
                重置
              </button>
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="font-label text-label-lg text-on-surface">馆藏地点</span>
              {BRANCH_OPTIONS.map((branch) => (
                <label key={branch} className="flex items-center justify-between gap-2 cursor-pointer">
                  <span className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selectedBranches.includes(branch)}
                      onChange={() => toggleBranch(branch)}
                      className="rounded-sm border-outline-variant text-primary focus:ring-primary"
                    />
                    <span className="font-body text-body-md text-on-surface">{branch}</span>
                  </span>
                  <span className="font-mono text-label-md text-on-surface-variant tabular-nums">
                    {branchCounts[branch]}
                  </span>
                </label>
              ))}
            </div>

            <div className="flex flex-col gap-2.5 border-t border-outline-variant pt-4">
              <span className="font-label text-label-lg text-on-surface">借阅状态</span>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyAvailable}
                  onChange={(e) => setOnlyAvailable(e.target.checked)}
                  className="rounded-sm border-outline-variant text-primary focus:ring-primary"
                />
                <span className="font-body text-body-md text-on-surface">仅看在馆可借</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyFullText}
                  onChange={(e) => setOnlyFullText(e.target.checked)}
                  className="rounded-sm border-outline-variant text-primary focus:ring-primary"
                />
                <span className="font-body text-body-md text-on-surface">提供电子全文</span>
              </label>
            </div>

            <div className="flex flex-col gap-2.5 border-t border-outline-variant pt-4">
              <span className="font-label text-label-lg text-on-surface">学科分类</span>
              {DISCIPLINE_OPTIONS.map((disc) => (
                <label key={disc.id} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedDisciplines.includes(disc.id)}
                    onChange={() => toggleDiscipline(disc.id)}
                    className="rounded-sm border-outline-variant text-primary focus:ring-primary"
                  />
                  <span className="font-body text-body-md text-on-surface">{disc.label}</span>
                </label>
              ))}
            </div>
          </aside>

          {/* 右侧检索结果列表 */}
          <div className="lg:col-span-9 flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-body text-body-md text-on-surface-variant tabular-nums">
                共检索到 <strong className="text-on-surface font-mono">{filteredItems.length}</strong> 条相关文献
                {appliedQuery ? `（关键词：“${appliedQuery}”）` : '（前程路总馆优先显示）'}
              </p>
              <div className="flex items-center gap-2">
                <label htmlFor="catalog-sort" className="font-label text-label-md text-on-surface-variant">
                  排序：
                </label>
                <select
                  id="catalog-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'relevance' | 'year' | 'copies')}
                  className="font-label text-label-md text-on-surface bg-surface-container-lowest border border-outline-variant rounded px-2.5 py-1.5 focus:border-primary focus:outline-none"
                >
                  <option value="relevance">馆藏相关性</option>
                  <option value="year">出版年份（最新）</option>
                  <option value="copies">在馆可借数量</option>
                </select>
              </div>
            </div>

            {filteredItems.length === 0 ? (
              <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-10 text-center flex flex-col items-center gap-3">
                <span className="material-symbols-outlined text-display-md text-on-surface-variant" aria-hidden="true">
                  menu_book
                </span>
                <h3 className="font-headline text-headline-md text-on-surface">未检索到匹配的馆藏文献</h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  请尝试更换检索关键词，或点击下方按钮重置筛选条件查看全部书目。
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-2 px-5 py-2 rounded bg-primary text-on-primary hover:bg-primary-container font-label text-label-lg cursor-pointer"
                >
                  显示全部相关馆藏
                </button>
              </div>
            ) : (
              filteredItems.map((book) => {
                const isReserved = reservedBookIds.includes(book.id);
                const liveCopies = Math.max(0, book.availableCopies - (isReserved ? 1 : 0));

                return (
                  <article
                    key={book.id}
                    className="bg-surface-container-lowest border border-outline-variant rounded-md p-5 md:p-6 flex flex-col sm:flex-row gap-6 items-start"
                  >
                    <button
                      type="button"
                      onClick={() => setDetailBook(book)}
                      className="shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
                    >
                      <ResilientImage
                        src={book.coverImage}
                        alt={`《${book.title}》封面`}
                        className="w-28 h-40 object-cover rounded-sm border border-outline-variant"
                      />
                    </button>

                    <div className="flex-1 flex flex-col gap-3 w-full">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div className="flex flex-col gap-1">
                          <button
                            type="button"
                            onClick={() => setDetailBook(book)}
                            className="text-left font-headline text-headline-md text-on-surface hover:text-primary transition-colors cursor-pointer"
                          >
                            {book.title}
                          </button>
                          <p className="font-body text-body-md text-on-surface-variant">
                            {book.author} · {book.publisher} · {book.year}年出版
                          </p>
                        </div>

                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded font-label text-label-md shrink-0 whitespace-nowrap ${
                            book.statusType === 'available'
                              ? 'bg-success-container text-on-success-container'
                              : book.statusType === 'digital'
                              ? 'bg-on-primary-container text-primary'
                              : 'bg-secondary-container text-on-secondary-container'
                          }`}
                        >
                          {book.statusType === 'available'
                            ? isReserved
                              ? `已预借 · 余 ${liveCopies} 册`
                              : `在馆可借 ${liveCopies} 册`
                            : book.statusLabel}
                        </span>
                      </div>

                      <div className="bg-surface-container-low rounded p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex flex-wrap items-center gap-6">
                          <div className="flex flex-col">
                            <span className="font-label text-label-md text-on-surface-variant">索书号</span>
                            <span className="font-mono text-mono-md text-primary tabular-nums">{book.callNumber}</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="font-label text-label-md text-on-surface-variant">馆藏架位</span>
                            <span className="font-body text-body-md text-on-surface">{book.shelfLocation}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {book.hasFullText && (
                            <button
                              type="button"
                              onClick={() => openFullTextReader(book)}
                              className="inline-flex items-center justify-center px-4 py-2 rounded bg-surface-container-lowest text-primary border border-outline-variant hover:bg-surface-container transition-colors duration-150 whitespace-nowrap cursor-pointer"
                            >
                              <span className="font-label text-label-lg">在线阅读全文</span>
                            </button>
                          )}

                          {book.availableCopies > 0 && (
                            <button
                              type="button"
                              onClick={() => reserveCatalogBook(book)}
                              className={`inline-flex items-center justify-center px-4 py-2 rounded transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                                isReserved
                                  ? 'bg-success text-on-success'
                                  : 'bg-primary text-on-primary hover:bg-primary-container'
                              }`}
                            >
                              <span className="font-label text-label-lg">
                                {isReserved ? '已加入预借单' : '预约借阅'}
                              </span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* 书目详情弹窗 */}
      {detailBook && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setDetailBook(null)}
        >
          <div
            className="bg-surface-container-lowest border border-outline-variant rounded-md max-w-2xl w-full p-6 flex flex-col gap-5 shadow-xl max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-outline-variant pb-4">
              <div>
                <span className="font-label text-label-md text-secondary">{detailBook.disciplineLabel}</span>
                <h2 className="font-headline text-headline-md text-on-surface mt-0.5">{detailBook.title}</h2>
              </div>
              <button
                type="button"
                onClick={() => setDetailBook(null)}
                aria-label="关闭详情"
                className="text-on-surface-variant hover:text-primary p-1 cursor-pointer"
              >
                <span className="material-symbols-outlined text-headline-md">close</span>
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-5">
              <ResilientImage
                src={detailBook.coverImage}
                alt={detailBook.title}
                className="w-32 h-44 object-cover rounded-sm border border-outline-variant shrink-0"
              />
              <div className="flex flex-col gap-2 text-body-md text-on-surface-variant">
                <p>
                  <strong className="text-on-surface">责任者：</strong>
                  {detailBook.author}
                </p>
                <p>
                  <strong className="text-on-surface">出版发行：</strong>
                  {detailBook.publisher}（{detailBook.year}）
                </p>
                <p>
                  <strong className="text-on-surface">标准书号：</strong>
                  <span className="font-mono text-mono-md text-primary">{detailBook.isbn}</span>
                </p>
                <p>
                  <strong className="text-on-surface">索书号：</strong>
                  <span className="font-mono text-mono-md text-primary">{detailBook.callNumber}</span>
                </p>
                <p>
                  <strong className="text-on-surface">馆藏架位：</strong>
                  {detailBook.shelfLocation}
                </p>
                <p className="pt-2 text-on-surface leading-relaxed">{detailBook.summary}</p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-outline-variant pt-4">
              {detailBook.hasFullText && (
                <button
                  type="button"
                  onClick={() => {
                    const b = detailBook;
                    setDetailBook(null);
                    openFullTextReader(b);
                  }}
                  className="px-4 py-2 rounded border border-outline-variant text-primary hover:bg-surface-container-low font-label text-label-lg cursor-pointer"
                >
                  在线阅读全文
                </button>
              )}
              {detailBook.availableCopies > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    reserveCatalogBook(detailBook);
                    setDetailBook(null);
                  }}
                  className="px-5 py-2 rounded bg-primary text-on-primary hover:bg-primary-container font-label text-label-lg cursor-pointer"
                >
                  {reservedBookIds.includes(detailBook.id) ? '已加入预借单' : '预约借阅'}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 在线文献阅读器弹窗 */}
      {readerBook && (
        <div
          className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setReaderBook(null)}
        >
          <div
            className="bg-surface-container-lowest border border-outline-variant rounded-md max-w-3xl w-full flex flex-col max-h-[88vh] shadow-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-primary text-on-primary px-6 py-4 flex items-center justify-between gap-4">
              <div>
                <span className="font-label text-label-md text-on-primary-container">数字浦图在线文献阅读器</span>
                <h2 className="font-headline text-title-lg text-on-primary">{readerBook.title}</h2>
              </div>
              <button
                type="button"
                onClick={() => setReaderBook(null)}
                aria-label="关闭阅读器"
                className="text-on-primary-container hover:text-on-primary p-1 cursor-pointer"
              >
                <span className="material-symbols-outlined text-headline-md">close</span>
              </button>
            </div>

            <div className="p-6 overflow-y-auto flex-1 flex flex-col gap-5 bg-surface">
              {readerBook.fullTextExcerpt && readerBook.fullTextExcerpt.length > 0 ? (
                <>
                  {readerBook.fullTextExcerpt.length > 1 && (
                    <div className="flex items-center gap-2 flex-wrap border-b border-outline-variant pb-3">
                      {readerBook.fullTextExcerpt.map((ch, idx) => (
                        <button
                          key={ch.chapterTitle}
                          type="button"
                          onClick={() => setReaderChapterIdx(idx)}
                          className={`px-3 py-1.5 rounded font-label text-label-md cursor-pointer ${
                            readerChapterIdx === idx
                              ? 'bg-primary text-on-primary'
                              : 'bg-surface-container-low text-on-surface-variant hover:text-primary'
                          }`}
                        >
                          {ch.chapterTitle}
                        </button>
                      ))}
                    </div>
                  )}

                  <article className="max-w-prose mx-auto w-full py-2 flex flex-col gap-4">
                    <h3 className="font-headline text-headline-md text-on-surface">
                      {readerBook.fullTextExcerpt[readerChapterIdx]?.chapterTitle}
                    </h3>
                    {readerBook.fullTextExcerpt[readerChapterIdx]?.paragraphs.map((p, i) => (
                      <p key={i} className="font-body text-body-lg text-on-surface leading-relaxed">
                        {p}
                      </p>
                    ))}
                  </article>
                </>
              ) : (
                <p className="font-body text-body-lg text-on-surface leading-relaxed">{readerBook.summary}</p>
              )}
            </div>

            <div className="px-6 py-3.5 border-t border-outline-variant bg-surface-container-lowest flex items-center justify-between gap-4">
              <span className="font-mono text-label-md text-on-surface-variant">
                引用格式：{readerBook.author}《{readerBook.title}》，{readerBook.publisher}，{readerBook.year}。
              </span>
              <button
                type="button"
                onClick={() => {
                  const citation = `${readerBook.author}《${readerBook.title}》.${readerBook.publisher},${readerBook.year}.`;
                  navigator.clipboard?.writeText(citation).catch(() => {});
                  pushToast('已复制文献标准引文格式', 'success');
                }}
                className="px-4 py-2 rounded border border-outline-variant text-primary hover:bg-surface-container-low font-label text-label-md shrink-0 cursor-pointer"
              >
                复制引文
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
