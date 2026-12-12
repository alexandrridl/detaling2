import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  ADDON_MODULES,
  PROTECTION_PACKAGES,
  VEHICLE_CLASSES,
  calculateDetailingEstimate,
  formatDaysRange,
  formatRub,
  formatWarrantyYears,
  type AddonModuleId,
  type BodyZoneId,
  type EstimateResult,
  type ProtectionPackageId,
  type VehicleClassId,
} from '../utils/detailingConfig';

interface ProtectionConfiguratorProps {
  onApplyEstimate: (estimate: EstimateResult) => void;
}

const ORDERED_ZONES: { id: BodyZoneId; label: string }[] = [
  { id: 'frontBumper', label: 'Передний бампер' },
  { id: 'hood', label: 'Капот' },
  { id: 'headlights', label: 'Оптика и ДХО' },
  { id: 'fenders', label: 'Передние крылья' },
  { id: 'mirrors', label: 'Корпуса зеркал' },
  { id: 'pillars', label: 'Стойки и кромка крыши' },
  { id: 'doors', label: 'Двери и пороги' },
  { id: 'roof', label: 'Крыша' },
  { id: 'rear', label: 'Задние крылья и бампер' },
];

export function ProtectionConfigurator({ onApplyEstimate }: ProtectionConfiguratorProps) {
  const [vehicleClassId, setVehicleClassId] = useState<VehicleClassId>('coupe');
  const [packageId, setPackageId] = useState<ProtectionPackageId>('full_gloss');
  const [addons, setAddons] = useState<AddonModuleId[]>(['wheels_ceramic']);

  const estimate = calculateDetailingEstimate({
    vehicleClassId,
    packageId,
    addons,
  });

  const toggleAddon = (id: AddonModuleId) => {
    setAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const protectionTypeLabel =
    estimate.selectedPackage.id === 'ceramic_only'
      ? `${estimate.thicknessMicrons} мкм SiC`
      : `${estimate.thicknessMicrons} мкм PPF`;

  return (
    <section id="configurator" className="border-b border-white/10 bg-[#0E0E12] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.16em] text-[#E5A93C]">
            Расчет стоимости и состава работ
          </p>
          <h2 className="font-display mt-3 text-balance text-3xl font-semibold tracking-tight text-[#F4F4F0] sm:text-4xl">
            Сконфигурируйте комплекс под ваш автомобиль
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            Выберите класс кузова, программу бронирования и дополнительные модули — справа
            сформируется точная спецификация элементов, бюджет и срок пребывания в боксе.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Controls */}
          <div className="space-y-8 lg:col-span-7">
            {/* Step 1: Vehicle Class */}
            <div>
              <div className="mb-3 text-sm font-semibold text-[#F4F4F0]">
                01. Класс автомобиля
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {VEHICLE_CLASSES.map((vc) => {
                  const selected = vc.id === vehicleClassId;
                  return (
                    <button
                      key={vc.id}
                      type="button"
                      onClick={() => setVehicleClassId(vc.id)}
                      aria-pressed={selected}
                      className={`flex flex-col items-start rounded-lg border p-4 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C] ${
                        selected
                          ? 'border-[#E5A93C] bg-[#E5A93C]/10'
                          : 'border-white/10 bg-[#141418] hover:border-white/25'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#F4F4F0]">{vc.label}</span>
                        <span className="font-mono-tabular text-xs text-[#A1A1AA]">
                          {vc.surfaceAreaSqm} м²
                        </span>
                      </div>
                      <span className="mt-1 text-xs text-[#A1A1AA]">{vc.examples}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Protection Package */}
            <div>
              <div className="mb-3 text-sm font-semibold text-[#F4F4F0]">
                02. Программа защиты кузова
              </div>
              <div className="grid grid-cols-1 gap-3">
                {PROTECTION_PACKAGES.map((pkg) => {
                  const selected = pkg.id === packageId;
                  const adjustedPrice =
                    Math.round((pkg.basePrice * estimate.vehicleClass.multiplier) / 1000) * 1000;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setPackageId(pkg.id)}
                      aria-pressed={selected}
                      className={`flex flex-col justify-between gap-3 rounded-lg border p-4 text-left transition-colors duration-150 sm:flex-row sm:items-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C] ${
                        selected
                          ? 'border-[#E5A93C] bg-[#E5A93C]/10'
                          : 'border-white/10 bg-[#141418] hover:border-white/25'
                      }`}
                    >
                      <div className="max-w-md">
                        <div className="text-sm font-semibold text-[#F4F4F0]">{pkg.label}</div>
                        <div className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                          {pkg.shortDesc}
                        </div>
                        <div className="mt-2 text-xs text-[#D4D4D8]">
                          {pkg.filmSpec} · Гарантия {formatWarrantyYears(pkg.warrantyYears)}
                        </div>
                      </div>
                      <div className="shrink-0 sm:text-right">
                        <div className="font-mono-tabular text-base font-semibold text-[#E5A93C]">
                          {formatRub(adjustedPrice)}
                        </div>
                        <div className="mt-0.5 font-mono-tabular text-xs text-[#A1A1AA]">
                          {formatDaysRange(pkg.minDays, pkg.maxDays)}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Addon Modules */}
            <div>
              <div className="mb-3 text-sm font-semibold text-[#F4F4F0]">
                03. Дополнительные модули
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {ADDON_MODULES.map((addon) => {
                  const checked = addons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      role="checkbox"
                      aria-checked={checked}
                      onClick={() => toggleAddon(addon.id)}
                      className={`flex cursor-pointer items-start gap-3 rounded-lg border p-4 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C] ${
                        checked
                          ? 'border-[#E5A93C] bg-[#E5A93C]/10'
                          : 'border-white/10 bg-[#141418] hover:border-white/25'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                          checked
                            ? 'border-[#E5A93C] bg-[#E5A93C] text-[#09090B]'
                            : 'border-white/25 bg-transparent'
                        }`}
                      >
                        {checked && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-medium text-[#F4F4F0]">{addon.label}</div>
                        <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">{addon.detail}</p>
                        <div className="mt-2 font-mono-tabular text-xs font-semibold text-[#E5A93C]">
                          +{formatRub(addon.price)}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Clean Architectural Spec Sheet & Quote */}
          <div className="rounded-lg border border-white/10 bg-[#141418] p-6 lg:sticky lg:top-24 lg:col-span-5 lg:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <div className="text-xs font-medium tracking-[0.14em] text-[#A1A1AA]">
                  Спецификация комплекса
                </div>
                <div className="mt-1 text-lg font-semibold text-[#F4F4F0]">
                  {estimate.selectedPackage.label}
                </div>
                <div className="mt-1 text-xs text-[#D4D4D8]">
                  {estimate.selectedPackage.filmSpec}
                </div>
              </div>
              <div className="font-mono-tabular shrink-0 text-xs font-medium text-[#E5A93C]">
                {estimate.activeZones.length} из 9 зон
              </div>
            </div>

            {/* Clean Typographic Panel Coverage Breakdown */}
            <div className="py-5">
              <div className="mb-3 text-xs font-medium text-[#A1A1AA]">
                Покрываемые элементы кузова
              </div>
              <ul className="divide-y divide-white/5 text-xs">
                {ORDERED_ZONES.map((zone) => {
                  const covered = estimate.activeZones.includes(zone.id);
                  return (
                    <li
                      key={zone.id}
                      className="flex items-center justify-between py-2"
                    >
                      <span className={covered ? 'text-[#F4F4F0]' : 'text-[#52525B]'}>
                        {zone.label}
                      </span>
                      <span
                        className={`font-mono-tabular ${
                          covered ? 'text-[#E5A93C]' : 'text-[#52525B]'
                        }`}
                      >
                        {covered ? protectionTypeLabel : '—'}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Key Summary Metrics */}
            <dl className="divide-y divide-white/10 border-t border-b border-white/10 text-sm">
              <div className="flex items-center justify-between py-3">
                <dt className="text-[#A1A1AA]">Класс и площадь</dt>
                <dd className="font-mono-tabular font-medium text-[#F4F4F0]">
                  {estimate.vehicleClass.label} ({estimate.vehicleClass.surfaceAreaSqm} м²)
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-[#A1A1AA]">Срок работы в студии</dt>
                <dd className="font-mono-tabular font-medium text-[#F4F4F0]">
                  {formatDaysRange(estimate.minDays, estimate.maxDays)}
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-[#A1A1AA]">Официальная гарантия</dt>
                <dd className="font-mono-tabular font-medium text-[#F4F4F0]">
                  {formatWarrantyYears(estimate.warrantyYears)}
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex items-baseline justify-between">
              <span className="text-sm text-[#A1A1AA]">Ориентировочный бюджет</span>
              <span
                data-testid="estimate-total-price"
                className="font-mono-tabular text-3xl font-semibold tracking-tight text-[#E5A93C]"
              >
                {formatRub(estimate.totalPrice)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onApplyEstimate(estimate)}
              className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-[#E5A93C] px-6 text-sm font-semibold text-[#09090B] transition-colors duration-150 hover:bg-[#F0B94E] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F4F0]"
            >
              <span>Зафиксировать расчёт и время</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
