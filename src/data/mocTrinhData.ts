import { BlogArticle, ProductItem } from '../types';

export const BRAND_INFO = {
  name: 'Mộc Trinh',
  subtitle: 'Xưởng nội thất gỗ tự nhiên may đo cho căn hộ — chuyên giường ngủ và tủ quần áo bền vững theo thời gian.',
  showroomLabel: 'Showroom Mộc Trinh — Hà Nội',
  address: 'Số 2, thôn Hà Lâm 1, xã Thư Lâm, TP. Hà Nội',
  phone: '0399702005',
  contactPerson: 'anh Hữu Hải',
  hours: 'Thứ 2 – Chủ nhật: 09:00 – 20:00',
  hoursShort: 'Mở cửa: Thứ 2 – Chủ nhật (09:00 – 20:00)',
  copyright: '© 2026 Mộc Trinh. Nội thất gỗ tự nhiên cho căn hộ.',
};

export const MEDIA = {
  showroomPhoto:
    'https://lh3.googleusercontent.com/aida/ALJJyrDc4Iy6e4ECMlBocPcjHFTDD0gqKWBzEzx9lBArDIg106jDL-5t2-IeG6g13UtQSZ9UFK275ZZ54e2rl-lg0_BvkD0S7W1UuBwc3Ys6C12EBXSqMVCt9DAsaaJeFI0I78meCZB1g2iYItjtWl2gfAP6KmEvU5PWdE71WacMpryBTjVmoOc-sYtI9QVu2I1rRu1980HmHhlaqAMyIOMmC-dB0aL366ahdByJs2oSfrFk7X4AN55u78Pv_Zs0',
  zaloQrCard:
    'https://lh3.googleusercontent.com/aida/ALJJyrDbjQ-bSB-cLRNohz489CSRRzguIhff0QMBN1CiotLCF_6XdWTL9VTt3F3hSbkW1X33nxW1ubV3MRal8p-sK1ETC-MBbLteyNTYzMnSLqvPQL0xMF3c5x-oz_TZ0KItHZFBMP_UzPZnJo6Ayy5AmJl05IWcxBkuSNxQIXCC__7JlnsnQZin5ELXJEYAUga7HRtlQce9m3XG-3-ze4WKltzeS9lbmezRoIrhd7_bGr-eGfuucaYAtdvRgQc',
  heroBedroom: '/src/assets/images/hero_bedroom_oak_1798291770421.jpg',
  bedOak: '/src/assets/images/product_bed_oak_1798291770727.jpg',
  wardrobeWood: '/src/assets/images/product_wardrobe_wood_1798291771056.jpg',
  nightstandVanity: '/src/assets/images/product_nightstand_vanity_1798291771288.jpg',
  workshopCraft: '/src/assets/images/workshop_craftsmanship_1798291772310.jpg',
  bedWalnut: '/src/assets/images/product_bed_walnut_1798291772862.jpg',
};

export const SERVICES = [
  {
    title: 'Đo đạc tận nơi miễn phí',
    detail: 'Kỹ thuật viên mang mẫu gỗ thực tế đến khảo sát phòng ngủ tại Hà Nội.',
    icon: 'straighten',
  },
  {
    title: 'Phác thảo 3D theo mặt bằng',
    detail: 'Tối ưu khoảng mở cửa tủ, lối đi quanh giường và hệ thống ổ điện âm tường.',
    icon: 'architecture',
  },
  {
    title: 'Giao lắp hoàn thiện 14 ngày',
    detail: 'Gia công trực tiếp tại xưởng Hà Lâm 1 và vận chuyển lắp đặt gọn gàng.',
    icon: 'local_shipping',
  },
  {
    title: 'Bảo hành kết cấu gỗ 5 năm',
    detail: 'Cam kết xử lý cong vênh, nứt mộng và bảo dưỡng bề mặt dầu lau định kỳ.',
    icon: 'verified_user',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'giuong-ha-lam-hoc-keo',
    code: 'MT-G01',
    name: 'Giường ngủ gỗ sồi Hà Lâm có hộc kéo',
    category: 'bed',
    categoryLabel: 'Giường ngủ gỗ',
    shortDesc: 'Bo tròn cạnh mộng âm an toàn cho phòng ngủ căn hộ, tích hợp 2 ngăn kéo ray giảm chấn.',
    description:
      'Thiết kế dành riêng cho phòng ngủ chung cư từ 11–16m². Toàn bộ khung giường sử dụng gỗ sồi tự nhiên tẩm sấy đạt độ ẩm 10–12%, liên kết mộng gỗ chắc chắn không kêu cót két. Hai hộc kéo gầm giường giúp cất gọn chăn mùa đông và ga gối dự phòng.',
    basePrice: 13800000,
    leadTime: '14 ngày',
    warranty: '5 năm',
    image: MEDIA.bedOak,
    imageAlt: 'Giường ngủ gỗ sồi Hà Lâm có hộc kéo dưới gầm',
    woods: [
      { id: 'oak', name: 'Gỗ Sồi trắng Nga', swatch: '#C8A27A', priceMultiplier: 1 },
      { id: 'ash', name: 'Gỗ Tần bì tự nhiên', swatch: '#D6B892', priceMultiplier: 0.94 },
      { id: 'walnut', name: 'Gỗ Óc chó Bắc Mỹ', swatch: '#5A3A29', priceMultiplier: 1.48 },
    ],
    sizes: [
      { label: '1m6 x 2m', dimensions: '168 × 208 × 32 cm', priceDelta: 0 },
      { label: '1m8 x 2m', dimensions: '188 × 208 × 32 cm', priceDelta: 1800000 },
      { label: '2m x 2m2', dimensions: '208 × 228 × 32 cm', priceDelta: 3600000 },
    ],
    features: [
      'Gỗ thịt 100%, thang giường dày 35mm chịu tải 450kg',
      'Ray trượt hộc kéo âm giảm chấn đóng mở êm ái',
      'Sơn dầu lau gốc thực vật giữ nguyên vân gỗ mộc, không mùi hắc',
      'Miễn phí vận chuyển và lắp đặt nội thành Hà Nội',
    ],
  },
  {
    id: 'giuong-thu-lam-oc-cho',
    code: 'MT-G02',
    name: 'Giường ngủ nan thoáng Thư Lâm',
    category: 'bed',
    categoryLabel: 'Giường ngủ gỗ',
    shortDesc: 'Tựa đầu nghiêng nhẹ nâng đỡ lưng khi đọc sách, chân tiện thon tạo cảm giác phòng thoáng rộng.',
    description:
      'Mẫu giường mang tinh thần tối giản ấm áp với hệ nan đầu giường vát nghiêng công thái học 12°. Gầm giường cao 18cm giúp robot hút bụi dễ dàng vệ sinh hàng ngày và giữ không khí phòng ngủ lưu thông khô ráo trong khí hậu nồm ẩm miền Bắc.',
    basePrice: 15900000,
    leadTime: '14 ngày',
    warranty: '5 năm',
    image: MEDIA.bedWalnut,
    imageAlt: 'Giường ngủ nan thoáng Thư Lâm bằng gỗ óc chó',
    woods: [
      { id: 'walnut', name: 'Gỗ Óc chó Bắc Mỹ', swatch: '#5A3A29', priceMultiplier: 1.38 },
      { id: 'oak', name: 'Gỗ Sồi trắng Nga', swatch: '#C8A27A', priceMultiplier: 1 },
      { id: 'ash', name: 'Gỗ Tần bì tự nhiên', swatch: '#D6B892', priceMultiplier: 0.94 },
    ],
    sizes: [
      { label: '1m6 x 2m', dimensions: '166 × 210 × 94 cm', priceDelta: 0 },
      { label: '1m8 x 2m', dimensions: '186 × 210 × 94 cm', priceDelta: 2100000 },
      { label: '2m x 2m2', dimensions: '206 × 230 × 94 cm', priceDelta: 3900000 },
    ],
    features: [
      'Gầm cao 18cm tương thích mọi dòng robot hút bụi',
      'Đầu giường ghép mộng thủ công nghiêng 12° êm lưng',
      'Chân giường giật cấp hạn chế va đập ngón chân',
      'Tặng kèm kiểm tra cân bằng sàn căn hộ khi lắp đặt',
    ],
  },
  {
    id: 'tu-ao-kich-tran-moc-trinh',
    code: 'MT-T01',
    name: 'Tủ quần áo kịch trần may đo cánh phẳng',
    category: 'wardrobe',
    categoryLabel: 'Tủ quần áo may đo',
    shortDesc: 'Đo đóng sát trần theo từng hốc tường căn hộ, tay nắm móc âm liền khối gọn gàng.',
    description:
      'Giải pháp lưu trữ kịch trần giúp tận dụng tối đa chiều cao 2m6–2m8 của chung cư hiện đại và loại bỏ hoàn toàn khe bám bụi nóc tủ. Bên trong chia khoang treo áo dài, ngăn gấp đồ và khay phụ kiện linh hoạt theo thói quen sử dụng của gia đình.',
    basePrice: 22500000,
    leadTime: '16 ngày',
    warranty: '5 năm',
    image: MEDIA.wardrobeWood,
    imageAlt: 'Tủ quần áo kịch trần gỗ sồi cánh phẳng tay nắm âm',
    woods: [
      { id: 'oak', name: 'Gỗ Sồi trắng Nga', swatch: '#C8A27A', priceMultiplier: 1 },
      { id: 'ash', name: 'Gỗ Tần bì tự nhiên', swatch: '#D6B892', priceMultiplier: 0.92 },
      { id: 'walnut', name: 'Gỗ Óc chó Bắc Mỹ', swatch: '#5A3A29', priceMultiplier: 1.45 },
    ],
    sizes: [
      { label: 'Rộng 1m8 × Cao 2m6', dimensions: '180 × 60 × 260 cm', priceDelta: 0 },
      { label: 'Rộng 2m2 × Cao 2m6', dimensions: '220 × 60 × 260 cm', priceDelta: 5200000 },
      { label: 'Rộng 2m6 × Cao 2m7', dimensions: '260 × 60 × 270 cm', priceDelta: 10800000 },
    ],
    features: [
      'Đơn giá tham chiếu trọn gói bao gồm phào nóc & bản lề giảm chấn',
      'Hậu tủ ván ép chống ẩm phủ veneer đồng màu chống mốc tường',
      'Thiết kế khoang chứa vali, chăn bông tiện lợi ở tầng trên cùng',
      'Miễn phí điều chỉnh bố cục kệ trong bản vẽ 3D',
    ],
  },
  {
    id: 'bo-tab-ban-trang-diem',
    code: 'MT-P01',
    name: 'Bộ tab đầu giường & bàn trang điểm tròn',
    category: 'nightstand',
    categoryLabel: 'Tab & bàn trang điểm',
    shortDesc: 'Đồng bộ vân gỗ với giường ngủ căn hộ, kèm gương khung gỗ tròn và đôn ngồi bọc vải lanh.',
    description:
      'Bộ đôi nhỏ gọn hoàn thiện góc phòng ngủ ấm cúng. Bàn trang điểm rộng 85cm vừa vặn cho cả những khe tường hẹp cạnh cửa sổ, hai ngăn kéo phân ô để mỹ phẩm và trang sức gọn gàng. Tab đầu giường có khoang mở phía dưới đặt sách và đèn ngủ.',
    basePrice: 8900000,
    leadTime: '10 ngày',
    warranty: '5 năm',
    image: MEDIA.nightstandVanity,
    imageAlt: 'Bộ tab đầu giường và bàn trang điểm gỗ tự nhiên kèm gương tròn',
    woods: [
      { id: 'oak', name: 'Gỗ Sồi trắng Nga', swatch: '#C8A27A', priceMultiplier: 1 },
      { id: 'ash', name: 'Gỗ Tần bì tự nhiên', swatch: '#D6B892', priceMultiplier: 0.93 },
      { id: 'walnut', name: 'Gỗ Óc chó Bắc Mỹ', swatch: '#5A3A29', priceMultiplier: 1.4 },
    ],
    sizes: [
      { label: 'Bộ tiêu chuẩn (1 tab + bàn + gương + đôn)', dimensions: 'Tab 45cm · Bàn 85cm', priceDelta: 0 },
      { label: 'Bộ đầy đủ (2 tab + bàn + gương + đôn)', dimensions: '2 Tab 45cm · Bàn 85cm', priceDelta: 2900000 },
      { label: 'Riêng bàn trang điểm + gương + đôn', dimensions: '85 × 42 × 75 cm', priceDelta: -2600000 },
    ],
    features: [
      'Gương tráng bạc chống ố khung gỗ uốn liền mạch',
      'Đôn ngồi bọc vải linen thoáng khí màu kem tự nhiên',
      'Phủ 3 lớp dầu lau chống thấm nước nhẹ và dễ lau chùi',
      'Có thể đặt rời từng món theo diện tích thực tế',
    ],
  },
  {
    id: 'giuong-can-ho-toi-gian',
    code: 'MT-G03',
    name: 'Giường bệt nhật kèm tab treo',
    category: 'bed',
    categoryLabel: 'Giường ngủ gỗ',
    shortDesc: 'Phù hợp phòng ngủ đón nắng có ban công, thiết kế bệ thấp mở rộng tầm nhìn căn hộ.',
    description:
      'Lấy cảm hứng từ sự tĩnh tại của gỗ mộc và ánh sáng tự nhiên. Bệ giường hạ thấp kết hợp hai tab treo gắn liền vách giúp mặt sàn luôn thông thoáng, tạo cảm giác thư giãn nhẹ nhàng ngay khi bước vào phòng.',
    basePrice: 14600000,
    leadTime: '14 ngày',
    warranty: '5 năm',
    image: MEDIA.heroBedroom,
    imageAlt: 'Phòng ngủ căn hộ với giường gỗ sồi bệ thấp và tab treo đồng bộ',
    woods: [
      { id: 'oak', name: 'Gỗ Sồi trắng Nga', swatch: '#C8A27A', priceMultiplier: 1 },
      { id: 'ash', name: 'Gỗ Tần bì tự nhiên', swatch: '#D6B892', priceMultiplier: 0.94 },
      { id: 'walnut', name: 'Gỗ Óc chó Bắc Mỹ', swatch: '#5A3A29', priceMultiplier: 1.46 },
    ],
    sizes: [
      { label: '1m6 x 2m', dimensions: '176 × 214 × 28 cm', priceDelta: 0 },
      { label: '1m8 x 2m', dimensions: '196 × 214 × 28 cm', priceDelta: 1900000 },
    ],
    features: [
      'Kèm 2 tab đầu giường treo tường chịu lực 20kg',
      'Cạnh giường vát phẳng an toàn cho gia đình có trẻ nhỏ',
      'Sấy chuẩn độ ẩm xuất khẩu hạn chế co ngót theo mùa',
      'Hỗ trợ khoét lỗ luồn dây đèn ngủ gọn gàng',
    ],
  },
  {
    id: 'tu-ao-ket-hop-hoc-trang-tri',
    code: 'MT-T02',
    name: 'Hệ tủ quần áo 4 cánh kèm khoang phụ kiện',
    category: 'wardrobe',
    categoryLabel: 'Tủ quần áo may đo',
    shortDesc: 'Phân chia riêng khu treo sơ mi, áo khoác dài và ngăn kéo tất, đồng hồ chuẩn ngăn nắp.',
    description:
      'Được thiết kế chuyên biệt cho phòng ngủ master diện tích từ 14m². Cánh tủ kín chống bụi tối đa, kết hợp tay nắm phay âm liền thân không vướng víu lối đi hẹp bên hông giường.',
    basePrice: 26800000,
    leadTime: '18 ngày',
    warranty: '5 năm',
    image: MEDIA.workshopCraft,
    imageAlt: 'Gia công hoàn thiện tủ gỗ tự nhiên tại xưởng Mộc Trinh',
    woods: [
      { id: 'oak', name: 'Gỗ Sồi trắng Nga', swatch: '#C8A27A', priceMultiplier: 1 },
      { id: 'walnut', name: 'Gỗ Óc chó Bắc Mỹ', swatch: '#5A3A29', priceMultiplier: 1.45 },
      { id: 'ash', name: 'Gỗ Tần bì tự nhiên', swatch: '#D6B892', priceMultiplier: 0.92 },
    ],
    sizes: [
      { label: 'Rộng 2m4 × Cao 2m6', dimensions: '240 × 60 × 260 cm', priceDelta: 0 },
      { label: 'Rộng 2m8 × Cao 2m7', dimensions: '280 × 60 × 270 cm', priceDelta: 6500000 },
    ],
    features: [
      'Cánh mở bản lề hơi nhập khẩu đóng êm không tiếng động',
      'Đợt kệ gỗ thịt dày 20mm không võng sau nhiều năm sử dụng',
      'Linh hoạt thay đổi vị trí thanh treo inox mờ hoặc gỗ tròn',
      'Khảo sát và chốt kích thước từng ổ điện trước khi đóng',
    ],
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'chon-go-tu-nhien-cho-chung-cu',
    category: 'Chọn gỗ',
    title: 'Nên chọn gỗ sồi trắng, tần bì hay óc chó cho phòng ngủ căn hộ?',
    excerpt:
      'So sánh màu sắc vân gỗ, độ ổn định trong khí hậu nồm ẩm miền Bắc và ngân sách đầu tư thực tế cho từng diện tích phòng.',
    readTime: '5 phút đọc',
    date: '14 tháng 11, 2026',
    author: 'Hữu Hải — Mộc Trinh',
    image: MEDIA.bedOak,
    imageAlt: 'So sánh giường gỗ sồi trắng tự nhiên trong phòng ngủ căn hộ',
    content: [
      'Với phần lớn căn hộ chung cư tại Hà Nội có diện tích phòng ngủ từ 11 đến 16m², việc chọn loại gỗ quyết định hơn 60% cảm giác rộng thoáng và độ bền sau 5–10 năm sử dụng.',
      'Gỗ Sồi trắng Nga là lựa chọn cân bằng nhất: tông vàng sáng ấm, vân thẳng thanh lịch dễ phối với tường trắng kem và rèm vải linen. Độ cứng tốt, khả năng bám vít và giữ mộng cao giúp giường ngủ ít bị xộc xệch.',
      'Gỗ Tần bì (Ash) có giá thành dễ tiếp cận hơn khoảng 6–8%, vân gỗ lớn rõ nét rất hợp với phong cách mộc mạc hiện đại. Nếu được tẩm sấy chuẩn độ ẩm 10–12% và lau dầu kỹ, tần bì vẫn rất bền trong môi trường điều hòa căn hộ.',
      'Trong khi đó, gỗ Óc chó Bắc Mỹ nổi bật với sắc nâu trầm sang trọng và chiều sâu vân cuộn tự nhiên. Loại gỗ này đặc biệt phù hợp phòng ngủ master nhiều ánh sáng cửa kính lớn, mang lại cảm giác tĩnh tại như phòng nghỉ khách sạn.',
    ],
    keyTakeaways: [
      'Phòng dưới 12m² nên ưu tiên gỗ Sồi trắng hoặc Tần bì sáng màu.',
      'Luôn yêu cầu xác nhận độ ẩm gỗ sấy đạt 10–12% trước khi sản xuất.',
      'Dầu lau thực vật giúp giữ mùi gỗ dịu nhẹ và dễ dặm vá vết xước nhỏ.',
    ],
  },
  {
    id: 'kich-thuoc-tu-ao-kich-tran',
    category: 'Bố trí căn hộ',
    title: 'Bí quyết đo và chia khoang tủ quần áo kịch trần không lãng phí góc chết',
    excerpt:
      'Khoảng cách tối thiểu giữa cạnh giường và cửa tủ mở, chiều cao thanh treo lý tưởng và cách tận dụng hốc cột bê tông.',
    readTime: '4 phút đọc',
    date: '02 tháng 11, 2026',
    author: 'Kỹ thuật Mộc Trinh',
    image: MEDIA.wardrobeWood,
    imageAlt: 'Cách chia khoang tủ quần áo kịch trần gỗ tự nhiên',
    content: [
      'Nhiều gia đình đóng tủ theo mẫu có sẵn thường gặp hai bất tiện lớn: nóc tủ hở tích bụi và cánh mở va vào tab đầu giường hoặc công tắc đèn.',
      'Khoảng hở lý tưởng từ mặt cánh tủ mở tới thành giường là từ 60 đến 70cm. Nếu phòng ngủ quá hẹp dưới 2m8 chiều ngang, cánh tủ chia bản nhỏ 40cm hoặc cánh lùa ray âm là phương án tối ưu hơn hẳn.',
      'Về bố cục bên trong, hãy ưu tiên tỷ lệ 60% khoang treo (treo áo sơ mi cao 95–105cm, áo khoác dài/váy cao 135–145cm) và 40% khoang gấp cùng ngăn kéo phụ kiện. Khoang kịch trần trên cùng nên sâu tối đa 58–60cm để cất vừa vali cabin và túi chăn bông.',
    ],
    keyTakeaways: [
      'Duy trì lối đi tối thiểu 60cm giữa mặt tủ cánh mở và cạnh giường.',
      'Chừa phào nóc 3–5cm giúp xử lý trần thạch cao không phẳng tuyệt đối.',
      'Nên định vị sẵn ổ điện để không bị che khuất sau lưng tủ.',
    ],
  },
  {
    id: 'cham-soc-noi-that-go-mua-nom',
    category: 'Bảo quản',
    title: 'Cách giữ giường tủ gỗ tự nhiên bền đẹp qua mùa nồm ẩm Hà Nội',
    excerpt:
      'Những thói quen đơn giản hàng ngày giúp hạn chế ẩm mốc mặt hậu tủ, giữ bề mặt gỗ mịn mượt và không cong vênh.',
    readTime: '4 phút đọc',
    date: '19 tháng 10, 2026',
    author: 'Xưởng Hà Lâm 1',
    image: MEDIA.workshopCraft,
    imageAlt: 'Nghệ nhân kiểm tra bề mặt gỗ tự nhiên tại xưởng Mộc Trinh',
    content: [
      'Khí hậu Hà Nội có sự chênh lệch độ ẩm lớn giữa mùa đông hanh khô và tháng 2–3 nồm ẩm. Ngay từ khâu đóng mộc, Mộc Trinh luôn chừa khe thở kỹ thuật cho ván lồng và sử dụng hậu tủ chống ẩm.',
      'Trong những ngày nồm cao điểm, bạn nên đóng kín cửa sổ và bật chế độ hút ẩm (Dry) trên điều hòa khoảng 2–3 tiếng mỗi ngày thay vì mở cửa đón gió. Việc giữ kê tủ cách tường ẩm khoảng 1cm cũng giúp không khí đối lưu tốt hơn.',
      'Khi lau dọn hàng tuần, chỉ nên dùng khăn cotton mềm ẩm vắt kiệt nước, tránh hóa chất tẩy rửa mạnh chứa cồn. Định kỳ 12–18 tháng, một lớp dầu sáp thực vật mỏng sẽ giúp vân gỗ tươi mới như lúc mới giao.',
    ],
    keyTakeaways: [
      'Không đặt đồ gỗ trực tiếp sát tường có dấu hiệu thấm ẩm ngoài ban công.',
      'Dùng khăn mềm vắt ráo khi vệ sinh hàng ngày, lau khô ngay khi dính nước.',
      'Khách hàng Mộc Trinh được hỗ trợ bảo dưỡng dầu lau trong suốt 5 năm bảo hành.',
    ],
  },
];

export const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Khảo sát & đo đạc tận nơi',
    desc: 'Mang mẫu gỗ Sồi, Tần bì, Óc chó thực tế tới căn hộ, đo laser tường – trần và ghi nhận vị trí ổ điện, dầm bê tông.',
  },
  {
    num: '02',
    title: 'Phác thảo 3D & chốt báo giá',
    desc: 'Lên bố cục công năng giường tủ phù hợp thói quen sinh hoạt, minh bạch đơn giá theo từng m² và loại gỗ lựa chọn.',
  },
  {
    num: '03',
    title: 'Gia công trực tiếp tại xưởng',
    desc: 'Thợ mộc lành nghề tại thôn Hà Lâm 1 đóng mộng thủ công, chà nhám mịn và hoàn thiện 3 lớp dầu lau không mùi.',
  },
  {
    num: '04',
    title: 'Lắp đặt & bảo hành 5 năm',
    desc: 'Bọc lót cẩn thận, vận chuyển lên căn hộ, lắp ráp gọn sạch trong ngày và đồng hành bảo dưỡng kết cấu 5 năm.',
  },
];

export function formatVND(amount: number): string {
  return `${Math.round(amount).toLocaleString('vi-VN')} ₫`;
}
