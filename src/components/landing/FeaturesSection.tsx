'use client';

import { useState } from 'react';
import {
  Folders,
  Lock,
  ShieldCheck,
  FileOutput,
  ChevronDown,
  ChevronUp,
  Check,
  Files,
} from 'lucide-react';
import {
  CORE_BENEFITS,
  FEATURE_GROUPS,
  SUPPORTED_FORMATS,
} from '@/data/landing';

const BENEFIT_ICONS = [Folders, Lock, ShieldCheck, FileOutput];

export function FeaturesSection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      id="tinh-nang"
      className="border-b border-brand-stone bg-brand-ivory py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-terracotta">
            Lợi ích &amp; Tính năng chính thức
          </p>
          <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-brand-espressoDeep sm:text-3xl">
            Đủ công cụ cho phòng ban quản trị tri thức và xuất báo cáo chuẩn
          </h2>
        </div>

        {/* 4 Core Benefits */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {CORE_BENEFITS.map((benefit, idx) => {
            const Icon = BENEFIT_ICONS[idx] ?? Folders;
            return (
              <article
                key={benefit.id}
                className="flex gap-4 rounded-2xl border border-brand-stone bg-white p-6 shadow-card"
              >
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-amberSoft text-brand-terracotta ring-1 ring-brand-amber/30">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-brand-muted">
                    {benefit.badge}
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-brand-espressoDeep">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-body">
                    {benefit.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Expandable 14 Official Features */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-brand-stone bg-white shadow-card">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            aria-controls="detailed-features-panel"
            className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-brand-ivory/60 sm:px-6"
          >
            <div>
              <p className="text-base font-bold text-brand-espressoDeep sm:text-lg">
                Chi tiết 14 tính năng chính thức theo 3 nhóm nghiệp vụ
              </p>
              <p className="mt-1 text-xs text-brand-muted sm:text-sm">
                Quản lý tri thức (4) · Hỏi đáp chuyên sâu (3) · Báo cáo và xử lý
                file (7)
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-brand-stone bg-brand-ivory px-3.5 py-2 text-xs font-semibold text-brand-espresso sm:text-sm">
              {expanded ? (
                <>
                  Thu gọn
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                </>
              ) : (
                <>
                  Mở rộng 14 tính năng
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </span>
          </button>

          {expanded && (
            <div
              id="detailed-features-panel"
              className="border-t border-brand-stone bg-brand-ivory/40 px-5 py-6 sm:px-6"
            >
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                {FEATURE_GROUPS.map((group) => (
                  <div
                    key={group.id}
                    className="rounded-xl border border-brand-stone bg-white p-5"
                  >
                    <div className="border-b border-brand-stone pb-3">
                      <h3 className="text-base font-bold text-brand-espressoDeep">
                        {group.name}
                      </h3>
                      <p className="mt-1 text-xs text-brand-muted">
                        {group.subtitle}
                      </p>
                    </div>
                    <ul className="mt-4 space-y-3">
                      {group.items.map((item) => (
                        <li key={item.name} className="flex items-start gap-2.5">
                          <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-amberSoft text-brand-terracotta">
                            <Check className="h-3 w-3" aria-hidden="true" />
                          </span>
                          <div>
                            <p className="text-sm font-semibold text-brand-espressoDeep">
                              {item.name}
                            </p>
                            <p className="mt-0.5 text-xs leading-relaxed text-brand-muted">
                              {item.detail}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Supported 15 File Formats */}
        <div className="mt-6 rounded-2xl border border-brand-stone bg-white p-5 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-espresso text-brand-amber">
                <Files className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-bold text-brand-espressoDeep">
                  Hỗ trợ 15 định dạng tài liệu &amp; hình ảnh phổ biến
                </p>
                <p className="text-xs text-brand-muted">
                  Bao gồm đọc OCR cho bản PDF scan và tài liệu chụp ảnh nội bộ.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 sm:gap-2">
              {SUPPORTED_FORMATS.map((group) => (
                <div
                  key={group.label}
                  className="flex flex-wrap items-center gap-1.5"
                >
                  <span className="mr-1 text-xs font-medium text-brand-muted">
                    {group.label}:
                  </span>
                  {group.extensions.map((ext) => (
                    <span
                      key={ext}
                      className="rounded-md border border-brand-stone bg-brand-ivory px-2 py-0.5 font-mono text-xs font-semibold uppercase text-brand-espresso"
                    >
                      .{ext}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
