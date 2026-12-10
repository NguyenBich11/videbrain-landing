import type { Metadata } from 'next';
import { StaticDocLayout } from '@/components/shared/StaticDocLayout';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: `Chính sách hủy và hoàn tiền — ${siteConfig.name}`,
  description: `Chính sách hủy và hoàn tiền của ${siteConfig.name}.`,
};

export default function CancellationPage() {
  return (
    <StaticDocLayout
      badge="Pháp lý"
      title="Chính sách hủy và hoàn tiền"
      subtitle={`${siteConfig.name}`}
    >
      <p className="text-brand-muted">
        Nội dung Chính sách hủy và hoàn tiền chính thức đang được cập nhật.
      </p>
    </StaticDocLayout>
  );
}
