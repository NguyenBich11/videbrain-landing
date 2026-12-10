'use client';

import { useState } from 'react';
import {
  FileText,
  FolderLock,
  Folders,
  CheckCircle2,
  ShieldAlert,
  Download,
  BookOpenCheck,
  Sparkles,
} from 'lucide-react';
import { siteConfig, withBasePath } from '@/config/site';

interface CitationSource {
  id: number;
  file: string;
  location: string;
  excerpt: string;
}

const CITATIONS: CitationSource[] = [
  {
    id: 1,
    file: 'HD-EPC-2026-BanChinhThuc.pdf',
    location: 'Trang 14 · Điều 8.2 (Phạt vi phạm tiến độ)',
    excerpt:
      '“Mức phạt chậm tiến độ bằng 0,05% giá trị phần khối lượng chậm cho mỗi ngày chậm, tổng mức phạt tối đa không vượt quá 8% giá trị Hợp đồng theo quy định tại Điều 301 Luật Thương mại.”',
  },
  {
    id: 2,
    file: 'Phu-luc-03-Mien-tru-trach-nhiem.docx',
    location: 'Trang 3 · Mục 2.1 (Điều kiện miễn trừ)',
    excerpt:
      '“Nhà thầu được miễn phạt tiến độ khi chậm trễ phát sinh trực tiếp từ sự kiện bất khả kháng hoặc chậm bàn giao mặt bằng từ Chủ đầu tư, với điều kiện gửi thông báo bằng văn bản trong vòng 05 ngày làm việc.”',
  },
];

export function HeroProductMockup() {
  const [mode, setMode] = useState<'cited' | 'refusal'>('cited');
  const [activeCitationId, setActiveCitationId] = useState<number>(1);
  const [exportedFeedback, setExportedFeedback] = useState(false);

  if (siteConfig.media.heroScreenshotSrc) {
    return (
      <div className="overflow-hidden rounded-2xl border border-brand-stone bg-white shadow-elevated">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={withBasePath(siteConfig.media.heroScreenshotSrc)}
          alt="Giao diện VIDEBrain KM trả lời câu hỏi kèm trích dẫn nguồn"
          className="h-auto w-full object-cover"
        />
      </div>
    );
  }

  const activeCitation =
    CITATIONS.find((c) => c.id === activeCitationId) ?? CITATIONS[0];

  const handleSimulatedExport = () => {
    setExportedFeedback(true);
    setTimeout(() => setExportedFeedback(false), 3200);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-brand-stone bg-white shadow-elevated">
      {/* Window chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-brand-stone bg-brand-espresso px-4 py-3 text-white">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-brand-amber" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
          <span className="ml-2 text-xs font-medium text-white/90">
            VIDEBrain KM · Kho tri thức Pháp chế &amp; Hành chính
          </span>
        </div>
        <div className="flex items-center gap-1 rounded-lg bg-white/10 p-0.5 text-xs">
          <button
            type="button"
            onClick={() => setMode('cited')}
            className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
              mode === 'cited'
                ? 'bg-brand-amber text-brand-espressoDeep'
                : 'text-white/80 hover:text-white'
            }`}
          >
            Trả lời có nguồn
          </button>
          <button
            type="button"
            onClick={() => setMode('refusal')}
            className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
              mode === 'refusal'
                ? 'bg-brand-amber text-brand-espressoDeep'
                : 'text-white/80 hover:text-white'
            }`}
          >
            Thiếu căn cứ → Từ chối
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left mini sidebar */}
        <aside className="hidden border-r border-brand-stone bg-brand-ivory/70 p-4 lg:col-span-4 lg:block">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-muted">
            Kho tài liệu của bạn
          </p>
          <div className="mt-2.5 space-y-1.5 text-xs">
            <div className="flex items-center justify-between rounded-lg bg-white px-2.5 py-2 font-semibold text-brand-espresso shadow-sm ring-1 ring-brand-amber/40">
              <span className="flex items-center gap-2">
                <Folders className="h-3.5 w-3.5 text-brand-terracotta" />
                Kho dùng chung · Pháp chế
              </span>
              <span className="rounded bg-brand-amberSoft px-1.5 py-0.5 font-mono text-[10px] text-brand-terracotta">
                128 file
              </span>
            </div>
            <div className="flex items-center justify-between rounded-lg px-2.5 py-2 text-brand-body">
              <span className="flex items-center gap-2">
                <FolderLock className="h-3.5 w-3.5 text-brand-muted" />
                Kho cá nhân (Riêng tư)
              </span>
              <span className="font-mono text-[10px] text-brand-muted">
                Riêng tư
              </span>
            </div>
          </div>

          <div className="mt-5 border-t border-brand-stone pt-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-muted">
              Tài liệu đang trích dẫn
            </p>
            <div className="mt-2 space-y-2">
              {CITATIONS.map((src) => {
                const selected = mode === 'cited' && activeCitationId === src.id;
                return (
                  <button
                    key={src.id}
                    type="button"
                    onClick={() => {
                      setMode('cited');
                      setActiveCitationId(src.id);
                    }}
                    className={`w-full rounded-lg border p-2.5 text-left transition-colors ${
                      selected
                        ? 'border-brand-amber bg-brand-amberSoft/70'
                        : 'border-brand-stone bg-white hover:border-brand-amber/60'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-brand-espresso">
                      <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded bg-brand-espresso font-mono text-[10px] text-brand-amber">
                        {src.id}
                      </span>
                      <span className="truncate">{src.file}</span>
                    </div>
                    <p className="mt-1 truncate text-[11px] text-brand-muted">
                      {src.location}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Main Q&A viewport */}
        <div className="flex flex-col justify-between p-4 sm:p-5 lg:col-span-8">
          {mode === 'cited' ? (
            <div className="space-y-4">
              {/* User prompt */}
              <div className="rounded-xl border border-brand-stone bg-brand-ivory px-3.5 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-muted">
                  Câu hỏi tiếng Việt · Trưởng phòng Pháp chế
                </p>
                <p className="mt-1 text-sm font-medium text-brand-espressoDeep">
                  Điều khoản phạt vi phạm tiến độ trong Hợp đồng mẫu EPC 2026
                  quy định mức tối đa bao nhiêu phần trăm và điều kiện miễn trừ
                  là gì?
                </p>
              </div>

              {/* Grounded AI answer */}
              <div className="space-y-3 rounded-xl border border-brand-amber/40 bg-white p-4 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-terracotta">
                    <Sparkles className="h-3.5 w-3.5 text-brand-amber" />
                    Trả lời từ kho tài liệu nội bộ
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                    <CheckCircle2 className="h-3 w-3" />
                    Bám sát 2 nguồn gốc
                  </span>
                </div>

                <ul className="space-y-2 text-sm leading-relaxed text-brand-body">
                  <li>
                    <strong className="text-brand-espressoDeep">
                      Mức phạt tối đa 8% giá trị Hợp đồng
                    </strong>
                    , tính theo tỷ lệ 0,05%/ngày trên phần khối lượng chậm tiến
                    độ.{' '}
                    <button
                      type="button"
                      onClick={() => setActiveCitationId(1)}
                      className={`inline-flex items-center rounded px-1.5 py-0.5 font-mono text-xs font-semibold transition-colors ${
                        activeCitationId === 1
                          ? 'bg-brand-espresso text-brand-amber'
                          : 'bg-brand-amberSoft text-brand-terracotta hover:bg-brand-amber/30'
                      }`}
                    >
                      [1]
                    </button>
                  </li>
                  <li>
                    <strong className="text-brand-espressoDeep">
                      Điều kiện miễn trừ phạt:
                    </strong>{' '}
                    Áp dụng khi có sự kiện bất khả kháng hoặc chậm bàn giao mặt
                    bằng từ Chủ đầu tư, kèm thông báo bằng văn bản trong vòng{' '}
                    <strong>05 ngày làm việc</strong>.{' '}
                    <button
                      type="button"
                      onClick={() => setActiveCitationId(2)}
                      className={`inline-flex items-center rounded px-1.5 py-0.5 font-mono text-xs font-semibold transition-colors ${
                        activeCitationId === 2
                          ? 'bg-brand-espresso text-brand-amber'
                          : 'bg-brand-amberSoft text-brand-terracotta hover:bg-brand-amber/30'
                      }`}
                    >
                      [2]
                    </button>
                  </li>
                </ul>

                {/* Active citation excerpt box */}
                <div className="rounded-lg border border-brand-stone bg-brand-ivory/80 p-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-brand-espressoDeep">
                      <BookOpenCheck className="h-3.5 w-3.5 text-brand-terracotta" />
                      Nguồn [{activeCitation.id}]: {activeCitation.file}
                    </span>
                    <span className="font-mono text-[11px] text-brand-muted">
                      {activeCitation.location}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs italic leading-relaxed text-brand-body">
                    {activeCitation.excerpt}
                  </p>
                </div>

                {/* Action bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-brand-stone pt-3">
                  <span className="text-[11px] text-brand-muted">
                    Bấm số <span className="font-mono font-semibold">[1]</span>{' '}
                    hoặc <span className="font-mono font-semibold">[2]</span> để
                    kiểm chứng đoạn trích gốc
                  </span>
                  <button
                    type="button"
                    onClick={handleSimulatedExport}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-brand-stone bg-brand-ivory px-3 py-1.5 text-xs font-semibold text-brand-espresso transition-colors hover:border-brand-amber hover:bg-brand-amberSoft"
                  >
                    {exportedFeedback ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" />
                        Đã xuất Bao-cao-EPC-2026.docx
                      </>
                    ) : (
                      <>
                        <Download className="h-3.5 w-3.5 text-brand-terracotta" />
                        Xuất báo cáo Word (.docx)
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="rounded-xl border border-brand-stone bg-brand-ivory px-3.5 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-muted">
                  Câu hỏi kiểm thử — không &apos;bịa&apos;, không &apos;ảo giác&apos;
                </p>
                <p className="mt-1 text-sm font-medium text-brand-espressoDeep">
                  Hợp đồng mẫu EPC 2026 quy định tỷ lệ chiết khấu thanh toán sớm
                  khi khách hàng trả trước 60 ngày là bao nhiêu phần trăm?
                </p>
              </div>

              <div className="rounded-xl border border-brand-terracotta/30 bg-brand-terracottaSoft/60 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-brand-terracotta">
                  <ShieldAlert className="h-4 w-4 shrink-0" />
                  Từ chối trả lời do không tìm thấy căn cứ trong kho tài liệu
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-brand-espressoDeep">
                  Hệ thống đã kiểm tra toàn bộ{' '}
                  <strong>128 tài liệu</strong> trong chuyên đề{' '}
                  <strong>Pháp chế &amp; Hợp đồng 2026</strong> nhưng{' '}
                  <strong>không có điều khoản nào quy định tỷ lệ chiết khấu thanh toán sớm</strong>.
                </p>
                <p className="mt-2 text-xs leading-relaxed text-brand-body">
                  Để bảo đảm chính xác tuyệt đối và không suy diễn số liệu,
                  VIDEBrain KM từ chối đưa ra con số ước đoán. Vui lòng tải thêm
                  Phụ lục chính sách thanh toán (nếu có) vào kho để tra cứu lại.
                </p>
                <div className="mt-3 flex items-center gap-2 text-[11px] font-medium text-brand-muted">
                  <FileText className="h-3.5 w-3.5" />
                  Nguyên tắc VIDEBrain KM: Có nguồn mới trả lời — thiếu căn cứ
                  thì từ chối.
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
