import { CAPABILITIES } from '../data/studioData';

export function CapabilitiesBento() {
  const [featured, ...rest] = CAPABILITIES;

  return (
    <section id="services" className="border-b border-white/10 bg-[#09090B] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.16em] text-[#E5A93C]">
            Инженерный регламент студии
          </p>
          <h2 className="font-display mt-3 text-balance text-3xl font-semibold tracking-tight text-[#F4F4F0] sm:text-4xl">
            Четыре дисциплины сохранности кузова
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            Каждый этап документируется в карте замеров автомобиля. Никакой потоковой мойки и
            универсальных паст — только чистые боксы с контролем температуры и влажности.
          </p>
        </div>

        {/* Asymmetric Bento Grid: 1 Featured Col-Span-2 + 3 Complementary Discipline Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Featured Marquee Card */}
          <article className="overflow-hidden rounded-lg border border-white/10 bg-[#121216] lg:col-span-3">
            <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
                <div>
                  <div className="text-xs font-medium text-[#A1A1AA]">{featured.spec}</div>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#F4F4F0]">
                    {featured.index}. {featured.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#D4D4D8] sm:text-base">
                    {featured.description}
                  </p>
                </div>

                <div className="mt-8 border-t border-white/10 pt-5 text-sm font-medium text-[#E5A93C]">
                  {featured.outcome}
                </div>
              </div>

              <div className="relative min-h-[260px] bg-[#18181D] lg:col-span-6">
                {featured.image && (
                  <img
                    src={featured.image}
                    alt={featured.imageAlt ?? featured.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover lg:absolute lg:inset-0"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#121216]/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#121216] lg:via-transparent lg:to-transparent"
                />
              </div>
            </div>
          </article>

          {/* Secondary Disciplines Row */}
          {rest.map((item) => (
            <article
              key={item.index}
              className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#121216] p-6 sm:p-8"
            >
              <div>
                <div className="text-xs font-medium text-[#A1A1AA]">{item.spec}</div>
                <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#F4F4F0]">
                  {item.index}. {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">{item.description}</p>
              </div>

              <div className="mt-8 border-t border-white/10 pt-4 text-xs font-medium text-[#E5A93C]">
                {item.outcome}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
