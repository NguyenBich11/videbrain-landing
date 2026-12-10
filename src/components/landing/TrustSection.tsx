import { BookCheck, KeyRound, MapPin } from 'lucide-react';
import { TRUST_PILLARS } from '@/data/landing';

const TRUST_ICONS = [BookCheck, KeyRound, MapPin];

export function TrustSection() {
  return (
    <section
      id="tin-cay"
      className="border-b border-brand-stone bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-terracotta">
            Nền tảng tin cậy cho doanh nghiệp &amp; cơ quan
          </p>
          <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-brand-espressoDeep sm:text-3xl">
            Thiết kế để tổ chức yên tâm đưa tài liệu thật vào vận hành
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TRUST_PILLARS.map((pillar, idx) => {
            const Icon = TRUST_ICONS[idx] ?? BookCheck;
            return (
              <article
                key={pillar.id}
                className="flex flex-col justify-between rounded-2xl border border-brand-stone bg-brand-ivory/40 p-6 shadow-card"
              >
                <div>
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-espresso text-brand-amber">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold leading-snug text-brand-espressoDeep">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-brand-body">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-brand-stone pt-3.5 text-xs font-semibold text-brand-terracotta">
                  {pillar.proof}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
