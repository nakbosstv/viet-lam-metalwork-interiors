import type { BilingualText } from './siteConfig';

export type CatalogCategoryId =
  | 'all'
  | 'forged-art'
  | 'doors-gates'
  | 'stairs-frames'
  | 'frames-hardware';

export interface ProductVariant {
  id: string;
  label: BilingualText;
  /** Giá tham khảo VNĐ. Đặt null nếu muốn hiện "Liên hệ báo giá" */
  price: number | null;
  unit: BilingualText;
}

export interface CatalogProduct {
  id: string;
  sku: string;
  category: Exclude<CatalogCategoryId, 'all'>;
  name: BilingualText;
  shortSpec: BilingualText;
  description: BilingualText;
  image: string;
  specs: BilingualText[];
  variants: ProductVariant[];
  leadTime: BilingualText;
  badge?: BilingualText;
}

export interface CatalogCategoryMeta {
  id: CatalogCategoryId;
  code: string;
  label: BilingualText;
  subtitle: BilingualText;
}

export function formatVnd(amount: number): string {
  return `${new Intl.NumberFormat('vi-VN').format(amount)}đ`;
}

/**
 * DANH MỤC PHỤ KIỆN, HOA VĂN SẮT RÈN, CỬA & KẾT CẤU LẮP GHÉP — XƯỞNG VIẾT LÂM (HUẾ)
 *
 * Cách chỉnh sửa giá:
 * - Tìm đúng mã sản phẩm (ví dụ `SR-01`, `CC-01`...) và sửa số ở trường `price` (đơn vị VNĐ).
 * - Muốn hiển thị "Liên hệ báo giá" thay vì giá số, đặt `price: null`.
 */
export const catalogConfig = {
  eyebrow: {
    vi: 'PHỤ KIỆN CƠ KHÍ · HOA VĂN RÈN · CỬA & KẾT CẤU LẮP SẴN',
    en: 'METALWORK PARTS · FORGED IRON · PREFAB DOORS & KITS',
  },
  title: {
    vi: 'Danh mục phụ kiện, đồ rèn & sản phẩm gia công sẵn.',
    en: 'Forged ironwork, prefab doors & workshop hardware catalog.',
  },
  subtitle: {
    vi: 'Chọn trực tiếp mẫu, quy cách và số lượng cần đặt — chốt danh sách gửi thẳng Zalo & Gmail Xưởng Viết Lâm (Phò Nam A, Quảng Thọ, Huế) để nhận báo giá chính xác và giao hàng toàn quốc.',
    en: 'Select variants and quantities directly, then send your itemized order list via Zalo & Gmail to Viet Lam Workshop (Quang Tho, Hue) for exact confirmation and delivery.',
  },
  priceDisclaimer: {
    vi: 'Giá hiển thị là giá tham khảo tại xưởng — gọi Hotline 0986 038 108 hoặc nhắn Zalo để nhận ưu đãi theo số lượng & kích thước thực tế.',
    en: 'Displayed prices are workshop reference rates — call 0986 038 108 or message Zalo for exact site & bulk pricing.',
  },
  contactForPrice: { vi: 'Liên hệ báo giá', en: 'Contact for quote' },
  searchPlaceholder: {
    vi: 'Tìm theo mã (SR-01, CC-01...) hoặc tên phụ kiện, cửa, cầu thang...',
    en: 'Search by SKU (SR-01, CC-01...) or item name...',
  },
  backToShowcase: { vi: '← Xem hồ sơ & công trình', en: '← Back to Showcase' },
  navLabel: { vi: 'Phụ kiện & Cửa', en: 'Parts & Doors' },
  orderBtnLabel: { vi: 'Đơn hàng', en: 'Order' },

  categories: [
    {
      id: 'all',
      code: 'ALL',
      label: { vi: 'Tất cả danh mục', en: 'All Categories' },
      subtitle: {
        vi: 'Toàn bộ phụ kiện rèn, hoa văn CNC, cửa cổng và khung lắp ghép tại xưởng',
        en: 'Full catalog of forged motifs, CNC parts, gates, and prefab frames',
      },
    },
    {
      id: 'forged-art',
      code: 'A',
      label: { vi: 'Hoa văn sắt rèn & CNC', en: 'Forged Iron & CNC Motifs' },
      subtitle: {
        vi: 'Cụm hoa văn uốn chữ S, thanh bụng bầu mỹ thuật, tấm cắt CNC đồng tiền & Inox 3D',
        en: 'Hand-scrolled S-motifs, belly balusters, CNC medallion & 3D 304 inox panels',
      },
    },
    {
      id: 'doors-gates',
      code: 'B',
      label: { vi: 'Cửa, Cổng & Khung bảo vệ', en: 'Prefab Gates & Grilles' },
      subtitle: {
        vi: 'Cổng sắt 4 cánh lam đứng, cổng Inox 304 CNC, khung cửa sổ chống trộm & cổng tấm kín',
        en: '4-leaf slatted steel gates, 304 inox CNC gates, window security grilles',
      },
    },
    {
      id: 'stairs-frames',
      code: 'C',
      label: { vi: 'Cầu thang & Khung lắp ghép', en: 'Prefab Stairs & Lofts' },
      subtitle: {
        vi: 'Bộ cầu thang xương cá gác lửng, lan can sắt hộp gắn hông & khung sàn DURAflex',
        en: 'Modular spine stairs, loft frames, side-mounted railings & DURAflex decks',
      },
    },
    {
      id: 'frames-hardware',
      code: 'D',
      label: { vi: 'Khung kệ, Chân bàn & Phụ kiện', en: 'Frames, Stands & Hardware' },
      subtitle: {
        vi: 'Chân bàn thép chữ X, khung kệ lưới lắp ghép, bản lề cối CNC & tay nắm cổng',
        en: 'X-base steel table legs, modular display frames, CNC pivot hinges & gate pulls',
      },
    },
  ] as CatalogCategoryMeta[],

  products: [
    // ================= A. HOA VĂN SẮT RÈN & SẮT MỸ THUẬT =================
    {
      id: 'sr-01-cum-hoa-van-ren',
      sku: 'SR-01',
      category: 'forged-art',
      name: {
        vi: 'Cụm Hoa Văn Sắt Rèn Uốn Chữ S & Cuộn Thủ Công',
        en: 'Hand-Forged S-Scroll & Spiral Wrought-Iron Panel Set',
      },
      shortSpec: {
        vi: 'Sắt đặc 14×14 / la dẹt uốn cuộn mỹ thuật dùng ghép cửa cổng, lan can & khung cửa sổ',
        en: 'Solid forged scrolls & spirals ready to weld into gates, railings, or window frames',
      },
      description: {
        vi: 'Bộ chi tiết hoa văn sắt rèn uốn thủ công sắc nét ngay tại Xưởng Viết Lâm. Có thể đặt mua rời từng cụm phôi mộc cho anh em thợ cơ khí về tự hàn ghép, hoặc đặt xưởng hàn sẵn nguyên ô khung hoàn thiện sơn chống gỉ.',
        en: 'Precision-bent wrought-iron scroll motifs crafted in-house at Viet Lam Workshop. Available as raw weld-ready clusters for metalworkers or pre-assembled complete frames with anti-rust coating.',
      },
      image: '/images/catalog-hoa-van-ren.jpg',
      badge: { vi: 'Bán chạy cho thợ', en: 'Fabricator Favorite' },
      specs: [
        { vi: 'Thép đặc dẻo uốn nguội & uốn nóng chuẩn khuôn', en: 'Cold & hot forged solid mild steel' },
        { vi: 'Mối cuộn đều tay, độ đối xứng cao', en: 'Uniform symmetrical spiral curvature' },
        { vi: 'Nhận uốn theo bản vẽ kích thước ô cửa riêng', en: 'Custom frame dimensions on request' },
      ],
      leadTime: { vi: 'Có sẵn phôi / 2–4 ngày theo bộ', en: 'Stock blanks / 2–4 days per set' },
      variants: [
        {
          id: 'phoi-moc',
          label: { vi: 'Cụm hoa văn phôi mộc (chưa sơn)', en: 'Raw forged scroll cluster (unpainted)' },
          price: 185000,
          unit: { vi: 'cụm', en: 'cluster' },
        },
        {
          id: 'han-o-khung',
          label: { vi: 'Hàn thành ô khung hoàn thiện (sơn lót)', en: 'Welded framed panel (primed)' },
          price: 1350000,
          unit: { vi: 'm²', en: 'm²' },
        },
      ],
    },
    {
      id: 'sr-02-thanh-bung-bau',
      sku: 'SR-02',
      category: 'forged-art',
      name: {
        vi: 'Thanh Sắt Đặc Uốn Bụng Bầu Lan Can Mỹ Thuật',
        en: 'Forged Belly-Scroll Balcony Baluster Bars',
      },
      shortSpec: {
        vi: 'Thanh sắt đặc 14×14mm uốn bụng bầu tân cổ điển + hoa văn xoắn đầu hồi',
        en: '14×14mm solid iron curved belly balusters for neoclassical balconies',
      },
      description: {
        vi: 'Chuyên dùng cho ban công thẳng và ban công vòm bán nguyệt nhà phố tân cổ điển. Bán lẻ theo thanh uốn sẵn cho thợ lắp đặt hoặc gia công trọn bộ đoạn lan can sơn đen bóng 2 thành phần.',
        en: 'Engineered for straight and arched neoclassical balconies. Order individual pre-bent balusters for DIY/contractor assembly or finished gloss-black welded railing runs.',
      },
      image: '/images/work-lan-can-my-thuat.jpg',
      specs: [
        { vi: 'Sắt đặc 14×14mm chịu lực, uốn cong đồng đều', en: '14×14mm solid iron uniform belly bend' },
        { vi: 'Chiều cao tiêu chuẩn 850–950mm (nhận đặt riêng)', en: 'Standard 850–950mm height (customizable)' },
        { vi: 'Có kèm bộ hoa văn đầu hồi & tay vịn uốn cong', en: 'Matching side scrolls & curved rails available' },
      ],
      leadTime: { vi: '2–5 ngày', en: '2–5 days' },
      variants: [
        {
          id: 'cay-phoi',
          label: { vi: 'Thanh uốn mộc sẵn (chưa sơn)', en: 'Pre-bent raw baluster bar' },
          price: 95000,
          unit: { vi: 'cây', en: 'bar' },
        },
        {
          id: 'lan-can-thang',
          label: { vi: 'Trọn bộ lan can thẳng sơn đen hoàn thiện', en: 'Finished straight railing (gloss black)' },
          price: 1350000,
          unit: { vi: 'mét dài', en: 'linear m' },
        },
        {
          id: 'lan-can-vom',
          label: { vi: 'Trọn bộ lan can uốn cong bán nguyệt', en: 'Curved semicircular balcony set' },
          price: 1750000,
          unit: { vi: 'mét dài', en: 'linear m' },
        },
      ],
    },
    {
      id: 'sr-03-hoa-van-cnc-dong-tien',
      sku: 'SR-03',
      category: 'forged-art',
      name: {
        vi: 'Hoa Văn Cắt CNC Đồng Tiền Cổ & Khung Mái Hiên',
        en: 'CNC Laser-Cut Coin Medallion & Canopy Frame',
      },
      shortSpec: {
        vi: 'Họa tiết đồng tiền cổ cắt laser sắc nét — đặt rời từng tấm hoặc nguyên khung mái lấy sáng',
        en: 'Laser-cut steel coin medallions — order loose accents or complete bronze canopy frames',
      },
      description: {
        vi: 'Phụ kiện trang trí cực sang cho mái hiên kính/Polycarbonate, cổng sắt và vách ngăn. Đường cắt Laser Fiber sắc mịn không ba via, độ dày 3–5mm cứng cáp, có thể mua rời từng vòng hoa văn hoặc đặt trọn khung mái hàn sẵn.',
        en: 'Crisp fiber-laser cut medallion inserts for canopies, gates, and dividers. Burr-free 3–5mm steel plates available individually or pre-welded into bronze-painted canopy frames.',
      },
      image: '/images/catalog-khung-cnc-dong-tien.jpg',
      badge: { vi: 'Cắt CNC chính xác', en: 'Precision CNC' },
      specs: [
        { vi: 'Cắt Laser Fiber dung sai ±0.3mm', en: 'Fiber laser cut ±0.3mm precision' },
        { vi: 'Đường kính tiêu chuẩn Ø300 – Ø400mm', en: 'Standard Ø300–Ø400mm diameters' },
        { vi: 'Nhận cắt họa tiết chữ Thọ, hoa sen, hình học theo yêu cầu', en: 'Custom motifs cut on order' },
      ],
      leadTime: { vi: '1–3 ngày', en: '1–3 days' },
      variants: [
        {
          id: 'tam-3mm',
          label: { vi: 'Hoa văn thép 3mm cắt rời (chưa sơn)', en: '3mm loose steel medallion (raw)' },
          price: 120000,
          unit: { vi: 'tấm', en: 'piece' },
        },
        {
          id: 'tam-5mm',
          label: { vi: 'Hoa văn thép 5mm dày (đã sơn màu đồng)', en: '5mm heavy medallion (bronze coat)' },
          price: 195000,
          unit: { vi: 'tấm', en: 'piece' },
        },
        {
          id: 'tron-bo-mai',
          label: { vi: 'Trọn bộ khung mái CNC + tấm Poly màu trà', en: 'Full CNC canopy + bronze Poly roof' },
          price: 1450000,
          unit: { vi: 'm²', en: 'm²' },
        },
      ],
    },
    {
      id: 'sr-04-tam-inox-cnc-3d',
      sku: 'SR-04',
      category: 'forged-art',
      name: {
        vi: 'Tấm Hoa Văn Inox 304 Cắt CNC Lập Phương 3D',
        en: '3D Geometric CNC-Cut 304 Stainless Steel Panel',
      },
      shortSpec: {
        vi: 'Tấm Inox 304 không gỉ cắt họa tiết lập phương 3D ghép pano cổng & cửa',
        en: 'Corrosion-proof 304 stainless steel 3D isometric laser-cut gate inlay plates',
      },
      description: {
        vi: 'Tấm pano Inox 304 cao cấp chống rỉ sét tuyệt đối dưới thời tiết mưa nhiều miền Trung. Chuyên dùng làm điểm nhấn trung tâm cho cổng 2 cánh, 4 cánh hoặc vách trang trí.',
        en: 'Premium rustproof 304 stainless steel inlay panels engineered for Central Vietnam humidity. Ideal focal panels for double-leaf gates and architectural dividers.',
      },
      image: '/images/work-cong-inox-cnc-3d.jpg',
      specs: [
        { vi: 'Inox 304 chuẩn không hít nam châm', en: 'Certified non-magnetic 304 stainless' },
        { vi: 'Cắt CNC sạch mép, sẵn sàng hàn TIG', en: 'Clean laser edges ready for TIG welding' },
        { vi: 'Tùy chỉnh kích thước theo ô cánh cổng', en: 'Cut to exact gate leaf dimensions' },
      ],
      leadTime: { vi: '2–4 ngày', en: '2–4 days' },
      variants: [
        {
          id: 'inox-12mm',
          label: { vi: 'Tấm Inox 304 dày 1.2mm (cắt theo m²)', en: '1.2mm 304 Inox panel (per m²)' },
          price: 720000,
          unit: { vi: 'm²', en: 'm²' },
        },
        {
          id: 'inox-15mm',
          label: { vi: 'Tấm Inox 304 dày 1.5mm (cắt theo m²)', en: '1.5mm heavy 304 Inox panel (per m²)' },
          price: 940000,
          unit: { vi: 'm²', en: 'm²' },
        },
      ],
    },

    // ================= B. CỬA, CỔNG & KHUNG BẢO VỆ GIA CÔNG SẴN =================
    {
      id: 'cc-01-cong-sat-4-canh',
      sku: 'CC-01',
      category: 'doors-gates',
      name: {
        vi: 'Cổng Sắt 4 Cánh Lam Đứng Hộp Đen Tĩnh Điện',
        en: '4-Leaf Matte Black Vertical-Slat Steel Gate',
      },
      shortSpec: {
        vi: 'Khung bao thép hộp dày, nan đứng đồng đều, bản lề cối & chốt âm đáy cánh',
        en: 'Heavy box-steel frame, rhythmic vertical slats, pivot hinges & floor drop-bolts',
      },
      description: {
        vi: 'Mẫu cổng nhà phố hiện đại được đặt nhiều nhất tại Xưởng Viết Lâm. Gia công chuẩn khẩu độ trụ cổng, hàn kín chống thấm nước vào ruột hộp, sơn lót chống gỉ và phủ đen mờ sắc nét.',
        en: 'Our most commissioned modern townhouse gate. Custom-fabricated to exact pillar clearance, seam-sealed against rainwater intrusion, and finished in durable matte black.',
      },
      image: '/images/work-cong-sat-4-canh.jpg',
      badge: { vi: 'Phổ biến nhất', en: 'Most Popular' },
      specs: [
        { vi: 'Khung thép hộp mạ kẽm 40×80mm dày 1.4–1.8mm', en: '40×80mm galvanized perimeter box frame' },
        { vi: 'Nan đứng hộp 20×40mm đều tăm tắp', en: 'Uniform 20×40mm vertical louver bars' },
        { vi: 'Kèm bản lề cối chịu lực & bát khóa an toàn', en: 'Includes heavy pivot hinges & lock box' },
      ],
      leadTime: { vi: '5–7 ngày hoàn thiện', en: '5–7 days turnaround' },
      variants: [
        {
          id: 'hop-14mm',
          label: { vi: 'Thép hộp 1.4mm — Sơn 2 lớp hoàn thiện', en: '1.4mm steel — 2-coat matte finish' },
          price: 1350000,
          unit: { vi: 'm²', en: 'm²' },
        },
        {
          id: 'hop-18mm',
          label: { vi: 'Thép hộp 1.8mm dày — Sơn tĩnh điện', en: '1.8mm heavy steel — Powder coated' },
          price: 1680000,
          unit: { vi: 'm²', en: 'm²' },
        },
      ],
    },
    {
      id: 'cc-02-cong-inox-304',
      sku: 'CC-02',
      category: 'doors-gates',
      name: {
        vi: 'Cổng Inox 304 Hai Cánh Nan Ngang & CNC Hình Thoi',
        en: '304 Stainless Steel 2-Leaf Horizontal & Diamond CNC Gate',
      },
      shortSpec: {
        vi: 'Inox 304 sáng bóng không rỉ sét, phối tâm hình thoi & tấm CNC 3D',
        en: 'Rustproof polished 304 inox gate with central diamond & 3D CNC plates',
      },
      description: {
        vi: 'Cổng Inox 304 bền đẹp vĩnh viễn không cần sơn lại, đặc biệt phù hợp nhà ở khu vực ẩm ướt, mưa nhiều tại Huế. Hàn TIG kín và đánh bóng kỹ toàn bộ mối hàn.',
        en: 'Maintenance-free 304 stainless steel entrance built to outlast heavy rain without repainting. Fully TIG-welded and hand-polished.',
      },
      image: '/images/work-cong-inox-cnc-3d.jpg',
      specs: [
        { vi: 'Inox 304 hộp dày 1.0–1.2mm chuẩn chất lượng', en: 'Genuine 1.0–1.2mm 304 inox tubing' },
        { vi: 'Cụm hoa văn hình thoi CNC nổi bật ở giữa', en: 'Focal CNC diamond & 3D cube center' },
        { vi: 'Bảo hành mối hàn & chống gỉ dài hạn', en: 'Long-term weld & corrosion warranty' },
      ],
      leadTime: { vi: '6–8 ngày', en: '6–8 days' },
      variants: [
        {
          id: 'inox-10',
          label: { vi: 'Inox 304 dày 1.0mm (hoàn thiện)', en: '1.0mm 304 Stainless (complete)' },
          price: 2450000,
          unit: { vi: 'm²', en: 'm²' },
        },
        {
          id: 'inox-12',
          label: { vi: 'Inox 304 dày 1.2mm cao cấp', en: '1.2mm Heavy 304 Stainless' },
          price: 2950000,
          unit: { vi: 'm²', en: 'm²' },
        },
      ],
    },
    {
      id: 'cc-03-khung-cua-so-inox',
      sku: 'CC-03',
      category: 'doors-gates',
      name: {
        vi: 'Khung Bảo Vệ Cửa Sổ Inox 304 Ống Tròn Đánh Bóng',
        en: 'Polished 304 Stainless Window Security Grille',
      },
      shortSpec: {
        vi: 'Khung chống trộm cửa sổ Inox 304 sáng đẹp, khoan xỏ ống chắc chắn',
        en: 'Through-drilled 304 stainless round-tube security bars for residential windows',
      },
      description: {
        vi: 'Gia công khung bảo vệ cửa sổ bằng Inox 304 thanh hộp đứng xỏ xuyên ống tròn Ø16/Ø19 siêu chắc chắn, không để lộ mối hàn thô, sáng sạch và an toàn tuyệt đối cho gia đình.',
        en: 'Precision through-punched 304 stainless window grilles combining flat box mullions with Ø16/Ø19 solid-feel round bars for clean aesthetics and maximum security.',
      },
      image: '/images/catalog-khung-cua-so-inox.jpg',
      specs: [
        { vi: 'Khoan lỗ xỏ xuyên thanh chịu cạy phá cực tốt', en: 'Through-punched anti-pry bar construction' },
        { vi: 'Inox 304 không gỉ, luôn sáng sạch', en: 'Permanent bright 304 stainless finish' },
        { vi: 'Đo lắp khít lọt lòng khung nhôm kính', en: 'Flush-fit inside aluminum glass window frames' },
      ],
      leadTime: { vi: '2–3 ngày', en: '2–3 days' },
      variants: [
        {
          id: 'ong-16',
          label: { vi: 'Inox 304 ống Ø16 tiêu chuẩn', en: 'Standard Ø16 304 Inox tubes' },
          price: 680000,
          unit: { vi: 'm²', en: 'm²' },
        },
        {
          id: 'ong-19',
          label: { vi: 'Inox 304 ống Ø19 dày chắc', en: 'Heavy Ø19 304 Inox tubes' },
          price: 820000,
          unit: { vi: 'm²', en: 'm²' },
        },
      ],
    },
    {
      id: 'cc-04-cong-nan-kin',
      sku: 'CC-04',
      category: 'doors-gates',
      name: {
        vi: 'Cổng Sắt 2 Cánh Kết Hợp Tấm Kín & Nan Đứng',
        en: '2-Leaf Solid-Plate & Narrow-Slat Steel Gate',
      },
      shortSpec: {
        vi: 'Cổng thép tấm kết hợp nan đứng dày dặn, kín đáo riêng tư — đặt phôi hoặc hoàn thiện',
        en: 'Privacy steel-plate side panels paired with dense central vertical slats',
      },
      description: {
        vi: 'Thiết kế cân bằng giữa sự riêng tư hai bên cánh và khe thoáng nan đứng ở chính giữa. Nhận gia công phôi hàn sẵn gửi tỉnh cho thợ hoặc sơn hoàn thiện lắp trọn gói tại Huế.',
        en: 'Balances perimeter privacy plates with a dense slatted center. Available as weld-ready workshop blanks or fully painted & installed.',
      },
      image: '/images/catalog-cong-nan-kin.jpg',
      specs: [
        { vi: 'Thép tấm 2–3mm kết hợp nan hộp xếp dày', en: '2–3mm steel plate + dense vertical slats' },
        { vi: 'Mối hàn kín chắc chắn, chống xệ cánh', en: 'Anti-sag reinforced perimeter welds' },
        { vi: 'Tùy chọn màu sơn đen mờ, xám ghi hoặc nâu đồng', en: 'Matte black, graphite, or bronze finish' },
      ],
      leadTime: { vi: '4–6 ngày', en: '4–6 days' },
      variants: [
        {
          id: 'phoi-han',
          label: { vi: 'Phôi đã hàn hoàn chỉnh tại xưởng (chưa sơn)', en: 'Welded workshop blank (unpainted)' },
          price: 1050000,
          unit: { vi: 'm²', en: 'm²' },
        },
        {
          id: 'son-lap-dat',
          label: { vi: 'Sơn hoàn thiện & lắp đặt trọn gói', en: 'Painted & turnkey installed' },
          price: 1480000,
          unit: { vi: 'm²', en: 'm²' },
        },
      ],
    },

    // ================= C. CẦU THANG THÉP & KHUNG LẮP GHÉP =================
    {
      id: 'ct-01-cau-thang-xuong-ca',
      sku: 'CT-01',
      category: 'stairs-frames',
      name: {
        vi: 'Bộ Cầu Thang Xương Cá Đơn & Gác Lửng Khung Thép',
        en: 'Central-Spine Steel Staircase & Loft Mezzanine Kit',
      },
      shortSpec: {
        vi: 'Dầm xương cá thép hộp chịu lực, bậc gỗ Sồi sáng & lan can sắt hộp đen tối giản',
        en: 'Heavy central steel spine, light oak treads & minimalist matte black guardrail',
      },
      description: {
        vi: 'Giải pháp lắp ghép cực gọn cho nhà cải tạo, phòng ngủ trần cao và căn hộ studio. Khung thang hàn tổ hợp chính xác tại xưởng, vận chuyển vào tận nhà bắt bu-lông & lắp bậc gỗ sạch sẽ trong 1 ngày.',
        en: 'Clean modular installation for renovations and loft bedrooms. Prefabricated at our workshop for fast 1-day bolt-in installation with minimal dust.',
      },
      image: '/images/work-gac-lung-cau-thang.jpg',
      badge: { vi: 'Lắp nhanh 1 ngày', en: '1-Day Install' },
      specs: [
        { vi: 'Xương cá thép hộp 100×100mm dày 2.5–3mm', en: '100×100mm heavy spine stringer' },
        { vi: 'Bản mã đỡ bậc cắt CNC hàn chắc không rung', en: 'CNC tread brackets for zero flex' },
        { vi: 'Tùy chọn kèm bậc gỗ Sồi / gỗ cao su ghép', en: 'Optional solid oak or timber treads' },
      ],
      leadTime: { vi: '4–7 ngày', en: '4–7 days' },
      variants: [
        {
          id: 'khung-thang',
          label: { vi: 'Bộ khung cầu thang xương cá + tay vịn (chưa gỗ)', en: 'Steel spine frame + rail (no timber)' },
          price: 5800000,
          unit: { vi: 'bộ', en: 'set' },
        },
        {
          id: 'tron-bo-thang-go',
          label: { vi: 'Trọn bộ cầu thang xương cá + bậc gỗ Sồi sáng', en: 'Complete spine stair + oak treads' },
          price: 9500000,
          unit: { vi: 'bộ', en: 'set' },
        },
        {
          id: 'combo-gac-lung',
          label: { vi: 'Trọn bộ Gác lửng thép + Cầu thang (đo thực tế)', en: 'Full Steel Loft + Stair (site quote)' },
          price: null,
          unit: { vi: 'công trình', en: 'project' },
        },
      ],
    },
    {
      id: 'ct-02-lan-can-cau-thang',
      sku: 'CT-02',
      category: 'stairs-frames',
      name: {
        vi: 'Lan Can Cầu Thang Sắt Hộp Đen Gắn Hông Giật Cấp',
        en: 'Side-Mounted Stepped Matte Black Steel Stair Railing',
      },
      shortSpec: {
        vi: 'Sắt hộp 20×20mm bắt hông má thang không khoan mặt gỗ, dáng hiện đại tối giản',
        en: '20×20mm slim side-mounted black balusters preserving clean wood steps',
      },
      description: {
        vi: 'Gia công sẵn từng vế lan can theo độ dốc cầu thang nhà bạn. Bắt hông gọn gàng giúp nới rộng lối đi cầu thang thêm 8–10cm và giữ nguyên độ đẹp của mặt bậc gỗ.',
        en: 'Custom-angled railing sections built to your stair pitch. Side-mounting adds 8–10cm of usable tread width while keeping timber steps untouched.',
      },
      image: '/images/work-lan-can-cau-thang-den.jpg',
      specs: [
        { vi: 'Thép hộp 20×20mm hoặc 25×25mm sơn đen mờ', en: '20×20mm or 25×25mm matte black steel' },
        { vi: 'Khoảng cách nan an toàn cho trẻ nhỏ', en: 'Child-safe vertical bar spacing' },
        { vi: 'Mối hàn mài phẳng góc 45° sắc nét', en: 'Flush-ground 45° mitered corners' },
      ],
      leadTime: { vi: '3–5 ngày', en: '3–5 days' },
      variants: [
        {
          id: 'hop-20',
          label: { vi: 'Sắt hộp 20×20mm sơn đen mờ', en: '20×20mm matte black steel' },
          price: 850000,
          unit: { vi: 'mét dài', en: 'linear m' },
        },
        {
          id: 'hop-25',
          label: { vi: 'Sắt hộp 25×25mm sơn tĩnh điện cao cấp', en: '25×25mm powder-coated steel' },
          price: 1050000,
          unit: { vi: 'mét dài', en: 'linear m' },
        },
      ],
    },
    {
      id: 'ct-03-khung-san-duraflex',
      sku: 'CT-03',
      category: 'stairs-frames',
      name: {
        vi: 'Khung Nhà Thép Mạ Kẽm & Sàn DURAflex Lắp Ghép',
        en: 'Galvanized Steel Frame & DURAflex Structural Deck Kit',
      },
      shortSpec: {
        vi: 'Hệ cột kèo thép mạ kẽm + tấm sàn xi măng chịu lực DURAflex 2X chống ẩm',
        en: 'Galvanized columns, joists & heavy-duty DURAflex 2X fiber-cement deck boards',
      },
      description: {
        vi: 'Giải pháp làm sàn gác, nhà tiền chế, cơi nới tầng thượng siêu nhẹ, thi công nhanh không gây nặng móng nhà cũ. Nhận kèm cầu thang kết cấu thép ngoài trời cho công trình 2–4 tầng.',
        en: 'Lightweight structural steel framing and cement-board decking for rapid rooftop extensions and modular builds. Optional multi-story exterior steel stairs available.',
      },
      image: '/images/work-khung-thep-duraflex.jpg',
      specs: [
        { vi: 'Thép hộp mạ kẽm chuẩn độ dày + sơn kẽm mối hàn', en: 'Heavy galvanized steel + zinc weld coat' },
        { vi: 'Tấm sàn xi măng DURAflex 16–18mm chịu tải cao', en: '16–18mm structural DURAflex cement board' },
        { vi: 'Khảo sát tải trọng miễn phí tại Huế', en: 'Free structural site survey in Hue' },
      ],
      leadTime: { vi: 'Theo diện tích công trình', en: 'Per project area' },
      variants: [
        {
          id: 'san-duraflex',
          label: { vi: 'Trọn gói khung sàn thép + tấm DURAflex', en: 'Steel floor frame + DURAflex deck' },
          price: 1450000,
          unit: { vi: 'm²', en: 'm²' },
        },
        {
          id: 'cau-thang-ngoai-troi',
          label: { vi: 'Cầu thang thép kết cấu ngoài trời nhiều tầng', en: 'Multi-story exterior structural stair' },
          price: null,
          unit: { vi: 'tầng', en: 'story' },
        },
      ],
    },

    // ================= D. KHUNG KỆ, CHÂN BÀN & PHỤ KIỆN LẮP GHÉP =================
    {
      id: 'lk-01-chan-ban-ke-luoi',
      sku: 'LK-01',
      category: 'frames-hardware',
      name: {
        vi: 'Chân Bàn Thép Chữ X & Khung Kệ Lưới Sơn Đen Mờ',
        en: 'Matte Black X-Base Table Frame & Steel Mesh Shelving',
      },
      shortSpec: {
        vi: 'Chân bàn sắt hộp bản lớn dáng chữ X điêu khắc & khung kệ kết hợp lưới thép',
        en: 'Sculptural heavy X-frame dining/office table base & steel-mesh display rack',
      },
      description: {
        vi: 'Gia công sẵn chân bàn ăn, bàn làm việc dáng chữ X cực vững (đế thép tấm dày chống lật) và hệ khung kệ kết hợp lưới thép đột lỗ/lưới hàn sơn đen mờ cho shop, quán cà phê và nhà ở.',
        en: 'Heavy-duty welded X-shaped table pedestals with steel floor plates alongside custom matte-black steel-and-mesh display frames for shops, cafés, and lofts.',
      },
      image: '/images/catalog-chan-ban-ke-sat.jpg',
      badge: { vi: 'Giao toàn quốc', en: 'Nationwide Shipping' },
      specs: [
        { vi: 'Thép hộp 40×80mm / 50×100mm + bản đế thép tấm 6mm', en: '40×80mm steel + 6mm base plate' },
        { vi: 'Khoan sẵn lỗ bắt vít mặt gỗ / mặt đá', en: 'Pre-drilled mounting tabs for wood/stone' },
        { vi: 'Sơn đen mờ mịn chống trầy xước', en: 'Scratch-resistant fine matte black finish' },
      ],
      leadTime: { vi: '2–3 ngày', en: '2–3 days' },
      variants: [
        {
          id: 'chan-ban-x',
          label: { vi: 'Bộ chân bàn thép chữ X (cho mặt 1.4–2.0m)', en: 'X-Base steel table pedestal (1.4–2.0m top)' },
          price: 1250000,
          unit: { vi: 'bộ', en: 'set' },
        },
        {
          id: 'khung-ke-luoi',
          label: { vi: 'Khung kệ lưới thép đen trưng bày', en: 'Matte black steel-mesh display frame' },
          price: 1850000,
          unit: { vi: 'bộ', en: 'unit' },
        },
      ],
    },
    {
      id: 'lk-02-khung-ke-treo',
      sku: 'LK-02',
      category: 'frames-hardware',
      name: {
        vi: 'Khung Kệ Thép Hộp Lắp Ghép Trưng Bày Cửa Hàng',
        en: 'Modular Floor-to-Ceiling Steel Display Shelving Frame',
      },
      shortSpec: {
        vi: 'Khung trụ thép đen sơn mờ chống trần / bắt tường chịu tải cao cho shop & nhà ở',
        en: 'Slender floor-to-ceiling black steel upright racks for retail & home storage',
      },
      description: {
        vi: 'Hệ khung kệ thanh mảnh sơn đen mờ tiết kiệm diện tích, chia tầng linh hoạt để đặt đợt gỗ hoặc kính. Tháo lắp gọn gàng, phù hợp showroom thời trang, quán cà phê và phòng khách.',
        en: 'Ultra-slim matte black structural uprights with evenly spaced horizontal shelf arms ready for oak or glass boards. Clean bolt-in installation for boutiques and studios.',
      },
      image: '/images/catalog-khung-ke-treo.jpg',
      specs: [
        { vi: 'Thép hộp 25×25mm / 30×30mm hàn góc chuẩn vuông', en: '25×25 / 30×30mm square-welded steel' },
        { vi: 'Bát bắt tường & chân tăng chỉnh cân bằng sàn', en: 'Wall anchors & floor leveling feet' },
        { vi: 'Đặt gia công theo số tầng và chiều cao trần', en: 'Custom tier count & ceiling height' },
      ],
      leadTime: { vi: '2–4 ngày', en: '2–4 days' },
      variants: [
        {
          id: 'khung-don',
          label: { vi: 'Khung đơn 5 tầng (cao ~2.2m, chưa đợt gỗ)', en: 'Single 5-tier frame (~2.2m, steel only)' },
          price: 1150000,
          unit: { vi: 'khung', en: 'frame' },
        },
        {
          id: 'khung-doi',
          label: { vi: 'Hệ khung đôi 2 khoang sơn đen hoàn thiện', en: 'Double-bay modular steel rack system' },
          price: 2150000,
          unit: { vi: 'bộ', en: 'set' },
        },
      ],
    },
    {
      id: 'lk-03-khung-thep-phu-kien',
      sku: 'LK-03',
      category: 'frames-hardware',
      name: {
        vi: 'Khung Thép Hộp Tổ Hợp Sẵn, Tay Nắm Cổng & Bản Lề Cối',
        en: 'Pre-Welded Steel Gate Frames, Gate Pulls & CNC Pivot Hinges',
      },
      shortSpec: {
        vi: 'Phụ kiện cửa cổng tiện CNC chịu tải + tổ hợp khung thép hộp sơn đen theo bản vẽ',
        en: 'Heavy-duty CNC pivot hinges, steel gate pull handles & pre-welded frames',
      },
      description: {
        vi: 'Cung cấp trọn bộ phụ kiện cơ khí chắc chắn cho cửa cổng: cặp bản lề cối tiện CNC chạy bi êm chịu tải lớn, bộ tay nắm cổng thép hộp hàn mài phẳng và nhận tổ hợp sẵn khung thép hộp sơn đen.',
        en: 'Workshop-grade gate hardware & pre-assembled frames: smooth bearing CNC pivot hinges, welded matte-black gate pull handles, and custom pre-welded steel box frames.',
      },
      image: '/images/catalog-khung-thep-hop.jpg',
      specs: [
        { vi: 'Bản lề cối thép đặc tiện CNC chạy bi chịu lực 200kg', en: 'CNC-turned bearing pivot hinges (200kg load)' },
        { vi: 'Tay nắm cổng thép hộp / Inox 304 dài 400–600mm', en: '400–600mm steel or 304 inox gate pulls' },
        { vi: 'Nhận cắt hàn tổ hợp khung theo kích thước gửi sẵn', en: 'Custom frame pre-assembly from sketches' },
      ],
      leadTime: { vi: '1–3 ngày', en: '1–3 days' },
      variants: [
        {
          id: 'ban-le-coi',
          label: { vi: 'Cặp bản lề cối tiện CNC chịu tải lớn', en: 'Pair of heavy CNC bearing pivot hinges' },
          price: 180000,
          unit: { vi: 'cặp', en: 'pair' },
        },
        {
          id: 'tay-nam-cong',
          label: { vi: 'Bộ tay nắm cổng thép sơn đen / Inox', en: 'Welded matte steel / Inox gate handle set' },
          price: 220000,
          unit: { vi: 'bộ', en: 'set' },
        },
        {
          id: 'khung-hop-to-hop',
          label: { vi: 'Tổ hợp khung thép hộp sơn đen theo bản vẽ', en: 'Pre-welded matte black steel box frame' },
          price: 980000,
          unit: { vi: 'm²', en: 'm²' },
        },
      ],
    },
  ] as CatalogProduct[],
} as const;
