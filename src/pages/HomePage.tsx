import React, { useState } from 'react';
import { useLibrary, LIBRARY_EVENTS } from '../context/LibraryContext';
import { CatalogTabType, LIBRARY_IMAGES } from '../data/libraryData';
import { ResilientImage } from '../components/ResilientImage';

type SearchScope = 'print' | 'digital' | 'events' | 'special';

const SEARCH_SCOPES: { id: SearchScope; label: string; placeholder: string }[] = [
  { id: 'print', label: '纸质书目', placeholder: '输入书名、作者、ISBN 或索书号，如《繁花》' },
  { id: 'digital', label: '数字文献', placeholder: '检索知网期刊、电子图书或专题论文' },
  { id: 'events', label: '文化活动', placeholder: '输入讲座主题、主讲嘉宾或工坊名称' },
  { id: 'special', label: '专题特藏', placeholder: '检索浦东地方志、舆图与历史影像' },
];

export const HomePage: React.FC = () => {
  const { navigate, totalAvailableSeats, bookedEventIds } = useLibrary();
  const [scope, setScope] = useState<SearchScope>('print');
  const [query, setQuery] = useState('');

  const activeScopeObj = SEARCH_SCOPES.find((s) => s.id === scope) || SEARCH_SCOPES[0];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (scope === 'events') {
      navigate('events', { eventSearch: trimmed });
      return;
    }
    const tabMap: Record<Exclude<SearchScope, 'events'>, CatalogTabType> = {
      print: 'print',
      digital: 'digital',
      special: 'special',
    };
    navigate('catalog', {
      catalogPreset: { tab: tabMap[scope], query: trimmed },
    });
  };

  const handleHotSearch = (term: string, targetTab: CatalogTabType = 'print') => {
    navigate('catalog', {
      catalogPreset: { tab: targetTab, query: term },
    });
  };

  const featuredEvents = LIBRARY_EVENTS.slice(0, 3);

  return (
    <>
      {/* 刊物留白首屏：题语 + 统一检索 + 建筑“书山”大图 */}
      <section className="bg-surface pt-10 md:pt-12 pb-12 border-b border-outline-variant">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 flex flex-col gap-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <span className="font-label text-label-md text-secondary">城市书山 · 知识灯塔</span>
              <h1 className="font-display text-display-lg text-on-surface text-balance">
                在万卷书山之间，遇见思想与城市的日常
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
                馆藏纸质文献逾四百万册，汇集海量数字学术数据库与全天候公共阅读空间，为每一位读者点亮静谧而丰盈的精神栖所。
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3 bg-surface-container-lowest border border-outline-variant rounded-md p-6">
              <div className="flex items-center gap-4 border-b border-outline-variant pb-3 overflow-x-auto" role="tablist" aria-label="检索范围">
                {SEARCH_SCOPES.map((item) => {
                  const selected = scope === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setScope(item.id)}
                      className={`font-label text-label-lg pb-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        selected
                          ? 'text-primary border-b-2 border-primary'
                          : 'text-on-surface-variant hover:text-primary border-b-2 border-transparent'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 pt-1">
                <div className="relative flex-1 flex items-center">
                  <span aria-hidden="true" className="material-symbols-outlined absolute left-3 text-on-surface-variant text-title-lg">
                    search
                  </span>
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={activeScopeObj.placeholder}
                    className="w-full pl-10 pr-3 py-2.5 rounded border border-outline-variant bg-surface text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded bg-primary text-on-primary hover:bg-primary-container transition-colors duration-150 shrink-0 whitespace-nowrap cursor-pointer"
                >
                  <span className="font-label text-label-lg">检索</span>
                </button>
              </form>

              <div className="flex items-center gap-3 pt-1 flex-wrap">
                <span className="font-label text-label-md text-on-surface-variant">热门检索：</span>
                <button
                  type="button"
                  onClick={() => handleHotSearch('浦东开发开放史', 'special')}
                  className="font-label text-label-md text-primary hover:underline cursor-pointer"
                >
                  浦东开发开放史
                </button>
                <button
                  type="button"
                  onClick={() => handleHotSearch('江南建筑营造', 'print')}
                  className="font-label text-label-md text-primary hover:underline cursor-pointer"
                >
                  江南建筑营造
                </button>
                <button
                  type="button"
                  onClick={() => handleHotSearch('人工智能通识', 'digital')}
                  className="font-label text-label-md text-primary hover:underline cursor-pointer"
                >
                  人工智能通识
                </button>
              </div>
            </div>
          </div>

          {/* 建筑“书山”主视觉摄影 + 快捷服务入口条 */}
          <div className="relative rounded-md overflow-hidden border border-outline-variant">
            <ResilientImage
              src={LIBRARY_IMAGES.heroShushan}
              alt="上海浦东图书馆标志性书山阶梯阅览中庭"
              className="w-full h-[260px] sm:h-[360px] md:h-[420px] object-cover"
              fallbackLabel="上海浦东图书馆 · 书山阶梯阅览中庭"
            />
            <div className="bg-surface-container-lowest border-t border-outline-variant grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-outline-variant">
              <button
                type="button"
                onClick={() => navigate('spaces')}
                className="p-5 flex items-center justify-between hover:bg-surface-container-low transition-colors duration-150 text-left cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-headline-md" aria-hidden="true">
                    event_seat
                  </span>
                  <div className="flex flex-col">
                    <span className="font-title text-title-md text-on-surface">座位与研习室预约</span>
                    <span className="font-label text-label-md text-success tabular-nums">
                      当前余座 {totalAvailableSeats.toLocaleString()} 席
                    </span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigate('catalog', { catalogPreset: { tab: 'digital', query: '' } })}
                className="p-5 flex items-center justify-between hover:bg-surface-container-low transition-colors duration-150 text-left cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-headline-md" aria-hidden="true">
                    menu_book
                  </span>
                  <div className="flex flex-col">
                    <span className="font-title text-title-md text-on-surface">数字浦图文献库</span>
                    <span className="font-label text-label-md text-on-surface-variant">知网、万方、电子报刊免费读</span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigate('reader')}
                className="p-5 flex items-center justify-between hover:bg-surface-container-low transition-colors duration-150 text-left cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-headline-md" aria-hidden="true">
                    autorenew
                  </span>
                  <div className="flex flex-col">
                    <span className="font-title text-title-md text-on-surface">在线续借与预借</span>
                    <span className="font-label text-label-md text-on-surface-variant">一卡通通借通还服务</span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigate('events')}
                className="p-5 flex items-center justify-between hover:bg-surface-container-low transition-colors duration-150 text-left cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-headline-md" aria-hidden="true">
                    theater_comedy
                  </span>
                  <div className="flex flex-col">
                    <span className="font-title text-title-md text-on-surface">浦东文化讲坛</span>
                    <span className="font-label text-label-md text-secondary tabular-nums">
                      本周 {LIBRARY_EVENTS.length} 场活动开放报名
                    </span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 文化日历与重点活动 */}
      <section className="py-12 bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 flex flex-col gap-8">
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-md text-secondary">近期文化日历</span>
              <h2 className="font-headline text-headline-lg text-on-surface">名家讲坛与专题展览</h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('events')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded text-primary hover:bg-surface-container transition-colors duration-150 cursor-pointer"
            >
              <span className="font-label text-label-lg">查看全部活动日程</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {featuredEvents.map((evt) => {
              const isBooked = bookedEventIds.includes(evt.id);
              const liveRemaining = evt.requiresBooking ? Math.max(0, evt.remainingSeats - (isBooked && evt.id !== 'evt-jiangnan-01' ? 1 : 0)) : evt.remainingSeats;
              return (
                <article
                  key={evt.id}
                  className="bg-surface-container-lowest border border-outline-variant rounded-md overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <ResilientImage
                      src={evt.coverImage}
                      alt={evt.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-5 flex flex-col gap-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-label text-label-md text-secondary">{evt.category}</span>
                        <span className="font-label text-label-md text-on-surface-variant tabular-nums">
                          {evt.dateLabel}
                        </span>
                      </div>
                      <h3 className="font-title text-title-lg text-on-surface">{evt.title}</h3>
                      <p className="font-body text-body-md text-on-surface-variant">
                        {evt.id === 'evt-jiangnan-01'
                          ? '主讲：陈思远教授 · 1层一号报告厅'
                          : evt.id === 'evt-exhibit-02'
                          ? '2层艺术展厅 · 免预约直接观展'
                          : '1层少儿图书馆 · 适合 5–8 岁亲子家庭'}
                      </p>
                    </div>
                  </div>
                  <footer className="px-5 py-4 border-t border-outline-variant flex items-center justify-between gap-3">
                    {evt.requiresBooking ? (
                      <span className="font-label text-label-md text-success tabular-nums">
                        {isBooked ? '已预约席位' : `余票 ${liveRemaining} ${evt.seatUnit}`}
                      </span>
                    ) : (
                      <span className="font-label text-label-md text-on-surface-variant">免费开放观展</span>
                    )}
                    <button
                      type="button"
                      onClick={() => navigate('events')}
                      className={
                        evt.requiresBooking
                          ? isBooked
                            ? 'inline-flex items-center justify-center px-5 py-2 rounded bg-success text-on-success transition-colors duration-150 shrink-0 cursor-pointer'
                            : 'inline-flex items-center justify-center px-5 py-2 rounded bg-primary text-on-primary hover:bg-primary-container transition-colors duration-150 shrink-0 cursor-pointer'
                          : 'inline-flex items-center justify-center px-4 py-2 rounded bg-surface-container-lowest text-primary border border-outline-variant hover:bg-surface-container-low transition-colors duration-150 shrink-0 cursor-pointer'
                      }
                    >
                      <span className="font-label text-label-lg">
                        {evt.requiresBooking ? (isBooked ? '查看凭证' : '预约席位') : '展览导览'}
                      </span>
                    </button>
                  </footer>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 书山荐读 + 数字资源双栏 */}
      <section className="py-12 bg-surface border-b border-outline-variant">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* 左侧：馆员荐读新书 */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex items-end justify-between">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-md text-secondary">十二月新书速递</span>
                <h2 className="font-headline text-headline-lg text-on-surface">书山荐读</h2>
              </div>
              <button
                type="button"
                onClick={() => navigate('catalog', { catalogPreset: { tab: 'print', query: '' } })}
                className="font-label text-label-lg text-primary hover:underline cursor-pointer"
              >
                更多馆藏书单
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 items-stretch">
              <button
                type="button"
                onClick={() => navigate('catalog', { catalogPreset: { tab: 'print', query: '沪上烟云录' } })}
                className="bg-surface-container-lowest border border-outline-variant rounded-md p-4 flex flex-col gap-3 hover:border-primary transition-colors duration-150 text-left cursor-pointer"
              >
                <ResilientImage
                  src={LIBRARY_IMAGES.bookCoverShanghai}
                  alt="《沪上烟云录》精装封面"
                  className="w-full h-44 object-cover rounded-sm"
                />
                <div className="flex flex-col gap-1">
                  <h3 className="font-title text-title-md text-on-surface">沪上烟云录</h3>
                  <p className="font-body text-body-md text-on-surface-variant">周致远 著</p>
                  <span className="font-mono text-mono-md text-primary tabular-nums pt-1">K295.1 / 742</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => navigate('catalog', { catalogPreset: { tab: 'print', query: '当代公共阅读建筑' } })}
                className="bg-surface-container-lowest border border-outline-variant rounded-md p-4 flex flex-col gap-3 hover:border-primary transition-colors duration-150 text-left cursor-pointer"
              >
                <ResilientImage
                  src={LIBRARY_IMAGES.bookCoverArchitecture}
                  alt="《当代公共阅读建筑》精装封面"
                  className="w-full h-44 object-cover rounded-sm"
                />
                <div className="flex flex-col gap-1">
                  <h3 className="font-title text-title-md text-on-surface">当代公共阅读建筑</h3>
                  <p className="font-body text-body-md text-on-surface-variant">张明远 著</p>
                  <span className="font-mono text-mono-md text-primary tabular-nums pt-1">TU242.3 / Z42</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => navigate('catalog', { catalogPreset: { tab: 'special', query: '东海潮涌' } })}
                className="bg-surface-container-lowest border border-outline-variant rounded-md p-4 flex flex-col gap-3 hover:border-primary transition-colors duration-150 text-left cursor-pointer"
              >
                <ResilientImage
                  src={LIBRARY_IMAGES.bookCoverHistory}
                  alt="《东海潮涌：浦东简史》精装封面"
                  className="w-full h-44 object-cover rounded-sm"
                />
                <div className="flex flex-col gap-1">
                  <h3 className="font-title text-title-md text-on-surface">东海潮涌：浦东简史</h3>
                  <p className="font-body text-body-md text-on-surface-variant">浦东地方志办公室</p>
                  <span className="font-mono text-mono-md text-primary tabular-nums pt-1">K295.13 / 109</span>
                </div>
              </button>
            </div>
          </div>

          {/* 右侧：数字浦图与地方特藏 */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex items-end justify-between">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-md text-secondary">远程访问 · 持证免费</span>
                <h2 className="font-headline text-headline-lg text-on-surface">数字资源矩阵</h2>
              </div>
              <button
                type="button"
                onClick={() => navigate('catalog', { catalogPreset: { tab: 'digital', query: '' } })}
                className="font-label text-label-lg text-primary hover:underline cursor-pointer"
              >
                全部数据库
              </button>
            </div>

            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={() => navigate('catalog', { catalogPreset: { tab: 'digital', query: '中国知网' } })}
                className="bg-surface-container-lowest border border-outline-variant rounded-md p-4 flex items-center justify-between gap-4 hover:border-primary transition-colors duration-150 text-left cursor-pointer"
              >
                <div className="flex flex-col gap-0.5">
                  <h3 className="font-title text-title-md text-on-surface">中国知网（CNKI）学术期刊库</h3>
                  <p className="font-body text-body-md text-on-surface-variant">覆盖人文社科、理工医药全文论文检索与下载</p>
                </div>
                <span className="material-symbols-outlined text-primary text-title-lg shrink-0" aria-hidden="true">
                  arrow_forward
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigate('catalog', { catalogPreset: { tab: 'special', query: '' } })}
                className="bg-surface-container-lowest border border-outline-variant rounded-md p-4 flex items-center justify-between gap-4 hover:border-primary transition-colors duration-150 text-left cursor-pointer"
              >
                <div className="flex flex-col gap-0.5">
                  <h3 className="font-title text-title-md text-on-surface">浦东地方文献与开发开放影像库</h3>
                  <p className="font-body text-body-md text-on-surface-variant">馆藏独家历史照片、口述史音频及方志全文</p>
                </div>
                <span className="material-symbols-outlined text-primary text-title-lg shrink-0" aria-hidden="true">
                  arrow_forward
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigate('catalog', { catalogPreset: { tab: 'digital', query: '' } })}
                className="bg-surface-container-lowest border border-outline-variant rounded-md p-4 flex items-center justify-between gap-4 hover:border-primary transition-colors duration-150 text-left cursor-pointer"
              >
                <div className="flex flex-col gap-0.5">
                  <h3 className="font-title text-title-md text-on-surface">掌上书房 · 电子图书与有声听书</h3>
                  <p className="font-body text-body-md text-on-surface-variant">十万余册正版电子书，支持读者证随时随地借阅</p>
                </div>
                <span className="material-symbols-outlined text-primary text-title-lg shrink-0" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 馆舍地标与城市书房分馆导览 */}
      <section className="py-12 bg-surface-container-low">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 rounded-md overflow-hidden border border-outline-variant">
            <ResilientImage
              src={LIBRARY_IMAGES.exteriorBigBookcase}
              alt="上海浦东图书馆大书柜建筑外景"
              className="w-full h-80 object-cover"
            />
          </div>
          <div className="lg:col-span-6 flex flex-col gap-5">
            <span className="font-label text-label-md text-secondary">馆舍建筑与分馆网络</span>
            <h2 className="font-display text-display-md text-on-surface text-balance">
              从前程路“大书柜”到家门口的城市书房
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              浦东图书馆总馆建筑面积逾六万平方米，六层空间各具主题。同时联动全区 36 家街镇分馆与陆家嘴、张江、世博等城市书房，实现“一卡通行、通借通还”。
            </p>
            <div className="grid grid-cols-3 gap-4 pt-2">
              <div className="bg-surface-container-lowest border border-outline-variant rounded p-4 flex flex-col gap-1">
                <span className="font-headline text-headline-md text-primary tabular-nums">420万+</span>
                <span className="font-label text-label-md text-on-surface-variant">馆藏纸质文献（册）</span>
              </div>
              <div className="bg-surface-container-lowest border border-outline-variant rounded p-4 flex flex-col gap-1">
                <span className="font-headline text-headline-md text-primary tabular-nums">3,200</span>
                <span className="font-label text-label-md text-on-surface-variant">总馆阅览座席</span>
              </div>
              <div className="bg-surface-container-lowest border border-outline-variant rounded p-4 flex flex-col gap-1">
                <span className="font-headline text-headline-md text-primary tabular-nums">36 家</span>
                <span className="font-label text-label-md text-on-surface-variant">街镇分馆与城市书房</span>
              </div>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigate('spaces')}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-primary text-on-primary hover:bg-primary-container transition-colors duration-150 cursor-pointer"
              >
                <span className="font-label text-label-lg">查看楼层导览与分馆地图</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
