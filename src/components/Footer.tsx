import { Phone, Mail, MapPin, Instagram } from 'lucide-react';
import { SIRENA_CONTACT } from '../data/suites';
import type { Lang } from './Navbar';

interface FooterProps {
  lang: Lang;
}

export function Footer({ lang }: FooterProps) {
  return (
    <footer className="bg-[#154366] text-white pt-14 pb-10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/15">
          {/* Brand column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/assets/sirena/pdf_photo_1.jpg"
                alt="Sirena Ilhabela"
                referrerPolicy="no-referrer"
                className="w-11 h-11 rounded-xl object-cover bg-white"
              />
              <div>
                <p className="font-display text-xl font-bold text-white">Sirena Ilhabela</p>
                <p className="text-xs text-[#85CDC7]">Água Branca · Ilhabela – SP · Brasil</p>
              </div>
            </div>
            <p className="text-sm text-white/80 leading-relaxed max-w-md">
              {lang === 'pt'
                ? '9 suítes privativas para casais, famílias, grupos e Pet Parents. Sua casa azul cercada pela Mata Atlântica, a 4 min das cachoeiras e 5 min da Praia do Perequê.'
                : '9 suítes privadas para parejas, familias, grupos y Pet Parents. Tu casa azul rodeada de Mata Atlántica, a 4 min de las cascadas y 5 min de Praia do Perequê.'}
            </p>
          </div>

          {/* Navigation mirror */}
          <div className="md:col-span-3">
            <p className="text-xs font-bold text-[#F5C518] mb-3">
              {lang === 'pt' ? 'Explorar' : 'Explorar'}
            </p>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <a href="#historia-balsa" className="hover:text-[#85CDC7] transition-colors">
                  {lang === 'pt' ? 'História & Trajeto da Balsa' : 'Historia & Trayecto Balsa'}
                </a>
              </li>
              <li>
                <a href="#mapa-praias" className="hover:text-[#85CDC7] transition-colors">
                  {lang === 'pt' ? 'Mapa de 26 Praias & Trilhas' : 'Mapa de 26 Playas & Rutas'}
                </a>
              </li>
              <li>
                <a href="#reservas" className="hover:text-[#85CDC7] transition-colors">
                  {lang === 'pt' ? 'Suítes & Reserva Direta' : 'Suítes & Reserva Directa'}
                </a>
              </li>
              <li>
                <a href="#roteiros" className="hover:text-[#85CDC7] transition-colors">
                  {lang === 'pt' ? 'Roteiros, Sabores & 4x4' : 'Rutas, Sabores & 4x4'}
                </a>
              </li>
              <li>
                <a href="#instagram" className="hover:text-[#85CDC7] transition-colors">
                  Instagram @sirenailhabela
                </a>
              </li>
            </ul>
          </div>

          {/* Direct contact */}
          <div className="md:col-span-4 space-y-3 text-sm text-white/85">
            <p className="text-xs font-bold text-[#F5C518]">
              {lang === 'pt' ? 'Contato Direto' : 'Contacto Directo'}
            </p>
            <p className="flex items-start gap-2.5 text-xs leading-relaxed">
              <MapPin className="w-4 h-4 text-[#85CDC7] shrink-0 mt-0.5" />
              <span>{SIRENA_CONTACT.address}</span>
            </p>
            <p className="flex items-center gap-2.5 text-xs">
              <Phone className="w-4 h-4 text-[#85CDC7] shrink-0" />
              <a
                href={`https://wa.me/${SIRENA_CONTACT.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F5C518] transition-colors"
              >
                Tel / WhatsApp: {SIRENA_CONTACT.phoneDisplay}
              </a>
            </p>
            <p className="flex items-center gap-2.5 text-xs">
              <Mail className="w-4 h-4 text-[#85CDC7] shrink-0" />
              <a href={`mailto:${SIRENA_CONTACT.email}`} className="hover:text-[#F5C518] transition-colors">
                {SIRENA_CONTACT.email}
              </a>
            </p>
            <p className="flex items-center gap-2.5 text-xs">
              <Instagram className="w-4 h-4 text-[#85CDC7] shrink-0" />
              <a
                href={SIRENA_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F5C518] transition-colors"
              >
                {SIRENA_CONTACT.instagramHandle}
              </a>
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-white/60">
          <span>© {new Date().getFullYear()} Sirena Ilhabela · {SIRENA_CONTACT.website}</span>
          <span>
            {lang === 'pt'
              ? 'Tarifas diretas oficiais 2026–2027 · Água Branca, Ilhabela – SP'
              : 'Tarifas directas oficiales 2026–2027 · Água Branca, Ilhabela – SP'}
          </span>
        </div>
      </div>
    </footer>
  );
}
