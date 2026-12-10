import Link from 'next/link';
import { ArrowLeft, Info } from 'lucide-react';
import { Navbar } from '@/components/landing/Navbar';
import { Footer } from '@/components/landing/Footer';

interface StaticDocLayoutProps {
  badge: string;
  title: string;
  subtitle: string;
  draftNotice?: string;
  children: React.ReactNode;
}

export function StaticDocLayout({
  badge,
  title,
  subtitle,
  draftNotice,
  children,
}: StaticDocLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-brand-ivory text-brand-body">
      <Navbar isSubpage />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-terracotta transition-colors hover:text-brand-espressoDeep"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Quay lại trang chủ VIDEBrain KM
        </Link>

        <div className="mt-6 rounded-2xl border border-brand-stone bg-white p-6 shadow-card sm:p-10">
          <span className="inline-flex rounded-full bg-brand-amberSoft px-3 py-1 text-xs font-semibold text-brand-terracotta">
            {badge}
          </span>
          <h1 className="mt-3 text-2xl font-bold tracking-tight text-brand-espressoDeep sm:text-3xl">
            {title}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-brand-muted sm:text-base">
            {subtitle}
          </p>

          {draftNotice && (
            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-brand-amber/50 bg-brand-amberSoft/70 px-4 py-3 text-xs leading-relaxed text-brand-espressoDeep sm:text-sm">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-terracotta" />
              <span>{draftNotice}</span>
            </div>
          )}

          <div className="mt-8 space-y-6 border-t border-brand-stone pt-7 text-sm leading-relaxed text-brand-body">
            {children}
          </div>
        </div>
      </main>

      <Footer isSubpage />
    </div>
  );
}
