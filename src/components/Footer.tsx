import { useState } from 'react';
import { X } from 'lucide-react';
import { KronwerkWordmark } from './KronwerkWordmark';

type LegalDoc = 'warranty' | 'privacy' | null;

export function Footer() {
  const [openDoc, setOpenDoc] = useState<LegalDoc>(null);

  return (
    <footer className="bg-[#09090B] py-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between lg:px-10">
        <div>
          <KronwerkWordmark className="h-4 w-auto text-[#F4F4F0]" />
          <p className="mt-2 text-xs text-[#71717A]">
            © 2026 KRONWERK Studio · Москва, Лужнецкая наб., 2/4с17
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-[#A1A1AA]">
          <a href="#services" className="hover:text-[#F4F4F0] transition-colors">
            Услуги
          </a>
          <a href="#configurator" className="hover:text-[#F4F4F0] transition-colors">
            Калькулятор
          </a>
          <button
            type="button"
            onClick={() => setOpenDoc('warranty')}
            className="hover:text-[#F4F4F0] transition-colors cursor-pointer"
          >
            Гарантийные условия
          </button>
          <button
            type="button"
            onClick={() => setOpenDoc('privacy')}
            className="hover:text-[#F4F4F0] transition-colors cursor-pointer"
          >
            Политика конфиденциальности
          </button>
        </div>
      </div>

      {openDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setOpenDoc(null)}
        >
          <div
            className="w-full max-w-lg rounded-lg border border-white/15 bg-[#121216] p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h3 id="legal-modal-title" className="text-base font-semibold text-[#F4F4F0]">
                {openDoc === 'warranty'
                  ? 'Гарантийный регламент KRONWERK'
                  : 'Политика обработки персональных данных'}
              </h3>
              <button
                type="button"
                onClick={() => setOpenDoc(null)}
                aria-label="Закрыть окно"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-[#A1A1AA] hover:text-[#F4F4F0] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#A1A1AA]">
              {openDoc === 'warranty' ? (
                <>
                  <p>
                    На антигравийную полиуретановую пленку действует гарантия производителя 7–10 лет
                    от пожелтения, расслоения и растрескивания при соблюдении правил бесконтактной
                    мойки.
                  </p>
                  <p>
                    Через 14 дней после выдачи автомобиля проводится бесплатный контрольный осмотр
                    кромок и подворотов.
                  </p>
                </>
              ) : (
                <p>
                  Контактные данные (имя, телефон и модель автомобиля) используются исключительно
                  для согласования времени осмотра и подготовки предварительной сметы в студии
                  KRONWERK и не передаются третьим лицам.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
