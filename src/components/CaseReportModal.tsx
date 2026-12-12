import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { CaseStudy } from '../data/studioData';

interface CaseReportModalProps {
  caseStudy: CaseStudy | null;
  onClose: () => void;
  onBookSimilar: (caseStudy: CaseStudy) => void;
}

export function CaseReportModal({ caseStudy, onClose, onBookSimilar }: CaseReportModalProps) {
  useEffect(() => {
    if (!caseStudy) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [caseStudy, onClose]);

  if (!caseStudy) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-report-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-lg border border-white/15 bg-[#121216] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <div className="text-xs font-medium text-[#E5A93C]">
              Карта замеров и материалов · {caseStudy.year}
            </div>
            <h3 id="case-report-title" className="font-display mt-1 text-2xl font-semibold text-[#F4F4F0] sm:text-3xl">
              {caseStudy.car}
            </h3>
            <p className="mt-1 text-sm text-[#A1A1AA]">{caseStudy.packageLabel}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть отчёт"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-white/15 text-[#D4D4D8] transition-colors hover:bg-white/10 hover:text-[#F4F4F0] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-md border border-white/10 bg-[#09090B] p-4">
            <div className="text-xs text-[#A1A1AA]">Трудоемкость</div>
            <div className="font-mono-tabular mt-1 text-lg font-semibold text-[#F4F4F0]">
              {caseStudy.hours}
            </div>
          </div>
          <div className="rounded-md border border-white/10 bg-[#09090B] p-4">
            <div className="text-xs text-[#A1A1AA]">Прирост оптики</div>
            <div className="font-mono-tabular mt-1 text-lg font-semibold text-[#E5A93C]">
              {caseStudy.glossGain}
            </div>
          </div>
          <div className="rounded-md border border-white/10 bg-[#09090B] p-4">
            <div className="text-xs text-[#A1A1AA]">Итоговый слой</div>
            <div className="font-mono-tabular mt-1 text-lg font-semibold text-[#F4F4F0]">
              {caseStudy.protectionLayer}
            </div>
          </div>
        </div>

        {/* Technical Micron Inspection Table */}
        <div className="mt-6">
          <h4 className="text-sm font-semibold text-[#F4F4F0]">
            Ультразвуковая карта толщины ЛКП и брони по деталям
          </h4>
          <div className="mt-3 overflow-x-auto rounded-md border border-white/10">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-white/10 bg-[#09090B] text-xs text-[#A1A1AA]">
                <tr>
                  <th className="px-4 py-3 font-medium">Кузовной элемент</th>
                  <th className="px-4 py-3 font-medium text-right">До полировки</th>
                  <th className="px-4 py-3 font-medium text-right">После коррекции</th>
                  <th className="px-4 py-3 font-medium text-right">Итого с PPF</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 bg-[#121216]">
                {caseStudy.panelReadings.map((row) => (
                  <tr key={row.panel}>
                    <td className="px-4 py-2.5 text-[#D4D4D8]">{row.panel}</td>
                    <td className="font-mono-tabular px-4 py-2.5 text-right text-[#A1A1AA]">
                      {row.beforeMicrons} мкм
                    </td>
                    <td className="font-mono-tabular px-4 py-2.5 text-right text-[#F4F4F0]">
                      {row.afterMicrons} мкм
                    </td>
                    <td className="font-mono-tabular px-4 py-2.5 text-right font-semibold text-[#E5A93C]">
                      {row.afterMicrons + row.filmMicrons} мкм
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Materials & Outcome */}
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <h4 className="text-sm font-semibold text-[#F4F4F0]">Примененные составы</h4>
            <ul className="mt-2.5 space-y-2 text-sm text-[#A1A1AA]">
              {caseStudy.materials.map((mat) => (
                <li key={mat} className="border-b border-white/5 pb-1.5 last:border-b-0">
                  {mat}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-[#F4F4F0]">Заключение мастера</h4>
            <p className="mt-2.5 text-sm leading-relaxed text-[#D4D4D8]">{caseStudy.solution}</p>
            <p className="mt-3 text-xs text-[#A1A1AA]">{caseStudy.projectContext}</p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-11 items-center justify-center rounded-md border border-white/15 px-5 text-sm font-medium text-[#D4D4D8] hover:bg-white/5 cursor-pointer"
          >
            Закрыть
          </button>
          <button
            type="button"
            onClick={() => onBookSimilar(caseStudy)}
            className="inline-flex h-11 items-center justify-center rounded-md bg-[#E5A93C] px-6 text-sm font-semibold text-[#09090B] hover:bg-[#F0B94E] cursor-pointer"
          >
            Заказать аналогичный проект
          </button>
        </div>
      </div>
    </div>
  );
}
