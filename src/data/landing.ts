import type { UseCaseId } from '@/config/site';

export interface PainPoint {
  id: string;
  tag: string;
  title: string;
  description: string;
  impact: string;
}

export interface HowItWorksStep {
  step: string;
  title: string;
  description: string;
  outcome: string;
}

export interface UseCaseStage {
  timestamp: string;
  label: string;
  prompt: string;
  outputTitle: string;
  outputLines: string[];
  citation: string;
}

export interface UseCaseItem {
  id: UseCaseId;
  badge: string;
  title: string;
  summary: string;
  durationLabel: string;
  audience: string;
  stages: UseCaseStage[];
}

export interface CoreBenefit {
  id: string;
  title: string;
  description: string;
  badge: string;
}

export interface FeatureGroup {
  id: string;
  name: string;
  subtitle: string;
  items: {
    name: string;
    detail: string;
  }[];
}

export interface SupportedFormatGroup {
  label: string;
  extensions: string[];
}

export interface TrustPillar {
  id: string;
  title: string;
  description: string;
  proof: string;
}

export interface PricingTier {
  id: string;
  name: string;
  usersLabel: string;
  presetUsers: number | null;
  priceLabel: string;
  questionsLabel: string;
  skillsLabel: string;
  storageLabel: string;
  uploadPagesLabel: string;
  maxFileLabel: string;
  popular?: boolean;
  isCustom?: boolean;
}

export const NAV_LINKS = [
  { href: '#cach-hoat-dong', label: 'Cách hoạt động' },
  { href: '#truong-hop-su-dung', label: 'Trường hợp sử dụng' },
  { href: '#tinh-nang', label: 'Tính năng' },
  { href: '#bang-gia', label: 'Bảng giá' },
  { href: '#doanh-nghiep', label: 'Doanh nghiệp' },
] as const;

export const PAIN_POINTS: PainPoint[] = [
  {
    id: 'clause-search',
    tag: 'Tra cứu thủ công',
    title: 'Mất cả buổi dò một điều khoản trong tập tài liệu dày',
    description:
      'Hợp đồng, quy chế, phụ lục hàng trăm trang lưu rải rác qua nhiều phiên bản. Mỗi lần cần đối chiếu, nhân sự phải mở từng file rồi dò từng mục bằng tay.',
    impact: 'Chậm tiến độ phản hồi và dễ bỏ sót điều khoản ngoại lệ.',
  },
  {
    id: 'tribal-knowledge',
    tag: 'Thất thoát tri thức',
    title: 'Kiến thức nằm trong đầu vài người cũ, người mới phải hỏi lại từ đầu',
    description:
      'Quy trình thực tế, tiền lệ xử lý và văn bản tham chiếu chỉ một số nhân sự lâu năm nắm rõ. Khi luân chuyển hoặc nghỉ việc, cả phòng phải dò lại từ đầu.',
    impact: 'Phụ thuộc cá nhân và tốn thời gian đào tạo lặp đi lặp lại.',
  },
  {
    id: 'hallucination-fear',
    tag: 'Rủi ro sai số liệu',
    title: 'Sợ AI bịa số liệu',
    description:
      'Các công cụ AI phổ thông thường tự suy diễn câu trả lời trôi chảy nhưng sai điều khoản, sai con số và không chứng minh được trích từ văn bản nào.',
    impact: 'Không đủ độ tin cậy để đưa vào tờ trình, hợp đồng hay báo cáo.',
  },
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    step: '01',
    title: 'Tải tài liệu lên kho có phân quyền',
    description:
      'Đưa hợp đồng, quy chế, bảng biểu, PDF scan hoặc tài liệu chuyên môn vào kho dùng chung của phòng ban hoặc kho cá nhân riêng tư.',
    outcome: 'Hỗ trợ 15 định dạng tài liệu & hình ảnh, kể cả OCR bản scan.',
  },
  {
    step: '02',
    title: 'Đặt câu hỏi bằng tiếng Việt tự nhiên',
    description:
      'Hỏi trực tiếp trên một văn bản dài hàng nghìn trang, một thư mục chuyên đề cụ thể hoặc toàn bộ kho tri thức được cấp quyền.',
    outcome: 'Hiểu ngữ cảnh tiếng Việt hành chính, pháp lý và kế toán.',
  },
  {
    step: '03',
    title: 'Nhận câu trả lời có dẫn nguồn hoặc xuất file Word',
    description:
      'Mọi nhận định đều gắn trích dẫn nguồn chính xác đến từng tài liệu và số trang; thiếu căn cứ hệ thống sẽ từ chối trả lời thay vì bịa đặt.',
    outcome: 'Xuất thẳng ra file báo cáo Word (.docx) theo sườn mẫu, không chép tay.',
  },
];

export const USE_CASES: UseCaseItem[] = [
  {
    id: 'clause',
    badge: 'Pháp chế · Hợp đồng',
    title: 'Tìm một điều khoản trong tài liệu dài',
    summary:
      'Tra cứu tức thì điều khoản phạt, thời hạn thanh toán hay điều kiện chấm dứt trong tập hồ sơ dày hàng trăm trang và nhảy thẳng tới trang gốc.',
    durationLabel: 'Demo 0:35',
    audience: 'Pháp chế, Thư ký, Trưởng phòng',
    stages: [
      {
        timestamp: '0:00',
        label: 'Chọn kho Hợp đồng 2026 (420 trang)',
        prompt:
          'Điều kiện đơn phương chấm dứt hợp đồng trước hạn và thời hạn báo trước trong Hợp đồng EPC-2026 là gì?',
        outputTitle: 'Đang đối chiếu 4 tài liệu trong chuyên đề Hợp đồng EPC 2026...',
        outputLines: [
          'Quét HD-EPC-2026-BanChinhThuc.pdf (286 trang)',
          'Quét Phu-luc-04-Dieu-khoan-bo-sung.docx (64 trang)',
          'Xác thực đoạn gốc trùng khớp tại Điều 14.2 và Phụ lục 04.',
        ],
        citation: 'Phạm vi tìm kiếm: Kho dùng chung / Pháp chế',
      },
      {
        timestamp: '0:18',
        label: 'Trả lời kèm trích dẫn từng điều khoản',
        prompt:
          'Điều kiện đơn phương chấm dứt hợp đồng trước hạn và thời hạn báo trước trong Hợp đồng EPC-2026 là gì?',
        outputTitle: 'Kết quả đối chiếu có dẫn nguồn trực tiếp',
        outputLines: [
          '• Thời hạn báo trước tối thiểu: 30 ngày làm việc bằng văn bản [1].',
          '• Điều kiện miễn phạt: bên vi phạm không khắc phục sau 15 ngày kể từ thông báo lần 1 [1].',
          '• Ngoại lệ bất khả kháng: áp dụng gia hạn tối đa 45 ngày theo Phụ lục 04 [2].',
        ],
        citation: '[1] HD-EPC-2026.pdf · Trang 118, Điều 14.2 · [2] Phu-luc-04.docx · Trang 9',
      },
      {
        timestamp: '0:35',
        label: 'Kiểm chứng nguyên văn bản gốc',
        prompt: 'Mở trích đoạn gốc Điều 14.2 để đưa vào biên bản rà soát',
        outputTitle: 'Trích đoạn nguyên văn từ tài liệu gốc',
        outputLines: [
          '“Điều 14.2: Một bên có quyền đơn phương chấm dứt Hợp đồng khi thông báo bằng văn bản trước ít nhất ba mươi (30) ngày làm việc…”',
          'Trạng thái xác thực: Khớp 100% văn bản lưu kho · Không phát hiện nội dung suy diễn.',
        ],
        citation: 'Nguồn xác thực: HD-EPC-2026-BanChinhThuc.pdf · Trang 118',
      },
    ],
  },
  {
    id: 'compare',
    badge: 'Hành chính · Kế toán',
    title: 'Tóm tắt và đối chiếu nhiều tài liệu',
    summary:
      'Tổng hợp điểm mới và lập bảng so sánh giữa nhiều phiên bản quy chế, chính sách hoặc phụ lục khác nhau mà không bỏ sót thay đổi nhỏ.',
    durationLabel: 'Demo 0:40',
    audience: 'Kế toán, Hành chính, Quản lý cấp trung',
    stages: [
      {
        timestamp: '0:00',
        label: 'Chọn 3 văn bản quy chế cần đối chiếu',
        prompt:
          'So sánh định mức công tác phí và thẩm quyền duyệt chi giữa Quy chế Tài chính 2025 và Dự thảo 2026.',
        outputTitle: 'Đang tổng hợp 3 tài liệu trong thư mục Tài chính nội bộ...',
        outputLines: [
          'Quy-che-tai-chinh-2025.pdf (92 trang · có trang scan OCR)',
          'Du-thao-quy-che-2026-v3.docx (104 trang)',
          'Phu-luc-dinh-muc-2026.xlsx (4 sheet)',
        ],
        citation: 'Chế độ: Hỏi đáp theo chuyên đề (3 tài liệu)',
      },
      {
        timestamp: '0:22',
        label: 'Xuất bảng so sánh từng tiêu chí',
        prompt:
          'So sánh định mức công tác phí và thẩm quyền duyệt chi giữa Quy chế Tài chính 2025 và Dự thảo 2026.',
        outputTitle: '3 điểm thay đổi trọng yếu giữa 2025 và Dự thảo 2026',
        outputLines: [
          '• Lưu trú nội địa: 1.200.000đ/đêm (2025) → 1.500.000đ/đêm (2026) [1][2].',
          '• Hạn mức Trưởng phòng tự duyệt: giữ nguyên 20.000.000đ/đợt chi [2].',
          '• Chứng từ hoàn ứng: rút thời hạn nộp từ 10 ngày xuống 05 ngày làm việc [2][3].',
        ],
        citation: '[1] QC-2025.pdf tr.34 · [2] Du-thao-2026.docx tr.41 · [3] Phu-luc.xlsx Sheet 2',
      },
      {
        timestamp: '0:40',
        label: 'Kiểm soát thiếu căn cứ',
        prompt: 'Dự thảo 2026 có quy định phụ cấp công tác nước ngoài theo bậc quản lý không?',
        outputTitle: 'Hệ thống từ chối suy diễn do thiếu căn cứ',
        outputLines: [
          '“Không tìm thấy quy định phụ cấp công tác nước ngoài theo bậc quản lý trong 3 tài liệu đã chọn.”',
          'Gợi ý: Tải bổ sung Phụ lục công tác nước ngoài vào kho chuyên đề để tra cứu.',
        ],
        citation: 'Chính sách bám nguồn: Thiếu căn cứ → Từ chối trả lời',
      },
    ],
  },
  {
    id: 'report',
    badge: 'Báo cáo · Sườn mẫu Word',
    title: 'Xuất báo cáo theo mẫu',
    summary:
      'Nạp sườn file Word mẫu của tổ chức, VIDEBrain KM tự tổng hợp thông tin có nguồn từ kho tài liệu và xuất file `.docx` hoàn chỉnh, không chép tay.',
    durationLabel: 'Demo 0:42',
    audience: 'Trưởng phòng, Thư ký, Ban điều hành',
    stages: [
      {
        timestamp: '0:00',
        label: 'Nạp sườn file Word mẫu của phòng',
        prompt:
          'Lập Báo cáo rà soát tuân thủ Quý IV theo sườn file Mau-Bao-Cao-Tuan-Thu.docx từ toàn bộ tài liệu trong chuyên đề Kiểm soát nội bộ.',
        outputTitle: 'Nhận diện cấu trúc sườn mẫu (4 phần · 2 bảng tổng hợp)',
        outputLines: [
          'Phần I: Tóm tắt điều hành & phạm vi rà soát',
          'Phần II: Bảng đối chiếu hạng mục tuân thủ và dẫn chiếu văn bản',
          'Phần III: Rủi ro tồn đọng & Kiến nghị trình Ban giám đốc',
        ],
        citation: 'Skill sử dụng: Tạo báo cáo theo sườn file mẫu (trừ 1 lượt skill)',
      },
      {
        timestamp: '0:24',
        label: 'Điền dữ liệu kèm chú thích nguồn',
        prompt:
          'Lập Báo cáo rà soát tuân thủ Quý IV theo sườn file Mau-Bao-Cao-Tuan-Thu.docx...',
        outputTitle: 'Hoàn thiện nội dung đúng bố cục sườn mẫu',
        outputLines: [
          '• Tự động trích xuất 18 chỉ tiêu từ 6 báo cáo bộ phận và đối chiếu nguồn.',
          '• Đánh dấu rõ 02 mục còn thiếu số liệu gốc để người phụ trách bổ sung.',
          '• Giữ nguyên phông chữ, tiêu đề mục, bảng biểu và chân trang của mẫu.',
        ],
        citation: 'Dẫn nguồn tự động: 14 chú thích cuối trang kèm tên file gốc',
      },
      {
        timestamp: '0:42',
        label: 'Tải xuống file Word sẵn sàng trình ký',
        prompt: 'Xuất file .docx hoàn chỉnh',
        outputTitle: 'Bao-cao-tuan-thu-Q4-2026-VIDEBrainKM.docx · Sẵn sàng tải xuống',
        outputLines: [
          'Dung lượng: 184 KB · 9 trang · Định dạng Microsoft Word (.docx)',
          'Không cần sao chép thủ công từ màn hình chat — mở chỉnh sửa ngay trên Word.',
        ],
        citation: 'Xuất báo cáo Word trực tiếp · Lưu lịch sử tại kho cá nhân',
      },
    ],
  },
];

export const CORE_BENEFITS: CoreBenefit[] = [
  {
    id: 'shared-kb',
    badge: 'Lợi ích 01',
    title: 'Kho tri thức dùng chung cho cả phòng',
    description:
      'Tập trung quy trình, quy chế, hợp đồng và biểu mẫu của phòng ban vào một kho thống nhất — ai được phân quyền cũng tự hỏi và tra cứu ngay được.',
  },
  {
    id: 'private-kb',
    badge: 'Lợi ích 02',
    title: 'Kho cá nhân riêng tư',
    description:
      'Mỗi nhân sự có không gian lưu trữ và hỏi đáp tài liệu riêng phục vụ công việc cá nhân — người khác tuyệt đối không đọc được.',
  },
  {
    id: 'rbac',
    badge: 'Lợi ích 03',
    title: 'Phân quyền theo vai trò',
    description:
      'Quản trị viên chủ động quyết định người dùng hoặc vai trò nào được xem, tải lên hay quản trị từng thư mục và chuyên đề tài liệu.',
  },
  {
    id: 'word-export',
    badge: 'Lợi ích 04',
    title: 'Xuất báo cáo ra file Word',
    description:
      'Tổng hợp nội dung và xuất thẳng ra tệp báo cáo Word (.docx) đúng cấu trúc sườn mẫu của tổ chức, không phải chép tay từ màn hình.',
  },
];

export const FEATURE_GROUPS: FeatureGroup[] = [
  {
    id: 'knowledge',
    name: 'Quản lý tri thức',
    subtitle: '4 tính năng tổ chức & kiểm soát kho tài liệu nội bộ',
    items: [
      {
        name: 'Kho dùng chung',
        detail: 'Kho tri thức chung cho phòng ban và tổ chức, ai được cấp quyền đều tra cứu được.',
      },
      {
        name: 'Kho cá nhân',
        detail: 'Không gian lưu trữ và hỏi đáp tài liệu riêng tư, người khác không đọc được.',
      },
      {
        name: 'Phân quyền theo người dùng, vai trò',
        detail: 'Quản trị viên kiểm soát chi tiết ai được xem và thao tác trên từng nhóm tài liệu.',
      },
      {
        name: 'Quản lý theo thư mục, chuyên đề',
        detail: 'Sắp xếp văn bản khoa học theo phòng ban, dự án, hợp đồng hoặc chuyên đề nghiệp vụ.',
      },
    ],
  },
  {
    id: 'qa',
    name: 'Hỏi đáp',
    subtitle: '3 tính năng tra cứu sâu & bảo đảm trung thực nguồn',
    items: [
      {
        name: 'Hỏi đáp văn bản dài hàng nghìn trang',
        detail: 'Xử lý tập hồ sơ, quy chế và hợp đồng dung lượng lớn mà không bỏ sót chi tiết.',
      },
      {
        name: 'Hỏi đáp theo chuyên đề hoặc trên toàn bộ kho',
        detail: 'Linh hoạt khoanh vùng theo một chuyên đề cụ thể hoặc tìm xuyên suốt toàn bộ kho được phân quyền.',
      },
      {
        name: 'Trích dẫn nguồn, thiếu căn cứ thì từ chối trả lời',
        detail: 'Mọi câu trả lời đều kèm dẫn nguồn rõ ràng; khi tài liệu không có dữ liệu, hệ thống từ chối trả lời thay vì suy diễn.',
      },
    ],
  },
  {
    id: 'reports',
    name: 'Báo cáo và file',
    subtitle: '7 tính năng xử lý tài liệu văn phòng & xuất báo cáo',
    items: [
      {
        name: 'Xuất báo cáo Word',
        detail: 'Xuất trực tiếp kết quả tổng hợp thành file báo cáo Word chuyên nghiệp.',
      },
      {
        name: 'Tạo báo cáo theo sườn file mẫu',
        detail: 'Bám sát bố cục, đề mục và bảng biểu từ file mẫu có sẵn của doanh nghiệp.',
      },
      {
        name: 'Nghiên cứu sâu',
        detail: 'Tổng hợp, đối chiếu nhiều nguồn tài liệu liên quan để giải quyết câu hỏi phức tạp.',
      },
      {
        name: 'Đọc, tạo, sửa DOCX',
        detail: 'Làm việc trọn vòng đời với văn bản Word nội bộ ngay trong quy trình hỏi đáp.',
      },
      {
        name: 'Đọc, tạo PPTX',
        detail: 'Trích xuất thông tin từ bài thuyết trình và tạo nhanh khung slide PowerPoint.',
      },
      {
        name: 'Đọc, tạo PDF (kể cả OCR bản scan)',
        detail: 'Nhận diện văn bản tiếng Việt từ tài liệu PDF scan, hợp đồng đóng dấu và tạo file PDF.',
      },
      {
        name: 'Đọc và tóm tắt file',
        detail: 'Nắm nhanh ý chính, điều khoản trọng yếu và số liệu cốt lõi từ nhiều định dạng file.',
      },
    ],
  },
];

export const SUPPORTED_FORMATS: SupportedFormatGroup[] = [
  {
    label: 'Tài liệu & dữ liệu (8 định dạng)',
    extensions: ['csv', 'xlsx', 'docx', 'pptx', 'pdf', 'html', 'txt', 'md'],
  },
  {
    label: 'Hình ảnh & bản scan (7 định dạng)',
    extensions: ['png', 'jpg', 'gif', 'webp', 'bmp', 'tiff', 'svg'],
  },
];

export const TRUST_PILLARS: TrustPillar[] = [
  {
    id: 'grounded',
    title: 'Câu trả lời bám nguồn, thiếu dữ liệu thì từ chối',
    description:
      'Mọi thông tin trả ra đều gắn trích dẫn đối chiếu trực tiếp với văn bản nội bộ. Khi kho tri thức chưa có căn cứ, VIDEBrain KM thẳng thắn từ chối trả lời thay vì bịa đặt.',
    proof: 'Kiểm chứng được từng điều khoản & số trang',
  },
  {
    id: 'permissions',
    title: 'Phân quyền chặt chẽ theo tổ chức',
    description:
      'Tách biệt rạch ròi kho dùng chung và kho cá nhân riêng tư; quản trị viên phân quyền linh hoạt theo người dùng, vai trò và chuyên đề để bảo vệ tài liệu nhạy cảm.',
    proof: 'Đúng người chỉ thấy đúng phạm vi dữ liệu',
  },
  {
    id: 'vietnam-team',
    title: 'Sản phẩm Việt Nam, đội triển khai trong nước',
    description:
      'Phát triển cho bài toán quản trị tri thức tiếng Việt của doanh nghiệp và cơ quan trong nước, đi kèm đội ngũ kỹ thuật hỗ trợ triển khai và đào tạo trực tiếp.',
    proof: 'Hỗ trợ nhanh trong nước · Phản hồi trong 24 giờ',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'individual',
    name: 'Cá nhân (1 người)',
    usersLabel: '1 người',
    presetUsers: 1,
    priceLabel: '500.000đ',
    questionsLabel: '300',
    skillsLabel: '20',
    storageLabel: '5 GB',
    uploadPagesLabel: '3.000',
    maxFileLabel: '50 MB / 300 trang',
  },
  {
    id: 'team-10',
    name: 'Nhóm 10 người',
    usersLabel: '10 người',
    presetUsers: 10,
    priceLabel: '5.000.000đ',
    questionsLabel: '3.000',
    skillsLabel: '200',
    storageLabel: '50 GB',
    uploadPagesLabel: '30.000',
    maxFileLabel: '100 MB / 500 trang',
    popular: true,
  },
  {
    id: 'team-50',
    name: 'Nhóm 50 người',
    usersLabel: '50 người',
    presetUsers: 50,
    priceLabel: '25.000.000đ',
    questionsLabel: '15.000',
    skillsLabel: '1.000',
    storageLabel: '250 GB',
    uploadPagesLabel: '150.000',
    maxFileLabel: '200 MB / 1.000 trang',
  },
  {
    id: 'team-100',
    name: 'Nhóm 100 người',
    usersLabel: '100 người',
    presetUsers: 100,
    priceLabel: '50.000.000đ',
    questionsLabel: '30.000',
    skillsLabel: '2.000',
    storageLabel: '500 GB',
    uploadPagesLabel: '300.000',
    maxFileLabel: '200 MB / 1.000 trang',
  },
  {
    id: 'custom',
    name: 'Tùy chỉnh (liên hệ)',
    usersLabel: 'Trên 100 người / Tại chỗ',
    presetUsers: null,
    priceLabel: 'Liên hệ báo giá',
    questionsLabel: 'Tùy chỉnh',
    skillsLabel: 'Tùy chỉnh',
    storageLabel: 'Tùy chỉnh',
    uploadPagesLabel: 'Tùy chỉnh',
    maxFileLabel: 'Tùy chỉnh',
    isCustom: true,
  },
];

export const PRICING_NOTES: string[] = [
  'Trần 40 câu/ngày/người, quản trị viên chỉnh được. Mọi loại skill trừ 1 lượt.',
  'Thanh toán theo tháng. Ưu đãi đề xuất: khách mới giảm 50% tháng đầu.',
  'Dịch vụ phần mềm không chịu VAT.',
  'Tổ chức lớn và triển khai tại chỗ: Liên hệ báo giá.',
];
