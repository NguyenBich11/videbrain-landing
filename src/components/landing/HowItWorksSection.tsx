import { UploadCloud, MessageSquareText, FileCheck2 } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '@/data/landing';

const STEP_ICONS = [UploadCloud, MessageSquareText, FileCheck2];

export function HowItWorksSection() {
  return (
    <section
      id="cach-hoat-dong"
      className="border-b border-brand-stone bg-brand-ivory py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-terracotta">
            Cách hoạt động
          </p>
          <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-brand-espressoDeep sm:text-3xl">
            3 bước biến kho tài liệu thành trợ lý tra cứu đáng tin cậy
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-brand-body sm:text-base">
            Thiết kế gọn gàng cho trưởng phòng, pháp chế, hành chính, kế toán và
            thư ký — bắt đầu dùng ngay không cần đội kỹ thuật cấu hình phức tạp.
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((item, idx) => {
            const Icon = STEP_ICONS[idx] ?? UploadCloud;
            return (
              <li
                key={item.step}
                className="relative flex flex-col justify-between rounded-2xl border border-brand-stone bg-white p-6 shadow-card"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-espresso text-brand-amber">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-2xl font-bold text-brand-stone">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-brand-espressoDeep">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-brand-body">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 rounded-xl bg-brand-amberSoft/70 px-3.5 py-2.5 text-xs font-medium text-brand-espressoDeep">
                  {item.outcome}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
