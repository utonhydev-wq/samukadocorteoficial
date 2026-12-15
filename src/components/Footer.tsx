import { buildWhatsAppUrl, BUSINESS } from '../data/business';
import { GoogleMapsIcon, InstagramIcon, StarSolidIcon, WhatsAppIcon } from './Icons';

export function Footer() {
  return (
    <footer className="border-t border-[#E8E1D5] dark:border-[#32221B] bg-[#FAF7F2] dark:bg-[#140C09] pt-12 pb-[calc(10.5rem+env(safe-area-inset-bottom))] sm:pb-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#E8E1D5] dark:border-[#32221B]">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <a href="#inicio" className="inline-flex items-center gap-3">
              <img
                src={BUSINESS.logoSrc}
                alt={BUSINESS.name}
                width={44}
                height={44}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  if (!e.currentTarget.src.endsWith(BUSINESS.logoFallbackSrc)) {
                    e.currentTarget.src = BUSINESS.logoFallbackSrc;
                  }
                }}
                className="h-11 w-11 rounded-full aspect-square bg-[#1C0E0A] p-1 overflow-hidden object-contain ring-1 ring-[#C9A44C]/40 shrink-0"
              />
              <span className="font-editorial text-xl font-semibold text-[#1C120E] dark:text-[#F5EFE4]">
                {BUSINESS.name}
              </span>
            </a>

            <p className="text-sm leading-relaxed text-[#5C4D45] dark:text-[#BFB1A1] max-w-sm">
              {BUSINESS.fullAddress}
            </p>
            <p className="text-xs font-medium text-[#5C4D45] dark:text-[#BFB1A1]">
              {BUSINESS.hoursSummary} · Atendimento por ordem de chegada
            </p>
          </div>

          {/* Quick Anchor Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-[#1C120E] dark:text-[#F5EFE4]">
              Navegação
            </h3>
            <ul className="space-y-2 text-sm text-[#5C4D45] dark:text-[#BFB1A1]">
              <li>
                <a
                  href="#servicos"
                  className="inline-flex min-h-[36px] items-center hover:text-[#1C120E] dark:hover:text-[#F5EFE4] transition-colors duration-150"
                >
                  Serviços
                </a>
              </li>
              <li>
                <a
                  href="#precos"
                  className="inline-flex min-h-[36px] items-center hover:text-[#1C120E] dark:hover:text-[#F5EFE4] transition-colors duration-150"
                >
                  Tabela de Preços
                </a>
              </li>
              <li>
                <a
                  href="#duvidas"
                  className="inline-flex min-h-[36px] items-center hover:text-[#1C120E] dark:hover:text-[#F5EFE4] transition-colors duration-150"
                >
                  Dúvidas Frequentes
                </a>
              </li>
              <li>
                <a
                  href="#localizacao"
                  className="inline-flex min-h-[36px] items-center hover:text-[#1C120E] dark:hover:text-[#F5EFE4] transition-colors duration-150"
                >
                  Horários e Localização
                </a>
              </li>
            </ul>
          </div>

          {/* Official Channels with vertically aligned inline SVGs */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-sm font-semibold text-[#1C120E] dark:text-[#F5EFE4]">
              Canais oficiais
            </h3>
            <ul className="space-y-2 text-sm text-[#5C4D45] dark:text-[#BFB1A1]">
              <li>
                <a
                  href={buildWhatsAppUrl(
                    "Olá! Vim pelo site da Samuka's Barbearia e gostaria de tirar uma dúvida sobre o atendimento."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[40px] items-center gap-2.5 hover:text-[#1C120E] dark:hover:text-[#F5EFE4] transition-colors duration-150"
                >
                  <WhatsAppIcon className="h-[18px] w-[18px] text-[#1B6E3C] dark:text-[#6EE7A0] shrink-0" />
                  <span className="tabular-nums">WhatsApp ({BUSINESS.whatsappDisplay})</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[40px] items-center gap-2.5 hover:text-[#1C120E] dark:hover:text-[#F5EFE4] transition-colors duration-150"
                >
                  <InstagramIcon className="h-[18px] w-[18px] text-[#A68238] dark:text-[#E3D29A] shrink-0" />
                  <span>Instagram ({BUSINESS.instagramHandle})</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.links.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[40px] items-center gap-2.5 hover:text-[#1C120E] dark:hover:text-[#F5EFE4] transition-colors duration-150"
                >
                  <GoogleMapsIcon className="h-[18px] w-[18px] text-[#A68238] dark:text-[#E3D29A] shrink-0" />
                  <span>Traçar rota no Google Maps</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.links.review}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[40px] items-center gap-2.5 hover:text-[#1C120E] dark:hover:text-[#F5EFE4] transition-colors duration-150"
                >
                  <StarSolidIcon className="h-[18px] w-[18px] text-[#A68238] dark:text-[#E3D29A] shrink-0" />
                  <span>Avaliar no Google</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#7A6B62] dark:text-[#9C8D7F]">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name}. Todos os direitos reservados.
          </p>
          <p>
            {BUSINESS.neighborhood}, {BUSINESS.cityState}
          </p>
        </div>
      </div>
    </footer>
  );
}
