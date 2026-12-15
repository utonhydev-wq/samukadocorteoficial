import { type FormEvent, useEffect, useRef, useState } from 'react';
import { buildWhatsAppUrl, BUSINESS } from '../data/business';
import {
  generateAssistantReply,
  getWelcomeReply,
  type AssistantActionLink,
} from '../utils/assistantEngine';
import type { LiveBusinessStatus } from '../utils/businessHours';
import { ArrowUpRightIcon, ChatSupportIcon, CloseIcon, SendIcon, WhatsAppIcon } from './Icons';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  links?: AssistantActionLink[];
}

interface SupportAssistantProps {
  liveStatus: LiveBusinessStatus;
}

const QUICK_CHIPS = [
  { label: 'Preços', query: 'Quais são os preços da tabela oficial?' },
  { label: 'Horário', query: 'Qual o horário de funcionamento e está aberto agora?' },
  { label: 'Endereço', query: 'Qual o endereço e como chegar?' },
  { label: 'Instagram', query: 'Qual o Instagram para ver fotos dos cortes?' },
] as const;

export function SupportAssistant({ liveStatus }: SupportAssistantProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome',
      sender: 'bot',
      text: getWelcomeReply().text,
    },
  ]);

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const container = scrollContainerRef.current;
    if (!container) return;
    if (messages.length > 1) {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: 'smooth',
      });
    } else {
      container.scrollTop = 0;
    }
  }, [messages, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      sender: 'user',
      text: trimmed,
    };

    const reply = generateAssistantReply(trimmed, new Date());
    const botMsg: ChatMessage = {
      id: `bot-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      sender: 'bot',
      text: reply.text,
      links: reply.links,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInputValue('');
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    sendMessage(inputValue);
  };

  const handleInternalLinkClick = (href: string) => {
    if (href.startsWith('#')) {
      setIsOpen(false);
    }
  };

  const floatingWhatsAppHref = buildWhatsAppUrl(
    "Olá! Vim pelo site da Samuka's Barbearia e gostaria de tirar uma dúvida sobre o atendimento."
  );

  return (
    <>
      {/* Vertical floating stack: Assistant trigger on top (hides when open), official WhatsApp button always visible below */}
      <div className="fixed right-3 sm:right-5 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-50 flex flex-col items-end gap-3">
        {!isOpen && (
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Abrir atendimento da Samuka's Barbearia"
            data-testid="assistant-open-button"
            className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#24140E] text-[#FAF7F2] dark:bg-[#E3D29A] dark:text-[#140C09] shadow-lg shadow-[#1C120E]/20 dark:shadow-black/40 ring-1 ring-[#A68238]/55 dark:ring-[#32221B] hover:scale-[1.03] active:scale-[0.98] transition-transform duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A68238] dark:focus-visible:outline-[#E3D29A]"
          >
            <ChatSupportIcon className="h-6 w-6" />
          </button>
        )}

        <a
          href={floatingWhatsAppHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar no WhatsApp da Samuka's Barbearia"
          data-testid="whatsapp-floating-button"
          className="relative inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#1F8A4C] hover:bg-[#19743F] text-[#FFFFFF] shadow-lg shadow-black/25 ring-1 ring-white/15 hover:scale-[1.03] active:scale-[0.98] transition-transform duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4ADE80]"
        >
          <span
            aria-hidden="true"
            className="animate-whatsapp-pulse pointer-events-none absolute inset-0 rounded-full ring-2 ring-[#25D366]"
          />
          <WhatsAppIcon className="relative z-10 h-6 w-6 shrink-0" />
        </a>
      </div>

      {/* Compact, rounded support panel anchored cleanly above the floating WhatsApp button */}
      {isOpen && (
        <section
          role="dialog"
          aria-label="Atendimento Samuka's Barbearia"
          data-testid="assistant-dialog"
          className="animate-chat-open fixed right-3 sm:right-5 bottom-[calc(5.25rem+env(safe-area-inset-bottom))] z-[60] w-[min(86vw,325px)] sm:w-[330px] max-h-[min(390px,calc(100dvh-10.5rem))] rounded-[24px] border border-[#DDD4C5] dark:border-[#32221B] bg-[#FFFFFF] dark:bg-[#1E130F] shadow-2xl shadow-[#1C120E]/18 dark:shadow-black/50 flex flex-col overflow-hidden"
        >
          {/* Fixed compact header (shrink-0, guaranteed light/dark contrast, single close button) */}
          <div className="shrink-0 flex items-center justify-between gap-2.5 px-3.5 py-2.5 bg-[#24140E] text-[#FAF7F2] dark:bg-[#140C09] dark:text-[#F5EFE4] border-b border-[#32221B]">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src={BUSINESS.logoSrc}
                alt={BUSINESS.name}
                width={32}
                height={32}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  if (!e.currentTarget.src.endsWith(BUSINESS.logoFallbackSrc)) {
                    e.currentTarget.src = BUSINESS.logoFallbackSrc;
                  }
                }}
                className="h-8 w-8 rounded-full aspect-square bg-[#1C0E0A] p-1 overflow-hidden object-contain ring-1 ring-[#C9A44C]/40 shrink-0"
              />
              <div className="min-w-0">
                <p className="text-[13px] font-semibold leading-tight text-[#FAF7F2] dark:text-[#F5EFE4]">
                  Atendimento Samuka&apos;s
                </p>
                <p className="flex items-center gap-1.5 text-[11px] text-[#E6DDD0] dark:text-[#BFB1A1] leading-tight mt-0.5">
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                      liveStatus.isOpen ? 'bg-[#4ADE80]' : 'bg-[#F87171]'
                    }`}
                  />
                  <span>{liveStatus.shortLabel}</span>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Fechar atendimento"
              data-testid="assistant-close-button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#FAF7F2] hover:bg-white/10 dark:text-[#F5EFE4] dark:hover:bg-white/10 transition-colors duration-150 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3D29A]"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          </div>

          {/* Scrollable conversation body WITH the 4 quick chips INSIDE below the latest message */}
          <div
            ref={scrollContainerRef}
            data-testid="assistant-messages"
            className="flex-1 min-h-0 overflow-y-auto chat-scroll px-3 py-3 space-y-2.5 bg-[#FAF7F2] dark:bg-[#180F0C]"
          >
            {messages.map((message) => {
              const isUser = message.sender === 'user';
              return (
                <div
                  key={message.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[90%] rounded-2xl px-3 py-2 text-[12.5px] leading-relaxed whitespace-pre-line break-words ${
                      isUser
                        ? 'bg-[#24140E] text-[#FAF7F2] dark:bg-[#E3D29A] dark:text-[#140C09] rounded-br-sm'
                        : 'bg-[#FFFFFF] text-[#1C120E] border border-[#E8E1D5] dark:bg-[#1E130F] dark:text-[#F5EFE4] dark:border-[#32221B] rounded-bl-sm'
                    }`}
                  >
                    {message.text}
                  </div>

                  {message.links && message.links.length > 0 && (
                    <div className="mt-1.5 flex flex-wrap gap-1.5 max-w-[92%]">
                      {message.links.map((link) => (
                        <a
                          key={`${message.id}-${link.label}`}
                          href={link.href}
                          target={link.external ? '_blank' : undefined}
                          rel={link.external ? 'noopener noreferrer' : undefined}
                          onClick={() => handleInternalLinkClick(link.href)}
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition-colors duration-150 ${
                            link.isWhatsApp
                              ? 'border-[#1B6E3C]/40 dark:border-[#6EE7A0]/35 bg-[#1B6E3C]/10 dark:bg-[#1E7C44]/20 text-[#14532D] dark:text-[#86EFAC] hover:border-[#1B6E3C] dark:hover:border-[#6EE7A0]'
                              : 'border-[#D8CEBF] dark:border-[#3D2A22] bg-[#FFFFFF] dark:bg-[#1E130F] text-[#1C120E] dark:text-[#E3D29A] hover:border-[#A68238] dark:hover:border-[#E3D29A]'
                          }`}
                        >
                          {link.isWhatsApp && <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />}
                          <span>{link.label}</span>
                          {link.external && <ArrowUpRightIcon className="h-3 w-3 shrink-0" />}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {/* 4 Quick Action Chips strictly INSIDE the scrollable container below the last message */}
            <div
              data-testid="assistant-quick-chips"
              className="grid grid-cols-2 gap-1.5 w-full pt-1"
            >
              {QUICK_CHIPS.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => sendMessage(chip.query)}
                  className="w-full min-h-[32px] px-2.5 py-1.5 rounded-xl border border-[#DDD4C5] dark:border-[#3D2A22] bg-[#FFFFFF] dark:bg-[#1E130F] text-[11px] font-medium leading-none text-[#1C120E] dark:text-[#F5EFE4] hover:border-[#A68238] dark:hover:border-[#E3D29A] whitespace-nowrap overflow-hidden box-border transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#A68238] dark:focus-visible:outline-[#E3D29A]"
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>

          {/* Fixed bottom input bar (16px on mobile to avoid iOS zoom, 13px on sm+) */}
          <form
            onSubmit={handleSubmit}
            className="shrink-0 flex items-center gap-2 px-3 py-2 border-t border-[#E8E1D5] dark:border-[#32221B] bg-[#FFFFFF] dark:bg-[#1E130F]"
          >
            <label htmlFor="assistant-chat-input" className="sr-only">
              Digite sua dúvida para a Samuka&apos;s Barbearia
            </label>
            <input
              ref={inputRef}
              id="assistant-chat-input"
              type="text"
              value={inputValue}
              onChange={(event) => setInputValue(event.target.value)}
              placeholder="Pergunte sobre preços, horário..."
              className="flex-1 min-w-0 min-h-[38px] rounded-xl border border-[#E8E1D5] dark:border-[#32221B] bg-[#FAF7F2] dark:bg-[#140C09] px-3 py-1.5 text-[16px] sm:text-[13px] text-[#1C120E] dark:text-[#F5EFE4] placeholder:text-[#7A6B62] dark:placeholder:text-[#9C8D7F] focus:outline-none focus:border-[#A68238] dark:focus:border-[#E3D29A] transition-colors duration-150"
            />
            <button
              type="submit"
              aria-label="Enviar mensagem"
              disabled={!inputValue.trim()}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#24140E] text-[#FAF7F2] dark:bg-[#E3D29A] dark:text-[#140C09] disabled:opacity-40 transition-opacity duration-150 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A68238] dark:focus-visible:outline-[#E3D29A]"
            >
              <SendIcon className="h-4 w-4" />
            </button>
          </form>
        </section>
      )}
    </>
  );
}
