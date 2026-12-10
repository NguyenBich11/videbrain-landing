'use client';

import { useEffect, useState } from 'react';
import {
  Play,
  Pause,
  FileSearch,
  GitCompareArrows,
  FileSpreadsheet,
  CheckCircle2,
  Film,
} from 'lucide-react';
import { siteConfig, withBasePath, type UseCaseId } from '@/config/site';
import { USE_CASES } from '@/data/landing';

const USE_CASE_ICONS: Record<UseCaseId, typeof FileSearch> = {
  clause: FileSearch,
  compare: GitCompareArrows,
  report: FileSpreadsheet,
};

export function UseCasesSection() {
  const [activeId, setActiveId] = useState<UseCaseId>('clause');
  const [stageIndex, setStageIndex] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const activeCase = USE_CASES.find((c) => c.id === activeId) ?? USE_CASES[0];
  const activeStage = activeCase.stages[stageIndex] ?? activeCase.stages[0];
  const videoSrc = siteConfig.media.useCaseVideoSrcs[activeCase.id];

  useEffect(() => {
    if (!isPlaying || videoSrc) return;
    const timer = window.setInterval(() => {
      setStageIndex((prev) => (prev + 1) % activeCase.stages.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [isPlaying, videoSrc, activeCase.stages.length]);

  const handleSelectUseCase = (id: UseCaseId) => {
    setActiveId(id);
    setStageIndex(1);
    setIsPlaying(false);
  };

  return (
    <section
      id="truong-hop-su-dung"
      className="border-b border-brand-stone bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-terracotta">
            Ba trường hợp sử dụng thực tế
          </p>
          <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-brand-espressoDeep sm:text-3xl">
            Giải quyết đúng các tác vụ tốn thời gian nhất mỗi tuần
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-brand-body sm:text-base">
            Chọn từng tình huống bên dưới để xem mô phỏng thao tác thực tế (sẵn
            khung tích hợp video quay màn hình 30–45 giây).
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left selector tabs */}
          <div
            role="tablist"
            aria-label="Ba trường hợp sử dụng"
            className="space-y-3 lg:col-span-5"
          >
            {USE_CASES.map((item, idx) => {
              const Icon = USE_CASE_ICONS[item.id];
              const isSelected = item.id === activeCase.id;
              return (
                <button
                  key={item.id}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => handleSelectUseCase(item.id)}
                  className={`w-full rounded-2xl border p-5 text-left transition-all ${
                    isSelected
                      ? 'border-brand-amber bg-brand-ivory shadow-card ring-1 ring-brand-amber/50'
                      : 'border-brand-stone bg-white hover:border-brand-amber/60 hover:bg-brand-ivory/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-brand-terracotta">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      {item.badge}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 font-mono text-[11px] font-medium text-brand-muted ring-1 ring-brand-stone">
                      <Film className="h-3 w-3 text-brand-terracotta" />
                      {item.durationLabel}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-base font-bold text-brand-espressoDeep sm:text-lg">
                    {idx + 1}. {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-brand-body">
                    {item.summary}
                  </p>
                  <p className="mt-3 text-xs font-medium text-brand-muted">
                    Phù hợp: {item.audience}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right 16:9 interactive demo / drop-in video stage */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-brand-stone bg-brand-espresso shadow-elevated">
              {/* Top stage header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 text-white sm:px-5">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-white">
                    {activeCase.title}
                  </p>
                  <p className="text-xs text-white/70">
                    {videoSrc
                      ? 'Video quay màn hình thực tế'
                      : 'Mô phỏng quy trình 30–45 giây · Bấm Phát hoặc chọn từng mốc'}
                  </p>
                </div>

                {!videoSrc && (
                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg bg-brand-amber px-3.5 py-1.5 text-xs font-semibold text-brand-espressoDeep transition-colors hover:bg-brand-amberHover"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                        Tạm dừng
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                        Phát mô phỏng
                      </>
                    )}
                  </button>
                )}
              </div>

              {/* Stage body */}
              {videoSrc ? (
                <div className="aspect-video w-full bg-black">
                  <video
                    key={videoSrc}
                    src={withBasePath(videoSrc)}
                    controls
                    playsInline
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <div className="p-4 sm:p-6">
                  {/* Prompt strip */}
                  <div className="rounded-xl border border-white/15 bg-white/5 p-4">
                    <div className="flex items-center justify-between gap-2 text-xs text-brand-amber">
                      <span className="font-semibold">Yêu cầu người dùng</span>
                      <span className="font-mono">{activeStage.timestamp}</span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-white">
                      {activeStage.prompt}
                    </p>
                  </div>

                  {/* Simulated output card */}
                  <div className="mt-4 rounded-xl bg-white p-4 text-brand-body shadow-sm sm:p-5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-brand-terracotta">
                      <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                      {activeStage.outputTitle}
                    </div>
                    <div className="mt-3 space-y-2 text-sm leading-relaxed text-brand-espressoDeep">
                      {activeStage.outputLines.map((line, i) => (
                        <p key={i}>{line}</p>
                      ))}
                    </div>
                    <div className="mt-4 rounded-lg border border-brand-stone bg-brand-ivory px-3 py-2 font-mono text-xs text-brand-terracotta">
                      {activeStage.citation}
                    </div>
                  </div>

                  {/* Timeline step controls */}
                  <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {activeCase.stages.map((stage, idx) => {
                      const active = idx === stageIndex;
                      return (
                        <button
                          key={stage.timestamp}
                          type="button"
                          onClick={() => {
                            setStageIndex(idx);
                            setIsPlaying(false);
                          }}
                          className={`rounded-xl border px-3 py-2.5 text-left transition-colors ${
                            active
                              ? 'border-brand-amber bg-brand-amber/15 text-white'
                              : 'border-white/10 bg-white/5 text-white/75 hover:border-white/25 hover:text-white'
                          }`}
                        >
                          <span className="block font-mono text-[11px] font-semibold text-brand-amber">
                            {stage.timestamp}
                          </span>
                          <span className="mt-0.5 block text-xs font-medium leading-snug">
                            {stage.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
