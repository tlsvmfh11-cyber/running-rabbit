'use client';

import { useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { FAQ_ITEMS, type FaqItem } from '../../data/seoContent';

type FaqFilter = 'all' | FaqItem['category'];

const FAQ_TABS: { id: FaqFilter; label: string }[] = [
  { id: 'all', label: `전체 (${FAQ_ITEMS.length})` },
  { id: 'price', label: '가격·정찰제' },
  { id: 'system', label: '초이스·시스템' },
  { id: 'location', label: '위치·주차' },
  { id: 'booking', label: '예약·단체·1인' },
];

export default function FaqSection() {
  const [activeTab, setActiveTab] = useState<FaqFilter>('all');
  const [query, setQuery] = useState('');
  const [openIds, setOpenIds] = useState<string[]>([FAQ_ITEMS[0].id, FAQ_ITEMS[1].id]);

  const normalizedQuery = query.trim().toLowerCase();
  const filteredFaqs = FAQ_ITEMS.filter((item) => {
    const matchesTab = activeTab === 'all' || item.category === activeTab;
    if (!matchesTab) return false;
    if (!normalizedQuery) return true;
    const hay = `${item.question} ${item.shortAnswer} ${item.details.join(' ')} ${item.tip ?? ''}`.toLowerCase();
    return hay.includes(normalizedQuery);
  });

  const toggleItem = (id: string) => {
    setOpenIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  return (
    <section
      id="faq"
      className="relative py-20 md:py-28 px-4 overflow-hidden"
      aria-label="강남 달토 달리는토끼 자주 묻는 질문"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-purple-950/15 via-black to-black" />
      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <p className="text-sm font-bold tracking-widest uppercase text-[#d4af37] mb-3">
            FAQ · 방문 전 필수 확인 Q&amp;A
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold mb-5"
            style={{ color: '#d4af37', textShadow: '0 0 36px rgba(212, 175, 55, 0.5)' }}
          >
            강남 달토 · 달리는토끼 자주 묻는 질문
          </h2>
          <p className="text-base md:text-lg text-gray-300 leading-relaxed">
            가격 정찰제, 1부·2부 차이, 혼자 방문, 삼정호텔 주차·발렛, 법인카드 결제 등 실제 방문객이
            가장 많이 묻는 12가지 핵심 질문을 정리했습니다.
          </p>
        </div>

        {/* Search & Filter */}
        <div className="mb-8 space-y-4">
          <div className="relative max-w-xl mx-auto">
            <Search className="w-4 h-4 text-[#d4af37] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="궁금한 키워드 검색 (예: 주대, 2부, 혼자, 주차, 법인카드)"
              className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-gray-900/80 border border-[#d4af37]/30 text-white placeholder-gray-400 text-sm focus:outline-none focus:border-[#d4af37]"
              aria-label="자주 묻는 질문 검색"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {FAQ_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-full text-sm font-semibold border transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#d4af37] text-black border-[#d4af37]'
                    : 'bg-gray-900/70 text-gray-300 border-[#d4af37]/25 hover:border-[#d4af37]/60'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3.5">
          {filteredFaqs.map((item) => {
            const isOpen = openIds.includes(item.id);
            return (
              <article
                key={item.id}
                className="bg-gradient-to-br from-gray-900/70 to-black border border-[#d4af37]/25 rounded-2xl overflow-hidden hover:border-[#d4af37]/55 transition-colors"
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 p-5 md:p-6 text-left cursor-pointer"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
                      <span className="inline-block w-fit text-xs font-bold px-2.5 py-0.5 rounded-md bg-[#d4af37]/15 text-[#d4af37] border border-[#d4af37]/30 shrink-0">
                        {item.categoryLabel}
                      </span>
                      <span className="text-base md:text-lg font-bold text-white leading-snug">
                        {item.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#d4af37] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </h3>

                {isOpen && (
                  <div className="px-5 md:px-6 pb-6 pt-2 border-t border-[#d4af37]/15 space-y-3">
                    <p className="text-base font-semibold text-white leading-relaxed">
                      {item.shortAnswer}
                    </p>
                    {item.details.map((line) => (
                      <p key={line} className="text-sm md:text-base text-gray-300 leading-relaxed">
                        {line}
                      </p>
                    ))}
                    {item.tip && (
                      <p className="text-sm text-[#d4af37] bg-[#d4af37]/10 border border-[#d4af37]/25 rounded-xl px-4 py-3 leading-relaxed">
                        <strong>방문 팁:</strong> {item.tip}
                      </p>
                    )}
                  </div>
                )}
              </article>
            );
          })}

          {filteredFaqs.length === 0 && (
            <div className="text-center py-12 bg-gray-900/40 rounded-2xl border border-[#d4af37]/20">
              <p className="text-gray-300 mb-2">검색어와 일치하는 질문이 없습니다.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveTab('all');
                }}
                className="text-sm font-bold text-[#d4af37] underline cursor-pointer"
              >
                전체 FAQ 다시 보기
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
