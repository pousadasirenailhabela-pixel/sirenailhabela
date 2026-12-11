import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type Lang = 'pt' | 'es';

interface NavbarProps {
  lang: Lang;
  onJumpToBooking: () => void;
}

export function Navbar({ lang, onJumpToBooking }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems =
    lang === 'pt'
      ? [
          { href: '#historia-balsa', label: 'História & Balsa' },
          { href: '#mapa-praias', label: 'Praias & Mapa' },
          { href: '#reservas', label: 'Suítes & Tarifas' },
          { href: '#roteiros', label: 'Roteiros & Sabores' },
          { href: '#instagram', label: '@sirenailhabela' },
        ]
      : [
          { href: '#historia-balsa', label: 'Historia & Balsa' },
          { href: '#mapa-praias', label: 'Playas & Mapa' },
          { href: '#reservas', label: 'Suítes & Tarifas' },
          { href: '#roteiros', label: 'Rutas & Sabores' },
          { href: '#instagram', label: '@sirenailhabela' },
        ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#DDEAE9]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand wordmark */}
        <a
          href="#inicio"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#187770] rounded-md"
        >
          <img
            src="/assets/sirena/pdf_photo_1.jpg"
            alt="Sirena Ilhabela"
            referrerPolicy="no-referrer"
            className="w-9 h-9 rounded-lg object-cover border border-[#DDEAE9]"
          />
          <span className="font-display text-lg font-bold tracking-tight text-[#154366]">
            Sirena Ilhabela
          </span>
        </a>

        {/* Zone 2: 5 clean single-line text nav links */}
        <nav
          aria-label={lang === 'pt' ? 'Navegação principal' : 'Navegación principal'}
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#31556E]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#85CDC7] hover:text-[#154366] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onJumpToBooking}
            className="px-4 py-2 text-sm font-semibold text-[#154366] bg-[#F5C518] hover:bg-[#E5B509] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#154366] focus-visible:ring-offset-2"
          >
            {lang === 'pt' ? 'Reservar direto' : 'Reservar directo'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="lg:hidden p-2 rounded-lg text-[#154366] hover:bg-[#ECF8F6] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav className="lg:hidden bg-white border-t border-[#DDEAE9] px-4 py-3 space-y-1">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 text-sm font-medium text-[#154366] hover:bg-[#ECF8F6] rounded-lg transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
