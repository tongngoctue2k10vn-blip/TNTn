import heroTrangAnImg from '../assets/images/hero_trang_an_ninh_binh_1796175267149.jpg';
import placeTrangAnImg from '../assets/images/place_trang_an_real_1796175517854.jpg';
import placeTamCocImg from '../assets/images/place_tam_coc_real_1796175515554.jpg';
import placeHangMuaImg from '../assets/images/place_hang_mua_real_1796175518034.jpg';
import placeHoaLuImg from '../assets/images/place_hoa_lu_real_1796175517655.jpg';
import placeCucPhuongImg from '../assets/images/place_cuc_phuong_real_1796175520489.jpg';
import foodComChayImg from '../assets/images/food_com_chay_ninh_binh_1796175267056.jpg';
import foodDeNuiImg from '../assets/images/food_thit_de_nui_1796175267242.jpg';
import foodMienLuonImg from '../assets/images/food_mien_luon_ninh_binh_1796175268338.jpg';
import foodNemYenMacImg from '../assets/images/food_nem_chua_yen_mac_1796175268230.jpg';
import foodXoiTrungKienImg from '../assets/images/food_xoi_trung_kien_1796175268916.jpg';

export type PlaceId =
  | 'trang-an'
  | 'tam-coc'
  | 'hang-mua'
  | 'hoa-lu'
  | 'cuc-phuong';

export interface Hotspot3D {
  id: number;
  title: string;
  desc: string;
  x3d: number;
  y3d: number;
  z3d: number;
}

export interface PlaceItem {
  id: PlaceId;
  name: string;
  shortName: string;
  location: string;
  category: string;
  image: string;
  featuredImage?: string;
  highlights: string[];
  mustTryFood: string;
  foodId: string;
  summary: string;
  historyParagraphs: string[];
  hotspots3D: Hotspot3D[];
  travelTips: string[];
}

export interface FoodItem {
  id: string;
  name: string;
  tag: string;
  origin: string;
  image: string;
  shortDesc: string;
  localPlaces: string[];
  flavorDesc: string;
  simpleRecipe: string[];
  howToEnjoy: string;
  tip: string;
}

export interface QuizQuestion {
  category: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const HERO_IMAGE_PATH = heroTrangAnImg;

export const placesData: PlaceItem[] = [
  {
    id: 'trang-an',
    name: 'Quần thể Danh thắng Tràng An',
    shortName: 'Tràng An',
    location: 'Hoa Lư, Ninh Bình',
    category: 'Di sản Kép UNESCO',
    image: placeTrangAnImg,
    featuredImage: HERO_IMAGE_PATH,
    highlights: [
      'Đền Trình & Thủy Đình soi bóng mặt hồ',
      'Hệ thống hang động xuyên thủy kỳ ảo',
      'Hành cung Vũ Lâm thời nhà Trần',
    ],
    mustTryFood: 'Cơm cháy Ninh Bình ruốc thịt dê',
    foodId: 'com-chay',
    summary:
      'Viên ngọc xanh giữa lòng đất cố đô với hệ thống hang động xuyên thủy kỳ ảo và những dãy núi đá vôi hàng trăm triệu năm tuổi.',
    historyParagraphs: [
      'Quần thể danh thắng Tràng An được UNESCO công nhận là Di sản Văn hóa và Thiên nhiên Thế giới (Di sản Kép) đầu tiên của Việt Nam và Đông Nam Á vào năm 2014.',
      'Không chỉ sở hữu hàng chục hang động tự nhiên xuyên qua các dãy núi đá vôi cổ đại hơn 250 triệu năm, Tràng An còn lưu giữ dấu tích người tiền sử sinh sống từ 30.000 năm trước cùng nhiều đền, phủ gắn liền với triều đại nhà Đinh, Tiền Lê và nhà Trần.',
    ],
    hotspots3D: [
      {
        id: 1,
        title: 'Thủy Đình Tràng An',
        desc: 'Ngôi lầu gỗ truyền thống nằm nổi giữa làn nước xanh ngọc bích, nơi du khách chụp ảnh biểu tượng của Tràng An.',
        x3d: -3.2,
        y3d: 1.4,
        z3d: 2.0,
      },
      {
        id: 2,
        title: 'Đỉnh núi đá vôi Karst',
        desc: 'Những tháp đá vôi dựng đứng hình thành qua hàng trăm triệu năm kiến tạo địa chất và phong hóa tự nhiên.',
        x3d: 3.5,
        y3d: 3.6,
        z3d: -1.5,
      },
      {
        id: 3,
        title: 'Luồng hang xuyên thủy',
        desc: 'Dòng sông uốn lượn đưa thuyền nan lướt qua những vòm hang thạch nhũ mát lạnh dài hàng trăm mét.',
        x3d: 0.2,
        y3d: 0.3,
        z3d: -3.2,
      },
    ],
    travelTips: [
      'Nên đi thuyền từ sáng sớm (7h30–9h00) để tận hưởng không khí mát lành và ánh nắng dịu.',
      'Có 3 tuyến thuyền chính: Tuyến 2 (4 hang + Hành cung Vũ Lâm) và Tuyến 3 (Hang Mây dài 1.000m) rất được học sinh yêu thích.',
      'Chuẩn bị mũ rộng vành, nước uống cá nhân và giữ gìn vệ sinh chung trên dòng sông di sản.',
    ],
  },
  {
    id: 'tam-coc',
    name: 'Tam Cốc – Bích Động',
    shortName: 'Tam Cốc',
    location: 'Ninh Hải, Hoa Lư',
    category: 'Vịnh Hạ Long trên cạn',
    image: placeTamCocImg,
    highlights: [
      'Ba hang tự nhiên: Hang Cả, Hang Hai, Hang Ba',
      'Sông Ngô Đồng rực vàng mùa lúa chín',
      'Chùa Bích Động – Nam Thiên Đệ Nhị Động',
    ],
    mustTryFood: 'Thịt dê núi tái chanh Trường Yên',
    foodId: 'de-nui',
    summary:
      'Dòng sông Ngô Đồng uốn lượn qua ba hang động tự nhiên giữa cánh đồng lúa vàng óng hai bên bờ mỗi độ cuối xuân sang hạ.',
    historyParagraphs: [
      'Tam Cốc có nghĩa là "ba hang" (Hang Cả, Hang Hai, Hang Ba), được dòng sông Ngô Đồng bào mòn xuyên qua dãy núi đá vôi tạo nên khung cảnh sơn thủy hữu tình.',
      'Nét văn hóa độc đáo khiến du khách ấn tượng là kỹ thuật chèo thuyền bằng chân điêu luyện của người dân địa phương. Cách bến thuyền khoảng 2 km là Chùa Bích Động xây dựng từ thời Hậu Lê, tựa lưng vào sườn núi xanh thẫm.',
    ],
    hotspots3D: [
      {
        id: 1,
        title: 'Cổng Hang Cả',
        desc: 'Hang đầu tiên và dài nhất trong ba hang (127m), trần hang lấp lánh thạch nhũ rủ xuống sát mặt nước.',
        x3d: -2.8,
        y3d: 2.8,
        z3d: -2.2,
      },
      {
        id: 2,
        title: 'Dòng sông Ngô Đồng',
        desc: 'Tuyến thủy uốn lượn mềm mại như dải lụa, nơi trải nghiệm ngồi đò chèo bằng chân đặc trưng của Tam Cốc.',
        x3d: 0.0,
        y3d: 0.2,
        z3d: 1.5,
      },
      {
        id: 3,
        title: 'Ruộng lúa ven núi',
        desc: 'Vào cuối tháng 5 đến đầu tháng 6, toàn bộ thung lũng chuyển sắc vàng rực rỡ tạo nên bức tranh đồng quê kỳ vĩ.',
        x3d: 3.4,
        y3d: 0.9,
        z3d: 2.2,
      },
    ],
    travelTips: [
      'Mùa lúa chín đẹp nhất rơi vào cuối tháng 5 đến đầu tháng 6 dương lịch.',
      'Chùa Bích Động mở cửa miễn phí, bạn nên kết hợp đạp xe tham quan chùa sau khi đi thuyền.',
      'Buổi chiều mát rất thích hợp để đạp xe dọc các con đường làng quanh thung lũng.',
    ],
  },
  {
    id: 'hang-mua',
    name: 'Hang Múa – Đỉnh Ngọa Long',
    shortName: 'Hang Múa',
    location: 'Ninh Xuân, Hoa Lư',
    category: 'Tọa độ ngắm toàn cảnh',
    image: placeHangMuaImg,
    highlights: [
      '486 bậc thang đá rồng uốn lượn',
      'Tượng rồng đá uy nghiêm trên đỉnh Ngọa Long',
      'Đầm sen Hang Múa nở rộ mỗi độ hè',
    ],
    mustTryFood: 'Miến lươn Ninh Bình đậm vị',
    foodId: 'mien-luon',
    summary:
      'Chinh phục 486 bậc đá cổ kính men theo sườn núi để thu trọn vào tầm mắt toàn cảnh thung lũng Tam Cốc và sông Ngô Đồng.',
    historyParagraphs: [
      'Tương truyền xưa kia khi vua Trần Thái Tông về vùng Hoa Lư lập Am Thái Vi thường ghé hang dưới chân núi Ngọa Long để thưởng thức các điệu múa ca hát, từ đó hình thành tên gọi Hang Múa.',
      'Con đường dẫn lên đỉnh núi gồm 486 bậc thang đá trắng mô phỏng kiến trúc Vạn Lý Trường Thành thu nhỏ, kết thúc tại tượng rồng đá hướng ra cánh đồng Tam Cốc rộng lớn.',
    ],
    hotspots3D: [
      {
        id: 1,
        title: 'Đỉnh Ngọa Long',
        desc: 'Độ cao lý tưởng cho góc nhìn 360 độ bao trọn sông Ngô Đồng, núi non trùng điệp và bầu trời cố đô.',
        x3d: 0.0,
        y3d: 4.5,
        z3d: -0.5,
      },
      {
        id: 2,
        title: '486 bậc thang đá',
        desc: 'Lối đi bậc đá uốn lượn dọc sống núi với lan can chạm khắc họa tiết rồng phượng truyền thống.',
        x3d: 2.2,
        y3d: 2.0,
        z3d: 3.0,
      },
      {
        id: 3,
        title: 'Đầm sen chân núi',
        desc: 'Khu đầm sen rộng lớn nở rộ từ tháng 5 đến tháng 7 với cầu gỗ an toàn cho du khách dạo bước.',
        x3d: -3.5,
        y3d: 0.4,
        z3d: 3.2,
      },
    ],
    travelTips: [
      'Nên mang giày thể thao có độ bám tốt để leo 486 bậc thang đá thoải mái và an toàn.',
      'Thời điểm leo núi lý tưởng là 6h30 sáng hoặc 16h30 chiều để tránh nắng gắt.',
      'Nhớ mang theo nước lọc để tiếp sức giữa chừng tại các chòi nghỉ trên đường lên đỉnh.',
    ],
  },
  {
    id: 'hoa-lu',
    name: 'Cố đô Hoa Lư',
    shortName: 'Cố đô Hoa Lư',
    location: 'Trường Yên, Hoa Lư',
    category: 'Kinh đô Nghìn năm',
    image: placeHoaLuImg,
    highlights: [
      'Đền thờ Vua Đinh Tiên Hoàng uy nghiêm',
      'Đền thờ Vua Lê Đại Hành cổ kính',
      'Núi Mã Yên hình yên ngựa & sông Hoàng Long',
    ],
    mustTryFood: 'Nem chua Yên Mạc tiến vua',
    foodId: 'nem-yen-mac',
    summary:
      'Kinh đô đầu tiên của nhà nước phong kiến tập quyền Đại Cồ Việt năm 968, ghi dấu trang sử hào hùng hai triều đại Đinh – Tiền Lê.',
    historyParagraphs: [
      'Năm 968, sau khi dẹp loạn 12 sứ quân thống nhất giang sơn, Đinh Bộ Lĩnh lên ngôi Hoàng đế (Đinh Tiên Hoàng), đặt quốc hiệu Đại Cồ Việt và chọn Hoa Lư làm kinh đô.',
      'Hoa Lư sở hữu địa thế "trong là thành, ngoài là núi" được thiên nhiên bao bọc như bức tường thành vững chãi. Hai ngôi đền cổ kính thờ Vua Đinh và Vua Lê ngày nay là điểm đến lịch sử giúp học sinh ôn lại truyền thống dựng nước.',
    ],
    hotspots3D: [
      {
        id: 1,
        title: 'Đền Vua Đinh Tiên Hoàng',
        desc: 'Công trình kiến trúc cổ kính nổi bật với Long sàng bằng đá xanh nguyên khối chạm khắc tinh xảo.',
        x3d: -1.4,
        y3d: 1.5,
        z3d: 0.4,
      },
      {
        id: 2,
        title: 'Đền Vua Lê Đại Hành',
        desc: 'Nằm liền kề trong khuôn viên cổ thành, lưu giữ nghệ thuật chạm gỗ tinh hoa thế kỷ 17.',
        x3d: 1.8,
        y3d: 1.3,
        z3d: 0.4,
      },
      {
        id: 3,
        title: 'Vành đai núi Mã Yên',
        desc: 'Dãy núi tự nhiên uốn cong như tường thành bảo vệ kinh đô, nơi đặt lăng mộ Vua Đinh trên đỉnh yên ngựa.',
        x3d: 0.0,
        y3d: 3.3,
        z3d: -4.2,
      },
    ],
    travelTips: [
      'Mặc trang phục lịch sự, giữ trật tự khi vào dâng hương và tham quan khu di tích lịch sử.',
      'Tháng 3 âm lịch hằng năm (mùng 8–10/3 ÂL) diễn ra Lễ hội Hoa Lư với trò chơi cờ lau tập trận đặc sắc.',
      'Bạn có thể ghép lịch trình tham quan Cố đô Hoa Lư buổi sáng và Tràng An buổi chiều vì rất gần nhau.',
    ],
  },
  {
    id: 'cuc-phuong',
    name: 'Vườn Quốc gia Cúc Phương',
    shortName: 'Cúc Phương',
    location: 'Nho Quan, Ninh Bình',
    category: 'Sinh thái & Bảo tồn',
    image: placeCucPhuongImg,
    highlights: [
      'Cây Chò Chỉ ngàn năm tuổi cao 45m',
      'Động Người Xưa (di chỉ khảo cổ 7.500 năm)',
      'Mùa bướm rừng bay rợp trời tháng 4–5',
    ],
    mustTryFood: 'Xôi trứng kiến Nho Quan',
    foodId: 'xoi-trung-kien',
    summary:
      'Vườn quốc gia đầu tiên của Việt Nam với thảm rừng mưa nhiệt đới nguyên sinh xanh thẫm, bảo tồn nhiều loài linh trưởng quý hiếm.',
    historyParagraphs: [
      'Thành lập năm 1962, Vườn Quốc gia Cúc Phương rộng hơn 22.000 ha là khu bảo tồn thiên nhiên đầu tiên tại Việt Nam, sở hữu hệ sinh thái rừng nguyên sinh đa dạng bậc nhất.',
      'Học sinh đến đây có thể tìm hiểu về Trung tâm Cứu hộ Linh trưởng quý hiếm, khám phá Động Người Xưa với dấu tích cư dân tiền sử cách đây 7.500 năm và chiêm ngưỡng cây Chò Chỉ nghìn năm tuổi sừng sững giữa đại ngàn.',
    ],
    hotspots3D: [
      {
        id: 1,
        title: 'Cây Chò Chỉ ngàn năm',
        desc: 'Cây cổ thụ cao khoảng 45m với bộ rễ bạnh khổng lồ phải hơn 20 người ôm mới xuể.',
        x3d: 0.4,
        y3d: 3.4,
        z3d: -0.6,
      },
      {
        id: 2,
        title: 'Thung lũng Bướm rừng',
        desc: 'Mỗi dịp cuối tháng 4 đến tháng 5, hàng triệu cánh bướm trắng vàng bay rợp dọc tuyến đường xuyên rừng.',
        x3d: -2.8,
        y3d: 1.6,
        z3d: 2.4,
      },
      {
        id: 3,
        title: 'Động Người Xưa',
        desc: 'Di chỉ khảo cổ học quan trọng lưu giữ công cụ đá và dấu tích sinh hoạt của người Việt cổ.',
        x3d: 3.2,
        y3d: 2.1,
        z3d: -2.5,
      },
    ],
    travelTips: [
      'Thời điểm đẹp nhất là tháng 4–5 (mùa bướm ban ngày và ngắm đom đóm vào buổi tối).',
      'Chuẩn bị áo dài tay, thuốc chống côn trùng và giày thể thao đi đường mòn rừng.',
      'Giữ yên lặng khi tham quan khu cứu hộ Voọc để bảo vệ môi trường sống yên bình cho động vật.',
    ],
  },
];

export const foodsData: FoodItem[] = [
  {
    id: 'com-chay',
    name: 'Cơm cháy Ninh Bình',
    tag: 'Đặc sản Quốc gia',
    origin: 'Tràng An · TP. Hoa Lư',
    image: foodComChayImg,
    shortDesc:
      'Giòn tan rụm rụm, vàng ươm thơm mùi gạo nếp cái hoa vàng, ăn kèm ruốc đậm đà hoặc nước sốt thịt dê nóng hổi.',
    localPlaces: [
      'Phố ẩm thực đường Trần Hưng Đạo, TP. Hoa Lư',
      'Các nhà hàng đặc sản dọc trục đường Tràng An',
      'Gian hàng đặc sản Chợ Rồng Ninh Bình',
    ],
    flavorDesc:
      'Miếng cơm cháy có màu vàng ruộm bắt mắt, cắn vào giòn tan nhưng không bị cứng, bên trên phủ lớp ruốc mặn ngọt hài hòa, thoang thoảng mùi hành phi và vị béo bùi của gạo nếp.',
    simpleRecipe: [
      'Bước 1: Trộn gạo nếp và gạo tẻ (tỉ lệ 7:3), nấu chín dẻo rồi ép thành bánh mỏng vừa ăn.',
      'Bước 2: Phơi nắng hoặc sấy khô bánh cơm cho đến khi hạt gạo se cứng lại.',
      'Bước 3: Chiên ngập dầu ở lửa vừa cho tới khi bánh phồng giòn vàng ươm, vớt ra thấm dầu.',
      'Bước 4: Rắc ruốc thịt, hành lá phi thơm hoặc chan nước sốt thịt dê sánh mịn lên trên.',
    ],
    howToEnjoy:
      'Ngon nhất khi ăn lúc cơm cháy còn ấm giòn. Bẻ từng miếng cơm cháy chấm ngập vào bát nước sốt thịt dê hầm sánh mịn để cảm nhận trọn vẹn vị giòn – béo – đậm đà.',
    tip: 'Khi mua làm quà cho gia đình, chọn túi hút chân không có hạt cơm đều màu, ít vỡ vụn và hạn sử dụng mới.',
  },
  {
    id: 'de-nui',
    name: 'Thịt dê núi Trường Yên',
    tag: 'Tinh hoa Núi đá',
    origin: 'Trường Yên · Tam Cốc',
    image: foodDeNuiImg,
    shortDesc:
      'Thịt săn chắc, ít mỡ, thơm dịu mùi thảo mộc tự nhiên nhờ đàn dê leo trèo kiếm ăn trên các dãy núi đá vôi.',
    localPlaces: [
      'Khu ẩm thực Trường Yên (gần Cố đô Hoa Lư)',
      'Các nhà hàng dê núi dọc bến thuyền Tam Cốc',
      'Quán đặc sản trên đường Tràng An',
    ],
    flavorDesc:
      'Thịt dê núi Ninh Bình hoàn toàn không có mùi hôi nhờ ăn hàng chục loại lá thuốc tự nhiên trên núi đá. Thịt mềm ngọt thanh, đặc biệt món Dê tái chanh có vị chua dịu, thơm mùi vừng rang và lá chanh thái chỉ.',
    simpleRecipe: [
      'Bước 1: Thịt dê làm sạch, thui rơm vàng thơm rồi thái lát thật mỏng.',
      'Bước 2: Chần nhanh qua nước sôi có gừng và sả đập dập cho vừa chín tới (tái).',
      'Bước 3: Vắt nước cốt chanh tươi, trộn đều với vừng rang, lá chanh thái sợi và sả băm.',
      'Bước 4: Bày ra đĩa, dùng kèm chuối xanh, khế chua, rau thơm và bát tương bần gừng.',
    ],
    howToEnjoy:
      'Cuốn lát thịt dê tái chanh cùng chuối chát, khế chua, lá sung và rau thơm, rồi chấm đẫm vào bát tương bần pha gừng ớt ấm nồng.',
    tip: 'Đi theo nhóm gia đình hoặc lớp học có thể gọi mẹt dê nhiều món (tái chanh, hấp tía tô, nướng tảng) kèm cơm cháy để thử đủ vị.',
  },
  {
    id: 'mien-luon',
    name: 'Miến lươn Ninh Bình',
    tag: 'Bữa sáng trứ danh',
    origin: 'TP. Hoa Lư · Hang Múa',
    image: foodMienLuonImg,
    shortDesc:
      'Nước dùng ninh từ xương lươn ngọt thanh sánh đậm, miến dong dai mềm ăn kèm lươn đồng chiên giòn và hoa chuối thái rối.',
    localPlaces: [
      'Quán Miến lươn Bà Phấn (995 Trần Hưng Đạo)',
      'Quán Miến lươn Dũng Thanh (999 Trần Hưng Đạo)',
      'Khu ẩm thực sáng quanh Chợ Rồng',
    ],
    flavorDesc:
      'Bát miến nóng hổi nghi ngút khói với nước dùng màu nâu hổ phách ngọt tự nhiên từ xương lươn ninh kỹ, quyện cùng vị thơm của hành phi, rau răm và độ giòn mát của hoa chuối.',
    simpleRecipe: [
      'Bước 1: Lươn đồng làm sạch nhớt, lọc lấy thịt; phần xương đem giã và ninh kỹ lấy nước dùng.',
      'Bước 2: Thịt lươn ướp nghệ, hành tỏi, nước mắm rồi xào săn hoặc chiên giòn rụm.',
      'Bước 3: Chần miến dong qua nước sôi cho mềm dai vừa phải rồi xếp vào bát tô.',
      'Bước 4: Xếp thịt lươn, hành phi, rau thơm lên trên và chan ngập nước dùng đang sôi.',
    ],
    howToEnjoy:
      'Vắt thêm một lát chanh tươi, thả hoa chuối bào vào bát rồi trộn đều để từng sợi miến thấm đẫm nước dùng đậm đà.',
    tip: 'Các quán miến lươn nổi tiếng thường đông khách từ 6h30–8h30 sáng, bạn nên ghé sớm để chọn đủ cả lươn xào mềm và lươn chiên giòn.',
  },
  {
    id: 'nem-yen-mac',
    name: 'Nem chua Yên Mạc',
    tag: 'Ẩm thực Hoàng triều',
    origin: 'Yên Mạc · Yên Mô',
    image: foodNemYenMacImg,
    shortDesc:
      'Nem gói lá ổi, lá chuối truyền thống từ vùng Yên Mô – món ngon nức tiếng từng được dâng tiến vua thời xưa.',
    localPlaces: [
      'Làng nghề nem chua Yên Mạc (vùng Yên Mô)',
      'Các cửa hàng đặc sản khu vực Cố đô Hoa Lư',
      'Gian hàng quà tặng du lịch Tràng An',
    ],
    flavorDesc:
      'Nem Yên Mạc làm từ thịt mông nạc thái mỏng giã tay kết hợp bì lợn thái sợi mảnh và thính gạo rang, tạo nên độ tơi giòn tự nhiên, chua dịu thanh mát và thơm lừng hương lá ổi non.',
    simpleRecipe: [
      'Bước 1: Chọn thịt mông lợn tươi lọc sạch gân, thái mỏng trộn cùng bì lợn luộc thái sợi nhỏ.',
      'Bước 2: Trộn đều với thính gạo rang vàng thơm, muối, tỏi băm và chút đường.',
      'Bước 3: Lót lá ổi non vào lớp trong để tạo mùi thơm và lên men tự nhiên, bọc ngoài bằng lá chuối tươi.',
      'Bước 4: Bảo quản nơi thoáng mát khoảng 2–3 ngày cho nem chín đỏ hồng và có độ chua dịu.',
    ],
    howToEnjoy:
      'Bóc lớp lá chuối, cuộn miếng nem hồng hào cùng lá sung, lá đinh lăng hoặc lá mơ lông rồi chấm nước mắm tỏi ớt chua ngọt.',
    tip: 'Nem chín tới cất ngăn mát tủ lạnh dùng được 5–7 ngày, rất gọn nhẹ để mang về biếu người thân.',
  },
  {
    id: 'xoi-trung-kien',
    name: 'Xôi trứng kiến Nho Quan',
    tag: 'Đặc sản Núi rừng',
    origin: 'Nho Quan · Cúc Phương',
    image: foodXoiTrungKienImg,
    shortDesc:
      'Món ăn truyền thống độc đáo của đồng bào dân tộc Mường vùng núi Nho Quan gần Vườn Quốc gia Cúc Phương.',
    localPlaces: [
      'Khu vực chợ Nho Quan và các bản Mường quanh Cúc Phương',
      'Các điểm dừng chân ẩm thực bản địa Gia Viễn – Nho Quan',
    ],
    flavorDesc:
      'Hạt xôi nếp nương dẻo quánh kết hợp với trứng kiến nâu xào hành khô béo bùi nhẹ nhàng, tạo cảm giác thú vị khi nhai cùng mùi thơm nức của hành phi.',
    simpleRecipe: [
      'Bước 1: Ngâm gạo nếp nương 6 tiếng rồi đồ chín thành xôi trắng dẻo thơm.',
      'Bước 2: Trứng kiến non rửa nhẹ qua nước ấm cho sạch rồi để thật ráo nước.',
      'Bước 3: Phi thơm hành tím băm với chút mỡ, cho trứng kiến vào đảo nhanh tay cùng gia vị.',
      'Bước 4: Rải đều trứng kiến và hành phi lên mặt xôi nóng, gói trên lá chuối xanh giữ nhiệt.',
    ],
    howToEnjoy:
      'Ăn nóng trực tiếp trên lá chuối, nhai chậm để cảm nhận vị dẻo thơm của gạo nếp quyện cùng vị béo bùi đặc trưng của trứng kiến.',
    tip: 'Món này ngon và nhiều nhất vào mùa xuân (tháng 2 – tháng 3 âm lịch) khi kiến làm tổ trên tán cây rừng.',
  },
];

export const quizQuestions: QuizQuestion[] = [
  {
    category: 'Di sản UNESCO',
    question:
      'Quần thể danh thắng Tràng An được UNESCO công nhận là Di sản Văn hóa và Thiên nhiên Thế giới (Di sản Kép) vào năm nào?',
    options: ['Năm 2010', 'Năm 2014', 'Năm 2018', 'Năm 2020'],
    correctIndex: 1,
    explanation:
      'Chính xác! Tháng 6/2014, Tràng An trở thành Di sản Thế giới Kép đầu tiên của Việt Nam và Đông Nam Á nhờ giá trị nổi bật về cả thiên nhiên địa chất lẫn văn hóa khảo cổ.',
  },
  {
    category: 'Địa danh Hang Múa',
    question:
      'Để chinh phục đỉnh Ngọa Long tại Hang Múa và ngắm toàn cảnh thung lũng Tam Cốc, du khách cần leo bao nhiêu bậc thang đá?',
    options: ['250 bậc đá', '365 bậc đá', '486 bậc đá', '1.000 bậc đá'],
    correctIndex: 2,
    explanation:
      'Tuyệt vời! Con đường đá uốn lượn dọc sườn núi Ngọa Long ở Hang Múa gồm đúng 486 bậc thang dẫn lên đỉnh.',
  },
  {
    category: 'Lịch sử Cố đô',
    question:
      'Năm 968, vị anh hùng dân tộc nào đã thống nhất giang sơn, lập nước Đại Cồ Việt và chọn Hoa Lư làm kinh đô?',
    options: [
      'Ngô Quyền',
      'Đinh Bộ Lĩnh (Đinh Tiên Hoàng)',
      'Lý Công Uẩn',
      'Trần Nhân Tông',
    ],
    correctIndex: 1,
    explanation:
      'Rất chính xác! Sau khi dẹp loạn 12 sứ quân, Đinh Bộ Lĩnh lên ngôi Hoàng đế năm 968, lấy quốc hiệu Đại Cồ Việt và đặt kinh đô tại vùng núi non hiểm trở Hoa Lư.',
  },
  {
    category: 'Trải nghiệm Tam Cốc',
    question:
      'Kỹ thuật độc đáo nào của người lái đò trên dòng sông Ngô Đồng (Tam Cốc) khiến du khách khắp nơi vô cùng thán phục?',
    options: [
      'Chèo thuyền bằng chân',
      'Vừa chèo thuyền vừa thổi sáo',
      'Chèo thuyền buồm lớn',
      'Đẩy thuyền bằng sào tre dài',
    ],
    correctIndex: 0,
    explanation:
      'Chuẩn Thổ địa! Người dân Tam Cốc nổi tiếng với kỹ thuật chèo thuyền bằng đôi chân khéo léo giúp giữ sức suốt chặng đường sông dài.',
  },
  {
    category: 'Đặc sản Ninh Bình',
    question:
      'Hai món đặc sản nổi tiếng nhất thường được kết hợp thành bộ đôi trứ danh khi thưởng thức ẩm thực Ninh Bình là gì?',
    options: [
      'Bún bò và Bánh bèo',
      'Cơm cháy và Thịt dê núi',
      'Mì Quảng và Cao lầu',
      'Bánh đậu xanh và Chả rươi',
    ],
    correctIndex: 1,
    explanation:
      'Quá đỉnh! Cơm cháy giòn rụm chấm cùng nước sốt thịt dê núi Trường Yên sánh đậm chính là cặp đôi ẩm thực biểu tượng của Ninh Bình.',
  },
];
