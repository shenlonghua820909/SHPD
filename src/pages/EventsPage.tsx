import React, { useEffect, useMemo, useState } from 'react';
import { useLibrary, LIBRARY_EVENTS } from '../context/LibraryContext';
import { EventCategory, LibraryEvent } from '../data/libraryData';
import { ResilientImage } from '../components/ResilientImage';

const CATEGORIES: EventCategory[] = ['全部活动', '名家讲坛', '艺术展览', '亲子阅读', '数字素养'];

export const EventsPage: React.FC = () => {
  const { bookedEventIds, bookEventSeat, eventSearchQuery, setEventSearchQuery, navigate } = useLibrary();
  const [selectedCategory, setSelectedCategory] = useState<EventCategory>('全部活动');
  const [bookingTarget, setBookingTarget] = useState<LibraryEvent | null>(null);
  const [attendeeCount, setAttendeeCount] = useState(1);
  const [audioGuideEvent, setAudioGuideEvent] = useState<LibraryEvent | null>(null);
  const [activeAudioStopIdx, setActiveAudioStopIdx] = useState(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const featuredEvent = LIBRARY_EVENTS[0];

  const filteredEvents = useMemo(() => {
    const q = eventSearchQuery.trim().toLowerCase();
    return LIBRARY_EVENTS.filter((evt) => {
      if (evt.isFeatured && selectedCategory === '全部活动' && !q) {
        // Featured card is shown in hero banner, remaining 5 or 3 cards in grid;
        // if user filters by category, include all matching events including featured!
        return evt.id !== featuredEvent.id;
      }
      if (selectedCategory !== '全部活动' && evt.category !== selectedCategory) {
        return false;
      }
      if (q) {
        const text = `${evt.title} ${evt.category} ${evt.speakerOrHost} ${evt.description} ${evt.location}`.toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });
  }, [selectedCategory, eventSearchQuery, featuredEvent.id]);

  useEffect(() => {
    if (!audioGuideEvent) {
      setIsPlayingAudio(false);
    }
  }, [audioGuideEvent]);

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingTarget) return;
    bookEventSeat(bookingTarget, `预约人数：${attendeeCount} ${bookingTarget.seatUnit}`);
    setBookingTarget(null);
    setAttendeeCount(1);
  };

  const featuredBooked = bookedEventIds.includes(featuredEvent.id);

  return (
    <>
      {/* 焦点活动横幅 */}
      <section className="bg-surface-container-low border-b border-outline-variant py-10">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-md text-secondary">十二月品牌文化活动季</span>
            <h1 className="font-display text-display-md text-on-surface">文化讲座、艺术展览与阅读工坊</h1>
          </div>

          <article className="bg-surface-container-lowest border border-outline-variant rounded-md overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <ResilientImage
                src={featuredEvent.coverImage}
                alt="浦东文化讲坛主视觉现场"
                className="w-full h-64 lg:h-full min-h-[280px] object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-6 md:p-8 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center px-2.5 py-1 rounded bg-secondary-container text-on-secondary-container font-label text-label-md">
                    重点推荐讲坛
                  </span>
                  <span className="font-label text-label-md text-on-surface-variant tabular-nums">
                    {featuredEvent.fullDateLabel}
                  </span>
                </div>
                <h2 className="font-headline text-headline-lg text-on-surface">{featuredEvent.title}</h2>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {featuredEvent.description}
                </p>
                <p className="font-label text-label-lg text-on-surface">地点：{featuredEvent.location}</p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-outline-variant pt-4">
                <span className="font-label text-label-lg text-success tabular-nums">
                  {featuredBooked
                    ? '您已成功预约此场讲坛'
                    : `剩余可约 ${featuredEvent.remainingSeats} 席（限${featuredEvent.totalSeats}人）`}
                </span>
                {featuredBooked ? (
                  <button
                    type="button"
                    onClick={() => navigate('reader')}
                    className="inline-flex items-center justify-center px-5 py-2.5 rounded bg-success text-on-success transition-colors duration-150 cursor-pointer"
                  >
                    <span className="font-label text-label-lg">已预约成功 · 查看凭证</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setBookingTarget(featuredEvent)}
                    className="inline-flex items-center justify-center px-5 py-2.5 rounded bg-primary text-on-primary hover:bg-primary-container transition-colors duration-150 cursor-pointer"
                  >
                    <span className="font-label text-label-lg">立即预约席位</span>
                  </button>
                )}
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* 分类筛选与活动列表 */}
      <section className="py-10 bg-surface">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 flex flex-col gap-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-outline-variant pb-4">
            <div role="tablist" aria-label="活动分类" className="flex items-center gap-3 flex-wrap">
              {CATEGORIES.map((category) => {
                const selected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded font-label text-label-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selected
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container-low text-on-surface-variant hover:text-primary'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              {eventSearchQuery && (
                <button
                  type="button"
                  onClick={() => setEventSearchQuery('')}
                  className="font-label text-label-md text-primary hover:underline cursor-pointer"
                >
                  清除搜索“{eventSearchQuery}”
                </button>
              )}
              <span className="font-label text-label-md text-on-surface-variant tabular-nums">
                共 {LIBRARY_EVENTS.length} 场开放报名中（当前显示 {filteredEvents.length} 场）
              </span>
            </div>
          </div>

          {filteredEvents.length === 0 ? (
            <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-10 text-center flex flex-col items-center gap-3">
              <p className="font-headline text-headline-md text-on-surface">暂无符合当前筛选条件的活动</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('全部活动');
                  setEventSearchQuery('');
                }}
                className="px-4 py-2 rounded bg-primary text-on-primary font-label text-label-lg cursor-pointer"
              >
                查看全部活动
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {filteredEvents.map((evt) => {
                const isBooked = bookedEventIds.includes(evt.id);
                const liveSeats = Math.max(0, evt.remainingSeats - (isBooked && evt.id !== 'evt-jiangnan-01' ? 1 : 0));

                return (
                  <article
                    key={evt.id}
                    className="bg-surface-container-lowest border border-outline-variant rounded-md overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <ResilientImage
                        src={evt.coverImage}
                        alt={evt.title}
                        className="w-full h-44 object-cover"
                      />
                      <div className="p-5 flex flex-col gap-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-label text-label-md text-secondary">
                            {evt.category === '艺术展览' ? '特藏展览' : evt.category}
                          </span>
                          <span className="font-label text-label-md text-on-surface-variant tabular-nums">
                            {evt.dateLabel}
                          </span>
                        </div>
                        <h3 className="font-title text-title-lg text-on-surface">{evt.title}</h3>
                        <p className="font-body text-body-md text-on-surface-variant">{evt.location}</p>
                      </div>
                    </div>

                    <footer className="px-5 py-4 border-t border-outline-variant flex items-center justify-between gap-3">
                      {evt.requiresBooking ? (
                        <>
                          <span className="font-label text-label-md text-success tabular-nums">
                            {isBooked ? '已占座 1 席' : `余票 ${liveSeats} ${evt.seatUnit}`}
                          </span>
                          <button
                            type="button"
                            onClick={() => (isBooked ? navigate('reader') : setBookingTarget(evt))}
                            className={`px-4 py-2 rounded transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                              isBooked
                                ? 'bg-success text-on-success'
                                : 'bg-primary text-on-primary hover:bg-primary-container'
                            }`}
                          >
                            <span className="font-label text-label-lg">
                              {isBooked ? '已预约成功' : '预约席位'}
                            </span>
                          </button>
                        </>
                      ) : (
                        <>
                          <span className="font-label text-label-md text-on-surface-variant">免预约入场</span>
                          <button
                            type="button"
                            onClick={() => {
                              setActiveAudioStopIdx(0);
                              setAudioGuideEvent(evt);
                            }}
                            className="px-4 py-2 rounded bg-surface-container-lowest text-primary border border-outline-variant hover:bg-surface-container-low transition-colors duration-150 whitespace-nowrap cursor-pointer"
                          >
                            <span className="font-label text-label-lg">预约语音导览</span>
                          </button>
                        </>
                      )}
                    </footer>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 活动席位预约确认弹窗 */}
      {bookingTarget && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setBookingTarget(null)}
        >
          <form
            onSubmit={handleConfirmBooking}
            onClick={(e) => e.stopPropagation()}
            className="bg-surface-container-lowest border border-outline-variant rounded-md max-w-md w-full p-6 flex flex-col gap-5 shadow-xl"
          >
            <div className="flex items-start justify-between gap-3 border-b border-outline-variant pb-3">
              <div>
                <span className="font-label text-label-md text-secondary">{bookingTarget.category}</span>
                <h2 className="font-headline text-headline-md text-on-surface mt-0.5">{bookingTarget.title}</h2>
              </div>
              <button
                type="button"
                onClick={() => setBookingTarget(null)}
                aria-label="关闭"
                className="text-on-surface-variant hover:text-primary p-1 cursor-pointer"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="bg-surface-container-low rounded p-4 flex flex-col gap-1.5 text-body-md">
              <p className="text-on-surface">
                <strong>时间：</strong>
                {bookingTarget.fullDateLabel}
              </p>
              <p className="text-on-surface">
                <strong>地点：</strong>
                {bookingTarget.location}
              </p>
              <p className="text-on-surface-variant">{bookingTarget.speakerOrHost}</p>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="event-seats-select" className="font-label text-label-lg text-on-surface">
                预约席位数量（一卡通绑定读者证：SHPD 3101 1509 8421）
              </label>
              <select
                id="event-seats-select"
                value={attendeeCount}
                onChange={(e) => setAttendeeCount(Number(e.target.value))}
                className="rounded border border-outline-variant bg-surface px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
              >
                <option value={1}>1 {bookingTarget.seatUnit}（本人使用）</option>
                <option value={2}>2 {bookingTarget.seatUnit}（携伴入场）</option>
              </select>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setBookingTarget(null)}
                className="px-4 py-2 rounded border border-outline-variant text-on-surface-variant hover:bg-surface-container-low font-label text-label-lg cursor-pointer"
              >
                取消
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded bg-primary text-on-primary hover:bg-primary-container font-label text-label-lg cursor-pointer"
              >
                确认预约席位
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 展览语音导览弹窗 */}
      {audioGuideEvent && audioGuideEvent.audioGuideStops && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setAudioGuideEvent(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-surface-container-lowest border border-outline-variant rounded-md max-w-xl w-full p-6 flex flex-col gap-5 shadow-xl"
          >
            <div className="flex items-start justify-between gap-3 border-b border-outline-variant pb-3">
              <div>
                <span className="font-label text-label-md text-secondary">特藏展览语音导览</span>
                <h2 className="font-headline text-headline-md text-on-surface mt-0.5">{audioGuideEvent.title}</h2>
              </div>
              <button
                type="button"
                onClick={() => setAudioGuideEvent(null)}
                aria-label="关闭语音导览"
                className="text-on-surface-variant hover:text-primary p-1 cursor-pointer"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="flex flex-col gap-2">
              {audioGuideEvent.audioGuideStops.map((stop, idx) => {
                const active = activeAudioStopIdx === idx;
                return (
                  <button
                    key={stop.id}
                    type="button"
                    onClick={() => {
                      setActiveAudioStopIdx(idx);
                      setIsPlayingAudio(true);
                    }}
                    className={`p-3.5 rounded border text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                      active
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface-container-low text-on-surface border-outline-variant hover:border-primary'
                    }`}
                  >
                    <span className="font-title text-title-md">{stop.title}</span>
                    <span className="font-mono text-mono-md tabular-nums shrink-0">{stop.duration}</span>
                  </button>
                );
              })}
            </div>

            <div className="bg-surface-container-low rounded p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setIsPlayingAudio((p) => !p)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded bg-primary text-on-primary hover:bg-primary-container font-label text-label-lg cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    {isPlayingAudio ? 'pause' : 'play_arrow'}
                  </span>
                  <span>{isPlayingAudio ? '暂停讲解' : '播放展厅讲解'}</span>
                </button>
                <span className="font-mono text-label-md text-on-surface-variant tabular-nums">
                  {isPlayingAudio ? '正在播放语音导览' : '就绪'} · 2层艺术展厅
                </span>
              </div>
              <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                {audioGuideEvent.audioGuideStops[activeAudioStopIdx]?.transcript}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
