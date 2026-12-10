import Link from 'next/link';
import { siteConfig, withBasePath } from '@/config/site';
import { NAV_LINKS } from '@/data/landing';

interface FooterProps {
  isSubpage?: boolean;
}

export function Footer({ isSubpage = false }: FooterProps) {
  const resolveHref = (hashHref: string) =>
    isSubpage ? withBasePath(`/${hashHref}`) : hashHref;

  return (
    <footer className="bg-brand-espresso text-white/85">
      <div className="mx-auto max-w-7xl px-4 pb-6 pt-10 sm:px-6 sm:pb-8 sm:pt-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block" aria-label={siteConfig.fullName}>
              {/* Dark-surface vector SVG logo adapted for bg-brand-espresso (#2F221A) */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={withBasePath('/images/brand/logo-dark.svg')}
                alt={siteConfig.fullName}
                width={226}
                height={44}
                className="h-10 w-auto sm:h-11"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm font-semibold text-brand-amber">
              {siteConfig.tagline}
            </p>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-white/70">
              Trợ lý AI quản trị tri thức cho tổ chức: kho tài liệu nội bộ có
              phân quyền, hỏi đáp tiếng Việt có trích dẫn nguồn và xuất báo cáo
              Word.
            </p>
          </div>

          {/* Navigation column (2 columns) */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Sản phẩm
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={resolveHref(item.href)}
                    className="text-white/75 transition-colors hover:text-brand-amber"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  href={siteConfig.trialSignupUrl}
                  className="font-semibold text-brand-amber transition-colors hover:text-brand-amberBright"
                >
                  Dùng thử ngay
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Liên hệ
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li>
                <a
                  href={siteConfig.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="VIDEBrain KM trên Facebook"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-brand-amber"
                >
                  <svg
                    className="h-4 w-4 shrink-0 fill-current text-brand-amber"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.84c0-2.52 1.49-3.91 3.78-3.91 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.44 2.91h-2.34V22c4.78-.76 8.43-4.92 8.43-9.94Z" />
                  </svg>
                  <span>Facebook</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="VIDEBrain KM trên LinkedIn"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-brand-amber"
                >
                  <svg
                    className="h-4 w-4 shrink-0 fill-current text-brand-amber"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                  </svg>
                  <span>LinkedIn</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Legal column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Pháp lý &amp; Chính sách
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href={siteConfig.legalLinks.terms}
                  className="text-white/75 transition-colors hover:text-brand-amber"
                >
                  Điều khoản sử dụng
                </Link>
              </li>
              <li>
                <Link
                  href={siteConfig.legalLinks.privacy}
                  className="text-white/75 transition-colors hover:text-brand-amber"
                >
                  Chính sách bảo mật
                </Link>
              </li>
              <li>
                <Link
                  href={siteConfig.legalLinks.cancellation}
                  className="text-white/75 transition-colors hover:text-brand-amber"
                >
                  Chính sách hủy và hoàn tiền
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-1.5 border-t border-white/10 pt-5 text-center text-xs text-white/60 sm:mt-10 sm:flex-row sm:gap-3 sm:pt-6 sm:text-left">
          <p>© 2026 {siteConfig.name}. Bảo lưu mọi quyền.</p>
          <p>Dịch vụ phần mềm không chịu VAT · Sản phẩm phát triển tại Việt Nam</p>
        </div>
      </div>
    </footer>
  );
}
