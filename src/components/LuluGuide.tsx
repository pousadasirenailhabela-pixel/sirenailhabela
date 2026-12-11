import { useState } from 'react';
import { X, Send, MapPin, BedDouble, Navigation, Waves } from 'lucide-react';
import { ISLAND_SPOTS } from '../data/ilhaData';
import { SUITES } from '../data/suites';
import type { Lang } from './Navbar';

interface LuluGuideProps {
  lang: Lang;
  isOpen: boolean;
  onToggleOpen: (open: boolean) => void;
  onJumpToSpot: (spotId: string) => void;
  onHighlightSuite: (suiteId: string) => void;
  onJumpToFerry: () => void;
}

interface LuluMessage {
  sender: 'lulu' | 'guest';
  text: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function LuluGuide({
  lang,
  isOpen,
  onToggleOpen,
  onJumpToSpot,
  onHighlightSuite,
  onJumpToFerry,
}: LuluGuideProps) {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<LuluMessage[]>([
    {
      sender: 'lulu',
      text:
        lang === 'pt'
          ? 'Oi! Eu sou a Lulú, a maritaca do Sirena Ilhabela. Pergunte sobre praias próximas, cachoeiras, trajeto da balsa, pets ou qual das 9 suítes escolher!'
          : '¡Hola! Soy Lulú, la maritaca de Sirena Ilhabela. Pregúntame por las playas más cercanas, cascadas, ruta desde la balsa, pets o qué suite elegir.',
    },
  ]);

  const answerQuery = (rawQuery: string) => {
    const q = rawQuery.toLowerCase().trim();
    if (!q) return;

    const nextMessages: LuluMessage[] = [{ sender: 'guest', text: rawQuery }];

    // 1. Check direct spot match in our 47-location database
    const matchedSpot = ISLAND_SPOTS.find(
      (s) =>
        q.includes(s.name.toLowerCase()) ||
        s.name
          .toLowerCase()
          .split(' ')
          .some((word) => word.length >= 5 && q.includes(word))
    );

    if (matchedSpot) {
      nextMessages.push({
        sender: 'lulu',
        text:
          lang === 'pt'
            ? `${matchedSpot.name} fica a ${matchedSpot.distanceKm.toFixed(1).replace('.', ',')} km do Sirena (${matchedSpot.driveTime}, acesso: ${matchedSpot.accessDetail}). ${matchedSpot.luluTipPt}`
            : `${matchedSpot.name} está a ${matchedSpot.distanceKm.toFixed(1).replace('.', ',')} km de Sirena (${matchedSpot.driveTime}, acceso: ${matchedSpot.accessDetail}). ${matchedSpot.luluTipEs}`,
        actionLabel: lang === 'pt' ? 'Mostrar no mapa' : 'Ver en el mapa',
        onAction: () => {
          onJumpToSpot(matchedSpot.id);
          onToggleOpen(false);
        },
      });
    } else if (q.includes('perto') || q.includes('cerca') || q.includes('próxim') || q.includes('proxim')) {
      nextMessages.push({
        sender: 'lulu',
        text:
          lang === 'pt'
            ? 'A praia mais perto é a Praia do Perequê (2,2 km · 5–7 min de carro), seguida por Itaguaçu (3,0 km) e Itaquanduba (3,8 km). E a Trilha da Água Branca com 5 poços de cachoeira fica a apenas 1,8 km (4 min)!'
            : 'La playa más cercana es Praia do Perequê (2,2 km · 5–7 min en auto), seguida por Itaguaçu (3,0 km). ¡Y la Trilha da Água Branca con 5 pozos de cascada está a solo 1,8 km (4 min)!',
        actionLabel: lang === 'pt' ? 'Ver Perequê no mapa' : 'Ver Perequê en el mapa',
        onAction: () => {
          onJumpToSpot('praia-pereque');
          onToggleOpen(false);
        },
      });
    } else if (q.includes('balsa') || q.includes('ferry') || q.includes('chegar') || q.includes('llegar')) {
      nextMessages.push({
        sender: 'lulu',
        text:
          lang === 'pt'
            ? 'Saindo da Balsa (Barra Velha), siga à esquerda pela Av. Princesa Isabel até a rotatória do Perequê e entre sentido Água Branca. São 3,8 km (9–11 min) até a R. Benedito Bento de Souza, 161!'
            : 'Al bajar de la Balsa, gira a la izquierda por Av. Princesa Isabel hasta la rotonda de Perequê y sube hacia Água Branca. Son 3,8 km (9–11 min) hasta R. Benedito Bento de Souza, 161.',
        actionLabel: lang === 'pt' ? 'Abrir mapa da balsa' : 'Abrir mapa de la balsa',
        onAction: () => {
          onJumpToFerry();
          onToggleOpen(false);
        },
      });
    } else if (q.includes('ar') || q.includes('aire') || q.includes('climatiz') || q.includes('varanda')) {
      const s3 = SUITES.find((s) => s.number === 3)!;
      nextMessages.push({
        sender: 'lulu',
        text:
          lang === 'pt'
            ? 'As Suítes Terezina (Quarto 3) e Guarany (Quarto 4) têm ar-condicionado exclusivo, varanda vista piscina e acomodam até 5 pessoas (a partir de R$ 1.150/noite na Tarifa Mínima Regular).'
            : 'Las Suítes Terezina (Quarto 3) y Guarany (Quarto 4) cuentan con aire acondicionado exclusivo, balcón vista piscina y capacidad para 5 personas (desde R$ 1.150/noche).',
        actionLabel: lang === 'pt' ? 'Ver Suíte Terezina' : 'Ver Suíte Terezina',
        onAction: () => {
          onHighlightSuite(s3.id);
          onToggleOpen(false);
        },
      });
    } else if (q.includes('cozinha') || q.includes('cocina') || q.includes('churras') || q.includes('parrilla')) {
      const s2 = SUITES.find((s) => s.number === 2)!;
      nextMessages.push({
        sender: 'lulu',
        text:
          lang === 'pt'
            ? 'No térreo sem escadas temos o Chalé Aymoré (Quarto 2, até 5p, cozinha equipada + churrasqueira), o Mini Chalé Dart (Quarto 8, até 3p, cozinha completa) e a Suíte Asturias (Quarto 1, casal, terraço + churrasqueira).'
            : 'En planta baja sin escaleras tenemos el Chalé Aymoré (Quarto 2, 5p, cocina + parrilla), Mini Chalé Dart (Quarto 8, 3p, cocina completa) y Suíte Asturias (Quarto 1, pareja, terraza + parrilla).',
        actionLabel: lang === 'pt' ? 'Ver Chalé Aymoré' : 'Ver Chalé Aymoré',
        onAction: () => {
          onHighlightSuite(s2.id);
          onToggleOpen(false);
        },
      });
    } else if (q.includes('pet') || q.includes('cachorr') || q.includes('perr') || q.includes('gat')) {
      const s1 = SUITES.find((s) => s.number === 1)!;
      nextMessages.push({
        sender: 'lulu',
        text:
          lang === 'pt'
            ? 'Pets são super bem-vindos no Sirena! Temos amplas áreas externas e suítes com varanda fechada (taxa única de higienização: R$ 150 por estadia). Apenas piscina e refeitório são restritos.'
            : '¡Las mascotas son muy bienvenidas en Sirena! Tenemos amplias áreas verdes y suítes con terraza cerrada (tasa única de higienización: R$ 150 por estadía).',
        actionLabel: lang === 'pt' ? 'Ver Suíte Asturias (térreo)' : 'Ver Suíte Asturias (térreo)',
        onAction: () => {
          onHighlightSuite(s1.id);
          onToggleOpen(false);
        },
      });
    } else if (q.includes('grupo') || q.includes('7') || q.includes('6') || q.includes('famili')) {
      const s7 = SUITES.find((s) => s.number === 7)!;
      nextMessages.push({
        sender: 'lulu',
        text:
          lang === 'pt'
            ? 'Para grupos de 6 a 7 pessoas, a Suíte Ross (Quarto 7) tem dois ambientes conectados e 7 leitos (a partir de R$ 980/noite = R$ 140 por pessoa!).'
            : 'Para grupos de 6 a 7 personas, la Suíte Ross (Quarto 7) tiene dos ambientes conectados y 7 camas (desde R$ 980/noche = R$ 140 por persona).',
        actionLabel: lang === 'pt' ? 'Ver Suíte Ross' : 'Ver Suíte Ross',
        onAction: () => {
          onHighlightSuite(s7.id);
          onToggleOpen(false);
        },
      });
    } else {
      nextMessages.push({
        sender: 'lulu',
        text:
          lang === 'pt'
            ? 'Posso te ajudar a achar a praia mais perto (Perequê a 2,2 km), cachoeiras (Água Branca a 1,8 km), o trajeto da balsa ou escolher entre nossas 9 suítes. Clique em um dos atalhos abaixo!'
            : 'Puedo ayudarte a encontrar la playa más cercana (Perequê a 2,2 km), cascadas (Água Branca a 1,8 km), la ruta desde la balsa o elegir entre nuestras 9 suítes. ¡Prueba uno de los atajos abajo!',
      });
    }

    setMessages((prev) => [...prev, ...nextMessages]);
    setInput('');
  };

  const quickChips =
    lang === 'pt'
      ? [
          { icon: Waves, label: 'Qual praia é mais perto?', query: 'Qual praia é mais perto?' },
          { icon: BedDouble, label: 'Suíte com ar-condicionado', query: 'Quero suíte com ar-condicionado' },
          { icon: MapPin, label: 'Cachoeira perto da pousada', query: 'Trilha da Água Branca' },
          { icon: Navigation, label: 'Como chegar da Balsa', query: 'Como chegar da balsa?' },
        ]
      : [
          { icon: Waves, label: '¿Qué playa está más cerca?', query: '¿Qué playa está más cerca?' },
          { icon: BedDouble, label: 'Suíte con aire acondicionado', query: 'Quiero suite con aire acondicionado' },
          { icon: MapPin, label: 'Cascada más cercana', query: 'Trilha da Água Branca' },
          { icon: Navigation, label: 'Ruta desde la Balsa', query: '¿Cómo llegar desde la balsa?' },
        ];

  return (
    <div className="fixed bottom-4 right-4 z-40">
      {/* Expanded Interactive Lulú Concierge Drawer */}
      {isOpen && (
        <div className="mb-3 w-[340px] sm:w-[375px] max-w-[calc(100vw-2rem)] bg-white border border-[#85CDC7] rounded-2xl shadow-2xl overflow-hidden flex flex-col">
          {/* Header */}
          <div className="px-4 py-3 bg-[#154366] text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <img
                src="/src/assets/images/lulu_maritaca_1796863469284.jpg"
                alt="Lulú, a maritaca guia do Sirena Ilhabela"
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-xl object-cover border-2 border-[#F5C518]"
              />
              <div>
                <p className="text-sm font-bold leading-tight">Lulú · Guia Sirena</p>
                <p className="text-[11px] text-[#85CDC7]">
                  {lang === 'pt' ? 'Dicas da ilha e escolha de suítes' : 'Tips de la isla y elección de suíte'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onToggleOpen(false)}
              aria-label="Fechar Lulú"
              className="p-1.5 rounded-lg text-white/80 hover:bg-white/10 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="p-3.5 space-y-2.5 max-h-[260px] overflow-y-auto bg-[#FAFCFC]">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${msg.sender === 'guest' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] px-3.5 py-2.5 rounded-xl text-xs leading-relaxed ${
                    msg.sender === 'guest'
                      ? 'bg-[#154366] text-white'
                      : 'bg-white border border-[#DDEAE9] text-[#154366]'
                  }`}
                >
                  {msg.text}
                </div>
                {msg.actionLabel && msg.onAction && (
                  <button
                    type="button"
                    onClick={msg.onAction}
                    className="mt-1.5 px-3 py-1.5 text-[11px] font-bold text-[#154366] bg-[#F5C518] hover:bg-[#E5B509] rounded-lg cursor-pointer"
                  >
                    {msg.actionLabel}
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Quick Topic Buttons */}
          <div className="px-3.5 py-2.5 bg-white border-t border-[#EDF4F4] grid grid-cols-2 gap-1.5">
            {quickChips.map((chip) => {
              const Icon = chip.icon;
              return (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => answerQuery(chip.query)}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium text-[#154366] bg-[#ECF8F6] hover:bg-[#85CDC7]/40 rounded-lg text-left transition-colors cursor-pointer"
                >
                  <Icon className="w-3.5 h-3.5 text-[#187770] shrink-0" />
                  <span className="truncate">{chip.label}</span>
                </button>
              );
            })}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              answerQuery(input);
            }}
            className="p-2.5 bg-white border-t border-[#DDEAE9] flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                lang === 'pt'
                  ? 'Pergunte à Lulú (ex: Castelhanos, pets, suíte 3)...'
                  : 'Pregunta a Lulú (ej: Castelhanos, pets, suíte 3)...'
              }
              className="flex-1 px-3 py-2 text-xs bg-[#FAFCFC] border border-[#DDEAE9] rounded-lg text-[#154366] focus:outline-none focus:border-[#187770]"
            />
            <button
              type="submit"
              aria-label="Enviar"
              className="p-2 rounded-lg bg-[#154366] hover:bg-[#187770] text-white transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Compact Launcher Button (strictly <= 56px tall to respect mobile sticky budget) */}
      <button
        type="button"
        onClick={() => onToggleOpen(!isOpen)}
        aria-label={lang === 'pt' ? 'Abrir assistente Lulú' : 'Abrir asistente Lulú'}
        className="ml-auto flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full bg-[#154366] hover:bg-[#1D5682] text-white shadow-lg border-2 border-[#F5C518] transition-transform duration-150 hover:scale-[1.02] cursor-pointer"
      >
        <img
          src="/src/assets/images/lulu_maritaca_1796863469284.jpg"
          alt="Lulú"
          referrerPolicy="no-referrer"
          className="w-9 h-9 rounded-full object-cover bg-white"
        />
        <span className="text-xs font-bold whitespace-nowrap">
          {isOpen
            ? lang === 'pt'
              ? 'Fechar Lulú'
              : 'Cerrar Lulú'
            : lang === 'pt'
              ? 'Dicas da Lulú'
              : 'Tips de Lulú'}
        </span>
      </button>
    </div>
  );
}
