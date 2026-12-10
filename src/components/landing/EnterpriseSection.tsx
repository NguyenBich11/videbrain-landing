'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  ArrowRight,
  ChevronDown,
  Check,
} from 'lucide-react';
import {
  applyDemoRequest,
  validateDemoForm,
  type DemoFormErrors,
  type DemoFormInput,
  type DemoFormStateSnapshot,
  type DemoRequestPayload,
  type TeamSizeBracket,
} from '@/lib/pricing';

interface EnterpriseSectionProps {
  demoRequest: DemoRequestPayload;
}

const TEAM_SIZE_OPTIONS: {
  value: TeamSizeBracket;
  title: string;
  subtitle: string;
  label: string;
}[] = [
  {
    value: '5-20',
    title: '5 – 20 tài khoản',
    subtitle: 'Phòng ban / Doanh nghiệp vừa',
    label: '5 – 20 tài khoản (Phòng ban / Doanh nghiệp vừa)',
  },
  {
    value: '21-50',
    title: '21 – 50 tài khoản',
    subtitle: 'Nhiều phòng ban',
    label: '21 – 50 tài khoản (Nhiều phòng ban)',
  },
  {
    value: '51-100',
    title: '51 – 100 tài khoản',
    subtitle: 'Doanh nghiệp',
    label: '51 – 100 tài khoản (Doanh nghiệp)',
  },
  {
    value: '100+',
    title: 'Trên 100 tài khoản / Triển khai tại chỗ',
    subtitle: 'Liên hệ báo giá',
    label: 'Trên 100 tài khoản / Triển khai tại chỗ (Liên hệ báo giá)',
  },
];

export function EnterpriseSection({ demoRequest }: EnterpriseSectionProps) {
  const [state, setState] = useState<DemoFormStateSnapshot>({
    form: {
      fullName: '',
      organization: '',
      contact: '',
      teamSize: demoRequest.bracket,
      notes: '',
    },
    submitted: null,
  });
  const [errors, setErrors] = useState<DemoFormErrors>({});
  const [sizeMenuOpen, setSizeMenuOpen] = useState(false);
  const sizeDropdownRef = useRef<HTMLDivElement>(null);

  const { form, submitted } = state;
  const selectedSizeOption =
    TEAM_SIZE_OPTIONS.find((opt) => opt.value === form.teamSize) ??
    TEAM_SIZE_OPTIONS[0];

  useEffect(() => {
    if (demoRequest.requestId === 0) return;
    setState((prev) => applyDemoRequest(prev, demoRequest));
    setErrors({});
    setSizeMenuOpen(false);
  }, [demoRequest]);

  useEffect(() => {
    if (!sizeMenuOpen) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (
        sizeDropdownRef.current &&
        !sizeDropdownRef.current.contains(event.target as Node)
      ) {
        setSizeMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSizeMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [sizeMenuOpen]);

  const setForm = (updater: (prev: DemoFormInput) => DemoFormInput) => {
    setState((prev) => ({ ...prev, form: updater(prev.form) }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateDemoForm(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      return;
    }
    setState((prev) => ({ ...prev, submitted: { ...prev.form } }));
  };

  return (
    <section
      id="doanh-nghiep"
      className="border-b border-white/10 bg-brand-espresso py-16 text-white sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left enterprise intro */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-amber/40 bg-brand-amber/10 px-3.5 py-1 text-xs font-semibold text-brand-amber">
              Giải pháp Doanh nghiệp &amp; Cơ quan tổ chức
            </span>
            <h2 className="mt-4 text-2xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              Triển khai theo chuẩn bảo mật và phân quyền của tổ chức lớn
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
              Dành cho doanh nghiệp, tập đoàn và cơ quan có yêu cầu cao về kiểm
              soát truy cập, triển khai trên hạ tầng riêng (On-premise) và cần
              đội ngũ kỹ thuật Việt Nam đồng hành bàn giao.
            </p>
          </div>

          {/* Right demo booking form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-brand-stone bg-white p-6 text-brand-body shadow-elevated sm:p-8">
              {submitted ? (
                <div className="py-4 text-center">
                  <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                    <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-xl font-bold text-brand-espressoDeep">
                    Đã ghi nhận yêu cầu đặt lịch demo
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-body">
                    Cảm ơn <strong>{submitted.fullName}</strong> (
                    {submitted.organization}). Đội ngũ kinh doanh VIDEBrain KM
                    sẽ gọi lại qua{' '}
                    <span className="font-mono font-semibold text-brand-espressoDeep">
                      {submitted.contact}
                    </span>{' '}
                    trong vòng <strong>24 giờ</strong>.
                  </p>
                  <div className="mt-5 rounded-xl border border-brand-stone bg-brand-ivory p-4 text-left text-xs text-brand-body">
                    <p>
                      <strong>Quy mô quan tâm:</strong>{' '}
                      {TEAM_SIZE_OPTIONS.find((o) => o.value === submitted.teamSize)
                        ?.label ?? submitted.teamSize}
                    </p>
                    {submitted.notes.trim() && (
                      <p className="mt-1.5">
                        <strong>Ghi chú:</strong> {submitted.notes}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setState({
                        form: {
                          fullName: '',
                          organization: '',
                          contact: '',
                          teamSize: demoRequest.bracket,
                          notes: '',
                        },
                        submitted: null,
                      });
                    }}
                    className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-xl border border-brand-stone bg-brand-ivory px-5 text-sm font-semibold text-brand-espresso transition-colors hover:border-brand-amber"
                  >
                    Gửi thêm yêu cầu khác
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xl font-bold text-brand-espressoDeep">
                      Đặt lịch demo cho tổ chức của bạn
                    </h3>
                    <span className="inline-flex items-center gap-1 rounded-full bg-brand-amberSoft px-3 py-1 text-xs font-semibold text-brand-terracotta">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      Gọi lại trong 24 giờ
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-brand-muted">
                    Trình diễn trực tiếp trên mẫu tài liệu thực tế của doanh
                    nghiệp và tư vấn phương án phân quyền phù hợp.
                  </p>

                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="mt-6 space-y-4"
                  >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="demo-fullname"
                          className="block text-xs font-semibold text-brand-espressoDeep"
                        >
                          Họ và tên <span className="text-brand-terracotta">*</span>
                        </label>
                        <input
                          id="demo-fullname"
                          type="text"
                          value={form.fullName}
                          onChange={(e) => {
                            setForm((p) => ({ ...p, fullName: e.target.value }));
                            if (errors.fullName) {
                              setErrors((p) => ({ ...p, fullName: undefined }));
                            }
                          }}
                          placeholder="Ví dụ: Nguyễn Minh Anh"
                          aria-invalid={Boolean(errors.fullName)}
                          className={`mt-1.5 h-11 w-full rounded-xl border px-3.5 text-sm text-brand-espressoDeep placeholder:text-brand-muted/70 focus:outline-none focus:ring-2 focus:ring-brand-amber/30 ${
                            errors.fullName
                              ? 'border-red-500 focus:border-red-500'
                              : 'border-brand-stone focus:border-brand-amber'
                          }`}
                        />
                        {errors.fullName && (
                          <p className="mt-1 text-xs font-medium text-red-600">
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="demo-org"
                          className="block text-xs font-semibold text-brand-espressoDeep"
                        >
                          Tổ chức / Doanh nghiệp{' '}
                          <span className="text-brand-terracotta">*</span>
                        </label>
                        <input
                          id="demo-org"
                          type="text"
                          value={form.organization}
                          onChange={(e) => {
                            setForm((p) => ({
                              ...p,
                              organization: e.target.value,
                            }));
                            if (errors.organization) {
                              setErrors((p) => ({
                                ...p,
                                organization: undefined,
                              }));
                            }
                          }}
                          placeholder="Ví dụ: Công ty CP ABC"
                          aria-invalid={Boolean(errors.organization)}
                          className={`mt-1.5 h-11 w-full rounded-xl border px-3.5 text-sm text-brand-espressoDeep placeholder:text-brand-muted/70 focus:outline-none focus:ring-2 focus:ring-brand-amber/30 ${
                            errors.organization
                              ? 'border-red-500 focus:border-red-500'
                              : 'border-brand-stone focus:border-brand-amber'
                          }`}
                        />
                        {errors.organization && (
                          <p className="mt-1 text-xs font-medium text-red-600">
                            {errors.organization}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="demo-contact"
                        className="block text-xs font-semibold text-brand-espressoDeep"
                      >
                        Số điện thoại hoặc Email công việc{' '}
                        <span className="text-brand-terracotta">*</span>
                      </label>
                      <input
                        id="demo-contact"
                        type="text"
                        value={form.contact}
                        onChange={(e) => {
                          setForm((p) => ({ ...p, contact: e.target.value }));
                          if (errors.contact) {
                            setErrors((p) => ({ ...p, contact: undefined }));
                          }
                        }}
                        placeholder="09xx xxx xxx hoặc ten@doanhnghiep.vn"
                        aria-invalid={Boolean(errors.contact)}
                        className={`mt-1.5 h-11 w-full rounded-xl border px-3.5 text-sm text-brand-espressoDeep placeholder:text-brand-muted/70 focus:outline-none focus:ring-2 focus:ring-brand-amber/30 ${
                          errors.contact
                            ? 'border-red-500 focus:border-red-500'
                            : 'border-brand-stone focus:border-brand-amber'
                        }`}
                      />
                      {errors.contact && (
                        <p className="mt-1 text-xs font-medium text-red-600">
                          {errors.contact}
                        </p>
                      )}
                    </div>

                    <div ref={sizeDropdownRef} className="relative">
                      <label
                        id="demo-size-label"
                        htmlFor="demo-size"
                        className="block text-xs font-semibold text-brand-espressoDeep"
                      >
                        Quy mô nhân sự dự kiến
                      </label>
                      <button
                        id="demo-size"
                        type="button"
                        role="combobox"
                        aria-labelledby="demo-size-label"
                        aria-expanded={sizeMenuOpen}
                        aria-haspopup="listbox"
                        aria-controls="demo-size-listbox"
                        onClick={() => setSizeMenuOpen((prev) => !prev)}
                        className="mt-1.5 flex min-h-[44px] w-full items-center justify-between gap-2 rounded-xl border border-brand-stone bg-white px-3.5 py-2 text-left text-sm text-brand-espressoDeep transition-colors hover:border-brand-amber/70 focus:border-brand-amber focus:outline-none focus:ring-2 focus:ring-brand-amber/30"
                      >
                        <span className="min-w-0 flex-1 leading-snug">
                          <span className="font-medium text-brand-espressoDeep">
                            {selectedSizeOption.title}
                          </span>
                          <span className="block text-xs text-brand-muted sm:inline sm:before:content-['_·_']">
                            {selectedSizeOption.subtitle}
                          </span>
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-brand-muted transition-transform ${
                            sizeMenuOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {sizeMenuOpen && (
                        <ul
                          id="demo-size-listbox"
                          role="listbox"
                          aria-labelledby="demo-size-label"
                          className="absolute left-0 right-0 z-20 mt-1.5 max-w-full overflow-hidden rounded-xl border border-brand-stone bg-white py-1 shadow-elevated"
                        >
                          {TEAM_SIZE_OPTIONS.map((opt) => {
                            const isSelected = opt.value === form.teamSize;
                            return (
                              <li
                                key={opt.value}
                                role="option"
                                aria-selected={isSelected}
                              >
                                <button
                                  type="button"
                                  onClick={() => {
                                    setForm((p) => ({
                                      ...p,
                                      teamSize: opt.value,
                                    }));
                                    setSizeMenuOpen(false);
                                  }}
                                  className={`flex min-h-[44px] w-full items-start justify-between gap-2 whitespace-normal break-words px-3.5 py-2.5 text-left transition-colors ${
                                    isSelected
                                      ? 'bg-brand-amberSoft/70 text-brand-espressoDeep'
                                      : 'text-brand-body hover:bg-brand-ivory'
                                  }`}
                                >
                                  <span className="min-w-0 flex-1">
                                    <span className="block text-sm font-semibold text-brand-espressoDeep">
                                      {opt.title}
                                    </span>
                                    <span className="block text-xs text-brand-muted">
                                      {opt.subtitle}
                                    </span>
                                  </span>
                                  {isSelected && (
                                    <Check
                                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-terracotta"
                                      aria-hidden="true"
                                    />
                                  )}
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="demo-notes"
                        className="block text-xs font-semibold text-brand-espressoDeep"
                      >
                        Nhu cầu cụ thể (tùy chọn)
                      </label>
                      <textarea
                        id="demo-notes"
                        rows={3}
                        value={form.notes}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, notes: e.target.value }))
                        }
                        placeholder="Ví dụ: Tra cứu hợp đồng cho phòng pháp chế, triển khai tại chỗ, hoặc xuất báo cáo định kỳ..."
                        className="mt-1.5 w-full rounded-xl border border-brand-stone px-3.5 py-2.5 text-sm text-brand-espressoDeep placeholder:text-brand-muted/70 focus:border-brand-amber focus:outline-none focus:ring-2 focus:ring-brand-amber/30"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-brand-amber px-6 text-base font-semibold text-brand-espressoDeep shadow-sm transition-colors hover:bg-brand-amberHover"
                    >
                      Đặt lịch demo ngay
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <p className="text-center text-xs text-brand-muted">
                      Kinh doanh VIDEBrain KM cam kết gọi lại trong vòng 24 giờ
                      làm việc.
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
