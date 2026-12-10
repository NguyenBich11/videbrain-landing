import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';
import { StaticDocLayout } from '@/components/shared/StaticDocLayout';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: `Dùng thử ${siteConfig.name}`,
  description: `Bắt đầu dùng thử ${siteConfig.name} cho cá nhân hoặc nhóm nhỏ.`,
};

export default function TrialSignupPage() {
  return (
    <StaticDocLayout
      badge="Tự đăng ký dùng thử · Link tĩnh"
      title={`Bắt đầu trải nghiệm ${siteConfig.name}`}
      subtitle="Dành cho cá nhân và nhóm nhỏ muốn kiểm chứng khả năng hỏi đáp có dẫn nguồn và xuất báo cáo Word trực tiếp trên tài liệu nội bộ."
      draftNotice="Trang đích tĩnh dùng cho bản xem trước trình Ban giám đốc. Khi phát hành chính thức, chỉ cần cập nhật đường dẫn trialSignupUrl trong src/config/site.ts để trỏ thẳng tới cổng đăng ký ứng dụng."
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-brand-stone bg-brand-ivory/60 p-5">
          <h2 className="text-base font-bold text-brand-espressoDeep">
            Quyền lợi khi dùng thử
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm text-brand-body">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-terracotta" />
              <span>
                Tạo kho dùng chung phòng ban và kho cá nhân riêng tư tách biệt.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-terracotta" />
              <span>
                Tải lên tài liệu PDF (kể cả OCR scan), DOCX, XLSX, PPTX và hỏi
                đáp tiếng Việt có dẫn nguồn.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-terracotta" />
              <span>
                Xuất báo cáo Word (.docx) theo sườn mẫu, không cần chép tay.
              </span>
            </li>
          </ul>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-brand-amber/40 bg-brand-amberSoft/40 p-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-terracotta">
              <ShieldCheck className="h-4 w-4" />
              Triển khai cho phòng ban &amp; tổ chức (5–100+ người)
            </div>
            <p className="mt-2 text-sm leading-relaxed text-brand-espressoDeep">
              Nếu tổ chức cần phân quyền đa tầng, thử nghiệm trên bộ tài liệu
              riêng hoặc triển khai tại chỗ (On-premise), hãy đặt lịch demo để
              đội ngũ kỹ thuật hỗ trợ trực tiếp.
            </p>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/#doanh-nghiep"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-brand-amber px-5 text-sm font-semibold text-brand-espressoDeep transition-colors hover:bg-brand-amberHover"
            >
              Đặt lịch demo doanh nghiệp
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/#bang-gia"
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-brand-stone bg-white px-4 text-sm font-semibold text-brand-espresso hover:bg-brand-ivory"
            >
              Xem bảng giá
            </Link>
          </div>
        </div>
      </div>
    </StaticDocLayout>
  );
}
