import { useEffect, useState } from 'react';
import { BUSINESS } from '../data/business';
import type { LiveBusinessStatus } from '../utils/businessHours';
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from './Icons';

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
  liveStatus: LiveBusinessStatus;
}

const NAV_LINKS = [
  { href: '#servicos', label: 'Serviços' },
  { href: '#precos', label: 'Preços' },
  { href: '#duvidas', label: 'Dúvidas' },
  { href: '#localizacao', label: 'Localização' },
];

export function Header({ isDark, onToggleTheme, liveStatus }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(ratio);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 dark:bg-[#140C09]/95 border-b border-[#E8E1D5] dark:border-[#32221B] transition-colors duration-200">
      {/* 2px Reading Progress Bar (transform-only 60fps) */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-transparent overflow-hidden"
      >
        <div
          className="h-full w-full origin-left bg-[#A68238] dark:bg-[#E3D29A]"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-[72px] items-center justify-between gap-2 sm:gap-4 md:gap-6">
          {/* Left Block: Brand Emblem + Full Untruncated Name + Compact Live Status Pill */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <a
              href="#inicio"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 sm:gap-3 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A68238] dark:focus-visible:outline-[#E3D29A] rounded-lg"
            >
              <img
                src={BUSINESS.logoSrc}
                alt={BUSINESS.name}
                width={40}
                height={40}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  if (!e.currentTarget.src.endsWith(BUSINESS.logoFallbackSrc)) {
                    e.currentTarget.src = BUSINESS.logoFallbackSrc;
                  }
                }}
                className="h-8 w-8 sm:h-10 sm:w-10 rounded-full aspect-square bg-[#1C0E0A] p-1 overflow-hidden object-contain ring-1 ring-[#C9A44C]/40 shrink-0"
              />
              <span className="font-editorial text-[clamp(0.92rem,3.8vw,1.1875rem)] font-semibold tracking-[-0.015em] text-[#1C120E] dark:text-[#F5EFE4] leading-none whitespace-nowrap">
                {BUSINESS.name}
              </span>
            </a>

            <span
              data-testid="header-live-status"
              aria-live="polite"
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 sm:px-3 py-1 text-xs font-medium shrink-0 leading-none ${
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
              <span className="whitespace-nowrap">{liveStatus.compactLabel}</span>
            </span>
          </div>

          {/* Desktop Navigation + Theme Toggle */}
          <div className="hidden md:flex items-center gap-6 shrink-0">
            <nav aria-label="Navegação principal" className="flex items-center gap-5 lg:gap-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-[#5C4D45] hover:text-[#1C120E] dark:text-[#BFB1A1] dark:hover:text-[#F5EFE4] transition-colors duration-150 whitespace-nowrap py-1 border-b border-transparent hover:border-[#A68238] dark:hover:border-[#E3D29A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A68238] dark:focus-visible:outline-[#E3D29A]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Ativar tema claro' : 'Ativar tema escuro'}
              aria-pressed={isDark}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E8E1D5] dark:border-[#32221B] bg-[#FFFFFF] dark:bg-[#1E130F] text-[#1C120E] dark:text-[#E3D29A] hover:border-[#A68238] dark:hover:border-[#E3D29A] transition-colors duration-150 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A68238] dark:focus-visible:outline-[#E3D29A]"
            >
              {isDark ? <SunIcon className="h-[18px] w-[18px]" /> : <MoonIcon className="h-[18px] w-[18px]" />}
            </button>
          </div>

          {/* Mobile Menu Button (minimum 44x44px, theme toggle lives inside drawer on mobile) */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-full border border-[#E8E1D5] dark:border-[#32221B] bg-[#FFFFFF] dark:bg-[#1E130F] text-[#1C120E] dark:text-[#F5EFE4] hover:border-[#A68238] dark:hover:border-[#E3D29A] transition-colors duration-150 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A68238] dark:focus-visible:outline-[#E3D29A]"
          >
            {menuOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="md:hidden border-t border-[#E8E1D5] dark:border-[#32221B] bg-[#FAF7F2] dark:bg-[#140C09]"
        >
          <div className="mx-auto max-w-6xl px-4 py-4 space-y-4">
            {/* Theme Toggle at the top of mobile menu so header stays spacious */}
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#E8E1D5] dark:border-[#32221B]">
              <div className="flex items-center gap-2 text-xs font-medium text-[#1C120E] dark:text-[#F5EFE4]">
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 rounded-full shrink-0 ${
                    liveStatus.isOpen
                      ? 'bg-[#1D7A46] dark:bg-[#4ADE80] animate-live-dot'
                      : 'bg-[#B4322A] dark:bg-[#F87171]'
                  }`}
                />
                <span>{liveStatus.label}</span>
              </div>

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={isDark ? 'Ativar tema claro' : 'Ativar tema escuro'}
                aria-pressed={isDark}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E8E1D5] dark:border-[#32221B] bg-[#FFFFFF] dark:bg-[#1E130F] px-3.5 text-xs font-medium text-[#1C120E] dark:text-[#E3D29A] cursor-pointer shrink-0"
              >
                {isDark ? (
                  <>
                    <SunIcon className="h-4 w-4" />
                    <span>Tema claro</span>
                  </>
                ) : (
                  <>
                    <MoonIcon className="h-4 w-4" />
                    <span>Tema escuro</span>
                  </>
                )}
              </button>
            </div>

            <nav aria-label="Menu mobile" className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center justify-between border-b border-[#E8E1D5]/70 dark:border-[#32221B]/70 last:border-b-0 py-2.5 text-base font-medium text-[#1C120E] dark:text-[#F5EFE4]"
                >
                  <span>{link.label}</span>
                  <span aria-hidden="true" className="text-xs text-[#A68238] dark:text-[#E3D29A]">
                    →
                  </span>
                </a>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
