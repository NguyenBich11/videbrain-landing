import type { Metadata } from 'next';
import { StaticDocLayout } from '@/components/shared/StaticDocLayout';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: `Chính sách bảo mật — ${siteConfig.name}`,
  description: `Chính sách bảo mật của ${siteConfig.name}.`,
};

export default function PrivacyPage() {
  return (
    <StaticDocLayout
      badge="Pháp lý"
      title="Chính sách bảo mật"
      subtitle={`${siteConfig.name}`}
    >
      <p className="text-brand-muted">
        Nội dung Chính sách bảo mật chính thức đang được cập nhật.
      </p>
    </StaticDocLayout>
  );
}
