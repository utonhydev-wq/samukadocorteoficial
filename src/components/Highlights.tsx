import type { CSSProperties } from 'react';
import { HIGHLIGHT_PILLARS } from '../data/business';
import { useScrollReveal } from '../hooks/useScrollReveal';
import type { CategoryFilter } from '../utils/priceFilter';

interface HighlightsProps {
  onSelectCategory: (category: CategoryFilter) => void;
}

const BEAM_TIMINGS = [
  { duration: '7.5s', delay: '0s' },
  { duration: '8.4s', delay: '-2.8s' },
  { duration: '9.0s', delay: '-5.6s' },
];

export function Highlights({ onSelectCategory }: HighlightsProps) {
  const { ref, visible } = useScrollReveal<HTMLElement>();

  const handleJumpToCategory = (category: CategoryFilter) => {
    onSelectCategory(category);
    const target = document.getElementById('precos');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="servicos"
      ref={ref}
      className="py-14 sm:py-20 border-b border-[#E8E1D5] dark:border-[#32221B]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <h2 className="font-editorial text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.16] tracking-[-0.015em] text-[#1C120E] dark:text-[#F5EFE4] text-balance">
            Destaques da casa
          </h2>
          <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-[#5C4D45] dark:text-[#BFB1A1]">
            Serviços diretos ao ponto, preço transparente e acabamento pensado para durar a semana inteira.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {HIGHLIGHT_PILLARS.map((pillar, index) => {
            const beam = BEAM_TIMINGS[index] ?? BEAM_TIMINGS[0];
            const cardStyle = {
              '--reveal-delay': `${index * 38}ms`,
            } as CSSProperties;
            const spinnerStyle = {
              '--beam-duration': beam.duration,
              '--beam-delay': beam.delay,
            } as CSSProperties;

            return (
              <article
                key={pillar.id}
                style={cardStyle}
                className={`reveal-item ${
                  visible ? 'is-visible' : ''
                } relative flex flex-col justify-between rounded-2xl border border-[#E8E1D5] dark:border-[#32221B] bg-[#FFFFFF] dark:bg-[#1E130F] p-6 sm:p-7`}
              >
                {/* Exclusive 1.5px CSS Border Beam (strictly on these 3 main highlight cards) */}
                <div className="border-beam-ring" aria-hidden="true">
                  <div className="border-beam-spinner" style={spinnerStyle} />
                </div>

                <div className="relative z-10">
                  <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#E8E1D5] dark:border-[#32221B]">
                    <h3 className="font-editorial text-xl sm:text-[22px] font-semibold text-[#1C120E] dark:text-[#F5EFE4]">
                      {pillar.title}
                    </h3>
                    <span className="text-xs font-medium tabular-nums text-[#A68238] dark:text-[#E3D29A]">
                      {pillar.number}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#5C4D45] dark:text-[#BFB1A1]">
                    {pillar.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-[#E8E1D5]/80 dark:border-[#32221B]/80 pt-4">
                    {pillar.items.map((item) => (
                      <li
                        key={item.label}
                        className="flex items-baseline justify-between gap-3 text-sm"
                      >
                        <span className="text-[#1C120E] dark:text-[#F5EFE4] font-medium">
                          {item.label}
                        </span>
                        <span className="tabular-nums font-semibold text-[#A68238] dark:text-[#E3D29A] shrink-0">
                          {item.detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative z-10 mt-6 pt-4 border-t border-[#E8E1D5]/80 dark:border-[#32221B]/80">
                  <button
                    type="button"
                    onClick={() => handleJumpToCategory(pillar.categoryFilter)}
                    className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#24140E] hover:text-[#A68238] dark:text-[#F5EFE4] dark:hover:text-[#E3D29A] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A68238] dark:focus-visible:outline-[#E3D29A]"
                  >
                    <span>Ver na tabela</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
