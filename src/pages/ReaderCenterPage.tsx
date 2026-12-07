import React, { useState } from 'react';
import { formatChineseDate, useLibrary } from '../context/LibraryContext';
import { ResilientImage } from '../components/ResilientImage';

export const ReaderCenterPage: React.FC = () => {
  const {
    readerCard,
    setQrModalOpen,
    borrowedBooks,
    renewBook,
    renewAllBooks,
    reservations,
    cancelReservation,
    navigate,
  } = useLibrary();

  const [activeTab, setActiveTab] = useState<'borrowed' | 'reservations'>('borrowed');

  const remainingQuota = Math.max(0, readerCard.maxBorrowQuota - borrowedBooks.length);
  const allRenewed = borrowedBooks.every((b) => b.renewed);

  return (
    <section className="py-10 bg-surface">
      <div className="max-w-[1200px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* 左侧：电子读者证与账号概览 */}
        <aside className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-primary text-on-primary rounded-md p-6 flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <span className="font-label text-label-md text-on-primary-container">上海市中心图书馆一卡通</span>
                <h1 className="font-headline text-headline-md text-on-primary">{readerCard.name} 读者证</h1>
              </div>
              <span className="material-symbols-outlined text-display-md text-accent" aria-hidden="true">
                verified_user
              </span>
            </div>

            <button
              type="button"
              onClick={() => setQrModalOpen(true)}
              className="bg-surface-container-lowest text-on-surface rounded p-4 flex items-center gap-4 text-left hover:bg-surface-container-low transition-colors cursor-pointer"
            >
              <div className="w-16 h-16 bg-surface-container-low border border-outline-variant rounded-sm flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-display-md text-primary" aria-hidden="true">
                  qr_code_2
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-md text-on-surface-variant">卡号（点击放大亮码）</span>
                <span className="font-mono text-mono-md text-primary tabular-nums">{readerCard.cardNumber}</span>
                <span className="font-label text-label-md text-success">{readerCard.creditStatus}</span>
              </div>
            </button>

            <div className="grid grid-cols-3 gap-3 text-center pt-1">
              <div className="bg-primary-container rounded p-3 flex flex-col">
                <span className="font-headline text-headline-md text-on-primary tabular-nums">
                  {borrowedBooks.length}
                </span>
                <span className="font-label text-label-md text-on-primary-container">当前在借</span>
              </div>
              <div className="bg-primary-container rounded p-3 flex flex-col">
                <span className="font-headline text-headline-md text-on-primary tabular-nums">{remainingQuota}</span>
                <span className="font-label text-label-md text-on-primary-container">剩余额度</span>
              </div>
              <div className="bg-primary-container rounded p-3 flex flex-col">
                <span className="font-headline text-headline-md text-on-primary tabular-nums">
                  {reservations.length}
                </span>
                <span className="font-label text-label-md text-on-primary-container">有效预约</span>
              </div>
            </div>
          </div>

          {/* 我的预约提醒 */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-title-lg text-on-surface">近期预约日程</h2>
              <span className="font-mono text-label-md text-on-surface-variant tabular-nums">
                {reservations.length} 项
              </span>
            </div>

            {reservations.length === 0 ? (
              <div className="p-4 rounded bg-surface-container-low text-center flex flex-col gap-2">
                <p className="font-body text-body-md text-on-surface-variant">暂无近期预约记录</p>
                <div className="flex justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => navigate('events')}
                    className="font-label text-label-md text-primary hover:underline cursor-pointer"
                  >
                    预约活动
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('spaces')}
                    className="font-label text-label-md text-primary hover:underline cursor-pointer"
                  >
                    预约座位
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {reservations.map((res) => (
                  <div key={res.id} className="p-3.5 rounded bg-surface-container-low flex flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-label-md text-secondary">{res.badgeLabel}</span>
                      <span className="font-label text-label-md text-on-surface-variant tabular-nums">
                        {res.timeLabel}
                      </span>
                    </div>
                    <span className="font-title text-title-md text-on-surface">{res.title}</span>
                    <span className="font-body text-body-md text-on-surface-variant">{res.detailLabel}</span>
                    <div className="flex items-center justify-between pt-1.5 border-t border-outline-variant/60 mt-1">
                      <span className="font-mono text-label-md text-primary tabular-nums">凭证号：{res.code}</span>
                      <button
                        type="button"
                        onClick={() => cancelReservation(res.id)}
                        className="font-label text-label-md text-error hover:underline cursor-pointer"
                      >
                        取消预约
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>

        {/* 右侧：当前借阅与一键续借 */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-outline-variant pb-4">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-6">
                <button
                  type="button"
                  onClick={() => setActiveTab('borrowed')}
                  className={`font-headline text-headline-lg transition-colors cursor-pointer ${
                    activeTab === 'borrowed'
                      ? 'text-on-surface'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  当前借阅书目
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('reservations')}
                  className={`font-headline text-headline-md transition-colors cursor-pointer ${
                    activeTab === 'reservations'
                      ? 'text-primary underline underline-offset-8'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  预借与预约清单（{reservations.length}）
                </button>
              </div>
              <p className="font-body text-body-md text-on-surface-variant">
                支持线上免费续借一次（顺延 28 天），逾期前 3 日自动发送短信提醒。
              </p>
            </div>

            {activeTab === 'borrowed' && (
              <button
                type="button"
                onClick={renewAllBooks}
                disabled={allRenewed}
                className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded transition-colors duration-150 shrink-0 ${
                  allRenewed
                    ? 'bg-success text-on-success cursor-default'
                    : 'bg-primary text-on-primary hover:bg-primary-container cursor-pointer'
                }`}
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {allRenewed ? 'check' : 'autorenew'}
                </span>
                <span className="font-label text-label-lg">
                  {allRenewed ? '全部已续借' : '全部一键续借'}
                </span>
              </button>
            )}
          </div>

          {activeTab === 'borrowed' ? (
            <div className="flex flex-col gap-4">
              {borrowedBooks.map((book) => (
                <article
                  key={book.id}
                  className="bg-surface-container-lowest border border-outline-variant rounded-md p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6"
                >
                  <div className="flex items-center gap-4">
                    <ResilientImage
                      src={book.coverImage}
                      alt={`《${book.title}》`}
                      className="w-16 h-24 object-cover rounded-sm border border-outline-variant shrink-0"
                    />
                    <div className="flex flex-col gap-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-title text-title-lg text-on-surface">{book.title}</h3>
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded font-label text-label-md tabular-nums ${
                            book.renewed
                              ? 'bg-success-container text-on-success-container'
                              : book.daysRemaining <= 5
                              ? 'bg-secondary-container text-on-secondary-container'
                              : 'bg-success-container text-on-success-container'
                          }`}
                        >
                          {book.renewed
                            ? '已续借 · 正常借阅'
                            : book.daysRemaining <= 5
                            ? `距到期 ${book.daysRemaining} 天`
                            : '正常借阅中'}
                        </span>
                      </div>
                      <p className="font-body text-body-md text-on-surface-variant tabular-nums">
                        索书号：<span className="font-mono text-mono-md text-primary">{book.callNumber}</span> · 应还日期：
                        {formatChineseDate(book.dueDate)}
                      </p>
                      <p className="font-label text-label-md text-on-surface-variant">借出馆：{book.branch}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={book.renewed}
                    onClick={() => renewBook(book.id)}
                    className={`px-4 py-2 rounded transition-colors duration-150 shrink-0 whitespace-nowrap ${
                      book.renewed
                        ? 'bg-success text-on-success cursor-default'
                        : book.daysRemaining <= 5
                        ? 'bg-primary text-on-primary hover:bg-primary-container cursor-pointer'
                        : 'bg-surface-container-lowest text-primary border border-outline-variant hover:bg-surface-container-low cursor-pointer'
                    }`}
                  >
                    <span className="font-label text-label-lg">
                      {book.renewed ? `已顺延至 ${formatChineseDate(book.dueDate)}` : '续借 28 天'}
                    </span>
                  </button>
                </article>
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {reservations.length === 0 ? (
                <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-8 text-center">
                  <p className="font-body text-body-md text-on-surface-variant">
                    当前暂无预借图书或活动座位预约，可前往「馆藏与数字资源」或「空间与分馆」发起预约。
                  </p>
                </div>
              ) : (
                reservations.map((res) => (
                  <article
                    key={res.id}
                    className="bg-surface-container-lowest border border-outline-variant rounded-md p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2.5">
                        <span className="font-label text-label-md text-secondary">{res.badgeLabel}</span>
                        <span className="font-mono text-label-md text-primary tabular-nums">{res.code}</span>
                      </div>
                      <h3 className="font-title text-title-lg text-on-surface">{res.title}</h3>
                      <p className="font-body text-body-md text-on-surface-variant">
                        {res.timeLabel} · {res.detailLabel}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setQrModalOpen(true)}
                        className="px-4 py-2 rounded border border-outline-variant text-primary hover:bg-surface-container-low font-label text-label-md cursor-pointer"
                      >
                        核验二维码
                      </button>
                      <button
                        type="button"
                        onClick={() => cancelReservation(res.id)}
                        className="px-4 py-2 rounded bg-error-container text-on-error-container hover:opacity-90 font-label text-label-md cursor-pointer"
                      >
                        取消
                      </button>
                    </div>
                  </article>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
