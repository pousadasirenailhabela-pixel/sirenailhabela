import { useState } from 'react';
import { Instagram, Heart, MapPin, ExternalLink, X } from 'lucide-react';
import { INSTAGRAM_POSTS, type InstagramPost } from '../data/ilhaData';
import { SIRENA_CONTACT } from '../data/suites';
import type { Lang } from './Navbar';

interface InstagramGalleryProps {
  lang: Lang;
}

export function InstagramGallery({ lang }: InstagramGalleryProps) {
  const [filter, setFilter] = useState<'all' | InstagramPost['category']>('all');
  const [activePost, setActivePost] = useState<InstagramPost | null>(null);
  const [likedIds, setLikedIds] = useState<string[]>([]);

  const visiblePosts =
    filter === 'all' ? INSTAGRAM_POSTS : INSTAGRAM_POSTS.filter((p) => p.category === filter);

  const toggleLike = (id: string) => {
    setLikedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <section id="instagram" className="py-16 lg:py-24 bg-white border-t border-[#DDEAE9]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header matching @sirenailhabela */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl p-0.5 bg-gradient-to-tr from-[#F5C518] via-[#85CDC7] to-[#154366] shrink-0">
              <img
                src="/assets/sirena/pdf_photo_1.jpg"
                alt="@sirenailhabela"
                referrerPolicy="no-referrer"
                className="w-full h-full rounded-[14px] object-cover bg-white"
              />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#187770]">
                {lang === 'pt' ? '08. Galeria Oficial Instagram' : '08. Galería Oficial Instagram'}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#154366]">
                {SIRENA_CONTACT.instagramHandle}
              </h2>
              <p className="text-xs sm:text-sm text-[#496A80]">
                {lang === 'pt'
                  ? 'Nossa fachada azul, suítes reais, pets felizes e os melhores ângulos de Ilhabela'
                  : 'Nuestra fachada azul, suítes reales, pets felices y los mejores rincones de Ilhabela'}
              </p>
            </div>
          </div>

          <a
            href={SIRENA_CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#154366] hover:bg-[#1D5682] text-white text-xs font-bold transition-colors whitespace-nowrap self-start md:self-end"
          >
            <Instagram className="w-4 h-4 text-[#85CDC7]" />
            {lang === 'pt' ? 'Seguir @sirenailhabela' : 'Seguir @sirenailhabela'}
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Clean interactive filter bar */}
        <div className="flex flex-wrap items-center gap-1.5 mb-6 p-1 bg-[#F3F8F8] rounded-xl border border-[#DDEAE9] w-fit">
          {[
            { key: 'all' as const, label: lang === 'pt' ? 'Todas' : 'Todas' },
            { key: 'pousada' as const, label: 'La Pousada' },
            { key: 'suites' as const, label: 'Suítes' },
            { key: 'ilha' as const, label: lang === 'pt' ? 'Praias & Cachoeiras' : 'Playas & Cascadas' },
            { key: 'pets' as const, label: 'Pet Friendly' },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                filter === tab.key
                  ? 'bg-white text-[#154366] shadow-xs'
                  : 'text-[#496A80] hover:text-[#154366]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 4-column visual Instagram Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {visiblePosts.map((post) => {
            const isLiked = likedIds.includes(post.id);
            return (
              <div
                key={post.id}
                onClick={() => setActivePost(post)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActivePost(post);
                  }
                }}
                className="group relative aspect-square rounded-2xl overflow-hidden border border-[#DDEAE9] bg-[#EBF4FA] cursor-pointer"
              >
                <img
                  src={post.image}
                  alt={post.location}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D2B42]/85 via-[#0D2B42]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-4 flex flex-col justify-end text-white">
                  <p className="text-[11px] font-semibold text-[#85CDC7] flex items-center gap-1 mb-1">
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span className="truncate">{post.location}</span>
                  </p>
                  <p className="text-xs line-clamp-2 leading-snug">
                    {lang === 'pt' ? post.captionPt : post.captionEs}
                  </p>
                  <div className="mt-2 flex items-center justify-between text-[11px] font-mono tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-[#F5C518] text-[#F5C518]' : ''}`} />
                      {post.likes + (isLiked ? 1 : 0)}
                    </span>
                    <span>@sirenailhabela</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Instagram Photo Lightbox */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 bg-[#0D2B42]/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActivePost(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden grid grid-cols-1 md:grid-cols-12 border border-[#DDEAE9] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="md:col-span-7 bg-[#0D2B42] flex items-center justify-center">
              <img
                src={activePost.image}
                alt={activePost.location}
                referrerPolicy="no-referrer"
                className="w-full max-h-[68vh] object-cover"
              />
            </div>

            <div className="md:col-span-5 p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[#EDF4F4]">
                  <div className="flex items-center gap-2.5">
                    <img
                      src="/assets/sirena/pdf_photo_1.jpg"
                      alt="Sirena"
                      referrerPolicy="no-referrer"
                      className="w-8 h-8 rounded-full object-cover border border-[#DDEAE9]"
                    />
                    <div>
                      <p className="text-xs font-bold text-[#154366]">sirenailhabela</p>
                      <p className="text-[11px] text-[#496A80]">{activePost.location}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActivePost(null)}
                    aria-label="Fechar"
                    className="p-1.5 rounded-lg text-[#496A80] hover:bg-[#ECF8F6] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-sm text-[#31556E] leading-relaxed mt-4">
                  {lang === 'pt' ? activePost.captionPt : activePost.captionEs}
                </p>
                <p className="text-xs text-[#187770] font-medium mt-3">{activePost.hashtags}</p>
              </div>

              <div className="pt-4 mt-6 border-t border-[#EDF4F4] flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => toggleLike(activePost.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#154366] cursor-pointer"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      likedIds.includes(activePost.id)
                        ? 'fill-[#F5C518] text-[#D99B00]'
                        : 'text-[#496A80]'
                    }`}
                  />
                  <span className="font-mono tabular-nums">
                    {activePost.likes + (likedIds.includes(activePost.id) ? 1 : 0)}
                  </span>
                </button>

                <a
                  href={SIRENA_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#187770] hover:underline"
                >
                  {lang === 'pt' ? 'Abrir no Instagram' : 'Abrir en Instagram'}
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
