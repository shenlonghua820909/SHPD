export type PageId = 'home' | 'catalog' | 'events' | 'spaces' | 'reader';

export const LIBRARY_IMAGES = {
  heroShushan:
    'https://lh3.googleusercontent.com/aida/ALJJyrDZKrJYrQp8Xa8T3hK4_npoHwI_s5a_InTPhlSama-DCUghOwXM7mAE70oEUE1DzFl1hqRGFxnoJ5HN1wlhjZojZSjiO2xAi8z_kShs-S5RkmHrTnfaCe8J0LW41tNQ-6h26S6OKXZMnDsN6IarjnijRLlVlznl9EQsofN3ccBgdUagicom0OyOoiPCdiiU95sakz5Y6T-x81GvU6EmEbaNLNE8VYOwMCDkxu0hDB3UMoUI6j7eKvOeZwBgYg',
  eventLectureHall:
    'https://lh3.googleusercontent.com/aida/ALJJyrBoxVvEyylRVedMR3mszRsXXwM5W6brSVzJVabogYIrKfOZ7fmH8Z_AEmr50qRB7-xC70vPjMhAe-Y0T8YIscTCXqAl7clWnJq6JZfgP0D0QGM59sKNQq02LpUIIMmli9M6ufNKaay1c4OBzFnM0ozr95tQW0sQcU8bthaBmE5badYOgYB_q0htnaZL7WYwnNCqGbo3PjwUwk9dAi81Z2dLWO-OHdyHjmO-Vzl-gXPHHZmUwqP5hawLwBXBMw',
  eventExhibitionScroll:
    'https://lh3.googleusercontent.com/aida/ALJJyrDZWdlp8Wm0Lo08PzeAlFUf5YbkRgqIc0Yg3DdEDqBobIZWc8Z-mvFGLCAFqCDGGweGOgKwdZgFRxfLI1bXpov0qk7Ykgf4BZyy3Yjcb39Lcl5aPivDD9R6sRp0oounzKZdrv6F_lBffKKVlqZcBBggUpRxwtd-hXF5_ke3mG6jlkKIm9ulMBpYvJ51PmNOaPRkROBysXEXI-sv6sFiIMNBSvx50-MgoRhm-aKaaMx1aovFfANZozl3qRmp6szxV3dH',
  eventChildrenReading:
    'https://lh3.googleusercontent.com/aida/ALJJyrCQ3VDtLTy_Gdp8rmzwG80G7Nxm-ZDkYvOgsRqoSTY6pyMrvFoHLC02iUzbQaLWDaPrnpcSmOiVZaTjasjstpYPLxzJWHb6KoGHDKVVgGQVVgVnw7LzX5eQbRI8R_8m7H6aCXXJquvCU5wrY7iUu7J4mikuse92HlLDGKzideUdsdnO7ff7hQQwmPZ5ntrcmAI8TxwjemlGjF-B07DLuIS4MBaypfzogJiQE_ww0TEszCTUxUc-grn-DdlP6lGMjtM',
  bookCoverShanghai:
    'https://lh3.googleusercontent.com/aida/ALJJyrBwJjAXse8zCgoTdrwcmQKcRHUi30DMZ6p5IC7HFNtT6QSY-lITHSAjk1rJEy4X8rEDY7qaWoNp9H70_8t060waL-yVfG8hhngT9H635rX8br_Ctu-EM3SxVt-FXPINJW9-f75vEc-PRc07LB_pQQl3XgnCheUwFZ6ncGC_fE9sM_uMRQme8fxIE444qTLkhFJdvefE0H3gWVxpmwEfd56T1ScbkS6TeI-thXI_15EDlQetmdcLyN89Ep3NhDQ',
  bookCoverArchitecture:
    'https://lh3.googleusercontent.com/aida/ALJJyrDJ8NSuv2WUGjN9Gq4kxl255n6UrFgmtx7ZHQ43V0UoYV6R-GOCuAR-FLD0qmPDavlK5tOvtXfTRf_5HH209h9ycyie6N8h78SUCsEcPz6JK4LKSNCLm-4FudM7ASqs0HPNNVO_M6TWKN7mR15veZ-MDmtMSr1w_SiMD9CGQEApe2wkxg6n8SBxHZ_KOAupK0B4oAPcL3Wyxy5n9Z186qZQYsyzAO7iZZkRpJWYfr6Y1Wj1CsLxzVYINJiYIzoS4aO3',
  bookCoverHistory:
    'https://lh3.googleusercontent.com/aida/ALJJyrDJVAZXKQiPEocVmAUwKiLseqk31X-feO4mHJuiEyMurEgIHHUYGVFcL1iwtPVxH8USctoEY826Sf7To2DExNl8pJJpHGHScWmKUd9atN7arc7NKofN8bZPZR50033gnV9C3G3f5bnKl0kAex8IqWf6OvjO3LlhqpEqXlVnjI5ExFnpKwjwmh_p5YO-6-rq9KW14GGmYM5x0MUDIsgxXhICQn1tqty7SGh0Oqr4t75PFmpZWE57omdtMUvy',
  exteriorBigBookcase:
    'https://lh3.googleusercontent.com/aida/ALJJyrACKRkwOZuRkkRGGs6PvzB_dRVbsyuhljFdWVM6LagcFyimNzAKckZAm9huHqBNslflV5LamS78EYVwhU6LAzfNJ3eww_PsFXSx13XmSUr9atG8X5mcbmu_HknDwSmG67pAu0N3aaQTTrNsfGfgaHILmjMTtZyAM38-5U-k_XGnPQJ3W5l1S7YRvHVBxAahFA41qRVu1RNDY73zdd14_0649bsr_zURzhrYR6_4zt6xwkC6L-DhX7qQZBoP9I7R',
  spaceQuietStudy:
    'https://lh3.googleusercontent.com/aida/ALJJyrB-6z-jHCa1sKURh1uUsJHoYV7dvr9_JwtRUXVbTQ0Rq0Js6juPTmnCr9UbcS5cQvWNMvnTWpLgo3nkZ8FCYUTKVzuYA4q_oq2Ou_nlIKgAb93h7h_7FHxx3GOL4JufX7DH4-jG3nJqFnUO9s0J7dvY2a1CoJM8D-dPZS5B_yHOCMB-jfvzRh_MHhhSM4yl9lg6eYnTVC14lK_V_UzP_ebhFEE617PFasI5O7qKYGkTMXGQK4Llnb2SFFZ8',
  spaceUrbanStudy:
    'https://lh3.googleusercontent.com/aida/ALJJyrDfQe6QgaR-JOWsBOg5nmqszdo-RuFGE0OeK53gM1hZ9DstMDADO36sdlm5-wd7U1XkUQfhPALLkHqQTLetaMuEYDqg5pjTVh2n5_6gSQC4WdRwq6HzjHZpmuAuXkmh4_STwQHNtiwSoWQTH0SsUVVotdHdIE3ZVF75ubkVUDRrRI-49TCHA_IFZPrQ54WCzMh1yIdWw6C8pvKsIqkVZf_CGHI36Y60_T_RKj_zFtMLha4V9ReIfAztxyp6',
};

export type CatalogTabType = 'print' | 'digital' | 'special';
export type BranchLocation = '前程路总馆' | '陆家嘴分馆' | '张江科学城书房';
export type DisciplineCategory = 'TU' | 'K' | 'I';

export interface CatalogItem {
  id: string;
  title: string;
  author: string;
  publisher: string;
  year: number;
  isbn: string;
  callNumber: string;
  location: BranchLocation;
  shelfLocation: string;
  availableCopies: number;
  totalCopies: number;
  statusLabel: string;
  statusType: 'available' | 'reading-only' | 'digital';
  hasFullText: boolean;
  tabType: CatalogTabType;
  discipline: DisciplineCategory;
  disciplineLabel: string;
  coverImage: string;
  summary: string;
  fullTextExcerpt?: {
    chapterTitle: string;
    paragraphs: string[];
  }[];
  keywords: string[];
}

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: 'book-arch-01',
    title: '当代公共阅读建筑与城市记忆：以上海浦东为例',
    author: '张明远 著',
    publisher: '同济大学出版社',
    year: 2024,
    isbn: '978-7-5608-9841-2',
    callNumber: 'TU242.3 / Z42',
    location: '前程路总馆',
    shelfLocation: '前程路总馆 4层 · 艺术与建筑阅览区 B12架',
    availableCopies: 3,
    totalCopies: 4,
    statusLabel: '在馆可借 3 册',
    statusType: 'available',
    hasFullText: false,
    tabType: 'print',
    discipline: 'TU',
    disciplineLabel: '建筑科学（TU）',
    coverImage: LIBRARY_IMAGES.bookCoverArchitecture,
    summary:
      '系统梳理浦东公共文化设施的空间演进，深入剖析前程路“大书柜”与书山中庭如何在当代高密度城区重构公共阅读的仪式感与市民归属感。',
    keywords: ['上海建筑与城市文化', '浦东图书馆', '公共阅读建筑', '书山', '城市记忆'],
  },
  {
    id: 'book-shanghai-02',
    title: '沪上烟云录：海派空间文脉考',
    author: '周致远 著',
    publisher: '上海人民出版社',
    year: 2023,
    isbn: '978-7-208-18231-5',
    callNumber: 'K295.1 / 742',
    location: '前程路总馆',
    shelfLocation: '前程路总馆 3层 · 社会科学借阅区 A04架',
    availableCopies: 2,
    totalCopies: 3,
    statusLabel: '在馆可借 2 册',
    statusType: 'available',
    hasFullText: true,
    tabType: 'print',
    discipline: 'K',
    disciplineLabel: '历史地理（K）',
    coverImage: LIBRARY_IMAGES.bookCoverShanghai,
    summary:
      '立足近代以来上海城市格局变迁，从石库门弄堂、外滩万国建筑到浦江东岸新地标，通过珍贵档案与田野测绘还原百年海派空间图谱。',
    fullTextExcerpt: [
      {
        chapterTitle: '第一章：从浦西到浦东的城市轴线转向',
        paragraphs: [
          '1990年浦东开发开放以来，黄浦江由原先的城市边缘水道逐渐转化为城市内部最核心的景观与文化脊梁。两岸公共文化设施的对称生长，重塑了市民对“上海空间”的整体认知。',
          '位于锦绣文化公园一侧的前程路总馆，以通高六层的“书山”阶梯回应了传统藏书楼的垂直礼序，也把江南庭院的自然天光引入当代阅读日常。',
        ],
      },
      {
        chapterTitle: '第二章：公共阅读与海派市民精神',
        paragraphs: [
          '近代上海的公共图书馆与报刊阅览室，是都市知识普及最早的发源地之一。百余年后，分布于街镇与金融城之间的城市书房，延续着这份安静而开放的传统。',
        ],
      },
    ],
    keywords: ['上海建筑与城市文化', '海派文化', '空间文脉', '浦东'],
  },
  {
    id: 'book-pudong-03',
    title: '东海潮涌：浦东开发开放历史文献选编',
    author: '浦东新区地方志办公室 编',
    publisher: '上海书店出版社',
    year: 2022,
    isbn: '978-7-5458-2190-4',
    callNumber: 'K295.13 / 109',
    location: '前程路总馆',
    shelfLocation: '前程路总馆 5层 · 浦东地方文献特藏室',
    availableCopies: 0,
    totalCopies: 2,
    statusLabel: '馆内阅览 · 附电子版',
    statusType: 'reading-only',
    hasFullText: true,
    tabType: 'special',
    discipline: 'K',
    disciplineLabel: '历史地理（K）',
    coverImage: LIBRARY_IMAGES.bookCoverHistory,
    summary:
      '收录1990年至2020年间浦东新区重要规划文本、建设影像档案及口述历史记录，为研究浦东改革开放历程的核心地方特藏文献。',
    fullTextExcerpt: [
      {
        chapterTitle: '卷首文献：浦东新区规划起步纪实（1990—1995）',
        paragraphs: [
          '“开发浦东，振兴上海，服务全国，面向世界。”本编所收原始测绘底图与会议纪要，完整呈现了陆家嘴金融贸易区、金桥出口加工区与张江高科技园区从蓝图走向实景的历史瞬间。',
          '特藏室现保存原版蓝晒图扫描件 340 余幅，持有上海市中心图书馆“一卡通”读者证即可在线查阅数字化高清全文。',
        ],
      },
    ],
    keywords: ['浦东开发开放史', '地方特藏', '上海建筑与城市文化', '浦东简史'],
  },
  {
    id: 'book-jiangnan-04',
    title: '江南建筑营造与水乡书院图录',
    author: '陈志华 / 李秋香 著',
    publisher: '生活·读书·新知三联书店',
    year: 2024,
    isbn: '978-7-108-07612-8',
    callNumber: 'TU-092 / C41',
    location: '前程路总馆',
    shelfLocation: '前程路总馆 4层 · 艺术与建筑阅览区 B08架',
    availableCopies: 4,
    totalCopies: 5,
    statusLabel: '在馆可借 4 册',
    statusType: 'available',
    hasFullText: false,
    tabType: 'print',
    discipline: 'TU',
    disciplineLabel: '建筑科学（TU）',
    coverImage: LIBRARY_IMAGES.bookCoverArchitecture,
    summary:
      '聚焦长三角传统书院与藏书楼的木构营造法则、采光防潮工艺及庭院格局，兼论其对现代公共图书馆空间设计的启发。',
    keywords: ['江南建筑营造', '上海建筑与城市文化', '藏书楼'],
  },
  {
    id: 'book-fanhua-05',
    title: '繁花（批注典藏本）',
    author: '金宇澄 著',
    publisher: '上海文艺出版社',
    year: 2021,
    isbn: '978-7-5321-7902-1',
    callNumber: 'I247.57 / J52',
    location: '陆家嘴分馆',
    shelfLocation: '陆家嘴融书房 2层 · 海派文学专架 C02',
    availableCopies: 2,
    totalCopies: 6,
    statusLabel: '在馆可借 2 册',
    statusType: 'available',
    hasFullText: false,
    tabType: 'print',
    discipline: 'I',
    disciplineLabel: '中国文学（I）',
    coverImage: LIBRARY_IMAGES.bookCoverShanghai,
    summary:
      '茅盾文学奖获奖作品典藏版，附作者手绘插图与沪语词汇详注，以独特话本节奏描绘上海市民的半世纪烟火生活。',
    keywords: ['繁花', '上海文学', '海派', '文学'],
  },
  {
    id: 'book-digital-06',
    title: '中国知网（CNKI）：上海城市更新与公共文化空间专题论文集',
    author: '中国知网学术期刊库 辑',
    publisher: '清华大学《城市建筑研究》等核心期刊',
    year: 2025,
    isbn: 'ISSN 1009-6477',
    callNumber: 'TU984.11 / CNKI',
    location: '张江科学城书房',
    shelfLocation: '数字浦图文献库 · 持证远程全文访问',
    availableCopies: 99,
    totalCopies: 99,
    statusLabel: '电子全文 · 无限并发',
    statusType: 'digital',
    hasFullText: true,
    tabType: 'digital',
    discipline: 'TU',
    disciplineLabel: '建筑科学（TU）',
    coverImage: LIBRARY_IMAGES.bookCoverArchitecture,
    summary:
      '汇集近五年国内核心期刊关于上海城市更新、十五分钟社区生活圈及新型城市书房建设的 42 篇实证论文。',
    fullTextExcerpt: [
      {
        chapterTitle: '论文导读：15分钟阅读圈的空间效能评估',
        paragraphs: [
          '以上海浦东新区 36 家街镇分馆与城市书房为样本，基于手机信令与读者借阅时空分布数据，测算不同轨交站点周边的阅读可达性。',
          '研究表明，嵌合于商务楼宇与生态公园内的城市书房，夜间（18:00—21:00）平均驻留时长高出传统网点 42%。',
        ],
      },
    ],
    keywords: ['中国知网', 'CNKI', '上海建筑与城市文化', '城市书房', '数字文献'],
  },
  {
    id: 'book-digital-07',
    title: '人工智能通识与生成式科研工具导论',
    author: '张江人工智能研究院 编著',
    publisher: '上海科学技术出版社（电子书）',
    year: 2025,
    isbn: '978-7-5478-6520-0',
    callNumber: 'TP18 / Z38',
    location: '张江科学城书房',
    shelfLocation: '掌上书房 · 电子图书库（同步纸质 2 册）',
    availableCopies: 5,
    totalCopies: 5,
    statusLabel: '电子书在线读 · 纸本可借',
    statusType: 'digital',
    hasFullText: true,
    tabType: 'digital',
    discipline: 'TU',
    disciplineLabel: '建筑科学（TU）',
    coverImage: LIBRARY_IMAGES.bookCoverArchitecture,
    summary:
      '面向跨学科读者的 AI 基础通识读本，涵盖大语言模型原理、文献信息检索策略与学术规范指引。',
    fullTextExcerpt: [
      {
        chapterTitle: '第三节：学术数据库检索的语义扩展方法',
        paragraphs: [
          '在利用知网、Web of Science 与馆藏 OPAC 进行主题调研时，结合中图法分类号（如 TU 建筑科学、K 历史地理）与主题词同义扩展，可显著提升查全率与查准率。',
        ],
      },
    ],
    keywords: ['人工智能通识', 'AI', '张江', '数字文献', '电子书'],
  },
  {
    id: 'book-special-08',
    title: '浦江东望：近代浦东老照片与舆图影像志（1860—1990）',
    author: '上海浦东图书馆特藏部 编',
    publisher: '浦东数字地方文献库',
    year: 2024,
    isbn: 'PD-ARCH-1990-08',
    callNumber: 'K295.13 / 008',
    location: '前程路总馆',
    shelfLocation: '前程路总馆 5层 · 浦东地方文献影像库',
    availableCopies: 0,
    totalCopies: 1,
    statusLabel: '特藏数字化 · 全文开放',
    statusType: 'reading-only',
    hasFullText: true,
    tabType: 'special',
    discipline: 'K',
    disciplineLabel: '历史地理（K）',
    coverImage: LIBRARY_IMAGES.bookCoverHistory,
    summary:
      '精选馆藏清末民初川沙、南汇、高桥、杨思等地珍贵测绘舆图及老码头历史影像，附高精度图注与地名考据。',
    fullTextExcerpt: [
      {
        chapterTitle: '图版说明：1930年代黄浦江东岸轮渡码头与老街市图',
        paragraphs: [
          '东沟、烂泥渡与周家渡曾是连接浦西外滩与浦东腹地的重要津渡。本套高分辨率扫描图录完整保留了原件上的朱笔标注与水文等深线。',
        ],
      },
    ],
    keywords: ['浦东地方文献', '舆图', '老照片', '浦东开发开放史'],
  },
];

export type EventCategory = '全部活动' | '名家讲坛' | '艺术展览' | '亲子阅读' | '数字素养';

export interface LibraryEvent {
  id: string;
  title: string;
  category: Exclude<EventCategory, '全部活动'>;
  dateLabel: string;
  fullDateLabel: string;
  location: string;
  speakerOrHost: string;
  description: string;
  totalSeats: number;
  remainingSeats: number;
  seatUnit: string;
  requiresBooking: boolean;
  isFeatured?: boolean;
  coverImage: string;
  audioGuideStops?: {
    id: string;
    title: string;
    duration: string;
    transcript: string;
  }[];
}

export const LIBRARY_EVENTS: LibraryEvent[] = [
  {
    id: 'evt-jiangnan-01',
    title: '江南刻书与海派藏书楼的百年流变',
    category: '名家讲坛',
    dateLabel: '12月12日 14:00',
    fullDateLabel: '2026年12月12日（周六）14:00–16:00',
    location: '前程路总馆 1层 一号报告厅',
    speakerOrHost: '主讲：陈思远教授（复旦大学古籍整理研究所）',
    description:
      '从明清江南私家藏书楼到近现代上海公共图书馆的诞生，特邀复旦大学古籍整理研究所陈思远教授结合馆藏善本影像，讲述一页纸墨背后的城市文脉。',
    totalSeats: 200,
    remainingSeats: 18,
    seatUnit: '席',
    requiresBooking: true,
    isFeatured: true,
    coverImage: LIBRARY_IMAGES.eventLectureHall,
  },
  {
    id: 'evt-exhibit-02',
    title: '浦江东望：上海舆图文献展',
    category: '艺术展览',
    dateLabel: '12月1日–12月30日',
    fullDateLabel: '2026年12月1日–12月30日 每日 09:00–17:00',
    location: '2层艺术展厅 · 每日 09:00–17:00',
    speakerOrHost: '浦东图书馆地方文献中心策划',
    description:
      '集中展出百余件近代上海与浦东地区珍贵舆图、航道测绘图与方志手稿，呈现浦江两岸城市边界的百年生长历程。免预约直接观展，支持线上预约/收听语音导览。',
    totalSeats: 999,
    remainingSeats: 999,
    seatUnit: '席',
    requiresBooking: false,
    coverImage: LIBRARY_IMAGES.eventExhibitionScroll,
    audioGuideStops: [
      {
        id: 'stop-1',
        title: '01 序厅：东岸渡口与水系初貌（1860–1910）',
        duration: '03:24',
        transcript:
          '欢迎来到“浦江东望”特藏展第一单元。您面前展出的《川沙厅沿海全图》清晰标注了清末浦东盐场、塘工海塘与沿江渡口的位置……',
      },
      {
        id: 'stop-2',
        title: '02 华章：黄浦江两岸城市测绘合璧（1930年代）',
        duration: '04:12',
        transcript:
          '在1931年实测地图中，可以看到烂泥渡至陆家嘴沿线的早期船坞与仓储建筑群，与浦西外滩形成最初的跨江对话……',
      },
      {
        id: 'stop-3',
        title: '03 新章：1990年浦东开发蓝图与前程路书山',
        duration: '03:50',
        transcript:
          '步入第三单元，1990年后的规划手稿与航空影像记录了从农田水网到现代国际金融中心与公共文化地标的飞跃。',
      },
    ],
  },
  {
    id: 'evt-children-03',
    title: '“小书虫”冬日绘本戏剧工坊',
    category: '亲子阅读',
    dateLabel: '12月13日 10:00',
    fullDateLabel: '2026年12月13日（周日）10:00–11:30',
    location: '1层少儿图书馆 · 5–8岁亲子家庭',
    speakerOrHost: '浦东少儿阅读推广团',
    description:
      '以冬日节气与城市童话绘本为蓝本，由专业戏剧导师带领小朋友与家长共同完成角色扮演、立体书制作与故事朗读。',
    totalSeats: 25,
    remainingSeats: 6,
    seatUnit: '组',
    requiresBooking: true,
    coverImage: LIBRARY_IMAGES.eventChildrenReading,
  },
  {
    id: 'evt-digital-04',
    title: '知网与外文期刊高效文献检索实务',
    category: '数字素养',
    dateLabel: '12月15日 18:30',
    fullDateLabel: '2026年12月15日（周二）18:30–20:00',
    location: '4层数字研习室 · 需自备笔记本',
    speakerOrHost: '参考咨询部资深馆员 李明哲',
    description:
      '实战演练中国知网高级检索式构造、馆外远程访问登录技巧、文献管理软件导出及学术引文规范整理。',
    totalSeats: 40,
    remainingSeats: 11,
    seatUnit: '席',
    requiresBooking: true,
    coverImage: LIBRARY_IMAGES.spaceQuietStudy,
  },
  {
    id: 'evt-arch-05',
    title: '海派建筑与城市更新青年对谈',
    category: '名家讲坛',
    dateLabel: '12月19日 14:30',
    fullDateLabel: '2026年12月19日（周六）14:30–16:30',
    location: '前程路总馆 2层 多功能厅',
    speakerOrHost: '特邀青年建筑师与城市规划学者对谈',
    description:
      '围绕老旧工业遗存改造、滨江公共阅读空间及社区微更新案例，分享当代青年建筑师的实践思考。',
    totalSeats: 120,
    remainingSeats: 24,
    seatUnit: '席',
    requiresBooking: true,
    coverImage: LIBRARY_IMAGES.exteriorBigBookcase,
  },
  {
    id: 'evt-digital-06',
    title: '浦东地方记忆影像数字化工作坊',
    category: '数字素养',
    dateLabel: '12月20日 14:00',
    fullDateLabel: '2026年12月20日（周日）14:00–16:00',
    location: '5层 地方文献研习中心',
    speakerOrHost: '浦东图书馆特藏数字化团队',
    description:
      '手把手体验老照片无损扫描修复、家族文献口述史采集与地方影像元数据标引流程。',
    totalSeats: 30,
    remainingSeats: 9,
    seatUnit: '席',
    requiresBooking: true,
    coverImage: LIBRARY_IMAGES.spaceUrbanStudy,
  },
];

export interface BranchSpaceInfo {
  id: string;
  name: string;
  address: string;
  hours: string;
  specialty: string;
  metro: string;
  availableSeats: number;
  totalSeats: number;
  image?: string;
}

export const BRANCH_SPACES: BranchSpaceInfo[] = [
  {
    id: 'branch-lujiazui',
    name: '陆家嘴融书房',
    address: '浦城路150号',
    hours: '09:00–21:00',
    specialty: '金融财经 · 都市白领夜读空间',
    metro: '地铁2号线/14号线 陆家嘴站',
    availableSeats: 42,
    totalSeats: 120,
    image: LIBRARY_IMAGES.spaceUrbanStudy,
  },
  {
    id: 'branch-zhangjiang',
    name: '张江科学城书房',
    address: '海科路99号',
    hours: '09:00–20:30',
    specialty: '科技人文专题 · 创客文献交流',
    metro: '地铁13号线 中科路站',
    availableSeats: 35,
    totalSeats: 96,
  },
  {
    id: 'branch-qiantan',
    name: '前滩国际社区书房',
    address: '钱家滩路288号',
    hours: '09:30–20:30',
    specialty: '双语阅读空间 · 国际期刊专架',
    metro: '地铁6/8/11号线 东方体育中心站',
    availableSeats: 28,
    totalSeats: 80,
  },
];

export interface FloorGuideItem {
  floor: string;
  name: string;
  highlights: string;
  capacityLabel: string;
}

export const FLOOR_GUIDE: FloorGuideItem[] = [
  { floor: 'B1', name: '专题展览厅与读者餐厅', highlights: '地下公共展廊、24小时自助还书通道', capacityLabel: '开放空间' },
  { floor: '1F', name: '少儿图书馆与一号报告厅', highlights: '亲子绘本区、视障阅览室、大型文化讲坛', capacityLabel: '400+ 座席' },
  { floor: '2F', name: '报刊阅览与艺术展厅', highlights: '中外文现刊过刊、浦江东望特藏展览区', capacityLabel: '380 座席' },
  { floor: '3F', name: '社会科学图书借阅区（书山起始）', highlights: '书山阶梯开放阅览区、文学历史社科书库', capacityLabel: '640 座席' },
  { floor: '4F', name: '自然科学借阅区与静音自习室', highlights: '建筑艺术区、东侧单人静音专座、数字研习室', capacityLabel: '520 座席' },
  { floor: '5F', name: '浦东地方文献特藏与研习室', highlights: '地方志典藏室、小组多媒体讨论室、影音欣赏区', capacityLabel: '260 座席' },
  { floor: '6F', name: '特色典藏与主题研究空间', highlights: '古籍修复展示、专题研究小间（需预约）', capacityLabel: '120 座席' },
];

export interface BorrowedBook {
  id: string;
  catalogId: string;
  title: string;
  callNumber: string;
  branch: string;
  dueDate: string; // YYYY-MM-DD
  daysRemaining: number;
  renewed: boolean;
  coverImage: string;
}

export interface ReservationRecord {
  id: string;
  type: 'event' | 'seat' | 'study-room' | 'book';
  badgeLabel: string;
  title: string;
  timeLabel: string;
  detailLabel: string;
  code: string;
  itemId?: string;
}

export const INITIAL_BORROWED_BOOKS: BorrowedBook[] = [
  {
    id: 'borrow-1',
    catalogId: 'book-shanghai-02',
    title: '沪上烟云录：海派空间文脉考',
    callNumber: 'K295.1 / 742',
    branch: '前程路总馆 3层',
    dueDate: '2026-12-10',
    daysRemaining: 3,
    renewed: false,
    coverImage: LIBRARY_IMAGES.bookCoverShanghai,
  },
  {
    id: 'borrow-2',
    catalogId: 'book-arch-01',
    title: '当代公共阅读建筑与城市记忆',
    callNumber: 'TU242.3 / Z42',
    branch: '前程路总馆 4层',
    dueDate: '2026-12-24',
    daysRemaining: 17,
    renewed: false,
    coverImage: LIBRARY_IMAGES.bookCoverArchitecture,
  },
  {
    id: 'borrow-3',
    catalogId: 'book-pudong-03',
    title: '东海潮涌：浦东简史',
    callNumber: 'K295.13 / 109',
    branch: '陆家嘴融书房分馆',
    dueDate: '2026-12-29',
    daysRemaining: 22,
    renewed: false,
    coverImage: LIBRARY_IMAGES.bookCoverHistory,
  },
];

export const INITIAL_RESERVATIONS: ReservationRecord[] = [
  {
    id: 'res-evt-default',
    type: 'event',
    badgeLabel: '讲座席位',
    title: '江南刻书与海派藏书楼',
    timeLabel: '12月12日 14:00',
    detailLabel: '1层 一号报告厅 · B区12排06座',
    code: 'PD-EVT-8812',
    itemId: 'evt-jiangnan-01',
  },
  {
    id: 'res-seat-default',
    type: 'seat',
    badgeLabel: '静音座位',
    title: '4F 静音自习室 · 048号专座',
    timeLabel: '明日 09:00–17:00',
    detailLabel: '请在开馆后 30 分钟内扫码签到',
    code: 'PD-SEAT-4048',
    itemId: 'seat-048',
  },
];
