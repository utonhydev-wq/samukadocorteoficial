import { buildWhatsAppUrl, BUSINESS } from '../data/business';
import type { LiveBusinessStatus } from '../utils/businessHours';
import {
  ArrowDownIcon,
  BarberToolsLineArt,
  GoogleMapsIcon,
  InstagramIcon,
  WhatsAppIcon,
} from './Icons';

interface HeroProps {
  liveStatus: LiveBusinessStatus;
}

export function Hero({ liveStatus }: HeroProps) {
  return (
    <section
      id="inicio"
      className="relative editorial-grid-bg border-b border-[#E8E1D5] dark:border-[#32221B] overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Value Proposition & Conversion CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              {/* Detailed Live Open/Closed Pill directly above the headline */}
              <div
                data-testid="hero-live-status"
                aria-live="polite"
                className={`mb-4 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs sm:text-sm font-medium ${
                  liveStatus.isOpen
                    ? 'bg-[#1D7A46]/10 border-[#1D7A46]/30 text-[#14532D] dark:bg-[#22C55E]/12 dark:border-[#4ADE80]/30 dark:text-[#86EFAC]'
                    : 'bg-[#B4322A]/10 border-[#B4322A]/30 text-[#7F1D1D] dark:bg-[#EF4444]/12 dark:border-[#F87171]/30 dark:text-[#FCA5A5]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 rounded-full shrink-0 ${
                    liveStatus.isOpen
                      ? 'bg-[#1D7A46] dark:bg-[#4ADE80] animate-live-dot'
                      : 'bg-[#B4322A] dark:bg-[#F87171]'
                  }`}
                />
                <span>{liveStatus.heroLabel}</span>
              </div>

              <div className="space-y-4">
                <h1 className="font-editorial text-[clamp(2.2rem,4.6vw,3.85rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#1C120E] dark:text-[#F5EFE4] text-balance">
                  Corte preciso, acabamento na régua no Jardim Jordão.
                </h1>

                <p className="max-w-xl text-[15px] sm:text-[17px] leading-[1.65] text-[#5C4D45] dark:text-[#BFB1A1]">
                  Barbearia masculina para corte, barba, pigmentação e química de cor.
                  Atendimento exclusivamente por{' '}
                  <strong className="font-semibold text-[#1C120E] dark:text-[#F5EFE4]">
                    ordem de chegada
                  </strong>
                  , de terça a sábado, das 09h às 18h30.
                </p>
              </div>
            </div>

            {/* Primary & Secondary Conversion Actions (zero whitespace-nowrap, mobile-safe wrapping) */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1">
              <a
                href="#precos"
                className="relative flex items-center justify-center gap-2.5 w-full sm:w-auto min-h-[48px] px-5 py-3.5 rounded-xl bg-[#24140E] text-[#FAF7F2] hover:bg-[#331D14] dark:bg-[#E3D29A] dark:text-[#140C09] dark:hover:bg-[#EFE2B6] text-sm font-semibold text-center leading-snug box-border overflow-hidden transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A68238] dark:focus-visible:outline-[#E3D29A]"
              >
                <span className="cta-shimmer-layer" aria-hidden="true">
                  <span className="cta-shimmer-beam" />
                </span>
                <span className="relative z-10">Ver Tabela de Preços</span>
                <ArrowDownIcon className="relative z-10 h-4 w-4 shrink-0" />
              </a>

              <a
                href={buildWhatsAppUrl(
                  "Olá! Vim pelo site da Samuka's Barbearia e gostaria de tirar uma dúvida sobre o atendimento."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 w-full sm:w-auto min-h-[48px] px-5 py-3.5 rounded-xl bg-[#1B6E3C] hover:bg-[#165C32] dark:bg-[#1E7C44] dark:hover:bg-[#238F4F] text-[#FAF7F2] text-sm font-semibold text-center leading-snug box-border overflow-hidden transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4ADE80]"
              >
                <WhatsAppIcon className="h-[18px] w-[18px] shrink-0" />
                <span>Falar no WhatsApp</span>
              </a>

              <a
                href={BUSINESS.links.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 w-full sm:w-auto min-h-[48px] px-5 py-3.5 rounded-xl border border-[#D8CEBF] dark:border-[#3D2A22] bg-[#FFFFFF] dark:bg-[#1E130F] text-[#1C120E] dark:text-[#F5EFE4] hover:border-[#A68238] dark:hover:border-[#E3D29A] text-sm font-semibold text-center leading-snug box-border overflow-hidden transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A68238] dark:focus-visible:outline-[#E3D29A]"
              >
                <GoogleMapsIcon className="h-[18px] w-[18px] text-[#A68238] dark:text-[#E3D29A] shrink-0" />
                <span>Como Chegar</span>
              </a>

              <a
                href={BUSINESS.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 w-full sm:w-auto min-h-[48px] px-5 py-3.5 rounded-xl border border-transparent bg-[#F2ECE1] dark:bg-[#251813] text-[#1C120E] dark:text-[#F5EFE4] hover:border-[#A68238]/60 dark:hover:border-[#E3D29A]/50 text-sm font-medium text-center leading-snug box-border overflow-hidden transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A68238] dark:focus-visible:outline-[#E3D29A]"
              >
                <InstagramIcon className="h-[18px] w-[18px] text-[#A68238] dark:text-[#E3D29A] shrink-0" />
                <span>{BUSINESS.instagramHandle}</span>
              </a>
            </div>

            {/* Quiet Unboxed Editorial Operational Line (no pill enclosures, zero dangling mobile dots) */}
            <div className="pt-4 border-t border-[#E8E1D5] dark:border-[#32221B] flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-3 gap-y-1 text-xs sm:text-[13px] text-[#5C4D45] dark:text-[#BFB1A1]">
              <span>{BUSINESS.streetAddress} · {BUSINESS.neighborhood}</span>
              <span aria-hidden="true" className="hidden sm:inline text-[#A68238] dark:text-[#E3D29A]">·</span>
              <span>Terça a Sábado, 09:00 às 18:30</span>
              <span aria-hidden="true" className="hidden sm:inline text-[#A68238] dark:text-[#E3D29A]">·</span>
              <span>Ordem de chegada</span>
            </div>
          </div>

          {/* Right Column: Official Circular Logo Emblem in Architectural Double-Border SVG Frame */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[360px] sm:max-w-[390px] rounded-3xl border border-[#E8E1D5] dark:border-[#32221B] bg-[#FFFFFF] dark:bg-[#1E130F] p-7 sm:p-8 overflow-hidden">
              {/* Architectural inner double-hairline frame + crisp unclipped corner brackets */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3.5 rounded-2xl border border-[#E8E1D5]/80 dark:border-[#32221B]/90"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-5"
              >
                <span className="absolute top-0 left-0 h-3.5 w-3.5 border-t-[1.5px] border-l-[1.5px] border-[#A68238] dark:border-[#E3D29A]" />
                <span className="absolute top-0 right-0 h-3.5 w-3.5 border-t-[1.5px] border-r-[1.5px] border-[#A68238] dark:border-[#E3D29A]" />
                <span className="absolute bottom-0 left-0 h-3.5 w-3.5 border-b-[1.5px] border-l-[1.5px] border-[#A68238] dark:border-[#E3D29A]" />
                <span className="absolute bottom-0 right-0 h-3.5 w-3.5 border-b-[1.5px] border-r-[1.5px] border-[#A68238] dark:border-[#E3D29A]" />
              </div>

              {/* Official Logo Emblem framed concentrically by BarberToolsLineArt */}
              <div className="relative z-10 flex flex-col items-center text-center pt-2 pb-1">
                <div className="relative flex items-center justify-center h-[244px] w-[244px] sm:h-[268px] sm:w-[268px]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden text-[#A68238] dark:text-[#E3D29A]"
                  >
                    <BarberToolsLineArt className="h-full w-full opacity-65 dark:opacity-50" />
                  </div>

                  <div className="relative z-10 animate-emblem-breathe rounded-full p-1.5 ring-1 ring-[#C9A44C]/40 bg-[#FAF7F2] dark:bg-[#140C09]">
                    <img
                      src={BUSINESS.logoSrc}
                      alt={BUSINESS.name}
                      width={196}
                      height={196}
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        if (!e.currentTarget.src.endsWith(BUSINESS.logoFallbackSrc)) {
                          e.currentTarget.src = BUSINESS.logoFallbackSrc;
                        }
                      }}
                      className="h-40 w-40 sm:h-48 sm:w-48 rounded-full aspect-square bg-[#1C0E0A] p-2.5 overflow-hidden object-contain ring-1 ring-[#C9A44C]/40"
                    />
                  </div>
                </div>

                <div className="mt-4 space-y-1">
                  <p className="font-editorial text-lg font-semibold text-[#1C120E] dark:text-[#F5EFE4]">
                    {BUSINESS.neighborhood}
                  </p>
                  <p className="text-xs text-[#5C4D45] dark:text-[#BFB1A1]">
                    {BUSINESS.cityState} · CEP {BUSINESS.cep}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
