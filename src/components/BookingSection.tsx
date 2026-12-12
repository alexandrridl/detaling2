import { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import {
  formatDaysRange,
  formatRub,
  generateBookingReference,
  validateBookingForm,
  type BookingFormErrors,
  type BookingFormValues,
  type EstimateResult,
} from '../utils/detailingConfig';

interface BookingSectionProps {
  selectedEstimate: EstimateResult | null;
  prefilledCarModel?: string;
  onClearEstimate: () => void;
}

export function BookingSection({
  selectedEstimate,
  prefilledCarModel,
  onClearEstimate,
}: BookingSectionProps) {
  const [values, setValues] = useState<BookingFormValues>({
    name: '',
    phone: '',
    carModel: prefilledCarModel ?? '',
    preferredDate: '2026-12-18',
    notes: '',
  });
  const [errors, setErrors] = useState<BookingFormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (prefilledCarModel) {
      setValues((prev) => ({
        ...prev,
        carModel: prefilledCarModel,
      }));
    }
  }, [prefilledCarModel]);

  const handleFieldChange = (field: keyof BookingFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateBookingForm(values);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setErrors({});
    setSubmittedRef(generateBookingReference(values.preferredDate));
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setValues({
      name: '',
      phone: '',
      carModel: '',
      preferredDate: '2026-12-18',
      notes: '',
    });
    setErrors({});
  };

  return (
    <section id="booking" className="border-b border-white/10 bg-[#0E0E12] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Studio Arrival & Direct Contact */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.16em] text-[#E5A93C]">
              Запись на приемку
            </p>
            <h2 className="font-display mt-3 text-balance text-3xl font-semibold tracking-tight text-[#F4F4F0] sm:text-4xl">
              Забронируйте бокс и бесплатный осмотр ЛКП
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              Перед началом работ главный технолог проведет бесплатный замер кузова толщиномером
              при вас, проверит оптику под светом 98 CRI и зафиксирует итоговую смету в договоре.
            </p>

            <dl className="mt-8 divide-y divide-white/10 border-t border-b border-white/10 text-sm">
              <div className="py-4">
                <dt className="text-xs text-[#A1A1AA]">Адрес закрытой студии</dt>
                <dd className="mt-1 font-medium text-[#F4F4F0]">
                  Москва, Лужнецкая набережная, 2/4с17 · Подземный паркинг
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-xs text-[#A1A1AA]">График приемки и выдачи</dt>
                <dd className="font-mono-tabular mt-1 font-medium text-[#F4F4F0]">
                  Ежедневно с 09:00 до 21:00 по записи
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-xs text-[#A1A1AA]">Прямой телефон технолога</dt>
                <dd className="font-mono-tabular mt-1 font-medium text-[#E5A93C]">
                  +7 (495) 984-22-10
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Validated Lead Form or Confirmation */}
          <div className="rounded-lg border border-white/10 bg-[#141418] p-6 sm:p-8 lg:col-span-7">
            {submittedRef ? (
              <div data-testid="booking-confirmation" className="py-6">
                <div className="flex items-center gap-3 text-[#E5A93C]">
                  <CheckCircle2 className="h-7 w-7 shrink-0" aria-hidden="true" />
                  <span className="font-mono-tabular text-sm font-semibold">
                    Заявка № {submittedRef} зарегистрирована
                  </span>
                </div>
                <h3 className="font-display mt-4 text-2xl font-semibold text-[#F4F4F0]">
                  Бокс предварительно закреплен за вашим автомобилем
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#D4D4D8]">
                  Технолог студии свяжется с вами по номеру{' '}
                  <span className="font-mono-tabular text-[#F4F4F0]">{values.phone}</span> в течение
                  15 минут, чтобы подтвердить точное время заезда для{' '}
                  <span className="font-semibold text-[#F4F4F0]">{values.carModel}</span>.
                </p>

                {selectedEstimate && (
                  <div className="mt-6 rounded-md border border-white/10 bg-[#09090B] p-4 text-sm">
                    <div className="text-xs text-[#A1A1AA]">Зафиксированная конфигурация</div>
                    <div className="mt-1 font-semibold text-[#F4F4F0]">
                      {selectedEstimate.selectedPackage.label} · {selectedEstimate.vehicleClass.label}
                    </div>
                    <div className="font-mono-tabular mt-1 text-[#E5A93C]">
                      {formatRub(selectedEstimate.totalPrice)} ·{' '}
                      {formatDaysRange(selectedEstimate.minDays, selectedEstimate.maxDays)}
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-8 inline-flex h-11 items-center justify-center rounded-md border border-white/20 px-6 text-sm font-medium text-[#F4F4F0] transition-colors hover:bg-white/10 cursor-pointer"
                >
                  Оформить ещё одну запись
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {selectedEstimate && (
                  <div
                    data-testid="selected-estimate-banner"
                    className="flex items-start justify-between gap-4 rounded-md border border-[#E5A93C]/40 bg-[#E5A93C]/10 p-4"
                  >
                    <div>
                      <div className="text-xs font-medium text-[#E5A93C]">
                        Выбранный комплекс из калькулятора
                      </div>
                      <div className="mt-1 text-sm font-semibold text-[#F4F4F0]">
                        {selectedEstimate.selectedPackage.label} ({selectedEstimate.vehicleClass.label})
                      </div>
                      <div className="font-mono-tabular mt-1 text-xs text-[#D4D4D8]">
                        {formatRub(selectedEstimate.totalPrice)} ·{' '}
                        {formatDaysRange(selectedEstimate.minDays, selectedEstimate.maxDays)} ·{' '}
                        {selectedEstimate.selectedAddons.length > 0
                          ? `Доп. модули: ${selectedEstimate.selectedAddons.map((a) => a.label).join(', ')}`
                          : 'Без дополнительных модулей'}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={onClearEstimate}
                      aria-label="Сбросить выбранный расчёт"
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded text-[#A1A1AA] hover:bg-white/10 hover:text-[#F4F4F0] cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-medium text-[#D4D4D8]"
                    >
                      Ваше имя
                    </label>
                    <input
                      id="booking-name"
                      name="name"
                      type="text"
                      value={values.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      placeholder="Александр"
                      aria-invalid={Boolean(errors.name)}
                      className="mt-2 block h-11 w-full rounded-md border border-white/15 bg-[#09090B] px-3.5 text-sm text-[#F4F4F0] placeholder:text-[#71717A] focus:border-[#E5A93C] focus:outline-none"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs text-rose-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-xs font-medium text-[#D4D4D8]"
                    >
                      Телефон для связи
                    </label>
                    <input
                      id="booking-phone"
                      name="phone"
                      type="tel"
                      value={values.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      placeholder="+7 (999) 123-45-67"
                      aria-invalid={Boolean(errors.phone)}
                      className="font-mono-tabular mt-2 block h-11 w-full rounded-md border border-white/15 bg-[#09090B] px-3.5 text-sm text-[#F4F4F0] placeholder:text-[#71717A] focus:border-[#E5A93C] focus:outline-none"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 text-xs text-rose-400">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-car"
                      className="block text-xs font-medium text-[#D4D4D8]"
                    >
                      Марка и модель автомобиля
                    </label>
                    <input
                      id="booking-car"
                      name="carModel"
                      type="text"
                      value={values.carModel}
                      onChange={(e) => handleFieldChange('carModel', e.target.value)}
                      placeholder="Porsche Cayenne Turbo GT"
                      aria-invalid={Boolean(errors.carModel)}
                      className="mt-2 block h-11 w-full rounded-md border border-white/15 bg-[#09090B] px-3.5 text-sm text-[#F4F4F0] placeholder:text-[#71717A] focus:border-[#E5A93C] focus:outline-none"
                    />
                    {errors.carModel && (
                      <p role="alert" className="mt-1.5 text-xs text-rose-400">
                        {errors.carModel}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-xs font-medium text-[#D4D4D8]"
                    >
                      Желаемая дата заезда
                    </label>
                    <input
                      id="booking-date"
                      name="preferredDate"
                      type="date"
                      value={values.preferredDate}
                      onChange={(e) => handleFieldChange('preferredDate', e.target.value)}
                      aria-invalid={Boolean(errors.preferredDate)}
                      className="font-mono-tabular mt-2 block h-11 w-full rounded-md border border-white/15 bg-[#09090B] px-3.5 text-sm text-[#F4F4F0] focus:border-[#E5A93C] focus:outline-none [color-scheme:dark]"
                    />
                    {errors.preferredDate && (
                      <p role="alert" className="mt-1.5 text-xs text-rose-400">
                        {errors.preferredDate}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-xs font-medium text-[#D4D4D8]"
                  >
                    Комментарий или особые пожелания (необязательно)
                  </label>
                  <textarea
                    id="booking-notes"
                    name="notes"
                    rows={3}
                    value={values.notes}
                    onChange={(e) => handleFieldChange('notes', e.target.value)}
                    placeholder="Например: автомобиль новый с автовоза, интересует закрытый эвакуатор до студии"
                    className="mt-2 block w-full rounded-md border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-sm text-[#F4F4F0] placeholder:text-[#71717A] focus:border-[#E5A93C] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex h-12 w-full items-center justify-center rounded-md bg-[#E5A93C] px-6 text-sm font-semibold text-[#09090B] transition-colors duration-150 hover:bg-[#F0B94E] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F4F0]"
                >
                  Подтвердить запись на осмотр
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
