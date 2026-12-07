import React, { useState } from 'react';
import { useLibrary } from '../context/LibraryContext';
import { BRANCH_SPACES, BranchSpaceInfo, FLOOR_GUIDE, LIBRARY_IMAGES } from '../data/libraryData';
import { ResilientImage } from '../components/ResilientImage';

const SEAT_CANDIDATES = [
  { no: '045', zone: '靠窗自然光', occupied: false },
  { no: '046', zone: '靠窗自然光', occupied: true },
  { no: '047', zone: '中央电源区', occupied: false },
  { no: '048', zone: '静音隔断区', occupied: false },
  { no: '049', zone: '静音隔断区', occupied: false },
  { no: '050', zone: '静音隔断区', occupied: true },
  { no: '051', zone: '护眼台灯区', occupied: false },
  { no: '052', zone: '护眼台灯区', occupied: false },
];

const STUDY_ROOMS = [
  { id: '501', name: '501 玉兰厅（4–6人）', equipment: '高清投影 · 玻璃白板 · 电源矩阵' },
  { id: '502', name: '502 白鸽厅（6–8人）', equipment: '双屏互动 · 隔音玻璃 · 无线投屏' },
  { id: '503', name: '503 东海厅（4–8人）', equipment: '会议长桌 · 学术演示白板' },
];

export const SpacesPage: React.FC = () => {
  const {
    quietRoomRemaining,
    studyRoomsRemaining,
    bookedQuietSeat,
    bookedStudyRoom,
    bookQuietSeatSlot,
    bookStudyRoomSlot,
    pushToast,
    setQrModalOpen,
  } = useLibrary();

  const [showFloorGuide, setShowFloorGuide] = useState(false);
  const [seatModalOpen, setSeatModalOpen] = useState(false);
  const [selectedSeatNo, setSelectedSeatNo] = useState('049');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('09:00–17:00');

  const [roomModalOpen, setRoomModalOpen] = useState(false);
  const [selectedRoomName, setSelectedRoomName] = useState(STUDY_ROOMS[0].name);
  const [roomTimeSlot, setRoomTimeSlot] = useState('14:00–16:00');
  const [roomAttendees, setRoomAttendees] = useState(5);

  const [activeBranch, setActiveBranch] = useState<BranchSpaceInfo | null>(null);

  const handleSeatConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    bookQuietSeatSlot(selectedSeatNo, selectedTimeSlot);
    setSeatModalOpen(false);
  };

  const handleRoomConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    bookStudyRoomSlot(selectedRoomName, roomTimeSlot, roomAttendees);
    setRoomModalOpen(false);
  };

  return (
    <>
      {/* 实时座位预约头部 */}
      <section className="bg-surface-container-low border-b border-outline-variant py-10">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-3">
            <span className="font-label text-label-md text-secondary">前程路总馆 · 实时空间态势</span>
            <h1 className="font-display text-display-md text-on-surface">阅览座位预约与馆舍楼层导览</h1>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              支持提前一日在线预订静音自习席位与团队研习室，入馆扫码签到保留席位。
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => setShowFloorGuide((v) => !v)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-outline-variant bg-surface-container-lowest text-primary hover:bg-surface-container font-label text-label-lg cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  layers
                </span>
                <span>{showFloorGuide ? '收起总馆楼层分布（B1–6F）' : '展开总馆楼层分布（B1–6F）'}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-md overflow-hidden border border-outline-variant">
            <ResilientImage
              src={LIBRARY_IMAGES.spaceQuietStudy}
              alt="浦东图书馆静音自习阅览区"
              className="w-full h-56 object-cover"
            />
          </div>
        </div>
      </section>

      {/* 可折叠总馆楼层分布导览 */}
      {showFloorGuide && (
        <section className="py-8 bg-surface-container-lowest border-b border-outline-variant">
          <div className="max-w-[1200px] mx-auto px-5 md:px-10 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-md text-on-surface">前程路总馆楼层功能导览</h2>
              <span className="font-label text-label-md text-on-surface-variant">总建筑面积 60,885 平方米</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {FLOOR_GUIDE.map((item) => (
                <div key={item.floor} className="border border-outline-variant rounded p-4 bg-surface flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-title-md text-primary font-semibold">{item.floor}</span>
                    <span className="font-label text-label-md text-on-surface-variant tabular-nums">{item.capacityLabel}</span>
                  </div>
                  <h3 className="font-title text-title-md text-on-surface">{item.name}</h3>
                  <p className="font-body text-body-md text-on-surface-variant">{item.highlights}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 楼层座位实时余量与预约 */}
      <section className="py-10 bg-surface border-b border-outline-variant">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-headline text-headline-lg text-on-surface">总馆各楼层空间与余座</h2>
            <button
              type="button"
              onClick={() => pushToast('已刷新总馆实时余座态势数据', 'info')}
              className="inline-flex items-center gap-1.5 font-label text-label-md text-on-surface-variant hover:text-primary tabular-nums cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                refresh
              </span>
              <span>数据每 3 分钟自动刷新</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {/* 书山阶梯开放阅览区 */}
            <article className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-mono-md text-primary">3F–4F 中庭</span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded bg-success-container text-on-success-container font-label text-label-md tabular-nums">
                    余座 312 / 640
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-on-surface">书山阶梯开放阅览区</h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  自然采光极佳，配备电源插座与公共无线网络，无需提前选座，入馆即坐。
                </p>
              </div>
              <footer className="pt-3 border-t border-outline-variant flex items-center justify-between">
                <span className="font-label text-label-md text-on-surface-variant">舒适度：宽松</span>
                <button
                  type="button"
                  onClick={() => setShowFloorGuide(true)}
                  className="font-label text-label-lg text-primary hover:underline cursor-pointer"
                >
                  免预约开放 · 看楼层
                </button>
              </footer>
            </article>

            {/* 静音自习室 */}
            <article className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-mono-md text-primary">4F 东侧</span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded bg-success-container text-on-success-container font-label text-label-md tabular-nums">
                    余座 {quietRoomRemaining} / 220
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-on-surface">静音自习室（单人专座）</h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  独立台灯与桌面隔板，全区保持绝对安静，适合备考与深度科研写作。
                </p>
              </div>
              <footer className="pt-3 border-t border-outline-variant flex items-center justify-between gap-3">
                <span className="font-label text-label-md text-secondary">
                  {bookedQuietSeat ? '已预约明日席位' : '需提前预约选座'}
                </span>
                <button
                  type="button"
                  onClick={() => setSeatModalOpen(true)}
                  className={`px-4 py-2 rounded transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                    bookedQuietSeat
                      ? 'bg-success text-on-success'
                      : 'bg-primary text-on-primary hover:bg-primary-container'
                  }`}
                >
                  <span className="font-label text-label-lg">
                    {bookedQuietSeat ? '已锁定 · 更改座位' : '预约明日座位'}
                  </span>
                </button>
              </footer>
            </article>

            {/* 小组讨论与多媒体研习室 */}
            <article className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-mono-md text-primary">5F 专题区</span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded bg-secondary-container text-on-secondary-container font-label text-label-md tabular-nums">
                    余 {studyRoomsRemaining} 间研习室
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-on-surface">小组讨论与多媒体研习室</h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  支持 4–8 人团队使用，配备投影白板，每次可连续预约 2 小时。
                </p>
              </div>
              <footer className="pt-3 border-t border-outline-variant flex items-center justify-between gap-3">
                <span className="font-label text-label-md text-on-surface-variant">持证免费申请</span>
                <button
                  type="button"
                  onClick={() => setRoomModalOpen(true)}
                  className={`px-4 py-2 rounded transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                    bookedStudyRoom
                      ? 'bg-success text-on-success'
                      : 'bg-primary text-on-primary hover:bg-primary-container'
                  }`}
                >
                  <span className="font-label text-label-lg">
                    {bookedStudyRoom ? '已锁定预约' : '申请研习室'}
                  </span>
                </button>
              </footer>
            </article>
          </div>
        </div>
      </section>

      {/* 城市书房与分馆网络 + 入馆须知 */}
      <section id="guide" className="py-10 bg-surface-container-low">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <h2 className="font-headline text-headline-lg text-on-surface">浦东城市书房与街镇分馆精选</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setActiveBranch(BRANCH_SPACES[0])}
                className="bg-surface-container-lowest border border-outline-variant rounded-md overflow-hidden text-left hover:border-primary transition-colors cursor-pointer"
              >
                <ResilientImage
                  src={LIBRARY_IMAGES.spaceUrbanStudy}
                  alt="陆家嘴金融城城市书房"
                  className="w-full h-36 object-cover"
                />
                <div className="p-4 flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-title text-title-md text-on-surface">{BRANCH_SPACES[0].name}</h3>
                    <span className="font-mono text-label-md text-success tabular-nums">
                      余座 {BRANCH_SPACES[0].availableSeats}
                    </span>
                  </div>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {BRANCH_SPACES[0].address} · {BRANCH_SPACES[0].hours}
                  </p>
                </div>
              </button>

              <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-4 flex flex-col justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveBranch(BRANCH_SPACES[1])}
                  className="flex flex-col gap-1 text-left hover:text-primary transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-title text-title-md text-on-surface">{BRANCH_SPACES[1].name}</h3>
                    <span className="font-mono text-label-md text-success tabular-nums">
                      余座 {BRANCH_SPACES[1].availableSeats}
                    </span>
                  </div>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {BRANCH_SPACES[1].address} · 科技人文专题
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveBranch(BRANCH_SPACES[2])}
                  className="flex flex-col gap-1 border-t border-outline-variant pt-3 text-left hover:text-primary transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-title text-title-md text-on-surface">{BRANCH_SPACES[2].name}</h3>
                    <span className="font-mono text-label-md text-success tabular-nums">
                      余座 {BRANCH_SPACES[2].availableSeats}
                    </span>
                  </div>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {BRANCH_SPACES[2].address} · 双语阅读空间
                  </p>
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-4">
            <h2 className="font-headline text-headline-md text-on-surface">入馆须知与办证指南</h2>
            <ul className="flex flex-col gap-2.5 text-body-md text-on-surface-variant">
              <li>1. 年满 14 周岁凭本人身份证或随申码即可免押金办理上海市中心图书馆“一卡通”读者证。</li>
              <li>2. 每张成人读者证最多可同时外借普通图书 15 册，借期 28 天，可在线续借一次（28天）。</li>
              <li>3. 携带水杯入馆请使用带盖容器，请勿将有色饮料及食物带入阅览区。</li>
            </ul>
            <div className="pt-2 border-t border-outline-variant flex items-center justify-between">
              <span className="font-label text-label-md text-on-surface-variant">持证读者可直接亮码通行</span>
              <button
                type="button"
                onClick={() => setQrModalOpen(true)}
                className="px-4 py-2 rounded border border-outline-variant text-primary hover:bg-surface-container-low font-label text-label-md cursor-pointer"
              >
                打开电子读者证
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 静音自习室选座弹窗 */}
      {seatModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setSeatModalOpen(false)}
        >
          <form
            onSubmit={handleSeatConfirm}
            onClick={(e) => e.stopPropagation()}
            className="bg-surface-container-lowest border border-outline-variant rounded-md max-w-lg w-full p-6 flex flex-col gap-5 shadow-xl"
          >
            <div className="flex items-start justify-between border-b border-outline-variant pb-3">
              <div>
                <span className="font-label text-label-md text-secondary">4F 东侧 · 静音自习室</span>
                <h2 className="font-headline text-headline-md text-on-surface mt-0.5">选择明日单人专座</h2>
              </div>
              <button
                type="button"
                onClick={() => setSeatModalOpen(false)}
                className="text-on-surface-variant hover:text-primary p-1 cursor-pointer"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-label text-label-lg text-on-surface">可选席位分布</span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {SEAT_CANDIDATES.map((seat) => {
                  const selected = selectedSeatNo === seat.no;
                  return (
                    <button
                      key={seat.no}
                      type="button"
                      disabled={seat.occupied}
                      onClick={() => setSelectedSeatNo(seat.no)}
                      className={`p-3 rounded border text-left transition-colors ${
                        seat.occupied
                          ? 'bg-surface-container text-outline border-outline-variant cursor-not-allowed opacity-60'
                          : selected
                          ? 'bg-primary text-on-primary border-primary cursor-pointer'
                          : 'bg-surface-container-low text-on-surface border-outline-variant hover:border-primary cursor-pointer'
                      }`}
                    >
                      <div className="font-mono text-title-md tabular-nums">{seat.no}号</div>
                      <div className={`font-label text-label-md ${selected ? 'text-on-primary-container' : 'text-on-surface-variant'}`}>
                        {seat.occupied ? '已约' : seat.zone}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="seat-slot-select" className="font-label text-label-lg text-on-surface">
                预约时段（明日）
              </label>
              <select
                id="seat-slot-select"
                value={selectedTimeSlot}
                onChange={(e) => setSelectedTimeSlot(e.target.value)}
                className="rounded border border-outline-variant bg-surface px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
              >
                <option value="09:00–17:00">全天学习（09:00–17:00）</option>
                <option value="09:00–13:00">上午时段（09:00–13:00）</option>
                <option value="13:30–20:00">下午至夜间（13:30–20:00）</option>
              </select>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSeatModalOpen(false)}
                className="px-4 py-2 rounded border border-outline-variant text-on-surface-variant hover:bg-surface-container-low font-label text-label-lg cursor-pointer"
              >
                取消
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded bg-primary text-on-primary hover:bg-primary-container font-label text-label-lg cursor-pointer"
              >
                确认锁定 {selectedSeatNo}号专座
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 小组研习室申请弹窗 */}
      {roomModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setRoomModalOpen(false)}
        >
          <form
            onSubmit={handleRoomConfirm}
            onClick={(e) => e.stopPropagation()}
            className="bg-surface-container-lowest border border-outline-variant rounded-md max-w-md w-full p-6 flex flex-col gap-5 shadow-xl"
          >
            <div className="flex items-start justify-between border-b border-outline-variant pb-3">
              <div>
                <span className="font-label text-label-md text-secondary">5F 专题区</span>
                <h2 className="font-headline text-headline-md text-on-surface mt-0.5">申请小组讨论研习室</h2>
              </div>
              <button
                type="button"
                onClick={() => setRoomModalOpen(false)}
                className="text-on-surface-variant hover:text-primary p-1 cursor-pointer"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-label text-label-lg text-on-surface">选择研习室</span>
              <div className="flex flex-col gap-2">
                {STUDY_ROOMS.map((room) => {
                  const selected = selectedRoomName === room.name;
                  return (
                    <button
                      key={room.id}
                      type="button"
                      onClick={() => setSelectedRoomName(room.name)}
                      className={`p-3 rounded border text-left transition-colors cursor-pointer ${
                        selected
                          ? 'bg-primary text-on-primary border-primary'
                          : 'bg-surface-container-low text-on-surface border-outline-variant hover:border-primary'
                      }`}
                    >
                      <div className="font-title text-title-md">{room.name}</div>
                      <div className={`font-label text-label-md ${selected ? 'text-on-primary-container' : 'text-on-surface-variant'}`}>
                        {room.equipment}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="room-slot" className="font-label text-label-md text-on-surface">
                  明日时段（2小时）
                </label>
                <select
                  id="room-slot"
                  value={roomTimeSlot}
                  onChange={(e) => setRoomTimeSlot(e.target.value)}
                  className="rounded border border-outline-variant bg-surface px-3 py-2 text-body-md text-on-surface"
                >
                  <option value="09:30–11:30">09:30–11:30</option>
                  <option value="14:00–16:00">14:00–16:00</option>
                  <option value="17:00–19:00">17:00–19:00</option>
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="room-attendees" className="font-label text-label-md text-on-surface">
                  团队人数（4–8人）
                </label>
                <input
                  id="room-attendees"
                  type="number"
                  min={4}
                  max={8}
                  value={roomAttendees}
                  onChange={(e) => setRoomAttendees(Number(e.target.value))}
                  className="rounded border border-outline-variant bg-surface px-3 py-2 text-body-md text-on-surface tabular-nums"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setRoomModalOpen(false)}
                className="px-4 py-2 rounded border border-outline-variant text-on-surface-variant hover:bg-surface-container-low font-label text-label-lg cursor-pointer"
              >
                取消
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded bg-primary text-on-primary hover:bg-primary-container font-label text-label-lg cursor-pointer"
              >
                提交申请
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 城市书房详情弹窗 */}
      {activeBranch && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveBranch(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-surface-container-lowest border border-outline-variant rounded-md max-w-md w-full p-6 flex flex-col gap-4 shadow-xl"
          >
            <div className="flex items-start justify-between border-b border-outline-variant pb-3">
              <div>
                <span className="font-label text-label-md text-secondary">浦东城市书房网点</span>
                <h2 className="font-headline text-headline-md text-on-surface mt-0.5">{activeBranch.name}</h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveBranch(null)}
                className="text-on-surface-variant hover:text-primary p-1 cursor-pointer"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="flex flex-col gap-2 text-body-md text-on-surface">
              <p>
                <strong>馆舍地址：</strong>
                {activeBranch.address}
              </p>
              <p>
                <strong>开放时间：</strong>
                {activeBranch.hours}
              </p>
              <p>
                <strong>轨道交通：</strong>
                {activeBranch.metro}
              </p>
              <p>
                <strong>馆藏特色：</strong>
                {activeBranch.specialty}
              </p>
              <p className="tabular-nums">
                <strong>实时余座：</strong>
                <span className="text-success font-semibold">
                  {activeBranch.availableSeats} / {activeBranch.totalSeats} 席
                </span>
              </p>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setActiveBranch(null)}
                className="px-5 py-2 rounded bg-primary text-on-primary hover:bg-primary-container font-label text-label-lg cursor-pointer"
              >
                知道了
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
