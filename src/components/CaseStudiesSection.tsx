import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES, type CaseStudy } from '../data/studioData';
import { CaseReportModal } from './CaseReportModal';

interface CaseStudiesSectionProps {
  onBookSimilarCase: (caseStudy: CaseStudy) => void;
}

export function CaseStudiesSection({ onBookSimilarCase }: CaseStudiesSectionProps) {
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);

  return (
    <section id="cases" className="border-b border-white/10 bg-[#09090B] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.16em] text-[#E5A93C]">
            Портфолио с картами замеров
          </p>
          <h2 className="font-display mt-3 text-balance text-3xl font-semibold tracking-tight text-[#F4F4F0] sm:text-4xl">
            Доказанная точность на реальных проектах
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            Каждый автомобиль покидает студию с паспортом толщины лака и гарантией. Откройте
            протокол любого проекта, чтобы увидеть показания по панелям.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {CASE_STUDIES.map((study) => (
            <article
              key={study.id}
              className="flex flex-col overflow-hidden rounded-lg border border-white/10 bg-[#121216]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#18181D]">
                <img
                  src={study.image}
                  alt={study.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center transition-transform duration-300 hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#121216]/75 to-transparent"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#A1A1AA]">
                    <span>{study.year}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular text-[#D4D4D8]">{study.hours}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular text-[#E5A93C]">{study.protectionLayer}</span>
                  </div>

                  <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#F4F4F0]">
                    {study.car}
                  </h3>
                  <div className="mt-1 text-xs font-medium text-[#D4D4D8]">
                    {study.packageLabel} · <span className="text-[#E5A93C]">{study.glossGain}</span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">{study.outcome}</p>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4">
                  <div className="text-xs text-[#A1A1AA]">
                    {study.projectContext}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedCase(study)}
                    className="mt-4 inline-flex h-10 w-full items-center justify-between rounded-md border border-white/15 bg-[#09090B] px-4 text-xs font-semibold text-[#F4F4F0] transition-colors duration-150 hover:border-[#E5A93C] hover:text-[#E5A93C] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C]"
                  >
                    <span>Открыть отчёт замерщика</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <CaseReportModal
        caseStudy={selectedCase}
        onClose={() => setSelectedCase(null)}
        onBookSimilar={(study) => {
          setSelectedCase(null);
          onBookSimilarCase(study);
        }}
      />
    </section>
  );
}
