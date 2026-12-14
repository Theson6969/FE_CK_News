export interface Article {
  id: string;
  title: string;
  slug: string;
  link?: string;
  summary: string;
  content: string;
  author: string;
  category: string;
  publishedAt: string; // ISO string
  views: number;
  image: string;
  homeSlot?: "hero-left" | "hero-main" | "party-build";
  hasPhotoIcon?: boolean;
}

// Tạo ảnh thumbnail SVG dạng data URI cho bài báo mẫu
function makeThumb(label: string, bg1: string, bg2: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="300" viewBox="0 0 480 300">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
    </defs>
    <rect width="480" height="300" fill="url(#g)"/>
    <circle cx="410" cy="60" r="70" fill="rgba(255,255,255,0.12)"/>
    <circle cx="70" cy="250" r="90" fill="rgba(255,255,255,0.08)"/>
    <rect x="28" y="210" width="90" height="6" rx="3" fill="#ffd84d"/>
    <text x="28" y="248" fill="#ffffff" font-family="Arial, sans-serif" font-size="22" font-weight="700">${label}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

// Tạo ảnh banner SVG ngang dạng data URI cho trang chủ
function makeBanner(title: string, subtitle: string, bg1: string, bg2: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="150" viewBox="0 0 1200 150">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="150" fill="url(#bg)"/>
    <circle cx="1100" cy="40" r="110" fill="rgba(255,255,255,0.08)"/>
    <rect x="44" y="34" width="6" height="82" rx="3" fill="#ffd84d"/>
    <text x="68" y="72" fill="#ffffff" font-family="Arial, sans-serif" font-size="28" font-weight="700">${title}</text>
    <text x="68" y="108" fill="#fde68a" font-family="Arial, sans-serif" font-size="16" font-weight="500">${subtitle}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export const HOME_BANNERS: string[] = [
  makeBanner(
    "KỶ NGUYÊN VƯƠN MÌNH CỦA DÂN TỘC VIỆT NAM",
    "Đổi mới sáng tạo • Chuyển đổi số quốc gia • Phát triển bền vững",
    "#9b1c24",
    "#d9232d"
  ),
  makeBanner(
    "THỰC HIỆN NGHỊ QUYẾT 57-NQ/TW VỀ ĐỘT PHÁ KHOA HỌC CÔNG NGHỆ",
    "Thúc đẩy kinh tế số, hạ tầng dữ liệu và nguồn nhân lực chất lượng cao",
    "#0b3c75",
    "#1d4ed8"
  ),
];

// Tạo chuỗi thời gian ISO lùi lại số ngày so với hiện tại
function daysAgoISO(days: number, hour = 10, minute = 15): string {
  const d = new Date();
  d.setDate(d.getDate() - days);
  d.setHours(hour, minute, 0, 0);
  return d.toISOString();
}

export const ARTICLES: Article[] = [
  {
    id: "1",
    title: "Bảo hiểm AAA vào Top 10 Công ty Bảo hiểm Phi nhân thọ tốt nhất Việt Nam 2024",
    slug: "bao-hiem-aaa-vao-top-10-cong-ty-bao-hiem-phi-nhan-tho-tot-nhat-viet-nam",
    summary:
      "Vừa qua, tại Lễ Công bố The Best of Vietnam 2024 được tổ chức tại Nhà hát Quân đội khu vực phía Nam, Tổng công ty CP Bảo hiểm AAA đã được vinh danh trong hạng mục Top 10 Công ty Bảo hiểm Phi nhân thọ tốt nhất Việt Nam.",
    content:
      "Tại Lễ Công bố The Best of Vietnam 2024 tổ chức ở TP Hồ Chí Minh, Tổng công ty CP Bảo hiểm AAA – thành viên Tập đoàn Bamboo Capital – được ghi nhận nhờ tốc độ tăng trưởng ổn định, chuyển đổi số quy trình bồi thường và mở rộng mạng lưới phục vụ khách hàng doanh nghiệp lẫn cá nhân trên toàn quốc.",
    author: "Nguyễn Minh Tuấn",
    category: "Kinh tế",
    publishedAt: daysAgoISO(1, 14, 12),
    views: 15420,
    image: makeThumb("KINH TẾ - TÀI CHÍNH", "#0b3c75", "#1e6bb8"),
  },
  {
    id: "2",
    title: "Đẩy mạnh chuyển đổi số trong quản lý hành chính công cấp địa phương",
    slug: "day-manh-chuyen-doi-so-trong-quan-ly-hanh-chinh-cong",
    summary:
      "Nhiều tỉnh, thành phố đã hoàn thành kết nối cơ sở dữ liệu dân cư với cổng dịch vụ công trực tuyến, giúp rút ngắn thời gian giải quyết thủ tục cho người dân và doanh nghiệp.",
    content:
      "Theo báo cáo của Bộ Thông tin và Truyền thông, tỷ lệ hồ sơ giải quyết trực tuyến toàn trình tăng mạnh trong quý gần đây. Người dân có thể tra cứu tiến độ xử lý hồ sơ theo thời gian thực, thanh toán lệ phí không dùng tiền mặt và nhận kết quả điện tử ngay tại nhà.",
    author: "Trần Thu Hà",
    category: "Chính trị",
    publishedAt: daysAgoISO(1, 9, 30),
    views: 11850,
    image: makeThumb("CHÍNH TRỊ - XÃ HỘI", "#9b1c24", "#d9232d"),
  },
  {
    id: "3",
    title: "Thị trường chứng khoán và vàng biến động mạnh trước kỳ điều hành lãi suất mới",
    slug: "thi-truong-chung-khoan-va-vang-bien-dong-manh",
    summary:
      "Dòng tiền đầu tư có xu hướng dịch chuyển thận trọng vào nhóm cổ phiếu ngân hàng, năng lượng và hạ tầng khi nhà đầu tư chờ đợi tín hiệu chính sách tiền tệ.",
    content:
      "Các chuyên gia kinh tế nhận định thanh khoản thị trường đang được cải thiện dần nhờ kết quả kinh doanh tích cực của nhóm doanh nghiệp xuất khẩu và bán lẻ. Trong khi đó, giá vàng trong nước bám sát diễn biến thế giới với biên độ chênh lệch được kiểm soát chặt chẽ hơn.",
    author: "Lê Hoàng Nam",
    category: "Kinh tế",
    publishedAt: daysAgoISO(4, 16, 45),
    views: 19300,
    image: makeThumb("THỊ TRƯỜNG", "#14532d", "#16a34a"),
  },
  {
    id: "4",
    title: "Miền Bắc đón đợt nắng nóng hiếm gặp, nhiều khu vực chạm ngưỡng 33 độ C",
    slug: "mien-bac-don-dot-nang-nong-hiem-gap",
    summary:
      "Cơ quan khí tượng cảnh báo nền nhiệt ban ngày tăng nhanh kèm độ ẩm giảm thấp, người dân cần lưu ý bảo vệ sức khỏe và phòng chống cháy nổ.",
    content:
      "Trung tâm Dự báo Khí tượng Thủy văn Quốc gia cho biết khối không khí khô khiến nhiệt độ trưa và đầu giờ chiều tại khu vực đồng bằng Bắc Bộ tăng cao hơn trung bình nhiều năm. Các chuyên gia y tế khuyến cáo hạn chế hoạt động ngoài trời vào khung giờ 11h đến 15h.",
    author: "Phạm Anh Thư",
    category: "Xã hội",
    publishedAt: daysAgoISO(5, 8, 20),
    views: 28400,
    image: makeThumb("THỜI TIẾT - ĐỜI SỐNG", "#b45309", "#f59e0b"),
  },
  {
    id: "5",
    title: "APEC 2027 - Phú Quốc giữ chân du khách bằng bản sắc văn hóa biển đảo",
    slug: "apec-2027-phu-quoc-giu-chan-du-khach",
    summary:
      "Địa phương đang hoàn thiện hạ tầng giao thông, khu hội nghị quốc tế và các sản phẩm du lịch xanh hướng tới sự kiện đối ngoại lớn năm 2027.",
    content:
      "Ngoài hệ thống lưu trú cao cấp, Phú Quốc chú trọng bảo tồn làng nghề truyền thống, phát triển du lịch sinh thái rừng - biển và nâng chuẩn dịch vụ đạt tiêu chuẩn quốc tế để tạo dấu ấn bền vững cho du khách.",
    author: "Nguyễn Minh Tuấn",
    category: "Du lịch",
    publishedAt: daysAgoISO(6, 11, 5),
    views: 24100,
    image: makeThumb("DU LỊCH - PHÚ QUỐC", "#0f766e", "#14b8a6"),
  },
  {
    id: "6",
    title: "Tuyển Việt Nam tập trung chuẩn bị cho vòng loại giải bóng đá châu Á",
    slug: "tuyen-viet-nam-chuan-bi-vong-loai-chau-a",
    summary:
      "Huấn luyện viên trưởng triệu tập nhiều gương mặt trẻ có phong độ ấn tượng tại giải vô địch quốc gia để tăng sức cạnh tranh ở tuyến giữa.",
    content:
      "Trong các buổi tập đầu tiên tại Trung tâm Đào tạo Bóng đá trẻ Việt Nam, ban huấn luyện tập trung rèn khả năng chuyển đổi trạng thái nhanh và phối hợp nhóm nhỏ ở khu vực trung lộ. Đội sẽ có hai trận giao hữu quốc tế trước khi bước vào thi đấu chính thức.",
    author: "Đỗ Quốc Việt",
    category: "Thể thao",
    publishedAt: daysAgoISO(12, 19, 10),
    views: 17600,
    image: makeThumb("THỂ THAO - BÓNG ĐÁ", "#1d4ed8", "#3b82f6"),
  },
  {
    id: "7",
    title: "Đổi mới phương thức tuyển sinh đại học theo hướng đánh giá năng lực thực chất",
    slug: "doi-moi-phuong-thuc-tuyen-sinh-dai-hoc",
    summary:
      "Nhiều trường đại học lớn công bố đề án tuyển sinh mới với tỷ trọng ưu tiên điểm thi đánh giá tư duy, ngoại ngữ và kết quả học tập bậc THPT.",
    content:
      "Các chuyên gia giáo dục đánh giá việc đa dạng hóa phương thức xét tuyển giúp thí sinh phát huy đúng sở trường, đồng thời giảm áp lực dồn vào một kỳ thi duy nhất. Bộ Giáo dục và Đào tạo tiếp tục duy trì cổng đăng ký xét tuyển chung minh bạch và thuận tiện.",
    author: "Trần Thu Hà",
    category: "Giáo dục",
    publishedAt: daysAgoISO(20, 7, 50),
    views: 13200,
    image: makeThumb("GIÁO DỤC - TUYỂN SINH", "#4338ca", "#6366f1"),
  },
  {
    id: "8",
    title: "Ứng dụng trí tuệ nhân tạo trong chẩn đoán sớm bệnh lý tim mạch tại bệnh viện tuyến đầu",
    slug: "ung-dung-tri-tue-nhan-tao-chan-doan-tim-mach",
    summary:
      "Hệ thống phân tích hình ảnh y khoa hỗ trợ bác sĩ phát hiện bất thường mạch vành nhanh gấp nhiều lần so với quy trình đọc phim truyền thống.",
    content:
      "Dự án hợp tác giữa các kỹ sư công nghệ Việt Nam và đội ngũ bác sĩ chuyên khoa tim mạch đã được thử nghiệm trên hơn 10.000 hồ sơ bệnh án. Kết quả cho thấy độ chính xác cao, giúp rút ngắn thời gian chờ đợi và hỗ trợ hội chẩn từ xa cho các bệnh viện tuyến tỉnh.",
    author: "Vũ Lan Anh",
    category: "Khoa học công nghệ",
    publishedAt: daysAgoISO(45, 15, 0),
    views: 16540,
    image: makeThumb("KH-CN & Y TẾ", "#0369a1", "#0ea5e9"),
  },
  {
    id: "9",
    title: "Phát triển năng lượng tái tạo và đảm bảo an ninh năng lượng quốc gia",
    slug: "phat-trien-nang-luong-tai-tao-an-ninh-nang-luong",
    summary:
      "Quy hoạch điện mới đặt trọng tâm vào cân bằng giữa điện gió, điện mặt trời với hệ thống lưu trữ và lưới truyền tải thông minh.",
    content:
      "Việc đầu tư nâng cấp đường dây truyền tải 500kV và các trạm biến áp hiện đại giúp giải tỏa công suất cho các dự án năng lượng sạch tại khu vực miền Trung và Tây Nguyên, góp phần thực hiện cam kết phát thải ròng bằng 0.",
    author: "Lê Hoàng Nam",
    category: "Kinh tế",
    publishedAt: daysAgoISO(120, 10, 40),
    views: 9800,
    image: makeThumb("NĂNG LƯỢNG XANH", "#047857", "#10b981"),
  },
  {
    id: "10",
    title: "Bảo tồn di sản kiến trúc đô thị gắn với phát triển du lịch văn hóa bền vững",
    slug: "bao-ton-di-san-kien-truc-do-thi",
    summary:
      "Nhiều công trình cổ tại Hà Nội, Huế và Hội An được trùng tu bằng vật liệu truyền thống kết hợp công nghệ số hóa 3D.",
    content:
      "Số hóa dữ liệu kiến trúc di sản không chỉ phục vụ công tác bảo tồn lâu dài mà còn mở ra trải nghiệm tham quan thực tế ảo hấp dẫn cho khách du lịch trong nước và quốc tế.",
    author: "Phạm Anh Thư",
    category: "Văn hoá",
    publishedAt: daysAgoISO(240, 13, 25),
    views: 8450,
    image: makeThumb("VĂN HÓA - DI SẢN", "#7c2d12", "#c2410c"),
  },
  {
    id: "11",
    title: "Hoàn thiện hành lang pháp lý bảo vệ dữ liệu cá nhân trên không gian mạng",
    slug: "hoan-thien-hanh-lang-phap-ly-bao-ve-du-lieu-ca-nhan",
    summary:
      "Các doanh nghiệp cung cấp dịch vụ số phải tuân thủ nghiêm quy định về thu thập, lưu trữ và xin phép người dùng khi xử lý thông tin cá nhân.",
    content:
      "Chính sách mới tăng mức xử phạt đối với hành vi mua bán trái phép dữ liệu khách hàng, đồng thời nâng cao nhận thức về an toàn thông tin cho cộng đồng khi tham gia giao dịch trực tuyến.",
    author: "Đỗ Quốc Việt",
    category: "Pháp luật",
    publishedAt: daysAgoISO(420, 9, 0),
    views: 7200,
    image: makeThumb("PHÁP LUẬT", "#374151", "#6b7280"),
  },
  {
    id: "12",
    title: "Chủ tịch Quốc hội Trần Thanh Mẫn hội đàm với Chủ tịch Quốc hội Kazakhstan",
    slug: "chu-tich-quoc-hoi-tran-thanh-man-hoi-dam-voi-chu-tich-quoc-hoi-kazakhstan",
    summary:
      "Tại cuộc hội đàm, hai nhà lãnh đạo thống nhất tiếp tục tăng cường hợp tác nghị viện, thúc đẩy thương mại song phương, kết nối giao thông vận tải và giao lưu nhân dân giữa Việt Nam và Kazakhstan.",
    content:
      "Nhận lời mời của lãnh đạo Quốc hội Cộng hòa Kazakhstan, Chủ tịch Quốc hội Trần Thanh Mẫn đã có cuộc hội đàm chính thức nhằm trao đổi sâu rộng về hợp tác kinh tế, thương mại, năng lượng, văn hóa và phối hợp chặt chẽ tại các diễn đàn liên nghị viện đa phương.",
    author: "Nguyễn Minh Tuấn",
    category: "Chính trị",
    publishedAt: daysAgoISO(0, 8, 30),
    views: 31200,
    image: makeThumb("HỘI ĐÀM VIỆT NAM - KAZAKHSTAN", "#7f1d1d", "#b91c1c"),
    homeSlot: "hero-main",
    hasPhotoIcon: true,
  },
  {
    id: "13",
    title: "Quy định mới về đăng ký nghĩa vụ quân sự",
    slug: "quy-dinh-moi-ve-dang-ky-nghia-vu-quan-su",
    summary:
      "Hướng dẫn cụ thể trình tự, thủ tục đăng ký nghĩa vụ quân sự lần đầu, đăng ký bổ sung và chuyển nghĩa vụ quân sự trực tuyến cho công dân đủ tuổi.",
    content:
      "Các địa phương triển khai đồng bộ việc cập nhật dữ liệu công dân trong độ tuổi nhập ngũ gắn với Cơ sở dữ liệu quốc gia về dân cư, tạo thuận lợi tối đa cho công dân khi thực hiện đăng ký nghĩa vụ quân sự.",
    author: "Trần Thu Hà",
    category: "Hồ sơ - Quân sự",
    publishedAt: daysAgoISO(0, 7, 15),
    views: 21400,
    image: makeThumb("HỒ SƠ - QUÂN SỰ", "#1e3a8a", "#2563eb"),
    homeSlot: "hero-left",
  },
  {
    id: "14",
    title: "Thủ tướng yêu cầu ngăn chặn nuôi, kinh doanh, phát tán ốc sên châu Phi",
    slug: "thu-tuong-yeu-cau-ngan-chan-nuoi-kinh-doanh-phat-tan-oc-sen-chau-phi",
    summary:
      "Công điện nhấn mạnh tăng cường kiểm tra, xử lý nghiêm các trường hợp buôn bán, nhân nuôi sinh vật ngoại lai xâm hại gây ảnh hưởng tới sản xuất nông nghiệp và môi trường.",
    content:
      "Bộ Nông nghiệp và Phát triển nông thôn phối hợp với chính quyền địa phương tuyên truyền nâng cao nhận thức cộng đồng, kịp thời phát hiện và tiêu hủy theo đúng quy định đối với loài ngoại lai xâm hại.",
    author: "Lê Hoàng Nam",
    category: "Xã hội",
    publishedAt: daysAgoISO(0, 6, 40),
    views: 18750,
    image: makeThumb("XÃ HỘI - MÔI TRƯỜNG", "#14532d", "#15803d"),
    homeSlot: "hero-left",
  },
  {
    id: "15",
    title: "Sắc màu cuộc sống: Trao lời thề nguyện giữa kỳ quan đá 5.000 năm tuổi",
    slug: "sac-mau-cuoc-song-trao-loi-the-nguyen-giua-ky-quan-da-5000-nam-tuoi",
    summary:
      "Không gian văn hóa độc đáo tại quần thể đá cổ thu hút nhiều cặp đôi và du khách quốc tế tìm hiểu giá trị lịch sử lâu đời.",
    content:
      "Những khối đá tự nhiên tồn tại hàng nghìn năm trở thành điểm nhấn văn hóa - du lịch đặc sắc, kết hợp hài hòa giữa bảo tồn di sản thiên nhiên và phát triển du lịch trải nghiệm.",
    author: "Phạm Anh Thư",
    category: "Văn hoá",
    publishedAt: daysAgoISO(1, 18, 20),
    views: 14300,
    image: makeThumb("SẮC MÀU CUỘC SỐNG", "#7c2d12", "#d97706"),
    homeSlot: "hero-left",
  },
  {
    id: "16",
    title: "Bộ Công Thương đặt mục tiêu điện gió ngoài khơi đạt 6-10 GW vào năm 2030",
    slug: "bo-cong-thuong-dat-muc-tieu-dien-gio-ngoai-khoi-dat-6-10-gw",
    summary:
      "Định hướng phát triển điện gió ngoài khơi gắn với bảo đảm an ninh năng lượng quốc gia và thu hút đầu tư công nghệ sạch.",
    content:
      "Bộ Công Thương đang hoàn thiện cơ chế thí điểm, khảo sát tiềm năng gió tại các vùng biển trọng điểm nhằm tạo bước chuyển mạnh mẽ cho cơ cấu nguồn điện quốc gia giai đoạn tới.",
    author: "Nguyễn Minh Tuấn",
    category: "Kinh tế",
    publishedAt: daysAgoISO(1, 16, 10),
    views: 15900,
    image: makeThumb("NĂNG LƯỢNG - KINH TẾ", "#0369a1", "#0284c7"),
    homeSlot: "hero-left",
  },
  {
    id: "17",
    title: "Ban Tuyên giáo Trung ương kiện toàn đội ngũ cán bộ cấp vụ",
    slug: "ban-tuyen-giao-trung-uong-kien-toan-doi-ngu-can-bo-cap-vu",
    summary:
      "Hội nghị trao quyết định bổ nhiệm, điều động cán bộ cấp vụ nhằm đáp ứng yêu cầu nhiệm vụ công tác tuyên giáo trong tình hình mới.",
    content:
      "Lãnh đạo Ban Tuyên giáo Trung ương chúc mừng các cán bộ được tín nhiệm giao trọng trách mới, đồng thời đề nghị tiếp tục phát huy tinh thần trách nhiệm, đổi mới phương pháp làm việc.",
    author: "Trần Thu Hà",
    category: "Xây dựng Đảng",
    publishedAt: daysAgoISO(0, 10, 5),
    views: 14200,
    image: makeThumb("HỘI NGHỊ XÂY DỰNG ĐẢNG", "#991b1b", "#dc2626"),
    homeSlot: "party-build",
    hasPhotoIcon: true,
  },
  {
    id: "18",
    title: "Hội nghị công bố quyết định về công tác cán bộ Mặt trận Tổ quốc",
    slug: "hoi-nghi-cong-bo-quyet-dinh-ve-cong-tac-can-bo-mat-tran-to-quoc",
    summary:
      "Ban Thường trực Ủy ban Trung ương Mặt trận Tổ quốc Việt Nam tổ chức hội nghị công bố và trao quyết định về công tác tổ chức cán bộ.",
    content:
      "Các đại biểu đánh giá cao việc kiện toàn bộ máy, tăng cường hiệu lực, hiệu quả hoạt động của hệ thống Mặt trận các cấp trong công tác vận động quần chúng và giám sát phản biện xã hội.",
    author: "Đỗ Quốc Việt",
    category: "Xây dựng Đảng",
    publishedAt: daysAgoISO(1, 11, 30),
    views: 12100,
    image: makeThumb("CÔNG TÁC CÁN BỘ", "#b91c1c", "#ef4444"),
    homeSlot: "party-build",
  },
];

// Định dạng chuỗi ngày ISO sang dạng DD/MM/YYYY HH:mm
export function formatArticleDate(isoDate: string): string {
  const d = new Date(isoDate);
  const pad = (n: number) => (n < 10 ? `0${n}` : `${n}`);
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
}

// Trả về đường dẫn bài viết nội bộ tới trang đọc bài
export function getArticleHref(article: Article): string {
  return `/read/${encodeURIComponent(article.slug || article.id)}`;
}
