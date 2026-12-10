'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Minus,
  Plus,
  Sparkles,
  Users,
  MessageSquare,
  Wand2,
  HardDrive,
  FileUp,
  FileText,
  Info,
} from 'lucide-react';
import { siteConfig } from '@/config/site';
import { PRICING_NOTES, PRICING_TIERS } from '@/data/landing';
import {
  MAX_SELF_SERVE_USERS,
  calculatePlanForUsers,
  formatNumberVi,
  formatVnd,
  parseUserCount,
  type TeamSizeBracket,
} from '@/lib/pricing';

interface PricingSectionProps {
  onRequestDemo: (bracket: TeamSizeBracket) => void;
}

const PRESET_COUNTS = [
  { label: '1 người', value: 1 },
  { label: '5 người', value: 5 },
  { label: '10 người', value: 10 },
  { label: '20 người', value: 20 },
  { label: '50 người', value: 50 },
  { label: '100 người', value: 100 },
  { label: 'Trên 100', value: 120 },
];

export function PricingSection({ onRequestDemo }: PricingSectionProps) {
  const [users, setUsers] = useState<number>(10);
  const [rawInput, setRawInput] = useState<string>('10');

  const plan = calculatePlanForUsers(users);

  const applyUsers = (next: number) => {
    const clean = parseUserCount(next);
    setUsers(clean);
    setRawInput(String(clean));
  };

  const handleInputChange = (value: string) => {
    setRawInput(value);
    if (value.trim() === '') return;
    const parsed = Number.parseFloat(value);
    if (Number.isFinite(parsed) && parsed >= 1) {
      setUsers(parseUserCount(parsed));
    }
  };

  const handleInputBlur = () => {
    const clean = parseUserCount(rawInput);
    setUsers(clean);
    setRawInput(String(clean));
  };

  return (
    <section
      id="bang-gia"
      className="border-b border-brand-stone bg-brand-ivory py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-terracotta">
            Bảng giá minh bạch
          </p>
          <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-brand-espressoDeep sm:text-4xl">
            500.000đ/người/tháng — Quota dùng chung cả nhóm
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-brand-body sm:text-base">
            Tính chi phí và định mức tức thì theo đúng số lượng nhân sự của
            phòng ban hoặc doanh nghiệp. Dịch vụ phần mềm không chịu VAT.
          </p>

          <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-brand-amber/60 bg-brand-amberSoft px-4 py-1.5 text-xs font-semibold text-brand-espressoDeep sm:text-sm">
            <Sparkles className="h-4 w-4 text-brand-terracotta" aria-hidden="true" />
            <span>
              Ưu đãi đề xuất cho khách hàng mới: Giảm 50% tháng đầu tiên
            </span>
          </div>
        </div>

        {/* Interactive N-user calculator */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-brand-stone bg-white shadow-elevated">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left input controls */}
            <div className="border-b border-brand-stone p-6 sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-terracotta">
                <Users className="h-4 w-4" aria-hidden="true" />
                Ước tính theo số lượng người dùng (N)
              </div>

              <label
                htmlFor="user-count-input"
                className="mt-3 block text-sm font-semibold text-brand-espressoDeep"
              >
                Nhập số tài khoản cần triển khai:
              </label>

              <div className="mt-3 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => applyUsers(Math.max(1, users - 1))}
                  aria-label="Giảm 1 người"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-brand-stone bg-brand-ivory text-brand-espresso transition-colors hover:border-brand-amber hover:bg-brand-amberSoft"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <div className="relative flex-1">
                  <input
                    id="user-count-input"
                    type="number"
                    min={1}
                    max={500}
                    inputMode="numeric"
                    value={rawInput}
                    onChange={(e) => handleInputChange(e.target.value)}
                    onBlur={handleInputBlur}
                    className="h-11 w-full rounded-xl border border-brand-stone bg-white px-4 pr-16 text-center font-mono text-lg font-bold tabular-nums text-brand-espressoDeep focus:border-brand-amber focus:outline-none focus:ring-2 focus:ring-brand-amber/30"
                  />
                  <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-medium text-brand-muted">
                    người
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => applyUsers(users + 1)}
                  aria-label="Tăng 1 người"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-brand-stone bg-brand-ivory text-brand-espresso transition-colors hover:border-brand-amber hover:bg-brand-amberSoft"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Slider 1..100 */}
              <div className="mt-5">
                <input
                  type="range"
                  aria-label="Thanh trượt chọn số người dùng"
                  min={1}
                  max={MAX_SELF_SERVE_USERS}
                  value={Math.min(users, MAX_SELF_SERVE_USERS)}
                  onChange={(e) => applyUsers(Number(e.target.value))}
                  className="brand-slider w-full"
                />
                <div className="mt-1.5 flex justify-between font-mono text-[11px] text-brand-muted">
                  <span>1</span>
                  <span>10</span>
                  <span>25</span>
                  <span>50</span>
                  <span>100</span>
                </div>
              </div>

              {/* Quick preset chips */}
              <div className="mt-5">
                <p className="text-xs font-medium text-brand-muted">
                  Chọn nhanh quy mô phổ biến:
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {PRESET_COUNTS.map((preset) => {
                    const isSelected =
                      preset.value > MAX_SELF_SERVE_USERS
                        ? plan.isCustom
                        : !plan.isCustom && users === preset.value;
                    return (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => applyUsers(preset.value)}
                        className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                          isSelected
                            ? 'border-brand-espresso bg-brand-espresso text-brand-amber'
                            : 'border-brand-stone bg-brand-ivory text-brand-body hover:border-brand-amber'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right calculated result */}
            <div className="flex flex-col justify-between bg-brand-ivory/40 p-6 sm:p-8 lg:col-span-7">
              {plan.isCustom ? (
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <span className="inline-flex rounded-full bg-brand-espresso px-3 py-1 text-xs font-semibold text-brand-amber">
                      Gói Tùy chỉnh · Trên 100 người / Triển khai tại chỗ
                    </span>
                    <p className="mt-4 text-3xl font-bold text-brand-espressoDeep sm:text-4xl">
                      Liên hệ báo giá
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-brand-body">
                      Với tổ chức quy mô trên 100 tài khoản hoặc nhu cầu triển
                      khai tại chỗ (On-premise / Private Cloud), VIDEBrain KM
                      thiết kế định mức lưu trữ, phân quyền và chính sách hỗ trợ
                      riêng — không áp khung giá cố định.
                    </p>
                    <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div className="rounded-xl border border-brand-stone bg-white p-3.5 text-xs text-brand-body">
                        <strong className="block text-brand-espressoDeep">
                          Quota &amp; lưu trữ mở rộng
                        </strong>
                        Thiết kế riêng theo dung lượng kho văn bản thực tế.
                      </div>
                      <div className="rounded-xl border border-brand-stone bg-white p-3.5 text-xs text-brand-body">
                        <strong className="block text-brand-espressoDeep">
                          Triển khai tại chỗ &amp; đào tạo
                        </strong>
                        Đội ngũ kỹ thuật Việt Nam khảo sát và bàn giao trực
                        tiếp.
                      </div>
                    </div>
                  </div>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => onRequestDemo('100+')}
                      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-brand-amber px-6 text-sm font-semibold text-brand-espressoDeep shadow-sm transition-colors hover:bg-brand-amberHover sm:w-auto"
                    >
                      Đặt lịch demo &amp; nhận báo giá
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex flex-wrap items-end justify-between gap-4 border-b border-brand-stone pb-5">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-brand-muted">
                        Chi phí dự kiến cho {plan.users} người dùng
                      </p>
                      <div className="mt-1 flex items-baseline gap-2">
                        <span className="font-mono text-3xl font-bold tabular-nums text-brand-espressoDeep sm:text-4xl">
                          {formatVnd(plan.monthlyPriceVnd!)}
                        </span>
                        <span className="text-sm font-medium text-brand-muted">
                          / tháng
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-medium text-brand-muted">
                        Thanh toán theo tháng · Dịch vụ phần mềm không chịu VAT
                      </p>
                    </div>

                    <div className="rounded-xl border border-brand-amber/60 bg-brand-amberSoft px-4 py-2.5">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-terracotta">
                        Tháng đầu ưu đãi (-50%)
                      </p>
                      <p className="font-mono text-lg font-bold tabular-nums text-brand-espressoDeep">
                        {formatVnd(plan.firstMonthPriceVnd!)}
                      </p>
                    </div>
                  </div>

                  {/* Quota breakdown */}
                  <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    <div className="rounded-xl border border-brand-stone bg-white p-3.5">
                      <div className="flex items-center gap-1.5 text-xs text-brand-muted">
                        <MessageSquare className="h-3.5 w-3.5 text-brand-terracotta" />
                        Câu hỏi/tháng
                      </div>
                      <p className="mt-1.5 font-mono text-lg font-bold tabular-nums text-brand-espressoDeep">
                        {formatNumberVi(plan.questionsPerMonth!)}
                      </p>
                      <p className="text-[11px] text-brand-muted">
                        Dùng chung cả nhóm
                      </p>
                    </div>

                    <div className="rounded-xl border border-brand-stone bg-white p-3.5">
                      <div className="flex items-center gap-1.5 text-xs text-brand-muted">
                        <Wand2 className="h-3.5 w-3.5 text-brand-terracotta" />
                        Lượt skill/tháng
                      </div>
                      <p className="mt-1.5 font-mono text-lg font-bold tabular-nums text-brand-espressoDeep">
                        {formatNumberVi(plan.skillsPerMonth!)}
                      </p>
                      <p className="text-[11px] text-brand-muted">
                        Mọi skill trừ 1 lượt
                      </p>
                    </div>

                    <div className="rounded-xl border border-brand-stone bg-white p-3.5">
                      <div className="flex items-center gap-1.5 text-xs text-brand-muted">
                        <HardDrive className="h-3.5 w-3.5 text-brand-terracotta" />
                        Lưu trữ kho
                      </div>
                      <p className="mt-1.5 font-mono text-lg font-bold tabular-nums text-brand-espressoDeep">
                        {formatNumberVi(plan.storageGb!)} GB
                      </p>
                      <p className="text-[11px] text-brand-muted">
                        Dùng chung + cá nhân
                      </p>
                    </div>

                    <div className="rounded-xl border border-brand-stone bg-white p-3.5">
                      <div className="flex items-center gap-1.5 text-xs text-brand-muted">
                        <FileUp className="h-3.5 w-3.5 text-brand-terracotta" />
                        Trang tải lên/tháng
                      </div>
                      <p className="mt-1.5 font-mono text-lg font-bold tabular-nums text-brand-espressoDeep">
                        {formatNumberVi(plan.uploadPagesPerMonth!)}
                      </p>
                      <p className="text-[11px] text-brand-muted">
                        Bao gồm OCR bản scan
                      </p>
                    </div>

                    <div className="col-span-2 rounded-xl border border-brand-stone bg-white p-3.5 sm:col-span-2">
                      <div className="flex items-center gap-1.5 text-xs text-brand-muted">
                        <FileText className="h-3.5 w-3.5 text-brand-terracotta" />
                        Giới hạn file tối đa
                      </div>
                      <p className="mt-1.5 font-mono text-lg font-bold tabular-nums text-brand-espressoDeep">
                        {plan.maxFileLabel}
                      </p>
                      <p className="text-[11px] text-brand-muted">
                        Trần 40 câu/ngày/người (quản trị viên chỉnh được)
                      </p>
                    </div>
                  </div>

                  {/* Action CTAs */}
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <Link
                      href={siteConfig.trialSignupUrl}
                      className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-brand-amber px-5 text-sm font-semibold text-brand-espressoDeep shadow-sm transition-colors hover:bg-brand-amberHover"
                    >
                      Dùng thử ngay
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => onRequestDemo(plan.recommendedBracket)}
                      className="inline-flex min-h-[46px] flex-1 items-center justify-center rounded-xl border border-brand-stone bg-white px-5 text-sm font-semibold text-brand-espresso transition-colors hover:border-brand-terracotta/50 hover:bg-brand-ivory"
                    >
                      Đặt lịch demo theo quy mô này
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Comparison table (Desktop) */}
        <div className="mt-10 hidden overflow-hidden rounded-2xl border border-brand-stone bg-white shadow-card md:block">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-brand-stone bg-brand-espresso text-xs uppercase tracking-wider text-white">
                  <th className="px-5 py-4 font-semibold">Gói</th>
                  <th className="px-4 py-4 font-semibold">Giá/tháng</th>
                  <th className="px-4 py-4 font-semibold">Câu hỏi/tháng</th>
                  <th className="px-4 py-4 font-semibold">Lượt skill/tháng</th>
                  <th className="px-4 py-4 font-semibold">Lưu trữ</th>
                  <th className="px-4 py-4 font-semibold">Trang tải lên/tháng</th>
                  <th className="px-4 py-4 font-semibold">File tối đa</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-stone">
                {PRICING_TIERS.map((tier) => (
                  <tr
                    key={tier.id}
                    onClick={() => {
                      if (tier.presetUsers !== null) {
                        applyUsers(tier.presetUsers);
                      } else {
                        applyUsers(120);
                      }
                    }}
                    className={`cursor-pointer transition-colors ${
                      tier.popular
                        ? 'bg-brand-amberSoft/40 hover:bg-brand-amberSoft/70'
                        : 'hover:bg-brand-ivory/60'
                    }`}
                  >
                    <td className="px-5 py-4 font-semibold text-brand-espressoDeep">
                      <div className="flex items-center gap-2">
                        <span>{tier.name}</span>
                        {tier.popular && (
                          <span className="rounded-full bg-brand-amber px-2 py-0.5 text-[10px] font-bold uppercase text-brand-espressoDeep">
                            Phổ biến
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-4 font-mono font-bold tabular-nums text-brand-terracotta">
                      {tier.priceLabel}
                    </td>
                    <td className="px-4 py-4 font-mono tabular-nums text-brand-espressoDeep">
                      {tier.questionsLabel}
                    </td>
                    <td className="px-4 py-4 font-mono tabular-nums text-brand-espressoDeep">
                      {tier.skillsLabel}
                    </td>
                    <td className="px-4 py-4 font-mono tabular-nums text-brand-espressoDeep">
                      {tier.storageLabel}
                    </td>
                    <td className="px-4 py-4 font-mono tabular-nums text-brand-espressoDeep">
                      {tier.uploadPagesLabel}
                    </td>
                    <td className="px-4 py-4 font-mono text-xs tabular-nums text-brand-body">
                      {tier.maxFileLabel}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Comparison cards (Mobile) */}
        <div className="mt-8 space-y-4 md:hidden">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`rounded-2xl border p-5 shadow-card ${
                tier.popular
                  ? 'border-brand-amber bg-brand-amberSoft/30'
                  : 'border-brand-stone bg-white'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-bold text-brand-espressoDeep">
                  {tier.name}
                </h3>
                {tier.popular && (
                  <span className="rounded-full bg-brand-amber px-2.5 py-0.5 text-[11px] font-bold text-brand-espressoDeep">
                    Phổ biến
                  </span>
                )}
              </div>
              <p className="mt-2 font-mono text-2xl font-bold tabular-nums text-brand-terracotta">
                {tier.priceLabel}
                {!tier.isCustom && (
                  <span className="ml-1 font-sans text-xs font-normal text-brand-muted">
                    /tháng
                  </span>
                )}
              </p>

              <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-brand-stone pt-3 text-xs">
                <div>
                  <dt className="text-brand-muted">Câu hỏi/tháng</dt>
                  <dd className="font-mono font-semibold text-brand-espressoDeep">
                    {tier.questionsLabel}
                  </dd>
                </div>
                <div>
                  <dt className="text-brand-muted">Lượt skill/tháng</dt>
                  <dd className="font-mono font-semibold text-brand-espressoDeep">
                    {tier.skillsLabel}
                  </dd>
                </div>
                <div>
                  <dt className="text-brand-muted">Lưu trữ</dt>
                  <dd className="font-mono font-semibold text-brand-espressoDeep">
                    {tier.storageLabel}
                  </dd>
                </div>
                <div>
                  <dt className="text-brand-muted">Trang tải lên/tháng</dt>
                  <dd className="font-mono font-semibold text-brand-espressoDeep">
                    {tier.uploadPagesLabel}
                  </dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-brand-muted">File tối đa</dt>
                  <dd className="font-mono font-semibold text-brand-espressoDeep">
                    {tier.maxFileLabel}
                  </dd>
                </div>
              </dl>

              <div className="mt-4">
                {tier.isCustom ? (
                  <button
                    type="button"
                    onClick={() => onRequestDemo('100+')}
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-brand-espresso px-4 text-sm font-semibold text-brand-amber"
                  >
                    Liên hệ báo giá
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => applyUsers(tier.presetUsers ?? 10)}
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-brand-stone bg-brand-ivory px-4 text-sm font-semibold text-brand-espresso"
                  >
                    Chọn gói này vào máy tính
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Pricing notes */}
        <div className="mt-6 rounded-2xl border border-brand-stone bg-white/80 p-5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-espresso">
            <Info className="h-4 w-4 text-brand-terracotta" aria-hidden="true" />
            Quy định sử dụng &amp; chính sách giá
          </div>
          <ul className="mt-3 grid grid-cols-1 gap-2 text-xs leading-relaxed text-brand-body sm:grid-cols-2 sm:text-sm">
            {PRICING_NOTES.map((note) => (
              <li key={note} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-amber" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
