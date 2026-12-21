export type Lang = 'vi' | 'en';

export interface BilingualText {
  vi: string;
  en: string;
}

export type CategoryId =
  | 'all'
  | 'cnc-gates'
  | 'staircases'
  | 'steel-frames'
  | 'interiors'
  | 'furniture';

export interface MaterialSwatch {
  id: string;
  code: string;
  name: BilingualText;
  spec: BilingualText;
  swatchStyle: string;
  accentDot: string;
}

export interface CapabilityItem {
  id: Exclude<CategoryId, 'all'>;
  index: string;
  title: BilingualText;
  summary: BilingualText;
  materials: BilingualText[];
  tolerance: BilingualText;
  statNumber: number;
  statSuffix: string;
  statLabel: BilingualText;
  image: string;
  imageAlt: BilingualText;
}

export interface ShowcaseItem {
  id: string;
  code: string;
  category: Exclude<CategoryId, 'all'>;
  title: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  materials: BilingualText[];
  finish: BilingualText;
  application: BilingualText;
  dimensionsNote: BilingualText;
  location: BilingualText;
  year: string;
  image: string;
  aspectClass: string;
  colSpanClass: string;
}

export interface ProcessStep {
  index: string;
  title: BilingualText;
  description: BilingualText;
  deliverable: BilingualText;
}

export const siteConfig = {
  brand: {
    wordmark: 'VIET LAM',
    fullName: {
      vi: 'Cơ Khí – Nội Thất Viết Lâm',
      en: 'Viet Lam Metalwork & Interiors',
    },
    tagline: {
      vi: 'Xưởng gia công cơ khí chính xác & nội thất kiến trúc',
      en: 'Bespoke Precision Metalwork & Architectural Interiors',
    },
    established: 'EST. 2016 · HUẾ, VIETNAM',
    copyright: {
      vi: '© 2026 Cơ Khí – Nội Thất Viết Lâm · Phò Nam A, Xã Quảng Thọ, TP. Huế.',
      en: '© 2026 Viet Lam Metalwork & Interiors · Pho Nam A, Quang Tho, Hue.',
    },
  },

  /**
   * EDITABLE CONTACT DETAILS
   * Update phone, Zalo, social URLs, email, and workshop address below.
   */
  contact: {
    hotlineDisplay: '0986 038 108',
    hotlineHref: 'tel:+84986038108',
    zaloDisplay: 'Zalo · 0986 038 108',
    zaloHref: 'https://zalo.me/0986038108',
    zaloBaseUrl: 'https://zalo.me/0986038108',
    email: 'levietlam123z@gmail.com',
    emailHref: 'mailto:levietlam123z@gmail.com',
    /**
     * Web3Forms Access Key (miễn phí 250 email/tháng, phản hồi <0.5s tại Việt Nam).
     * Lấy key trong 15 giây tại https://web3forms.com/#start bằng Gmail: Nakbosstv@gmail.com
     */
    web3formsAccessKey: '679b8f7e-45cb-4722-8133-729702ed9811',
    formNotificationEmail: 'levietlam123z@gmail.com',
    facebookHandle: 'Lê Viết Lâm · Facebook',
    facebookHref: 'https://www.facebook.com/le.viet.lam.783795?locale=vi_VN',
    tiktokHandle: '@ronn2.5',
    tiktokHref: 'https://www.tiktok.com/@ronn2.5',
    address: {
      vi: 'Phò Nam A, Xã Quảng Thọ, TP. Huế',
      en: 'Pho Nam A, Quang Tho Commune, Hue City, Vietnam',
    },
    workingHours: {
      vi: 'Thứ 2 – Thứ 7 · 07:30 – 18:00',
      en: 'Mon – Sat · 07:30 – 18:00 (ICT)',
    },
  },

  /**
   * WEB / APP DEVELOPER CREDIT (Subtle bottom footer strip)
   */
  developerCredit: {
    badge: {
      vi: 'Thiết kế & lập trình Web / App',
      en: 'Web & App Development',
    },
    prompt: {
      vi: 'Cần làm website / ứng dụng tương tự? Liên hệ:',
      en: 'Need a bespoke web or app? Contact:',
    },
    phoneDisplay: '0358 704 619',
    phoneHref: 'tel:+84358704619',
    zaloHref: 'https://zalo.me/0358704619',
    email: 'Nakbosstv@gmail.com',
    emailHref: 'mailto:Nakbosstv@gmail.com',
  },

  nav: [
    { id: 'hero', label: { vi: 'Trang chủ', en: 'Home' } },
    { id: 'works', label: { vi: 'Sản phẩm', en: 'Works' } },
    { id: 'craft', label: { vi: 'Hạng mục', en: 'Craft' } },
    { id: 'workshop', label: { vi: 'Xưởng', en: 'Workshop' } },
    { id: 'contact', label: { vi: 'Liên hệ', en: 'Contact' } },
  ],

  ui: {
    navCta: { vi: 'Liên hệ ngay', en: "Let's Talk" },
    viewPieceCursor: { vi: 'Xem mẫu', en: 'View Piece' },
    dragOrbitHint: { vi: 'Kéo để xoay mô hình 3D', en: 'Drag to orbit 3D wireframe' },
    madeToMeasureBadge: { vi: 'Gia công theo yêu cầu', en: 'Crafted to Measure' },
    backToTop: { vi: 'Lên đầu trang', en: 'Back to top' },
    menuOpen: { vi: 'Mở điều hướng', en: 'Open menu' },
    menuClose: { vi: 'Đóng điều hướng', en: 'Close menu' },
    closeModal: { vi: 'Đóng chi tiết mẫu', en: 'Close piece details' },
  },

  hero: {
    eyebrow: {
      vi: 'CƠ KHÍ CHÍNH XÁC & NỘI THẤT · HUẾ',
      en: 'PRECISION METALWORK & INTERIORS · HUE',
    },
    headlineLines: {
      vi: ['Kiến tạo thép & gỗ', 'với độ chuẩn xác', 'tĩnh lặng.'],
      en: ['Forging steel & timber', 'with quiet architectural', 'precision.'],
    },
    craftLine: {
      vi: '150+ Công trình cơ khí & nội thất thi công thực tế tại Huế',
      en: '150+ Completed Metalwork & Interior Commissions in Hue',
    },
    primaryCta: { vi: 'Liên hệ làm việc', en: "Let's Talk" },
    secondaryCta: { vi: 'Xem công trình thực tế', en: 'View Real Works' },
    backdropImage: '/images/hero-workshop.jpg',
    glassCard: {
      badge: { vi: 'Gia công theo yêu cầu', en: 'Crafted to Measure' },
      code: 'VL · SPEC 01',
      subtitle: {
        vi: 'Trực tiếp đo đạc, cắt CNC, hàn hoàn thiện và lắp đặt tại công trình — từ cổng sắt, cầu thang thép gỗ đến trọn gói nội thất nhà ở & cửa hàng.',
        en: 'Measured on site, CNC-fabricated, hand-welded, and installed directly — from steel gates and staircases to turnkey residential & shop interiors.',
      },
      specs: [
        {
          label: { vi: 'Độ chuẩn xác', en: 'Tolerance' },
          value: { vi: 'CNC ±0.5mm', en: 'CNC ±0.5mm' },
        },
        {
          label: { vi: 'Hoàn thiện bề mặt', en: 'Surface Finish' },
          value: { vi: 'Sơn chống gỉ & tĩnh điện', en: 'Anti-Rust & Powder Coat' },
        },
        {
          label: { vi: 'Mô hình sản xuất', en: 'Production' },
          value: { vi: 'Trực tiếp tại xưởng Huế', en: 'Direct Hue Workshop' },
        },
      ],
    },
    scrollHint: { vi: 'Cuộn để khám phá', en: 'Scroll to explore' },
  },

  workshop: {
    eyebrow: { vi: 'VỀ XƯỞNG VIẾT LÂM', en: 'ABOUT VIET LAM WORKSHOP' },
    cadLabel: 'CAD · DIRECT FABRICATION · ±0.5MM',
    cadSublabel: {
      vi: 'KẾT CẤU KHUNG THÉP & CẦU THANG KIẾN TRÚC',
      en: 'ARCHITECTURAL STEEL TRUSS & STAIRCASE GEOMETRY',
    },
    editorialLead: {
      vi: 'Tại Xưởng Viết Lâm (Phò Nam A, Xã Quảng Thọ, TP. Huế), cơ khí kết cấu và nội thất được thi công liền mạch bởi cùng một đội ngũ thợ xưởng.',
      en: 'At Viet Lam Workshop in Pho Nam A, Quang Tho, Hue, structural metalwork and bespoke interiors are crafted seamlessly by one dedicated workshop team.',
    },
    editorialBody: {
      vi: 'Từ cổng sắt lam đứng, cổng Inox 304 cắt CNC 3D, lan can sắt mỹ thuật, cầu thang thép gỗ gác lửng, khung nhà tiền chế sàn DURAflex cho đến tủ bếp, tủ áo kịch trần MDF lõi xanh và vách biển hiệu LED cửa hàng — mọi hạng mục đều làm trực tiếp tại xưởng, không qua trung gian, tối ưu độ bền trước khí hậu miền Trung.',
      en: 'From slatted steel gates, 3D CNC 304 stainless entrances, wrought-iron railings, and loft steel-wood staircases to DURAflex rooftop steel extensions, green-core MDF kitchens, floor-to-ceiling wardrobes, and backlit shop signage — every piece is fabricated directly in-house for lasting durability in Central Vietnam.',
    },
    materialsHeading: { vi: 'VẬT LIỆU CHỦ ĐẠO TẠI XƯỞNG', en: 'CORE WORKSHOP MATERIALS' },
    materials: [
      {
        id: 'powder-steel',
        code: 'MAT · 01',
        name: { vi: 'Thép hộp & Sơn tĩnh điện', en: 'Structural Steel & Powder Coat' },
        spec: { vi: 'Thép mạ kẽm / Sơn đen mờ chống gỉ', en: 'Galvanized steel / Matte anti-rust' },
        swatchStyle: 'linear-gradient(135deg, #1b1b1f 0%, #2d2d34 55%, #121215 100%)',
        accentDot: '#E86A28',
      },
      {
        id: 'brushed-inox',
        code: 'MAT · 02',
        name: { vi: 'Inox 304 & Cắt CNC', en: '304 Stainless Steel & CNC' },
        spec: { vi: 'Inox 304 sáng / Vàng gương & CNC 3D', en: '304 satin / Mirror gold & 3D CNC' },
        swatchStyle:
          'repeating-linear-gradient(90deg, #d4d4d8 0px, #e4e4e7 2px, #a1a1aa 4px, #d4d4d8 6px)',
        accentDot: '#A1A1AA',
      },
      {
        id: 'solid-oak',
        code: 'MAT · 03',
        name: { vi: 'Gỗ tự nhiên & MDF lõi xanh', en: 'Timber & Green-Core MDF' },
        spec: { vi: 'Bậc gỗ sồi / Ván chống ẩm cắt CNC', en: 'Oak stair treads / CNC moisture-resistant' },
        swatchStyle: 'linear-gradient(135deg, #9c7956 0%, #7c5c3e 48%, #b3906c 100%)',
        accentDot: '#9C7956',
      },
      {
        id: 'tempered-glass',
        code: 'MAT · 04',
        name: { vi: 'Kính cường lực & Poly lấy sáng', en: 'Tempered Glass & Polycarbonate' },
        spec: { vi: 'Tấm Poly màu trà / Kính ốp bếp màu', en: 'Bronze UV Poly / Colored kitchen glass' },
        swatchStyle:
          'linear-gradient(135deg, rgba(226,232,235,0.95) 0%, rgba(182,199,192,0.72) 50%, rgba(244,246,247,0.98) 100%)',
        accentDot: '#94A3B8',
      },
    ] as MaterialSwatch[],
    cta: { vi: 'Khám phá hạng mục', en: 'Explore Craft' },
  },

  capabilities: {
    eyebrow: { vi: 'HẠNG MỤC GIA CÔNG & THI CÔNG', en: 'CRAFT & FABRICATION DISCIPLINES' },
    title: {
      vi: 'Năm lĩnh vực thi công thực tế tại xưởng.',
      en: 'Five specialized in-house fabrication disciplines.',
    },
    subtitle: {
      vi: 'Di chuột hoặc chọn từng hạng mục để xem hình ảnh công trình thật và quy cách vật liệu của Xưởng Viết Lâm.',
      en: 'Hover or select a discipline to inspect real completed works and material specifications from Viet Lam Workshop.',
    },
    panelMetaLabel: { vi: 'CÔNG TRÌNH THỰC TẾ', en: 'REAL PROJECT PREVIEW' },
    totalProjectsLabel: {
      vi: 'Công trình & sản phẩm đã hoàn thiện',
      en: 'Completed bespoke commissions',
    },
    items: [
      {
        id: 'cnc-gates',
        index: '01',
        title: {
          vi: 'Cổng sắt, Inox CNC, Mái hiên & Lan can',
          en: 'Steel & 304 Inox CNC Gates, Canopies & Railings',
        },
        summary: {
          vi: 'Gia công cổng sắt 4 cánh lam đứng hiện đại, cổng Inox 304 họa tiết CNC 3D, lan can ban công sắt mỹ thuật uốn bụng bầu và mái hiên CNC lấy sáng chống nóng.',
          en: '4-leaf matte black slatted gates, 3D CNC 304 stainless steel entrances, curved neoclassical wrought-iron balconies, and bronze polycarbonate CNC canopies.',
        },
        materials: [
          { vi: 'Thép hộp mạ kẽm & Inox 304', en: 'Galvanized Steel & 304 Inox' },
          { vi: 'Hoa văn CNC & Sắt uốn mỹ thuật', en: 'CNC Motifs & Wrought Iron' },
          { vi: 'Tấm Poly lấy sáng màu trà', en: 'Bronze UV Polycarbonate' },
        ],
        tolerance: {
          vi: 'Chống gỉ chịu mưa gió Huế · Mối hàn mài gọn',
          en: 'Weatherproof Hue finish · Clean ground welds',
        },
        statNumber: 150,
        statSuffix: '+',
        statLabel: {
          vi: 'Công trình thực tế tại Huế & Miền Trung',
          en: 'Completed Works in Hue & Central Vietnam',
        },
        image: '/images/work-cong-sat-4-canh.jpg',
        imageAlt: {
          vi: 'Cổng sắt 4 cánh lam đứng sơn đen tĩnh điện lắp đặt thực tế tại Huế',
          en: 'Completed 4-leaf matte black vertical slat steel gate in Hue',
        },
      },
      {
        id: 'staircases',
        index: '02',
        title: {
          vi: 'Cầu thang sắt – gỗ & Gác lửng khung thép',
          en: 'Steel–Timber Staircases & Loft Mezzanines',
        },
        summary: {
          vi: 'Thi công gác lửng khung thép hộp chịu lực kết hợp cầu thang xương cá đơn bậc gỗ sồi, và hệ lan can cầu thang sắt hộp đen mảnh gắn hông bậc hiện đại.',
          en: 'Structural matte-black steel loft decks with central spine oak-tread staircases, plus minimalist side-mounted black steel stair guardrails.',
        },
        materials: [
          { vi: 'Thép hộp xương cá chịu lực', en: 'Structural Spine Steel Box' },
          { vi: 'Bậc gỗ Sồi tự nhiên sáng', en: 'Natural Light Oak Treads' },
          { vi: 'Lan can sắt hộp đen mảnh', en: 'Slim Matte Black Railings' },
        ],
        tolerance: {
          vi: 'Đo đạc thực tế từng bậc · Kết cấu chắc không rung',
          en: 'Site-measured steps · Zero-flex welded bracing',
        },
        statNumber: 42,
        statSuffix: '+',
        statLabel: {
          vi: 'Hệ cầu thang & gác lửng đã bàn giao',
          en: 'Staircases & Steel Lofts Delivered',
        },
        image: '/images/work-gac-lung-cau-thang.jpg',
        imageAlt: {
          vi: 'Gác lửng khung thép đen và cầu thang xương cá bậc gỗ sáng thực tế',
          en: 'Real completed matte black steel loft mezzanine and oak-tread spine staircase',
        },
      },
      {
        id: 'steel-frames',
        index: '03',
        title: {
          vi: 'Khung nhà thép tiền chế & Kết cấu tầng cao',
          en: 'Pre-Engineered Steel Frames & Structural Stairs',
        },
        summary: {
          vi: 'Cơi nới tầng thượng bằng khung thép mạ kẽm & sàn tấm xi măng DURAflex siêu nhẹ chịu lực, và thi công cầu thang kết cấu thép ngoài trời cho công trình nhiều tầng.',
          en: 'Rooftop galvanized steel-frame extensions with DURAflex fiber-cement decking, plus multi-story exterior heavy structural steel staircases.',
        },
        materials: [
          { vi: 'Thép hộp mạ kẽm & Thép hình U/I', en: 'Galvanized Box & Channel Steel' },
          { vi: 'Sàn tấm xi măng DURAflex 2X', en: 'DURAflex 2X Cement Board' },
          { vi: 'Sơn lót chống gỉ công nghiệp', en: 'Industrial Anti-Rust Primer' },
        ],
        tolerance: {
          vi: 'Tổ hợp nhanh gọn · Giảm tải trọng lên móng nhà',
          en: 'Rapid erection · Lightweight structural footprint',
        },
        statNumber: 28,
        statSuffix: '+',
        statLabel: {
          vi: 'Khung nhà thép & cầu thang kết cấu',
          en: 'Steel Frames & Structural Installations',
        },
        image: '/images/work-khung-thep-duraflex.jpg',
        imageAlt: {
          vi: 'Thi công khung nhà thép tiền chế và sàn tấm xi măng DURAflex tầng thượng',
          en: 'Real galvanized rooftop steel frame and DURAflex fiber-cement deck installation',
        },
      },
      {
        id: 'interiors',
        index: '04',
        title: {
          vi: 'Thi công tủ bếp, Vách ốp & Biển hiệu cửa hàng',
          en: 'Kitchen Cabinetry, Wall Panels & Retail Signage',
        },
        summary: {
          vi: 'Hoàn thiện trọn gói hệ tủ bếp chữ L MDF chống ẩm mặt đá đen, kính cường lực ốp bếp, vách trưng bày vân gỗ và chữ nổi logo Inox vàng gương hắt sáng LED cho cửa hàng.',
          en: 'Turnkey L-shaped moisture-resistant kitchens with granite tops and glass backsplashes, plus feature walls and backlit mirror-gold 304 inox retail signs.',
        },
        materials: [
          { vi: 'MDF chống ẩm lõi xanh cắt CNC', en: 'CNC Green-Core Moisture MDF' },
          { vi: 'Đá đen kim sa & Kính cường lực', en: 'Black Granite & Tempered Glass' },
          { vi: 'Chữ nổi Inox vàng gương LED', en: 'Backlit Mirror-Gold Inox Signage' },
        ],
        tolerance: {
          vi: 'Cắt dán cạnh CNC sắc nét · Lắp đặt gọn sạch',
          en: 'Crisp CNC edge-banding · Clean turnkey fit-out',
        },
        statNumber: 36,
        statSuffix: '+',
        statLabel: {
          vi: 'Gian bếp & mặt bằng cửa hàng đã thi công',
          en: 'Kitchens & Retail Spaces Completed',
        },
        image: '/images/work-tu-bep-chu-l.jpg',
        imageAlt: {
          vi: 'Hệ tủ bếp chữ L cánh xám ghi mặt đá đen và kính ốp bếp màu xanh ngọc',
          en: 'Completed L-shaped slate grey kitchen with black granite and mint glass backsplash',
        },
      },
      {
        id: 'furniture',
        index: '05',
        title: {
          vi: 'Giường bục, Tủ áo kịch trần & Nội thất đặt đóng',
          en: 'Platform Beds, Full-Height Wardrobes & Bespoke Units',
        },
        summary: {
          vi: 'Đóng đo thực tế phòng ngủ giường bục gỗ tối giản liền tab treo, hệ tủ quần áo kịch trần cánh phẳng phối chỉ gỗ và đồ rời gia công cắt CNC chuẩn xác theo mặt bằng.',
          en: 'Made-to-measure minimalist wood platform beds with floating nightstands, floor-to-ceiling wardrobes with oak accent reveals, and custom CNC-cut carpentry.',
        },
        materials: [
          { vi: 'Gỗ công nghiệp lõi xanh chống ẩm', en: 'Moisture-Resistant Green MDF' },
          { vi: 'Phụ kiện ray trượt âm & Bản lề giảm chấn', en: 'Soft-Close Hinges & Hidden Slides' },
          { vi: 'Tay nắm kim loại sơn đen mờ', en: 'Matte Black Metal Hardware' },
        ],
        tolerance: {
          vi: 'Đo khít từng góc tường · Tối ưu 100% diện tích',
          en: 'Wall-to-wall templating · 100% space optimization',
        },
        statNumber: 65,
        statSuffix: '+',
        statLabel: {
          vi: 'Phòng ngủ, tủ áo & đồ nội thất đóng riêng',
          en: 'Custom Bedrooms, Wardrobes & Furniture Sets',
        },
        image: '/images/work-giuong-buc-toi-gian.jpg',
        imageAlt: {
          vi: 'Phòng ngủ giường bục gỗ vân sồi liền vách đầu giường và tab treo tối giản',
          en: 'Completed minimalist oak platform bed with integrated headboard and floating nightstands',
        },
      },
    ] as CapabilityItem[],
  },

  showcase: {
    eyebrow: { vi: 'CÔNG TRÌNH & SẢN PHẨM THỰC TẾ', en: 'REAL COMPLETED WORKS & LOOKBOOK' },
    title: {
      vi: 'Hình ảnh thực tế do Xưởng Viết Lâm thi công.',
      en: 'Authentic works built directly by Viet Lam Workshop.',
    },
    subtitle: {
      vi: 'Tuyển chọn 12 công trình tiêu biểu từ cơ khí cổng – lan can – cầu thang – khung thép đến hoàn thiện nội thất tại Huế. Nhấn vào từng ảnh để xem chi tiết vật liệu và nhận tư vấn.',
      en: '12 curated real-world commissions spanning gates, railings, staircases, structural steel frames, and interior fit-outs in Hue. Select any work to inspect materials and inquire.',
    },
    pureShowcaseNote: {
      vi: '100% ảnh thi công thật tại xưởng & công trình · Đo đạc gia công riêng theo yêu cầu',
      en: '100% genuine workshop & on-site photography · Custom-fabricated to order',
    },
    filters: [
      { id: 'all' as CategoryId, label: { vi: 'Tất cả', en: 'All' } },
      { id: 'cnc-gates' as CategoryId, label: { vi: 'Cổng, Mái & Lan can', en: 'Gates & Railings' } },
      { id: 'staircases' as CategoryId, label: { vi: 'Cầu thang & Gác lửng', en: 'Stairs & Lofts' } },
      { id: 'steel-frames' as CategoryId, label: { vi: 'Khung thép kết cấu', en: 'Steel Structures' } },
      { id: 'interiors' as CategoryId, label: { vi: 'Tủ bếp & Cửa hàng', en: 'Kitchens & Retail' } },
      { id: 'furniture' as CategoryId, label: { vi: 'Giường & Tủ thiết kế', en: 'Beds & Wardrobes' } },
    ],
    modal: {
      materialsLabel: { vi: 'Vật liệu cấu thành', en: 'Core Materials' },
      finishLabel: { vi: 'Bề mặt hoàn thiện', en: 'Surface Finish' },
      applicationLabel: { vi: 'Không gian ứng dụng', en: 'Spatial Application' },
      dimensionsLabel: { vi: 'Quy cách thi công', en: 'Fabrication Approach' },
      bespokeNote: {
        vi: 'Sản phẩm được đo đạc & chế tác riêng theo kích thước thực tế của công trình.',
        en: 'Individually measured and fabricated to match your exact architectural site.',
      },
      zaloCta: { vi: 'Nhắn Zalo tư vấn mẫu này', en: 'Chat on Zalo' },
      inquireCta: { vi: 'Liên hệ làm mẫu tương tự', en: 'Inquire About This Piece' },
    },
    items: [
      {
        id: 'vl-01-cong-sat-4-canh',
        code: 'VL-01',
        category: 'cnc-gates',
        title: {
          vi: 'Cổng Sắt 4 Cánh Lam Đứng Nhà Phố Hiện Đại',
          en: '4-Leaf Matte Black Vertical-Slat Townhouse Gate',
        },
        subtitle: {
          vi: 'Hệ cổng sắt hộp 4 cánh mở gập gọn gàng, thanh lam đứng đồng đều sơn đen mờ',
          en: 'Four-leaf folding hollow-steel entrance gate with rhythmic vertical louvers',
        },
        description: {
          vi: 'Bộ cổng 4 cánh thi công hoàn thiện cho nhà phố 2 tầng tối giản. Khung bao thép hộp dày kết hợp hệ nan đứng khoảng cách cân đối giúp mặt tiền vừa kín đáo an toàn vừa thông thoáng ánh sáng, bản lề cối chắc chắn và chốt cố định đáy cánh.',
          en: 'A completed four-leaf gate crafted for a modern two-story townhouse. Heavy perimeter box framing supports evenly spaced vertical steel slats for airy visibility and reliable security, complete with heavy pivot hinges and drop-bolts.',
        },
        materials: [
          { vi: 'Thép hộp mạ kẽm dày chịu lực', en: 'Heavy-Gauge Galvanized Steel' },
          { vi: 'Nan đứng sắt hộp cắt thẳng đều', en: 'Precision Vertical Box Louvers' },
          { vi: 'Bản lề cối & chốt âm đáy cánh', en: 'Heavy Pivot Hinges & Drop-Bolts' },
        ],
        finish: {
          vi: 'Sơn chống gỉ + phủ đen mờ ngoài trời bền màu',
          en: 'Anti-rust primer + weatherproof exterior matte black topcoat',
        },
        application: {
          vi: 'Nhà phố hiện đại, biệt thự vườn, mặt tiền sân rộng',
          en: 'Contemporary townhouses, garden villas, residential driveways',
        },
        dimensionsNote: {
          vi: 'Đo chuẩn khẩu độ trụ cổng, tùy chỉnh số cánh (2 hoặc 4 cánh) & mật độ nan',
          en: 'Templated to exact pillar span; configurable 2-leaf or 4-leaf spacing',
        },
        location: { vi: 'Thuận Hóa, TP. Huế', en: 'Thuan Hoa, Hue' },
        year: '2025',
        image: '/images/work-cong-sat-4-canh.jpg',
        aspectClass: 'aspect-[3/4]',
        colSpanClass: 'md:col-span-6 lg:col-span-4',
      },
      {
        id: 'vl-02-gac-lung-cau-thang',
        code: 'VL-02',
        category: 'staircases',
        title: {
          vi: 'Gác Lửng Khung Thép & Cầu Thang Xương Cá Bậc Gỗ',
          en: 'Matte Black Steel Mezzanine Loft & Spine Staircase',
        },
        subtitle: {
          vi: 'Sàn gác lửng thép hộp đen tích hợp cầu thang xương cá đơn bậc gỗ sồi sáng',
          en: 'Elevated steel-frame loft deck paired with a central-spine oak-tread stair',
        },
        description: {
          vi: 'Giải pháp nhân đôi không gian sống cho phòng ngủ và căn hộ trần cao: hệ khung sàn gác lửng bằng thép hộp hàn chắc gọn kết hợp lan can thanh ngang tối giản và cầu thang xương cá đơn ở giữa nâng đỡ các bậc gỗ sồi sáng ấm áp.',
          en: 'A clean space-doubling loft system for high-ceiling rooms: welded structural black steel framing and minimalist twin-rail guard bars connect seamlessly to a central steel-spine staircase with warm light-oak treads.',
        },
        materials: [
          { vi: 'Khung gác & xương cá thép hộp chịu lực', en: 'Structural Box-Steel Loft & Spine' },
          { vi: 'Bậc thang gỗ Sồi sáng bo cạnh', en: 'Finished Light-Oak Stair Treads' },
          { vi: 'Lan can & tay vịn sắt hộp đen mờ', en: 'Matte Black Steel Guardrails' },
        ],
        finish: {
          vi: 'Khung thép sơn đen mờ mịn · Bậc gỗ phủ PU giữ vân sáng tự nhiên',
          en: 'Fine matte black steel finish · Clear satin PU sealed timber treads',
        },
        application: {
          vi: 'Phòng ngủ gia đình, căn hộ studio, homestay & phòng cho thuê cao cấp',
          en: 'Family bedrooms, studio lofts, boutique homestays',
        },
        dimensionsNote: {
          vi: 'Tính toán chiều cao thông thủy trên–dưới & độ dốc bậc bước êm chân theo thực tế phòng',
          en: 'Custom headroom split & ergonomic step rise engineered to exact room dimensions',
        },
        location: { vi: 'An Đông, TP. Huế', en: 'An Dong, Hue' },
        year: '2025',
        image: '/images/work-gac-lung-cau-thang.jpg',
        aspectClass: 'aspect-[3/4]',
        colSpanClass: 'md:col-span-6 lg:col-span-4',
      },
      {
        id: 'vl-03-lan-can-my-thuat',
        code: 'VL-03',
        category: 'cnc-gates',
        title: {
          vi: 'Lan Can Ban Công Sắt Mỹ Thuật 2 Tầng Tân Cổ Điển',
          en: 'Two-Tier Neoclassical Wrought-Iron Balcony Railings',
        },
        subtitle: {
          vi: 'Thanh sắt đặc uốn bụng bầu đồng bộ ban công thẳng & ban công bán nguyệt',
          en: 'Curved belly-scroll wrought-iron balustrades for straight & semicircular balconies',
        },
        description: {
          vi: 'Thi công đồng bộ hệ lan can mặt tiền 2 tầng cho nhà phố tân cổ điển: từng thanh sắt đặc uốn cong bụng bầu mềm mại, bo cong chuẩn xác theo bán kính ban công vòm tầng trên và cụm hoa văn uốn đầu hồi tạo điểm nhấn sang trọng trên nền sơn trắng.',
          en: 'Coordinated two-story facade railings for a neoclassical residence: solid curved belly-scroll iron balusters custom-bent to match the semicircular upper balcony and straight lower deck, finished in rich gloss black against crisp white columns.',
        },
        materials: [
          { vi: 'Sắt đặc uốn bụng bầu mỹ thuật', en: 'Solid Forged Belly-Scroll Iron' },
          { vi: 'Tay vịn uốn cong theo bán kính thực', en: 'Radius-Rolled Curved Handrail' },
          { vi: 'Cụm hoa văn uốn xoắn đầu hồi', en: 'Hand-Scrolled Side Finial Motifs' },
        ],
        finish: {
          vi: 'Sơn lót chống gỉ 2 thành phần + phủ đen bóng bảo vệ ngoài trời',
          en: '2K anti-corrosive primer + high-gloss weatherproof black finish',
        },
        application: {
          vi: 'Nhà phố tân cổ điển, biệt thự mái vòm, ban công mặt tiền nhiều tầng',
          en: 'Neoclassical townhouses, arched villas, multi-story facades',
        },
        dimensionsNote: {
          vi: 'Lấy dưỡng trực tiếp độ cong ban công tại công trình để lắp khít tuyệt đối',
          en: 'Direct on-site radius templating for flush balcony mounting',
        },
        location: { vi: 'Xuân Phú, TP. Huế', en: 'Xuan Phu, Hue' },
        year: '2025',
        image: '/images/work-lan-can-my-thuat.jpg',
        aspectClass: 'aspect-[3/4]',
        colSpanClass: 'md:col-span-6 lg:col-span-4',
      },
      {
        id: 'vl-04-lan-can-cau-thang-den',
        code: 'VL-04',
        category: 'staircases',
        title: {
          vi: 'Lan Can Cầu Thang Sắt Hộp Đen Gắn Hông Bậc Gỗ',
          en: 'Side-Mounted Matte Black Steel Staircase Railing',
        },
        subtitle: {
          vi: 'Hệ con tiện sắt hộp đen mảnh tạo bậc giật cấp hiện đại, mở rộng lối đi cầu thang',
          en: 'Stepped side-mounted slim black steel balusters maximizing stair tread width',
        },
        description: {
          vi: 'Thiết kế lan can sắt hộp đen tối giản bắt hông má cầu thang bằng khung vuông giật cấp thay vì khoan trên mặt bậc, giúp giữ nguyên bề mặt gỗ liền lạc, mở rộng lối đi và tạo nhịp điệu thẳng sắc gọn dọc vế thang.',
          en: 'Minimalist matte-black hollow steel balusters side-mounted via stepped square brackets along the stair flank — preserving clean timber treads, maximizing usable step width, and delivering crisp vertical geometry.',
        },
        materials: [
          { vi: 'Sắt hộp mảnh 20×20mm sơn đen mờ', en: '20×20mm Slim Matte Black Steel' },
          { vi: 'Tay vịn thép hộp dẹt liền mạch', en: 'Continuous Flat-Profile Steel Rail' },
          { vi: 'Pat liên kết hông giấu vít thẩm mỹ', en: 'Concealed Side-Mount Brackets' },
        ],
        finish: {
          vi: 'Mài phẳng mối hàn góc 45° · Sơn đen lì chống trầy xước',
          en: 'Flush ground 45° miter welds · Scratch-resistant matte black finish',
        },
        application: {
          vi: 'Nhà phố hiện đại, cầu thang bê tông ốp gỗ, nhà cải tạo không gian gọn',
          en: 'Modern urban townhouses, timber-clad concrete stairs, compact renovations',
        },
        dimensionsNote: {
          vi: 'Tùy chỉnh khoảng cách nan an toàn cho trẻ nhỏ & chiều cao tay vịn tiêu chuẩn',
          en: 'Child-safe baluster spacing & ergonomic handrail height tailored to site',
        },
        location: { vi: 'An Cựu, TP. Huế', en: 'An Cuu, Hue' },
        year: '2025',
        image: '/images/work-lan-can-cau-thang-den.jpg',
        aspectClass: 'aspect-[4/3]',
        colSpanClass: 'md:col-span-6 lg:col-span-7',
      },
      {
        id: 'vl-05-mai-hien-cnc',
        code: 'VL-05',
        category: 'cnc-gates',
        title: {
          vi: 'Mái Hiên Khung Thép Hoa Văn CNC & Tấm Lấy Sáng Màu Trà',
          en: 'CNC Medallion Steel Canopy & Bronze Polycarbonate Roof',
        },
        subtitle: {
          vi: 'Khung thép cắt hoa văn đồng tiền cổ, tay chống chéo gọn gàng & mái Poly màu trà',
          en: 'Cantilevered steel frame with laser-cut coin medallions & UV bronze roofing',
        },
        description: {
          vi: 'Hệ mái hiên che nắng mưa mặt tiền được gia công khung thép sơn nâu đồng kết hợp các họa tiết CNC đồng tiền cổ tinh tế nằm dưới lớp tấm lấy sáng Polycarbonate màu trà dịu mắt. Thiết kế treo thanh chống chéo giúp phần hiên phía dưới hoàn toàn không vướng cột.',
          en: 'A column-free cantilevered facade canopy fabricated in dark bronze-finished steel with laser-cut traditional coin medallions framed beneath glare-reducing bronze polycarbonate roofing, supported by clean diagonal tension struts.',
        },
        materials: [
          { vi: 'Khung thép hộp sơn nâu đồng chịu lực', en: 'Bronze-Coated Structural Steel Box' },
          { vi: 'Họa tiết đồng tiền cổ cắt Laser CNC', en: 'CNC Laser-Cut Medallion Accents' },
          { vi: 'Tấm lợp lấy sáng Polycarbonate màu trà', en: 'UV-Filtering Bronze Polycarbonate' },
        ],
        finish: {
          vi: 'Sơn chống gỉ ngoài trời màu nâu đồng · Nẹp chống dột kín nước',
          en: 'Exterior bronze weatherproof coat · Sealed watertight roof trim',
        },
        application: {
          vi: 'Mái hiên nhà phố, mái che cửa chính, ban công & sân trước chống nắng mưa',
          en: 'Townhouse entry canopies, front door rain shields, sunny balconies',
        },
        dimensionsNote: {
          vi: 'Tùy chọn hoa văn CNC, độ vươn mái & màu tấm lấy sáng (trà, xám khói, trong)',
          en: 'Customizable CNC motif, cantilever depth & polycarbonate tint',
        },
        location: { vi: 'Phú Hội, TP. Huế', en: 'Phu Hoi, Hue' },
        year: '2025',
        image: '/images/work-mai-hien-cnc.jpg',
        aspectClass: 'aspect-[4/5]',
        colSpanClass: 'md:col-span-6 lg:col-span-5',
      },
      {
        id: 'vl-06-khung-thep-duraflex',
        code: 'VL-06',
        category: 'steel-frames',
        title: {
          vi: 'Khung Nhà Thép Tiền Chế & Sàn Tấm Xi Măng DURAflex',
          en: 'Galvanized Steel Rooftop Frame & DURAflex Cement Deck',
        },
        subtitle: {
          vi: 'Cơi nới tầng thượng bằng hệ khung kèo thép mạ kẽm & sàn tấm DURAflex 2X chịu lực',
          en: 'Lightweight galvanized box-steel rooftop expansion with DURAflex 2X flooring',
        },
        description: {
          vi: 'Giải pháp nâng tầng, mở rộng không gian sinh hoạt hiệu quả mà không gây nặng móng nhà hiện hữu. Toàn bộ cột, dầm sàn và hệ kèo mái được hàn tổ hợp từ thép hộp mạ kẽm chuẩn độ dày, lót sàn bằng tấm xi măng sợi DURAflex 2X chống ẩm, chống mối mọt và chịu lực cao.',
          en: 'An efficient upper-floor expansion solution engineered to minimize dead load on existing foundations. Galvanized steel columns, joists, and roof purlins are welded cleanly on site and decked with moisture-resistant heavy-duty DURAflex 2X cement boards.',
        },
        materials: [
          { vi: 'Hệ cột kèo thép hộp mạ kẽm dày', en: 'Heavy Galvanized Box Steel Frame' },
          { vi: 'Tấm sàn xi măng DURAflex 2X chịu lực', en: 'DURAflex 2X Structural Cement Deck' },
          { vi: 'Xà gồ mái & giằng chống bão miền Trung', en: 'Wind-Braced Roof Purlin System' },
        ],
        finish: {
          vi: 'Xử lý sơn kẽm mối hàn chống rỉ sét · Xử lý khe nối sàn phẳng chắc',
          en: 'Cold-galvanized weld sealing · Flush-anchored structural panel joints',
        },
        application: {
          vi: 'Cơi nới tầng thượng nhà phố, nhà tiền chế dân dụng, kho xưởng & sân phơi có mái',
          en: 'Rooftop extensions, residential steel-frame builds, covered utility decks',
        },
        dimensionsNote: {
          vi: 'Khảo sát kết cấu móng hiện trạng & lên phương án khẩu độ dầm tối ưu chi phí',
          en: 'On-site structural assessment & optimized beam spacing layout',
        },
        location: { vi: 'Vỹ Dạ, TP. Huế', en: 'Vy Da, Hue' },
        year: '2025',
        image: '/images/work-khung-thep-duraflex.jpg',
        aspectClass: 'aspect-[3/4]',
        colSpanClass: 'md:col-span-6 lg:col-span-4',
      },
      {
        id: 'vl-07-tu-bep-chu-l',
        code: 'VL-07',
        category: 'interiors',
        title: {
          vi: 'Hệ Tủ Bếp Chữ L Cánh Xám Ghi, Mặt Đá Đen & Kính Ốp',
          en: 'L-Shaped Slate Grey Kitchen, Black Granite & Glass Backsplash',
        },
        subtitle: {
          vi: 'Tủ bếp dưới cánh phẳng hiện đại, mặt đá đen kim sa, chậu Inox 304 & kính xanh ngọc',
          en: 'Handleless matte slate-grey cabinetry with black granite, 304 sink & mint glass',
        },
        description: {
          vi: 'Thi công hoàn thiện gian bếp chữ L gọn gàng, tối ưu công năng nấu nướng cho gia đình trẻ: hệ tủ bếp dưới bằng ván MDF lõi xanh chống ẩm cánh xám ghi vát cạnh hiện đại, mặt đá đen kim sa dễ lau chùi, kính cường lực ốp tường màu xanh ngọc tươi sáng và đợt kệ gỗ mở trang trí.',
          en: 'A crisp L-shaped residential kitchen maximizing everyday ergonomics: handleless moisture-resistant green-core MDF cabinets in matte slate grey paired with black granite countertops, a recessed 304 stainless sink, mint-green tempered glass backsplash, and floating timber shelves.',
        },
        materials: [
          { vi: 'Ván MDF lõi xanh chống ẩm cắt CNC', en: 'CNC Green-Core Moisture MDF' },
          { vi: 'Mặt đá đen kim sa & Chậu Inox 304', en: 'Black Granite Top & 304 Inox Sink' },
          { vi: 'Kính cường lực ốp bếp màu xanh ngọc', en: 'Mint-Green Tempered Glass Wall' },
        ],
        finish: {
          vi: 'Cánh tủ phủ Melamine xám ghi mờ chống bám vân tay · Dán cạnh kín chống ẩm',
          en: 'Anti-fingerprint matte slate melamine · Moisture-sealed edge banding',
        },
        application: {
          vi: 'Gian bếp nhà phố, căn hộ chung cư, nhà cải tạo theo phong cách hiện đại',
          en: 'Townhouse kitchens, apartments, modern home renovations',
        },
        dimensionsNote: {
          vi: 'Đo cao độ mặt bếp theo vóc dáng gia chủ & bố trí khít chậu rửa, bếp từ, máy hút mùi',
          en: 'Ergonomic counter height custom-cut for exact sink & appliance fit',
        },
        location: { vi: 'An Vân Dương, TP. Huế', en: 'An Van Duong, Hue' },
        year: '2025',
        image: '/images/work-tu-bep-chu-l.jpg',
        aspectClass: 'aspect-[3/4]',
        colSpanClass: 'md:col-span-6 lg:col-span-4',
      },
      {
        id: 'vl-08-giuong-buc-toi-gian',
        code: 'VL-08',
        category: 'furniture',
        title: {
          vi: 'Giường Bục Gỗ Sồi & Tab Đầu Giường Treo Tối Giản',
          en: 'Minimalist Oak Platform Bed & Floating Nightstands',
        },
        subtitle: {
          vi: 'Hệ giường phản liền khối ấm áp, vách đầu giường ốp gạch thẻ xanh rêu & tab treo có ngăn kéo',
          en: 'Low architectural wood-grain platform bed with green-tile headboard & floating drawers',
        },
        description: {
          vi: 'Không gian phòng ngủ mang tinh thần tĩnh lặng kiểu Nhật – đương đại: hệ giường bục phẳng vân gỗ sồi liền mạch với vách đầu giường, điểm xuyết hàng gạch thẻ men xanh rêu tinh tế và hai tab đầu giường treo tích hợp ngăn kéo ray trượt âm gọn gàng, sạch thoáng gầm.',
          en: 'A serene contemporary-minimalist bedroom centerpiece: a low-profile oak-grain platform bed seamlessly joined to a full-width headboard accented with deep forest-green glazed tiles and twin floating drawer nightstands.',
        },
        materials: [
          { vi: 'MDF lõi xanh chống ẩm phủ vân Sồi', en: 'Oak-Grain Green-Core Moisture MDF' },
          { vi: 'Tab treo tích hợp ray trượt bi âm', en: 'Floating Nightstands w/ Hidden Slides' },
          { vi: 'Chỉ ốp gạch thẻ xanh rêu đầu giường', en: 'Forest-Green Glazed Tile Headboard Trim' },
        ],
        finish: {
          vi: 'Bề mặt vân gỗ sồi mờ ấm tự nhiên · Ghép góc vát sắc nét liền mạch với sàn xương cá',
          en: 'Warm matte oak grain finish · Crisp mitered corners harmonizing with herringbone flooring',
        },
        application: {
          vi: 'Phòng ngủ master, phòng ngủ tối giản kiểu Nhật, homestay & căn hộ nghỉ dưỡng',
          en: 'Master bedrooms, Japandi minimalist suites, boutique homestays',
        },
        dimensionsNote: {
          vi: 'Gia công theo kích thước nệm (1.6m / 1.8m / 2.0m) & tùy chọn thêm ngăn kéo gầm giường',
          en: 'Built to exact mattress size (1.6m–2.0m) with optional under-bed storage drawers',
        },
        location: { vi: 'Thuận Hóa, TP. Huế', en: 'Thuan Hoa, Hue' },
        year: '2025',
        image: '/images/work-giuong-buc-toi-gian.jpg',
        aspectClass: 'aspect-[3/4]',
        colSpanClass: 'md:col-span-6 lg:col-span-4',
      },
      {
        id: 'vl-09-cau-thang-thep-4-tang',
        code: 'VL-09',
        category: 'steel-frames',
        title: {
          vi: 'Cầu Thang Kết Cấu Thép Ngoài Trời 4 Tầng',
          en: 'Four-Story Exterior Structural Steel Staircase',
        },
        subtitle: {
          vi: 'Hệ cốn thép hình bản lớn sơn chống gỉ đỏ công nghiệp, chiếu nghỉ & lan can an toàn liên tầng',
          en: 'Multi-story heavy steel channel stringers with red anti-rust coat & vertical guardrails',
        },
        description: {
          vi: 'Hạng mục cơ khí kết cấu quy mô lớn cho tòa nhà 4 tầng: toàn bộ cốn thang thép hình U/I bản rộng, bản bậc chịu lực và chiếu nghỉ vươn liên tầng được gia công chính xác tại xưởng và cẩu lắp liên kết chắc chắn vào dầm bê tông, phủ lớp sơn chống gỉ đỏ bảo vệ toàn diện ngoài trời.',
          en: 'Heavy structural steel fabrication spanning four stories: wide channel steel stringers, cantilevered landings, and welded step pans anchored directly into concrete floor slabs with continuous vertical iron railings and industrial red oxide anti-corrosion coating.',
        },
        materials: [
          { vi: 'Cốn thép hình U/I bản lớn chịu tải cao', en: 'Heavy Structural U/I Channel Stringers' },
          { vi: 'Mặt bậc & chiếu nghỉ thép tấm gân chống trượt', en: 'Anti-Slip Steel Plate Treads & Landings' },
          { vi: 'Hệ lan can sắt đặc liên tục 4 tầng', en: 'Continuous 4-Story Solid Steel Guardrails' },
        ],
        finish: {
          vi: 'Sơn lót chống gỉ đỏ 2 lớp dày + tùy chọn sơn màu hoàn thiện theo mặt tiền',
          en: 'Heavy 2-coat red oxide anti-rust primer + optional facade finish coat',
        },
        application: {
          vi: 'Cầu thang thoát hiểm, cầu thang ngoài trời nhà 3–5 tầng, căn hộ dịch vụ & khách sạn',
          en: 'Exterior access stairs, 3–5 story commercial builds, serviced apartments',
        },
        dimensionsNote: {
          vi: 'Khảo sát cao độ từng tầng bằng máy laser & tính toán bản mã neo bê tông an toàn',
          en: 'Laser-leveled floor-to-floor elevations & engineered concrete anchor plates',
        },
        location: { vi: 'Thủy Xuân, TP. Huế', en: 'Thuy Xuan, Hue' },
        year: '2025',
        image: '/images/work-cau-thang-thep-4-tang.jpg',
        aspectClass: 'aspect-[4/5]',
        colSpanClass: 'md:col-span-6 lg:col-span-5',
      },
      {
        id: 'vl-10-cong-inox-cnc-3d',
        code: 'VL-10',
        category: 'cnc-gates',
        title: {
          vi: 'Gia Công Cổng Inox 304 Họa Tiết CNC Hình Thoi 3D',
          en: 'In-House 304 Stainless Steel Gate with 3D CNC Panels',
        },
        subtitle: {
          vi: 'Cổng 2 cánh Inox 304 không gỉ kết hợp tâm hình thoi nổi bật & tấm cắt CNC lập phương 3D',
          en: 'Double-leaf rustproof 304 inox gate with diamond focal frame & laser-cut 3D cube plates',
        },
        description: {
          vi: 'Chế tác trực tiếp tại Xưởng Viết Lâm từ Inox 304 chuẩn chống ăn mòn tuyệt đối dưới thời tiết mưa nhiều miền Trung. Bộ cổng kết hợp hệ khung nan ngang dày dặn cùng cụm họa tiết hình thoi trung tâm và tấm Inox cắt CNC hoa văn lập phương 3D sắc sảo, hàn TIG đánh bóng kỹ từng mối ghép.',
          en: 'Fabricated in-house from genuine corrosion-proof 304 stainless steel built for Central Vietnam rainfall. Heavy horizontal bars frame a dramatic central diamond geometry inlaid with laser-cut 3D isometric cube plates, TIG-welded and hand-polished across every seam.',
        },
        materials: [
          { vi: 'Inox 304 hộp dày chuẩn không gỉ sét', en: 'Heavy-Wall 304 Stainless Steel Tubing' },
          { vi: 'Tấm Inox 304 cắt Laser CNC họa tiết 3D', en: 'Laser-Cut 3D Geometric 304 Inox Plate' },
          { vi: 'Mối hàn TIG kín & đánh bóng thủ công', en: 'TIG-Welded & Hand-Polished Seams' },
        ],
        finish: {
          vi: 'Inox 304 sáng bóng tự nhiên bền màu trọn đời, không bong tróc sơn',
          en: 'Permanent satin-polished 304 stainless sheen — never peels or rusts',
        },
        application: {
          vi: 'Nhà phố, nhà vườn khu vực ẩm mưa nhiều hoặc gần biển tại Huế',
          en: 'Townhouses, garden homes, humid or coastal residences across Hue',
        },
        dimensionsNote: {
          vi: 'Tùy biến hoa văn cắt CNC theo sở thích gia chủ & nhận gia công cổng 2 hoặc 4 cánh',
          en: 'Bespoke CNC inlay patterns available in 2-leaf or 4-leaf configurations',
        },
        location: { vi: 'Xưởng Phò Nam A, Quảng Thọ', en: 'Pho Nam A Workshop, Hue' },
        year: '2025',
        image: '/images/work-cong-inox-cnc-3d.jpg',
        aspectClass: 'aspect-[4/3]',
        colSpanClass: 'md:col-span-6 lg:col-span-7',
      },
      {
        id: 'vl-11-tu-ao-kich-tran',
        code: 'VL-11',
        category: 'furniture',
        title: {
          vi: 'Hệ Tủ Áo Kịch Trần MDF Lõi Xanh Phối Chỉ Gỗ',
          en: 'Floor-to-Ceiling Matte White Wardrobe with Oak Reveals',
        },
        subtitle: {
          vi: 'Tủ quần áo 4 cánh phẳng kịch trần màu trắng tinh gọn, nẹp chỉ gỗ ấm & hộc kéo lớn',
          en: '4-door full-height minimalist white wardrobe with warm wood trim & wide drawers',
        },
        description: {
          vi: 'Hệ tủ quần áo đóng đo sát trần tận dụng tối đa khoang chứa đồ mùa đông ở tầng trên và 4 hộc kéo rộng rãi phía dưới. Đường chỉ ngang vân gỗ sồi chạy xuyên suốt mặt cánh trắng kết hợp bộ tay nắm thanh dài sơn đen mờ tạo tổng thể hiện đại, thanh thoát cho phòng ngủ.',
          en: 'A custom floor-to-ceiling wardrobe maximizing overhead seasonal storage alongside four full-width lower drawers. Horizontal warm oak accent reveals punctuate crisp matte-white flush doors fitted with slender matte-black vertical pulls.',
        },
        materials: [
          { vi: 'Ván MDF chống ẩm lõi xanh cắt CNC chuẩn', en: 'Precision CNC Green-Core MDF' },
          { vi: 'Tay nắm kim loại thanh dài sơn đen mờ', en: 'Matte Black Linear Metal Pulls' },
          { vi: 'Bản lề hơi giảm chấn & Ray bi 3 tầng', en: 'Soft-Close Hinges & 3-Stage Drawer Slides' },
        ],
        finish: {
          vi: 'Bề mặt trắng mờ sáng sạch phối chỉ vân gỗ ấm đồng điệu với sàn gỗ',
          en: 'Clean matte white finish accented with warm oak horizontal shadow lines',
        },
        application: {
          vi: 'Phòng ngủ nhà phố, căn hộ chung cư, phòng thay đồ gia đình',
          en: 'Residential bedrooms, apartments, walk-in closets',
        },
        dimensionsNote: {
          vi: 'Chia ngăn treo áo dài, ngăn gấp & hộc kéo riêng theo nhu cầu sử dụng từng thành viên',
          en: 'Internal hanging rods, shelves & drawer compartments tailored to each owner',
        },
        location: { vi: 'Phú Xuân, TP. Huế', en: 'Phu Xuan, Hue' },
        year: '2025',
        image: '/images/work-tu-ao-kich-tran.jpg',
        aspectClass: 'aspect-[4/5]',
        colSpanClass: 'md:col-span-6 lg:col-span-6',
      },
      {
        id: 'vl-12-vach-logo-showroom',
        code: 'VL-12',
        category: 'interiors',
        title: {
          vi: 'Vách Trưng Bày & Biển Hiệu Chữ Nổi Inox Vàng LED',
          en: 'Retail Feature Wall & Backlit Mirror-Gold Inox Signage',
        },
        subtitle: {
          vi: 'Ốp vách vân gỗ phối tấm trắng trung tâm & bộ logo chữ nổi Inox vàng gương hắt sáng ấm',
          en: 'Wood-and-white shop backdrop crowned with halo-lit 304 mirror-gold inox lettering',
        },
        description: {
          vi: 'Thi công hoàn thiện vách nhận diện thương hiệu cho cửa hàng Cảnh Hạc tại TP. Huế: mảng tường ốp tấm vân gỗ ấm hai bên ôm trọn cột trắng trung tâm, làm nền tôn bật bộ logo và chữ nổi gia công từ Inox vàng gương cắt laser sắc nét kết hợp đèn LED hắt chân ánh sáng vàng sang trọng.',
          en: 'Turnkey commercial branding backdrop built for Canh Hac shop in Hue: warm wood-grain vertical side paneling frames a crisp matte white monolith, elevating custom laser-cut mirror-gold 304 stainless steel 3D signage with warm halo LED backlighting.',
        },
        materials: [
          { vi: 'Chữ nổi & Logo Inox 304 vàng gương cắt CNC', en: 'CNC-Cut 304 Mirror-Gold Inox Letters' },
          { vi: 'Hệ đèn LED hắt chân ánh sáng vàng ấm', en: 'Warm Halo LED Backlighting System' },
          { vi: 'Vách ốp tấm nhựa vân gỗ & tấm trắng phẳng', en: 'Wood-Grain & Matte White Wall Cladding' },
        ],
        finish: {
          vi: 'Bề mặt Inox vàng gương phản chiếu sắc nét · Dây nguồn & bộ chuyển đổi giấu âm vách',
          en: 'Razor-sharp reflective mirror gold finish · Fully concealed power wiring',
        },
        application: {
          vi: 'Cửa hàng công nghệ, showroom trưng bày, spa, văn phòng giao dịch & quầy lễ tân',
          en: 'Tech retail shops, showrooms, spas, offices & reception backdrops',
        },
        dimensionsNote: {
          vi: 'Nhận thiết kế file cắt logo & thi công trọn gói vách ốp, quầy kệ đồng bộ thương hiệu',
          en: 'Full logo vector prep, wall cladding & coordinated display counters in-house',
        },
        location: { vi: 'TP. Huế', en: 'Hue City' },
        year: '2025',
        image: '/images/work-vach-logo-showroom.jpg',
        aspectClass: 'aspect-[4/5]',
        colSpanClass: 'md:col-span-6 lg:col-span-6',
      },
    ] as ShowcaseItem[],
  },

  process: {
    eyebrow: { vi: 'QUY TRÌNH LÀM VIỆC', en: 'WORKSHOP PROCESS' },
    title: {
      vi: 'Rõ ràng từ bản vẽ đầu tiên đến ngày bàn giao.',
      en: 'Clarity from first sketch to final installation.',
    },
    subtitle: {
      vi: 'Bốn bước khép kín trực tiếp cùng đội ngũ kỹ thuật tại Xưởng Viết Lâm.',
      en: 'Four disciplined stages managed directly by our fabrication specialists.',
    },
    steps: [
      {
        index: '01',
        title: {
          vi: 'Trao đổi ý tưởng & Khảo sát thực tế',
          en: 'Consultation & On-Site Survey',
        },
        description: {
          vi: 'Lắng nghe nhu cầu thẩm mỹ, công năng sử dụng và trực tiếp đo đạc hiện trạng công trình bằng thiết bị laser chính xác.',
          en: 'We listen to your architectural vision, functional priorities, and perform precision laser measurements directly on site.',
        },
        deliverable: {
          vi: 'Hồ sơ hiện trạng & Định hướng phong cách',
          en: 'Site Survey & Aesthetic Brief',
        },
      },
      {
        index: '02',
        title: {
          vi: 'Lên phương án vật liệu & Bản vẽ kỹ thuật',
          en: 'Material Selection & CAD Blueprinting',
        },
        description: {
          vi: 'Đề xuất độ dày thép, mẫu gỗ, sắc độ sơn tĩnh điện và xuất bản vẽ kỹ thuật chi tiết từng mối liên kết để bạn duyệt trước khi sản xuất.',
          en: 'We curate steel gauges, timber samples, and matte powder tones, delivering detailed CAD fabrication drawings for approval.',
        },
        deliverable: {
          vi: 'Bản vẽ CAD 2D/3D & Mẫu vật liệu thực tế',
          en: '2D/3D CAD Shop Drawings & Swatches',
        },
      },
      {
        index: '03',
        title: {
          vi: 'Gia công trực tiếp tại xưởng Viết Lâm',
          en: 'Direct In-House Fabrication',
        },
        description: {
          vi: 'Cắt Laser CNC, chấn gấp, hàn TIG/MIG mài phẳng và sơn hoàn thiện khép kín tại xưởng Phò Nam A, Quảng Thọ. Cập nhật hình ảnh tiến độ minh bạch.',
          en: 'CNC cutting, forming, TIG/MIG welding, seamless grinding, and finishing in-house at our Pho Nam A, Quang Tho workshop — with photo progress updates.',
        },
        deliverable: {
          vi: 'Kiểm định dung sai ±0.5mm trước xuất xưởng',
          en: '±0.5mm QC Sign-Off Before Dispatch',
        },
      },
      {
        index: '04',
        title: {
          vi: 'Lắp đặt hoàn thiện & Đồng hành bảo hành',
          en: 'Precision Installation & Ongoing Warranty',
        },
        description: {
          vi: 'Đội thợ xưởng trực tiếp vận chuyển, căn chỉnh lắp đặt sạch sẽ, nghiệm thu chi tiết và đồng hành bảo trì dài lâu.',
          en: 'Our own workshop craftsmen transport, level, and install every component cleanly, backed by dedicated structural care.',
        },
        deliverable: {
          vi: 'Nghiệm thu hoàn thiện & Bảo hành trực tiếp',
          en: 'Final Handover & Workshop Warranty',
        },
      },
    ] as ProcessStep[],
  },

  contactSection: {
    eyebrow: { vi: 'LIÊN HỆ TRỰC TIẾP XƯỞNG VIẾT LÂM', en: 'DIRECT WORKSHOP CONSULTATION' },
    headlineLines: {
      vi: ['Bạn đã chọn được mẫu ưng ý?', 'Liên hệ Viết Lâm để bắt đầu.'],
      en: ['Have a custom piece or space', "in mind? Let's talk."],
    },
    subtitle: {
      vi: 'Mọi sản phẩm đều được tư vấn và gia công riêng theo kích thước thực tế. Nhắn trực tiếp qua Zalo, gọi Hotline hoặc để lại thông tin để kỹ thuật viên phản hồi sớm nhất.',
      en: 'Every creation is tailored to your exact architectural dimensions. Reach us directly via Hotline, Zalo, social channels, or leave a brief consultation note below.',
    },
    channelsTitle: { vi: 'KÊNH LIÊN HỆ TRỰC TIẾP', en: 'DIRECT CHANNELS' },
    labels: {
      hotline: { vi: 'Hotline tư vấn', en: 'Direct Hotline' },
      zalo: { vi: 'Nhắn tin Zalo', en: 'Zalo Consultation' },
      facebook: { vi: 'Facebook Xưởng', en: 'Facebook Portfolio' },
      tiktok: { vi: 'Video thực tế TikTok', en: 'Workshop Reels on TikTok' },
      address: { vi: 'Địa chỉ xưởng gia công', en: 'Fabrication Workshop' },
    },
    form: {
      title: { vi: 'Gửi yêu cầu tư vấn gia công', en: 'Start a Consultation' },
      subtitle: {
        vi: 'Không yêu cầu đặt cọc — chỉ cần chia sẻ ý tưởng hoặc mã mẫu bạn quan tâm.',
        en: 'Pure consultation — simply share your space, idea, or selected lookbook reference.',
      },
      nameLabel: { vi: 'Họ và tên', en: 'Your Name' },
      namePlaceholder: { vi: 'VD: Nguyễn Minh Anh', en: 'e.g. Minh Anh Nguyen' },
      phoneLabel: { vi: 'Số điện thoại / Zalo', en: 'Phone / Zalo Number' },
      phonePlaceholder: { vi: 'VD: 0986 xxx xxx', en: 'e.g. +84 986 xxx xxx' },
      selectionLabel: { vi: 'Hạng mục hoặc Mẫu quan tâm', en: 'Selected Category or Piece' },
      selectionPlaceholder: {
        vi: 'Chọn hạng mục gia công...',
        en: 'Select a fabrication discipline...',
      },
      noteLabel: { vi: 'Ghi chú ngắn về công trình / kích thước dự kiến', en: 'Brief Project Note' },
      notePlaceholder: {
        vi: 'VD: Cần tư vấn cầu thang sắt gỗ cho nhà phố 3 tầng tại TP. Huế, dự kiến thi công tháng tới...',
        en: 'e.g. Looking for a steel-oak staircase or custom cabinetry in Hue...',
      },
      submitBtn: { vi: 'Gửi yêu cầu tư vấn', en: 'Request Consultation' },
      submittingBtn: { vi: 'Đang gửi yêu cầu...', en: 'Sending inquiry...' },
      errorMessage: {
        vi: 'Không thể gửi lúc này do lỗi kết nối. Vui lòng thử lại hoặc nhắn trực tiếp qua Zalo / Hotline 0986 038 108.',
        en: 'Could not send right now due to a network error. Please retry or contact us directly via Zalo / Hotline 0986 038 108.',
      },
      privacyNote: {
        vi: 'Đội ngũ Xưởng Viết Lâm sẽ liên hệ trực tiếp trong giờ làm việc (Thứ 2 – Thứ 7).',
        en: 'Our workshop team responds directly during working hours (Mon – Sat).',
      },
      successTitle: {
        vi: 'Đã ghi nhận yêu cầu tư vấn của bạn.',
        en: 'Your consultation inquiry has been received.',
      },
      successBody: {
        vi: 'Cảm ơn bạn đã quan tâm đến Cơ Khí – Nội Thất Viết Lâm. Kỹ thuật viên của xưởng sẽ sớm liên hệ qua số điện thoại / Zalo bạn cung cấp để trao đổi chi tiết.',
        en: 'Thank you for reaching out to Viet Lam Metalwork & Interiors. Our specialist will contact you shortly via your phone or Zalo to discuss specifications.',
      },
      successZaloBtn: { vi: 'Hoặc nhắn ngay qua Zalo', en: 'Or chat immediately on Zalo' },
      resetBtn: { vi: 'Gửi thêm yêu cầu khác', en: 'Send another inquiry' },
      selectedPiecePrefix: { vi: 'Mẫu tham khảo', en: 'Reference Piece' },
      clearSelection: { vi: 'Đổi mẫu', en: 'Change' },
    },
  },
} as const;
