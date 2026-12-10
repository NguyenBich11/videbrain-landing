import { Clock, UsersRound, ShieldAlert } from 'lucide-react';
import { PAIN_POINTS } from '@/data/landing';

const PAIN_ICONS = [Clock, UsersRound, ShieldAlert];

export function PainPointsSection() {
  return (
    <section
      id="noi-dau"
      className="border-b border-brand-stone bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-terracotta">
            Thực trạng tại nhiều tổ chức
          </p>
          <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-brand-espressoDeep sm:text-3xl">
            Ba điểm nghẽn khiến phòng ban mất hàng giờ mỗi ngày cho tài liệu nội bộ
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PAIN_POINTS.map((item, idx) => {
            const Icon = PAIN_ICONS[idx] ?? Clock;
            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-brand-stone bg-brand-ivory/50 p-6 shadow-card transition-colors hover:border-brand-amber/60"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-terracottaSoft text-brand-terracotta">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand-muted ring-1 ring-brand-stone">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold leading-snug text-brand-espressoDeep">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-brand-body">
                    {item.description}
                  </p>
                </div>

                <p className="mt-5 border-t border-brand-stone pt-3.5 text-xs font-medium text-brand-terracotta">
                  {item.impact}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
