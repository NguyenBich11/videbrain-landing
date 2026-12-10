import Link from 'next/link';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { HeroProductMockup } from './HeroProductMockup';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-brand-stone bg-gradient-to-b from-brand-ivory via-white to-white"
    >
      {/* Subtle warm radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-brand-amber/10 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-14 lg:px-8 lg:pt-16">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-amber/40 bg-brand-amberSoft px-3.5 py-1.5 text-xs font-semibold text-brand-terracotta sm:text-sm">
            <ShieldCheck className="h-4 w-4 text-brand-terracotta" aria-hidden="true" />
            <span>Trợ lý AI quản trị tri thức cho tổ chức</span>
          </div>

          <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-brand-espressoDeep sm:text-5xl sm:leading-[1.15]">
            {siteConfig.heroTitle}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-brand-body sm:text-lg">
            Đưa tài liệu nội bộ vào kho có phân quyền, hỏi bằng tiếng Việt, nhận
            câu trả lời kèm trích dẫn nguồn và xuất báo cáo Word ngay lập tức —{' '}
            <strong className="font-semibold text-brand-terracotta">
              {siteConfig.tagline}
            </strong>
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href={siteConfig.trialSignupUrl}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-brand-amber px-7 text-base font-semibold text-brand-espressoDeep shadow-sm transition-colors hover:bg-brand-amberHover sm:w-auto"
            >
              Dùng thử ngay
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={siteConfig.demoAnchor}
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-xl border border-brand-stone bg-white px-7 text-base font-semibold text-brand-espresso transition-colors hover:border-brand-terracotta/40 hover:bg-brand-ivory sm:w-auto"
            >
              Đặt lịch demo doanh nghiệp
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-brand-muted sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-brand-terracotta" aria-hidden="true" />
              Phân quyền theo phòng ban &amp; vai trò
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-brand-terracotta" aria-hidden="true" />
              Thiếu căn cứ thì từ chối trả lời
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-brand-terracotta" aria-hidden="true" />
              Xuất báo cáo Word theo sườn mẫu
            </span>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-5xl sm:mt-12">
          <HeroProductMockup />
        </div>
      </div>
    </section>
  );
}
