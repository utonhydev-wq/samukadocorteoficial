import { buildWhatsAppUrl, BUSINESS, WEEKLY_SCHEDULE } from '../data/business';
import { useScrollReveal } from '../hooks/useScrollReveal';
import type { LiveBusinessStatus } from '../utils/businessHours';
import { ArrowUpRightIcon, GoogleMapsIcon, StarSolidIcon, WhatsAppIcon } from './Icons';

interface LocationSectionProps {
  liveStatus: LiveBusinessStatus;
}

export function LocationSection({ liveStatus }: LocationSectionProps) {
  const { ref, visible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="localizacao"
      ref={ref}
      className="py-14 sm:py-20 bg-[#F5F0E7]/65 dark:bg-[#180F0C]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8 sm:mb-10">
          <h2 className="font-editorial text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.16] tracking-[-0.015em] text-[#1C120E] dark:text-[#F5EFE4] text-balance">
            Horários, localização e avaliação
          </h2>
          <p className="mt-2.5 text-[15px] sm:text-base leading-relaxed text-[#5C4D45] dark:text-[#BFB1A1]">
            Chegue no seu melhor horário dentro do expediente — atendemos por ordem de chegada no Jardim Jordão.
          </p>
        </div>

        <div
          className={`reveal-item ${
            visible ? 'is-visible' : ''
          } grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch`}
        >
          {/* Card 1: Weekly Schedule with Current Day Highlight & Live Status */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E8E1D5] dark:border-[#32221B] bg-[#FFFFFF] dark:bg-[#1E130F] p-6 sm:p-8">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#E8E1D5] dark:border-[#32221B]">
                <h3 className="font-editorial text-2xl font-semibold text-[#1C120E] dark:text-[#F5EFE4]">
                  Horário de funcionamento
                </h3>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#1C120E] dark:text-[#F5EFE4]">
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full shrink-0 ${
                      liveStatus.isOpen
                        ? 'bg-[#1D7A46] dark:bg-[#4ADE80] animate-live-dot'
                        : 'bg-[#B4322A] dark:bg-[#F87171]'
                    }`}
                  />
                  <span>{liveStatus.shortLabel}</span>
                </div>
              </div>

              <p className="mt-4 text-xs sm:text-[13px] font-medium text-[#5C4D45] dark:text-[#BFB1A1]">
                {liveStatus.label} · Horário de Brasília (PE)
              </p>

              <dl className="mt-5 divide-y divide-[#E8E1D5]/80 dark:divide-[#32221B]/80">
                {WEEKLY_SCHEDULE.map((row) => {
                  const isToday = row.dayIndex === liveStatus.currentDayIndex;
                  return (
                    <div
                      key={row.dayIndex}
                      data-today={isToday ? 'true' : undefined}
                      className={`flex items-center justify-between gap-4 py-3 text-sm ${
                        isToday
                          ? 'px-3 -mx-3 rounded-xl bg-[#FAF7F2] dark:bg-[#281B15] font-semibold text-[#1C120E] dark:text-[#F5EFE4]'
                          : 'text-[#5C4D45] dark:text-[#BFB1A1]'
                      }`}
                    >
                      <dt className="flex items-center gap-2">
                        <span>{row.label}</span>
                        {isToday && (
                          <span className="text-[11px] font-semibold text-[#A68238] dark:text-[#E3D29A]">
                            (Hoje)
                          </span>
                        )}
                      </dt>
                      <dd
                        className={`tabular-nums ${
                          row.isOpenDay
                            ? isToday
                              ? 'text-[#1C120E] dark:text-[#E3D29A]'
                              : 'text-[#1C120E] dark:text-[#F5EFE4]'
                            : 'text-[#8C6D63] dark:text-[#9A8175]'
                        }`}
                      >
                        {row.hours}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>

            <div className="mt-6 pt-5 border-t border-[#E8E1D5] dark:border-[#32221B] text-xs sm:text-[13px] text-[#5C4D45] dark:text-[#BFB1A1]">
              <strong className="font-semibold text-[#1C120E] dark:text-[#F5EFE4]">
                Atendimento por ordem de chegada:
              </strong>{' '}
              não é necessário agendar horário previamente.
            </div>
          </div>

          {/* Card 2: Official Address, Google Maps & Google Review */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E8E1D5] dark:border-[#32221B] bg-[#FFFFFF] dark:bg-[#1E130F] p-6 sm:p-8 space-y-8">
            <div className="space-y-4">
              <div className="pb-5 border-b border-[#E8E1D5] dark:border-[#32221B]">
                <h3 className="font-editorial text-2xl font-semibold text-[#1C120E] dark:text-[#F5EFE4]">
                  Onde estamos
                </h3>
              </div>

              <address className="not-italic space-y-1.5 text-[15px] leading-relaxed text-[#5C4D45] dark:text-[#BFB1A1]">
                <p className="font-semibold text-[#1C120E] dark:text-[#F5EFE4] text-base">
                  {BUSINESS.streetAddress}
                </p>
                <p>
                  {BUSINESS.neighborhood}, {BUSINESS.cityState}
                </p>
                <p className="tabular-nums">CEP {BUSINESS.cep}</p>
              </address>

              <div className="pt-1">
                <a
                  href={buildWhatsAppUrl(
                    "Olá! Vim pelo site da Samuka's Barbearia e gostaria de tirar uma dúvida sobre o atendimento."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2.5 text-sm font-semibold text-[#1C120E] dark:text-[#F5EFE4] hover:text-[#1B6E3C] dark:hover:text-[#6EE7A0] transition-colors duration-150"
                >
                  <WhatsAppIcon className="h-[18px] w-[18px] text-[#1B6E3C] dark:text-[#6EE7A0] shrink-0" />
                  <span className="tabular-nums">WhatsApp: {BUSINESS.whatsappDisplay}</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5 shrink-0 opacity-70" />
                </a>
              </div>

              <div className="pt-1">
                <a
                  href={BUSINESS.links.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 w-full sm:w-auto min-h-[48px] px-5 py-3.5 rounded-xl bg-[#24140E] text-[#FAF7F2] hover:bg-[#331D14] dark:bg-[#E3D29A] dark:text-[#140C09] dark:hover:bg-[#EFE2B6] text-sm font-semibold text-center leading-snug box-border overflow-hidden transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A68238] dark:focus-visible:outline-[#E3D29A]"
                >
                  <GoogleMapsIcon className="h-[18px] w-[18px] shrink-0" />
                  <span>Abrir no Google Maps</span>
                  <ArrowUpRightIcon className="h-4 w-4 shrink-0" />
                </a>
              </div>
            </div>

            {/* Clean Google Review Block (5 simple SVG vector stars + official write review URL) */}
            <div className="pt-6 border-t border-[#E8E1D5] dark:border-[#32221B] space-y-4">
              <div className="flex items-center justify-between gap-4">
                <h4 className="font-editorial text-xl font-semibold text-[#1C120E] dark:text-[#F5EFE4]">
                  Avaliar no Google
                </h4>
                <div
                  className="flex items-center gap-1 text-[#A68238] dark:text-[#E3D29A]"
                  aria-label="5 estrelas"
                >
                  {[0, 1, 2, 3, 4].map((star) => (
                    <StarSolidIcon key={star} className="h-4 w-4" />
                  ))}
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[#5C4D45] dark:text-[#BFB1A1]">
                Já cortou o cabelo ou fez a barba na {BUSINESS.name}? Sua avaliação no Google ajuda outros clientes do Jardim Jordão a conhecerem o nosso trabalho.
              </p>

              <a
                href={BUSINESS.links.review}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 w-full sm:w-auto min-h-[48px] px-5 py-3.5 rounded-xl border border-[#DDD4C5] dark:border-[#3D2A22] bg-[#FAF7F2] dark:bg-[#140C09] text-[#1C120E] dark:text-[#F5EFE4] hover:border-[#A68238] dark:hover:border-[#E3D29A] text-sm font-semibold text-center leading-snug box-border overflow-hidden transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A68238] dark:focus-visible:outline-[#E3D29A]"
              >
                <StarSolidIcon className="h-4 w-4 text-[#A68238] dark:text-[#E3D29A] shrink-0" />
                <span>Deixar avaliação no Google</span>
                <ArrowUpRightIcon className="h-4 w-4 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
