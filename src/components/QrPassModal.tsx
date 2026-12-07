import React, { useEffect, useState } from 'react';
import { useLibrary } from '../context/LibraryContext';

export const QrPassModal: React.FC = () => {
  const { isQrModalOpen, setQrModalOpen, readerCard, borrowedBooks, reservations, navigate } = useLibrary();
  const [countdown, setCountdown] = useState(58);
  const [seed, setSeed] = useState(1);

  useEffect(() => {
    if (!isQrModalOpen) return;
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          setSeed((s) => s + 1);
          return 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isQrModalOpen]);

  if (!isQrModalOpen) return null;

  // Deterministic crisp SVG QR pattern cells (7x7 finder patterns + dynamic data grid)
  const gridCells: { x: number; y: number }[] = [];
  for (let r = 0; r < 17; r++) {
    for (let c = 0; c < 17; c++) {
      const inTopLeft = r < 5 && c < 5;
      const inTopRight = r < 5 && c > 11;
      const inBottomLeft = r > 11 && c < 5;
      if (inTopLeft || inTopRight || inBottomLeft) continue;
      if (((r * 7 + c * 11 + seed * 3) % 5 === 0) || ((r + c + seed) % 3 === 0)) {
        gridCells.push({ x: c, y: r });
      }
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
      onClick={() => setQrModalOpen(false)}
    >
      <div
        className="bg-surface-container-lowest border border-outline-variant rounded-md max-w-md w-full overflow-hidden shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-primary text-on-primary p-6 flex items-start justify-between">
          <div>
            <span className="font-label text-label-md text-on-primary-container">上海市中心图书馆一卡通</span>
            <h2 id="qr-modal-title" className="font-headline text-headline-md text-on-primary mt-0.5">
              {readerCard.name} · 电子读者证
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setQrModalOpen(false)}
            aria-label="关闭电子读者证弹窗"
            className="text-on-primary-container hover:text-on-primary p-1 rounded cursor-pointer"
          >
            <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="p-6 flex flex-col items-center gap-5">
          <div className="p-4 bg-surface-container-lowest border border-outline-variant rounded-md">
            <svg width="168" height="168" viewBox="0 0 17 17" className="block" aria-label="入馆与借书动态二维码">
              <rect width="17" height="17" fill="#FFFFFF" />
              {/* Finder squares */}
              <rect x="0" y="0" width="5" height="5" fill="#072457" />
              <rect x="1" y="1" width="3" height="3" fill="#FFFFFF" />
              <rect x="2" y="2" width="1" height="1" fill="#072457" />

              <rect x="12" y="0" width="5" height="5" fill="#072457" />
              <rect x="13" y="1" width="3" height="3" fill="#FFFFFF" />
              <rect x="14" y="2" width="1" height="1" fill="#072457" />

              <rect x="0" y="12" width="5" height="5" fill="#072457" />
              <rect x="1" y="13" width="3" height="3" fill="#FFFFFF" />
              <rect x="2" y="14" width="1" height="1" fill="#072457" />

              {gridCells.map((cell) => (
                <rect key={`${cell.x}-${cell.y}`} x={cell.x} y={cell.y} width="0.88" height="0.88" fill="#072457" />
              ))}
            </svg>
          </div>

          <div className="text-center flex flex-col gap-1">
            <span className="font-mono text-title-md text-primary tabular-nums">{readerCard.cardNumber}</span>
            <span className="font-label text-label-md text-success">{readerCard.creditStatus}</span>
            <span className="font-label text-label-md text-on-surface-variant tabular-nums">
              入馆闸机与自助借还通用 · {countdown} 秒后自动刷新
            </span>
          </div>

          <div className="w-full grid grid-cols-3 gap-2.5 bg-surface-container-low rounded p-3 text-center">
            <div>
              <div className="font-headline text-title-lg text-primary tabular-nums">{borrowedBooks.length}</div>
              <div className="font-label text-label-md text-on-surface-variant">当前在借</div>
            </div>
            <div>
              <div className="font-headline text-title-lg text-primary tabular-nums">
                {Math.max(0, readerCard.maxBorrowQuota - borrowedBooks.length)}
              </div>
              <div className="font-label text-label-md text-on-surface-variant">剩余额度</div>
            </div>
            <div>
              <div className="font-headline text-title-lg text-primary tabular-nums">{reservations.length}</div>
              <div className="font-label text-label-md text-on-surface-variant">有效预约</div>
            </div>
          </div>

          <div className="w-full flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setSeed((s) => s + 1);
                setCountdown(60);
              }}
              className="flex-1 px-4 py-2.5 rounded border border-outline-variant bg-surface-container-lowest text-primary hover:bg-surface-container-low font-label text-label-lg cursor-pointer"
            >
              手动刷新核验码
            </button>
            <button
              type="button"
              onClick={() => {
                setQrModalOpen(false);
                navigate('reader');
              }}
              className="flex-1 px-4 py-2.5 rounded bg-primary text-on-primary hover:bg-primary-container font-label text-label-lg cursor-pointer"
            >
              进入读者中心
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
