'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowRight } from 'lucide-react';
import { siteConfig, withBasePath } from '@/config/site';
import { NAV_LINKS } from '@/data/landing';

interface NavbarProps {
  /** Use true on secondary routes (/dang-ky, legal pages) so hash links navigate back to /#section */
  isSubpage?: boolean;
}

export function Navbar({ isSubpage = false }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const resolveHref = (hashHref: string) =>
    isSubpage ? withBasePath(`/${hashHref}`) : hashHref;

  return (
    <header className="sticky top-0 z-50 border-b border-brand-stone bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-[72px] sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber focus-visible:ring-offset-2 rounded"
          aria-label={siteConfig.fullName}
        >
          {/* Vector SVG logo extracted directly from VIDEBrain Logo.pdf */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={withBasePath('/images/brand/logo-light.svg')}
            alt={siteConfig.name}
            width={185}
            height={36}
            className="h-8 w-auto sm:h-9"
          />
        </Link>

        <nav
          aria-label="Điều hướng chính"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={resolveHref(item.href)}
              className="text-sm font-medium text-brand-body transition-colors hover:text-brand-terracotta"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={resolveHref(siteConfig.demoAnchor)}
            className="inline-flex h-10 items-center justify-center rounded-lg border border-brand-stone bg-white px-4 text-sm font-semibold text-brand-espresso transition-colors hover:border-brand-terracotta/50 hover:bg-brand-ivory"
          >
            Đặt lịch demo
          </a>
          <Link
            href={siteConfig.trialSignupUrl}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-brand-amber px-4 text-sm font-semibold text-brand-espressoDeep shadow-sm transition-colors hover:bg-brand-amberHover"
          >
            Dùng thử ngay
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-brand-stone bg-white text-brand-espresso transition-colors hover:bg-brand-ivory lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-brand-stone bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden"
        >
          <nav aria-label="Điều hướng di động" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={resolveHref(item.href)}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-brand-espresso transition-colors hover:bg-brand-ivory"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-brand-stone pt-4">
            <Link
              href={siteConfig.trialSignupUrl}
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-brand-amber px-4 text-sm font-semibold text-brand-espressoDeep transition-colors hover:bg-brand-amberHover"
            >
              Dùng thử ngay
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={resolveHref(siteConfig.demoAnchor)}
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg border border-brand-stone bg-white px-4 text-sm font-semibold text-brand-espresso transition-colors hover:bg-brand-ivory"
            >
              Đặt lịch demo doanh nghiệp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
