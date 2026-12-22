'use client';

import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Users, X } from 'lucide-react';
import { ROOM_GALLERY, type RoomItem } from '../../data/seoContent';

type CategoryFilter = 'all' | 'vip' | 'private' | 'facility';

const FILTERS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: `전체 공간 (${ROOM_GALLERY.length})` },
  { id: 'vip', label: 'VIP·대형 룸' },
  { id: 'private', label: '소형·프라이빗 룸' },
  { id: 'facility', label: '외관·입구·라운지' },
];

export default function RoomGallerySection() {
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visibleRooms: RoomItem[] =
    filter === 'all' ? ROOM_GALLERY : ROOM_GALLERY.filter((item) => item.category === filter);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % visibleRooms.length));
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleRooms.length) % visibleRooms.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, visibleRooms.length]);

  const activeRoom = selectedIndex !== null ? visibleRooms[selectedIndex] : null;

  return (
    <section
      id="rooms"
      className="relative py-20 md:py-28 px-4 overflow-hidden"
      aria-label="강남 달토 달리는토끼 VIP 룸 및 시설 실사진 갤러리"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-purple-950/15 via-black to-black" />
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <p className="text-sm font-bold tracking-widest uppercase text-[#d4af37] mb-3">
            REAL INTERIOR GALLERY · 500평대 대형 규모
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold mb-5"
            style={{ color: '#d4af37', textShadow: '0 0 36px rgba(212, 175, 55, 0.5)' }}
          >
            강남 달토 VIP 룸 &amp; 시설 실사진 안내
          </h2>
          <p className="text-base md:text-lg text-gray-300 leading-relaxed">
            삼정호텔 별관 지하 약 500평 규모에 1~2인 아늑한 프라이빗 룸부터 20인 이상 연결 가능한
            대형 파티룸까지 완비되어 있습니다. 이미지를 클릭하시면 확대해서 보실 수 있습니다.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          {FILTERS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setFilter(tab.id);
                setSelectedIndex(null);
              }}
              className={`px-5 py-2.5 rounded-full text-sm font-bold border transition-all cursor-pointer ${
                filter === tab.id
                  ? 'bg-[#d4af37] text-black border-[#d4af37] shadow-[0_0_24px_rgba(212,175,55,0.4)]'
                  : 'bg-gray-900/70 text-gray-300 border-[#d4af37]/30 hover:border-[#d4af37]/70'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleRooms.map((room, index) => (
            <article
              key={room.id}
              className="group bg-gradient-to-br from-gray-900/70 to-black border border-[#d4af37]/25 rounded-2xl overflow-hidden hover:border-[#d4af37]/70 transition-all duration-300 flex flex-col"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                className="relative w-full text-left overflow-hidden cursor-pointer block"
                style={{ aspectRatio: '16/10' }}
                aria-label={`${room.name} 사진 크게 보기`}
              >
                <img
                  src={room.image}
                  alt={room.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  width={800}
                  height={500}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold bg-black/80 text-[#d4af37] border border-[#d4af37]/40">
                  {room.categoryLabel}
                </span>
                <span className="absolute top-3 right-3 p-2 rounded-full bg-black/70 text-white/90 group-hover:bg-[#d4af37] group-hover:text-black transition-colors">
                  <Maximize2 className="w-4 h-4" />
                </span>
                <div className="absolute bottom-3 left-3 right-3 flex items-center gap-1.5 text-xs text-gray-200 font-semibold">
                  <Users className="w-3.5 h-3.5 text-[#d4af37]" />
                  <span>{room.capacity}</span>
                </div>
              </button>

              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold mb-1.5" style={{ color: '#d4af37' }}>
                    {room.name}
                  </h3>
                  <p className="text-xs font-semibold text-gray-400 mb-3">
                    추천: {room.recommendedFor}
                  </p>
                  <p className="text-sm text-gray-300 leading-relaxed">{room.description}</p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
                  {room.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 rounded-md bg-[#d4af37]/10 text-[#d4af37] border border-[#d4af37]/20"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeRoom && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-[2000] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeRoom.name}
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-gray-950 border border-[#d4af37]/40 rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              className="absolute top-3 right-3 z-20 p-2 rounded-full bg-black/80 text-white hover:bg-[#d4af37] hover:text-black transition-colors cursor-pointer"
              aria-label="닫기"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative bg-black" style={{ aspectRatio: '16/10' }}>
              <img
                src={activeRoom.image}
                alt={activeRoom.alt}
                className="w-full h-full object-contain"
              />
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((selectedIndex - 1 + visibleRooms.length) % visibleRooms.length)
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/75 text-white hover:bg-[#d4af37] hover:text-black transition-colors cursor-pointer"
                aria-label="이전 사진"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setSelectedIndex((selectedIndex + 1) % visibleRooms.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/75 text-white hover:bg-[#d4af37] hover:text-black transition-colors cursor-pointer"
                aria-label="다음 사진"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h3 className="text-2xl font-bold" style={{ color: '#d4af37' }}>
                  {activeRoom.name}
                </h3>
                <span className="text-sm text-gray-300 font-semibold">{activeRoom.capacity}</span>
              </div>
              <p className="text-sm text-gray-300 leading-relaxed">{activeRoom.description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
