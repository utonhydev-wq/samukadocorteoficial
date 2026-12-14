import { useMemo, useState } from 'react';
import { buildWhatsAppUrl, BUSINESS, SERVICES } from '../data/business';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { filterServices, type CategoryFilter } from '../utils/priceFilter';
import { ArrowUpRightIcon, CloseIcon, InstagramIcon, SearchIcon, WhatsAppIcon } from './Icons';

interface PriceTableProps {
  activeCategory: CategoryFilter;
  onCategoryChange: (category: CategoryFilter) => void;
}

const CATEGORIES: CategoryFilter[] = ['Todos', 'Corte & Barba', 'Química & Cor'];

export function PriceTable({ activeCategory, onCategoryChange }: PriceTableProps) {
  const [query, setQuery] = useState('');
  const { ref, visible } = useScrollReveal<HTMLElement>();

  const filtered = useMemo(
    () => filterServices(SERVICES, query, activeCategory),
    [query, activeCategory]
  );

  const handleReset = () => {
    setQuery('');
    onCategoryChange('Todos');
  };

  return (
    <section
      id="precos"
      ref={ref}
      className="py-14 sm:py-20 border-b border-[#E8E1D5] dark:border-[#32221B] bg-[#F5F0E7]/65 dark:bg-[#180F0C]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <h2 className="font-editorial text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.16] tracking-[-0.015em] text-[#1C120E] dark:text-[#F5EFE4] text-balance">
              Tabela oficial de preços
            </h2>
            <p className="mt-2.5 text-[15px] sm:text-base leading-relaxed text-[#5C4D45] dark:text-[#BFB1A1]">
              Atendimento por{' '}
              <strong className="font-semibold text-[#1C120E] dark:text-[#F5EFE4]">
                ordem de chegada
              </strong>
              , sem taxa de agendamento. Consulte todos os serviços e valores atualizados.
            </p>
          </div>

          <p className="text-xs sm:text-sm font-medium text-[#5C4D45] dark:text-[#BFB1A1] tabular-nums shrink-0">
            {filtered.length} {filtered.length === 1 ? 'serviço encontrado' : 'serviços disponíveis'}
          </p>
        </div>

        {/* Search input (16px on mobile to prevent iOS Safari zoom) + Category Filters right below (mt-3) */}
        <div className="max-w-2xl mb-8">
          <div className="relative">
            <label htmlFor="service-search-input" className="sr-only">
              Buscar serviço na tabela de preços
            </label>
            <SearchIcon className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-[18px] w-[18px] text-[#5C4D45] dark:text-[#BFB1A1]" />
            <input
              id="service-search-input"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar serviço (ex.: corte, barba, pigmento, nevou...)"
              className="w-full min-h-[48px] rounded-xl border border-[#DDD4C5] dark:border-[#32221B] bg-[#FFFFFF] dark:bg-[#1E130F] pl-11 pr-11 py-3 text-[16px] sm:text-[15px] text-[#1C120E] dark:text-[#F5EFE4] placeholder:text-[#7A6B62] dark:placeholder:text-[#9C8D7F] focus:outline-none focus:border-[#A68238] dark:focus:border-[#E3D29A] transition-colors duration-150"
            />
            {query.length > 0 && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Limpar busca de serviços"
                className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full text-[#5C4D45] hover:text-[#1C120E] dark:text-[#BFB1A1] dark:hover:text-[#F5EFE4] cursor-pointer"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Category Filter Chips directly below search (mt-3, rounded-full, flex-wrap, zero horizontal scroll) */}
          <div
            role="group"
            aria-label="Filtrar serviços por categoria"
            className="mt-3 flex flex-wrap items-center gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => onCategoryChange(category)}
                  aria-pressed={isActive}
                  className={`min-h-[40px] rounded-full px-4 py-2 text-xs sm:text-[13px] font-semibold transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A68238] dark:focus-visible:outline-[#E3D29A] ${
                    isActive
                      ? 'bg-[#24140E] text-[#FAF7F2] border border-[#24140E] dark:bg-[#E3D29A] dark:text-[#140C09] dark:border-[#E3D29A]'
                      : 'bg-[#FFFFFF] text-[#5C4D45] border border-[#DDD4C5] hover:border-[#A68238] hover:text-[#1C120E] dark:bg-[#1E130F] dark:text-[#BFB1A1] dark:border-[#32221B] dark:hover:border-[#E3D29A] dark:hover:text-[#F5EFE4]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scannable Service List (clean static borders, zero Border Beam) */}
        {filtered.length > 0 ? (
          <div
            data-testid="price-list"
            className={`reveal-item ${
              visible ? 'is-visible' : ''
            } grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4`}
          >
            {filtered.map((service) => {
              const serviceLabel = service.alias
                ? `${service.name} (${service.alias})`
                : service.name;
              const serviceWaHref = buildWhatsAppUrl(
                `Olá! Vim pelo site da Samuka's Barbearia e gostaria de tirar uma dúvida sobre ${serviceLabel} (${service.priceFormatted}) no atendimento por ordem de chegada.`
              );

              return (
                <div
                  key={service.id}
                  data-testid={`service-row-${service.id}`}
                  className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E8E1D5] dark:border-[#32221B] bg-[#FFFFFF] dark:bg-[#1E130F] px-5 py-4 sm:px-6 sm:py-5 transition-colors duration-150 hover:border-[#C7B89E] dark:hover:border-[#4A352A]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                        <h3 className="text-[16px] sm:text-[17px] font-semibold text-[#1C120E] dark:text-[#F5EFE4]">
                          {service.name}
                        </h3>
                        {service.alias && (
                          <span className="text-xs font-medium text-[#A68238] dark:text-[#E3D29A]">
                            ({service.alias})
                          </span>
                        )}
                      </div>
                      <p className="text-xs sm:text-[13px] leading-relaxed text-[#5C4D45] dark:text-[#BFB1A1]">
                        {service.description}
                      </p>
                    </div>

                    <div className="shrink-0 text-right pt-0.5">
                      <span className="font-editorial text-lg sm:text-xl font-semibold tabular-nums text-[#1C120E] dark:text-[#E3D29A]">
                        {service.priceFormatted}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-2.5 border-t border-[#E8E1D5]/70 dark:border-[#32221B]/70">
                    <span className="text-[11px] font-medium text-[#7A6B62] dark:text-[#9C8D7F]">
                      {service.category}
                    </span>

                    <a
                      href={serviceWaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1B6E3C] hover:text-[#14532D] dark:text-[#6EE7A0] dark:hover:text-[#A7F3C4] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A68238] dark:focus-visible:outline-[#E3D29A]"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                      <span>Consultar no WhatsApp</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div
            data-testid="price-empty-state"
            className="rounded-2xl border border-[#E8E1D5] dark:border-[#32221B] bg-[#FFFFFF] dark:bg-[#1E130F] px-6 py-10 text-center space-y-3"
          >
            <p className="font-editorial text-xl font-semibold text-[#1C120E] dark:text-[#F5EFE4]">
              Nenhum serviço encontrado para &ldquo;{query}&rdquo;
            </p>
            <p className="text-sm text-[#5C4D45] dark:text-[#BFB1A1]">
              Tente buscar por corte, barba, cantinho, pigmento, luzes, reflexo, coloração ou nevou.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#24140E] dark:bg-[#E3D29A] px-5 py-2.5 text-sm font-semibold text-[#FAF7F2] dark:text-[#140C09] cursor-pointer transition-colors duration-150"
            >
              Limpar filtros
            </button>
          </div>
        )}

        {/* Two Brothers Products Note (zero invented price) + Instagram Real Results Invitation */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          <div className="lg:col-span-7 rounded-2xl border border-[#E8E1D5] dark:border-[#32221B] bg-[#FFFFFF] dark:bg-[#1E130F] px-5 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-[#1C120E] dark:text-[#F5EFE4]">
                Linha {BUSINESS.productsLine.brand} — {BUSINESS.productsLine.items}
              </h3>
              <p className="text-xs sm:text-[13px] leading-relaxed text-[#5C4D45] dark:text-[#BFB1A1]">
                {BUSINESS.productsLine.note}
              </p>
            </div>
            <a
              href={buildWhatsAppUrl(
                "Olá! Vim pelo site da Samuka's Barbearia e gostaria de saber sobre a disponibilidade e valores da linha Two Brothers (Pomada e Gel)."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#DDD4C5] dark:border-[#3D2A22] px-4 py-2.5 text-xs font-semibold text-[#1C120E] dark:text-[#F5EFE4] hover:border-[#1B6E3C] dark:hover:border-[#6EE7A0] transition-colors duration-150 shrink-0"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#1B6E3C] dark:text-[#6EE7A0] shrink-0" />
              <span>Consultar no WhatsApp</span>
            </a>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-[#E8E1D5] dark:border-[#32221B] bg-[#FFFFFF] dark:bg-[#1E130F] px-5 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start sm:items-center lg:items-start xl:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <p className="text-sm font-semibold text-[#1C120E] dark:text-[#F5EFE4]">
                Veja resultados reais
              </p>
              <p className="text-xs text-[#5C4D45] dark:text-[#BFB1A1]">
                Cortes, pigmentação, nevou e luzes no dia a dia.
              </p>
            </div>
            <a
              href={BUSINESS.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#DDD4C5] dark:border-[#3D2A22] px-4 py-2.5 text-xs font-semibold text-[#1C120E] dark:text-[#F5EFE4] hover:border-[#A68238] dark:hover:border-[#E3D29A] transition-colors duration-150 shrink-0"
            >
              <InstagramIcon className="h-4 w-4 text-[#A68238] dark:text-[#E3D29A] shrink-0" />
              <span>{BUSINESS.instagramHandle}</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5 shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
