import type { Metadata } from 'next';
import { StaticDocLayout } from '@/components/shared/StaticDocLayout';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: `Điều khoản sử dụng — ${siteConfig.name}`,
  description: `Điều khoản sử dụng dịch vụ ${siteConfig.name}.`,
};

export default function TermsPage() {
  return (
    <StaticDocLayout
      badge="Pháp lý"
      title="Điều khoản sử dụng"
      subtitle={`${siteConfig.name}`}
    >
      <p className="text-brand-muted">
        Nội dung Điều khoản sử dụng chính thức đang được cập nhật.
      </p>
    </StaticDocLayout>
  );
}
