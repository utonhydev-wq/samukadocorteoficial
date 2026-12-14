import { useState } from 'react';
import { FAQ_ITEMS } from '../data/business';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ArrowUpRightIcon, PlusIcon } from './Icons';

export function FaqSection() {
  // Mandatory: all FAQ items start closed (null, never 0)
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { ref, visible } = useScrollReveal<HTMLElement>();

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="duvidas"
      ref={ref}
      className="py-14 sm:py-20 border-b border-[#E8E1D5] dark:border-[#32221B]"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8 sm:mb-10">
          <h2 className="font-editorial text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.16] tracking-[-0.015em] text-[#1C120E] dark:text-[#F5EFE4] text-balance">
            Dúvidas frequentes
          </h2>
          <p className="mt-2.5 text-[15px] sm:text-base leading-relaxed text-[#5C4D45] dark:text-[#BFB1A1]">
            Informações rápidas sobre atendimento por ordem de chegada, horários e serviços.
          </p>
        </div>

        <div
          className={`reveal-item ${
            visible ? 'is-visible' : ''
          } divide-y divide-[#E8E1D5] dark:divide-[#32221B] rounded-2xl border border-[#E8E1D5] dark:border-[#32221B] bg-[#FFFFFF] dark:bg-[#1E130F] overflow-hidden`}
        >
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div key={item.id}>
                <h3 className="m-0">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(index)}
                    className="flex w-full min-h-[58px] items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left text-[15px] sm:text-base font-semibold text-[#1C120E] dark:text-[#F5EFE4] hover:bg-[#FAF7F2]/80 dark:hover:bg-[#251813]/70 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#A68238] dark:focus-visible:outline-[#E3D29A]"
                  >
                    <span className="leading-snug">{item.question}</span>
                    {/* Zero chevron-down: clean circular + icon rotating 45deg to x */}
                    <span
                      aria-hidden="true"
                      className="w-8 h-8 rounded-full border border-[#DDD4C5] dark:border-[#3D2A22] shrink-0 flex items-center justify-center text-[#A68238] dark:text-[#E3D29A]"
                    >
                      <PlusIcon
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isOpen ? 'rotate-45' : 'rotate-0'
                        }`}
                      />
                    </span>
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-5 pb-5 sm:px-6 sm:pb-6 pt-0 text-sm sm:text-[15px] leading-relaxed text-[#5C4D45] dark:text-[#BFB1A1] space-y-3"
                  >
                    <p>{item.answer}</p>
                    {item.linkHref && item.linkLabel && (
                      <a
                        href={item.linkHref}
                        target={item.external ? '_blank' : undefined}
                        rel={item.external ? 'noopener noreferrer' : undefined}
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#A68238] hover:text-[#866624] dark:text-[#E3D29A] dark:hover:text-[#F5EFE4] transition-colors duration-150"
                      >
                        <span>{item.linkLabel}</span>
                        <ArrowUpRightIcon className="h-4 w-4 shrink-0" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
