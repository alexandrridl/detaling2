import { ArrowDownRight } from 'lucide-react';
import { HERO_IMAGE, STUDIO_METRICS } from '../data/studioData';

interface HeroSectionProps {
  onConfigureClick: () => void;
  onCasesClick: () => void;
}

export function HeroSection({ onConfigureClick, onCasesClick }: HeroSectionProps) {
  return (
    <section id="top" className="relative overflow-hidden border-b border-white/10 bg-[#09090B]">
      {/* Architectural Visual Stage */}
      <div className="relative min-h-[600px] lg:min-h-[680px] flex items-end lg:items-center">
        <div className="absolute inset-0 bg-[#121216]">
          <img
            src={HERO_IMAGE}
            alt="Porsche 911 GT3 RS в архитектурной студии детейлинга KRONWERK"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center opacity-95"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#09090B]/95 via-[#09090B]/55 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-[#09090B]/30"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] text-[#E5A93C] mb-4">
              Москва · Хамовники · Ателье защиты поверхности
            </p>

            <h1 className="font-display text-balance text-4xl font-semibold leading-[1.06] tracking-tight text-[#F4F4F0] sm:text-5xl lg:text-[4rem]">
              Заводская оптика лака и броня с допуском в микрон
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#D4D4D8] sm:text-lg">
              Реставрационная полировка, бесстыковая оклейка полиуретаном PPF с подворотом кромок
              и керамическое остекление в герметичной климат-камере для коллекционных и
              спортивных автомобилей.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onConfigureClick}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#E5A93C] px-7 text-sm font-semibold text-[#09090B] transition-colors duration-150 hover:bg-[#F0B94E] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F4F0]"
              >
                <span>Рассчитать защиту</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onCasesClick}
                className="inline-flex h-12 items-center justify-center rounded-md border border-white/20 bg-[#09090B]/60 px-6 text-sm font-medium text-[#F4F4F0] backdrop-blur-sm transition-colors duration-150 hover:border-white/40 hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C]"
              >
                Смотреть отчеты работ
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Studio Telemetry Strip */}
      <div className="border-t border-white/10 bg-[#0E0E12]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {STUDIO_METRICS.map((metric) => (
            <div key={metric.label} className="px-6 py-6 lg:px-8">
              <div className="font-mono-tabular text-2xl font-semibold tracking-tight text-[#F4F4F0]">
                {metric.value}
              </div>
              <div className="mt-1.5 text-sm font-medium text-[#E5A93C]">{metric.label}</div>
              <div className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">{metric.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
