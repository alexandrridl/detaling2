import { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import {
  INSPECTION_PRESETS,
  PAINT_CORRECTION_IMAGE,
  PAINT_UNPOLISHED_IMAGE,
  type InspectionPreset,
} from '../data/studioData';

export function PaintInspectorSection() {
  const [activePresetId, setActivePresetId] = useState<InspectionPreset['id']>('corrected');
  const [splitPercent, setSplitPercent] = useState<number>(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const activePreset =
    INSPECTION_PRESETS.find((preset) => preset.id === activePresetId) ?? INSPECTION_PRESETS[1];

  const updateSplitFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(100, Math.max(0, Math.round(raw)));
    setSplitPercent(clamped);
  };

  const handlePresetSelect = (preset: InspectionPreset) => {
    setActivePresetId(preset.id);
    setSplitPercent(preset.splitPercent);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSplitPercent((prev) => Math.max(0, prev - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSplitPercent((prev) => Math.min(100, prev + 5));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setSplitPercent(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setSplitPercent(100);
    }
  };

  return (
    <section id="inspector" className="border-b border-white/10 bg-[#09090B] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.16em] text-[#E5A93C]">
              Оптическая инспекция ЛКП
            </p>
            <h2 className="font-display mt-3 text-balance text-3xl font-semibold tracking-tight text-[#F4F4F0] sm:text-4xl">
              Что скрывает свет прожектора 98 CRI
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              Сравните исходное состояние лака с паутиной и результат трехступенчатой полировки
              под защитным покрытием. Потяните разделитель в любую сторону до края кадра.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Этапы состояния поверхности"
            className="inline-flex shrink-0 flex-wrap sm:flex-nowrap gap-1 rounded-lg border border-white/10 bg-[#121216] p-1.5"
          >
            {INSPECTION_PRESETS.map((preset) => {
              const isSelected = preset.id === activePresetId;
              return (
                <button
                  key={preset.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handlePresetSelect(preset)}
                  className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C] ${
                    isSelected
                      ? 'bg-[#E5A93C] text-[#09090B] font-semibold'
                      : 'text-[#A1A1AA] hover:text-[#F4F4F0]'
                  }`}
                >
                  {preset.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Split Frame + Optical Readout */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-8">
            <div
              ref={containerRef}
              onPointerDown={(e) => {
                setIsDragging(true);
                e.currentTarget.setPointerCapture(e.pointerId);
                updateSplitFromClientX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (isDragging) {
                  updateSplitFromClientX(e.clientX);
                }
              }}
              onPointerUp={() => setIsDragging(false)}
              onPointerCancel={() => setIsDragging(false)}
              className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-white/10 bg-[#121216] select-none touch-none cursor-ew-resize"
            >
              {/* AFTER Layer: Real Polished Hood Photo */}
              <img
                src={PAINT_CORRECTION_IMAGE}
                alt="Поверхность капота после 3-ступенчатой полировки и нанесения керамики"
                referrerPolicy="no-referrer"
                draggable={false}
                className="h-full w-full object-cover"
              />

              {/* BEFORE Layer: Real Unpolished Swirled Hood Photo */}
              <div
                aria-hidden="true"
                style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
                className="absolute inset-0 overflow-hidden"
              >
                <img
                  src={PAINT_UNPOLISHED_IMAGE}
                  alt="Исходная поверхность капота с паутиной и голограммами до полировки"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Clean Subtle Bottom Scrim Labels */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 to-transparent"
              />
              {splitPercent > 12 && (
                <span className="pointer-events-none absolute bottom-4 left-4 text-xs font-medium tracking-wide text-[#E4E4E7]">
                  До коррекции
                </span>
              )}
              {splitPercent < 88 && (
                <span className="pointer-events-none absolute bottom-4 right-4 text-xs font-medium tracking-wide text-[#E5A93C]">
                  После полировки
                </span>
              )}

              {/* Full 0%-100% Divider Line */}
              <div
                aria-hidden="true"
                style={{ left: `${splitPercent}%` }}
                className="pointer-events-none absolute inset-y-0 w-px -translate-x-1/2 bg-[#E5A93C] shadow-[0_0_10px_rgba(229,169,60,0.55)]"
              />

              {/* Accessible Interactive Handle (Pinned Safely Inside Frame Edges at 0%/100%) */}
              <div
                role="slider"
                tabIndex={0}
                aria-label="Сравнение состояния лака до и после"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={splitPercent}
                onKeyDown={handleKeyDown}
                style={{
                  left: `clamp(22px, ${splitPercent}%, calc(100% - 22px))`,
                }}
                className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 focus-visible:outline-none group"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5A93C] bg-[#09090B]/95 text-[#E5A93C] shadow-lg transition-transform duration-150 group-focus-visible:ring-2 group-focus-visible:ring-[#F4F4F0] group-hover:scale-105">
                  <MoveHorizontal className="h-4 w-4" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>

          {/* Optical Telemetry Card */}
          <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#121216] p-6 lg:col-span-4 lg:p-8">
            <div>
              <div className="text-xs font-medium tracking-[0.14em] text-[#A1A1AA]">
                Замер спектрофотометром
              </div>
              <h3 className="mt-2 text-xl font-semibold text-[#F4F4F0]">
                {activePreset.label}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                {activePreset.summary}
              </p>

              <dl className="mt-8 divide-y divide-white/10 border-t border-white/10">
                <div className="flex items-center justify-between py-3.5">
                  <dt className="text-sm text-[#A1A1AA]">Глубина глянца (20°)</dt>
                  <dd className="font-mono-tabular text-base font-semibold text-[#F4F4F0]">
                    {activePreset.glossUnits}
                  </dd>
                </div>
                <div className="flex items-center justify-between py-3.5">
                  <dt className="text-sm text-[#A1A1AA]">Суммарный слой</dt>
                  <dd className="font-mono-tabular text-base font-semibold text-[#F4F4F0]">
                    {activePreset.thicknessMicrons}
                  </dd>
                </div>
                <div className="flex items-center justify-between py-3.5">
                  <dt className="text-sm text-[#A1A1AA]">Угол смачивания</dt>
                  <dd className="font-mono-tabular text-base font-semibold text-[#F4F4F0]">
                    {activePreset.waterAngle}
                  </dd>
                </div>
                <div className="flex items-center justify-between pt-3.5">
                  <dt className="text-sm text-[#A1A1AA]">Дефектов устранено</dt>
                  <dd className="font-mono-tabular text-base font-semibold text-[#E5A93C]">
                    {activePreset.defectsRemoved}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
