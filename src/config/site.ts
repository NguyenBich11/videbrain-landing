export type UseCaseId = 'clause' | 'compare' | 'report';

export interface SiteConfig {
  name: string;
  fullName: string;
  tagline: string;
  heroTitle: string;
  heroSubtitle: string;
  trialSignupUrl: string;
  demoAnchor: string;
  contact: {
    email: string;
    phone: string;
    phoneHref: string;
    address: string;
    workingHours: string;
  };
  legalLinks: {
    terms: string;
    privacy: string;
    cancellation: string;
  };
  socialLinks: {
    facebook: string;
    linkedin: string;
  };
  /**
   * Drop-in media slots: set to a path under `/images/` or `/videos/`
   * (e.g. `'/images/hero-real.png'` or `'/videos/usecase-clause.mp4'`)
   * to automatically swap interactive mockups for production screenshots & screen recordings.
   */
  media: {
    heroScreenshotSrc: string | null;
    useCaseVideoSrcs: Record<UseCaseId, string | null>;
  };
}

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

export function withBasePath(path: string, basePath: string = BASE_PATH): string {
  if (!path || !basePath) return path;
  if (
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('mailto:') ||
    path.startsWith('tel:') ||
    path.startsWith('#')
  ) {
    return path;
  }
  const cleanBase = basePath.endsWith('/') ? basePath.slice(0, -1) : basePath;
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${cleanBase}${cleanPath}`;
}

export const siteConfig: SiteConfig = {
  name: 'VIDEBrain KM',
  fullName: 'VIDEBrain KM — Knowledge Management',
  tagline: 'Tri thức đúng nguồn, quyết định đúng hướng.',
  heroTitle: 'Hỏi thẳng vào tài liệu của bạn. Trả lời có dẫn nguồn, không bịa.',
  heroSubtitle:
    'Trợ lý AI quản trị tri thức cho tổ chức: đưa tài liệu nội bộ vào kho có phân quyền, hỏi bằng tiếng Việt, nhận câu trả lời kèm trích dẫn nguồn và xuất báo cáo Word ngay lập tức.',
  // Static registration link — update to production signup URL before launch
  trialSignupUrl: '/dang-ky',
  demoAnchor: '#doanh-nghiep',
  // Placeholder contact details for executive preview — update before public launch
  contact: {
    email: 'contact@videbrain.vn',
    phone: '0900 000 000',
    phoneHref: 'tel:+84900000000',
    address: 'TP. Hồ Chí Minh, Việt Nam',
    workingHours: 'Thứ 2 – Thứ 6 · 08:30 – 17:30',
  },
  legalLinks: {
    terms: '/dieu-khoan-su-dung',
    privacy: '/chinh-sach-bao-mat',
    cancellation: '/chinh-sach-huy-va-hoan-tien',
  },
  socialLinks: {
    facebook: 'https://www.facebook.com/profile.php?id=61596140511452',
    linkedin:
      'https://www.linkedin.com/company/videbrain-organizational-second-brain/',
  },
  media: {
    heroScreenshotSrc: null,
    useCaseVideoSrcs: {
      clause: null,
      compare: null,
      report: null,
    },
  },
};
