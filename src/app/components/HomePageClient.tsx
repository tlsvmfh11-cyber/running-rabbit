'use client';

import { useEffect, useState, type MouseEvent } from 'react';
import {
  Award,
  Building2,
  CalendarCheck,
  Car,
  CheckCircle2,
  Clock,
  CreditCard,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  Train,
  Users,
} from 'lucide-react';
import FaqSection from './FaqSection';
import RoomGallerySection from './RoomGallerySection';
import VisitEstimator from './VisitEstimator';
import {
  COMPARISON_ROWS,
  LATEST_NEWS,
  SITE_INFO,
  SUMMARY_FACTS,
  TIME_SLOT_GUIDE,
  TOPIC_ROUTES,
  type RouteMeta,
} from '../../data/seoContent';

function applyRouteMetadata(route: RouteMeta) {
  document.title = route.title;

  const descEl = document.querySelector('meta[name="description"]');
  if (descEl) descEl.setAttribute('content', route.description);

  const ogTitleEl = document.querySelector('meta[property="og:title"]');
  if (ogTitleEl) ogTitleEl.setAttribute('content', route.title);

  const ogDescEl = document.querySelector('meta[property="og:description"]');
  if (ogDescEl) ogDescEl.setAttribute('content', route.description);

  const fullUrl = `${SITE_INFO.url}${route.path === '/' ? '/' : route.path + '/'}`;
  const ogUrlEl = document.querySelector('meta[property="og:url"]');
  if (ogUrlEl) ogUrlEl.setAttribute('content', fullUrl);

  const canonicalEl = document.querySelector('link[rel="canonical"]');
  if (canonicalEl) canonicalEl.setAttribute('href', fullUrl);
}

export default function HomePageClient({ initialPath = "/" }: { initialPath?: string }) {
  const [activePath, setActivePath] = useState<string>(initialPath);

  const navigateToRoute = (route: RouteMeta, e?: MouseEvent<HTMLAnchorElement>) => {
    if (e) e.preventDefault();
    setActivePath(route.path);
    applyRouteMetadata(route);

    if (window.location.pathname !== route.path) {
      const targetUrl = route.path === '/' ? '/' : route.path + '/';
      window.history.pushState({ path: route.path }, '', targetUrl);
    }

    if (route.sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const target = document.getElementById(route.sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    const syncFromUrl = () => {
      const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
      const matched = TOPIC_ROUTES.find((r) => r.path === currentPath) ?? TOPIC_ROUTES[0];
      setActivePath(matched.path);
      applyRouteMetadata(matched);

      if (matched.sectionId !== 'top') {
        requestAnimationFrame(() => {
          const el = document.getElementById(matched.sectionId);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
    };

    syncFromUrl();
    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, []);

  return (
    <main id="top" className="min-w-full bg-black text-white">
      {/* Freshness Announcement Bar */}
      <div className="bg-gradient-to-r from-purple-950/40 via-black to-purple-950/40 py-2.5 px-4 text-center border-b border-[#d4af37]/25">
        <p className="text-xs md:text-sm text-gray-300">
          <span className="font-bold text-[#d4af37]">{SITE_INFO.seasonLabel}</span>
          <span className="mx-2 text-gray-600">|</span>
          <span>강남 달토 · 달리는토끼 공식 안내</span>
          <time dateTime={SITE_INFO.updatedIso} className="ml-2 text-gray-400">
            {SITE_INFO.updatedKorean}
          </time>
        </p>
      </div>

      {/* Sticky Topic-Cluster Navigation */}
      <nav
        className="bg-black/90 backdrop-blur-md border-b border-[#d4af37]/25 sticky top-0 z-50"
        aria-label="강남 달토 달리는토끼 메인 네비게이션"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 py-3 px-4">
          <a
            href="/"
            onClick={(e) => navigateToRoute(TOPIC_ROUTES[0], e)}
            className="flex items-center gap-2 shrink-0"
          >
            <img
              src="/images/logo2-removebg-preview.png"
              alt="강남 달토 달리는토끼 로고"
              className="w-8 h-8 object-contain"
              width={32}
              height={32}
            />
            <span className="font-black text-base md:text-lg tracking-tight text-[#d4af37]">
              강남 달토
            </span>
          </a>

          <div className="flex items-center gap-1 md:gap-2 overflow-x-auto no-scrollbar py-0.5">
            {TOPIC_ROUTES.filter((r) => r.path !== '/').map((route) => {
              const isActive = activePath === route.path;
              return (
                <a
                  key={route.path}
                  href={route.path === '/' ? '/' : route.path + '/'}
                  onClick={(e) => navigateToRoute(route, e)}
                  className={`px-3 py-1.5 rounded-lg text-xs md:text-sm font-semibold whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-[#d4af37] text-black'
                      : 'text-gray-300 hover:text-[#d4af37] hover:bg-white/5'
                  }`}
                >
                  {route.label}
                </a>
              );
            })}
          </div>

          <a
            href={SITE_INFO.phoneHref}
            className="hidden lg:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold shrink-0 transition-transform hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, #d4af37 0%, #f4d03f 100%)',
              color: '#000000',
            }}
          >
            <Phone className="w-3.5 h-3.5" />
            <span>{SITE_INFO.phoneDisplay}</span>
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <header>
        <section
          className="relative py-20 md:py-32 px-4 overflow-hidden"
          aria-label="강남 달토 달리는토끼 메인 히어로"
        >
          <div className="absolute inset-0">
            <img
              src="/images/title.webp"
              alt="강남 달토 달리는토끼 런닝래빗 삼정호텔 별관 프리미엄 하이퍼블릭 전경"
              className="w-full h-full object-cover"
              width={1920}
              height={1080}
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-purple-950/75 via-black/85 to-black/95" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/40 text-xs md:text-sm font-bold text-[#d4af37] mb-6">
              <Award className="w-4 h-4" />
              <span>2015~2026 11년 전통 · 삼정호텔 별관 (언주역 3분)</span>
            </div>

            <h1
              className="text-4xl sm:text-6xl lg:text-7xl font-black mb-5 leading-tight tracking-tight"
              style={{
                color: '#d4af37',
                textShadow: '0 0 50px rgba(212, 175, 55, 0.7), 0 0 80px rgba(212, 175, 55, 0.35)',
              }}
            >
              강남 달토 · 달리는토끼
              <span className="block text-2xl sm:text-4xl lg:text-5xl text-white font-extrabold mt-2">
                런닝래빗 2026 가격·시스템·위치 총정리
              </span>
            </h1>

            <p className="text-base sm:text-xl text-gray-200 mb-6 max-w-3xl leading-relaxed">
              서울 강남구 <strong className="text-white">봉은사로 150 (역삼동 604-11) 삼정호텔 별관</strong>에
              자리한 강남 대표 대형 하이퍼블릭 가라오케입니다. 100% 정찰제{' '}
              <a
                href="/price/"
                onClick={(e) => navigateToRoute(TOPIC_ROUTES[1], e)}
                className="text-[#d4af37] font-bold underline underline-offset-4"
              >
                주대·TC·룸티 사전 고지
              </a>
              , 높은 출근율의{' '}
              <a
                href="/system/"
                onClick={(e) => navigateToRoute(TOPIC_ROUTES[2], e)}
                className="text-[#d4af37] font-bold underline underline-offset-4"
              >
                1부·2부 초이스 시스템
              </a>
              으로 연말 송년회·비즈니스 접대·1인 방문까지 신대표가 24시간 직접 케어합니다.
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3.5 mb-12">
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-base md:text-lg font-bold rounded-full transition-all duration-300 hover:scale-[1.03] shadow-[0_0_35px_rgba(212,175,55,0.45)]"
                style={{
                  background: 'linear-gradient(135deg, #d4af37 0%, #f4d03f 100%)',
                  color: '#000000',
                  border: '2px solid #d4af37',
                }}
              >
                <Phone className="w-5 h-5" />
                <span>신대표 직통 예약 {SITE_INFO.phoneDisplay}</span>
              </a>
              <a
                href="/price/"
                onClick={(e) => navigateToRoute(TOPIC_ROUTES[1], e)}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base md:text-lg font-bold rounded-full border-2 border-[#d4af37]/80 text-white hover:bg-[#d4af37]/15 transition-colors"
              >
                <Sparkles className="w-5 h-5 text-[#d4af37]" />
                <span>2026 정찰 견적 미리보기</span>
              </a>
            </div>

            {/* Key Verifiable Trust Metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
              <div className="bg-black/70 backdrop-blur-sm border border-[#d4af37]/30 rounded-2xl p-4 md:p-5">
                <p className="text-xs text-gray-400 mb-1">운영 경력</p>
                <p className="text-lg md:text-2xl font-black text-[#d4af37]">11년 전통</p>
                <p className="text-xs text-gray-300 mt-1">2015년부터 한자리 운영</p>
              </div>
              <div className="bg-black/70 backdrop-blur-sm border border-[#d4af37]/30 rounded-2xl p-4 md:p-5">
                <p className="text-xs text-gray-400 mb-1">정확한 위치</p>
                <p className="text-lg md:text-2xl font-black text-[#d4af37]">삼정호텔 별관</p>
                <p className="text-xs text-gray-300 mt-1">언주역 8번 출구 도보 3분</p>
              </div>
              <div className="bg-black/70 backdrop-blur-sm border border-[#d4af37]/30 rounded-2xl p-4 md:p-5">
                <p className="text-xs text-gray-400 mb-1">운영 시스템</p>
                <p className="text-lg md:text-2xl font-black text-[#d4af37]">1부 · 2부 연중무휴</p>
                <p className="text-xs text-gray-300 mt-1">500평대 대형 룸 완비</p>
              </div>
              <div className="bg-black/70 backdrop-blur-sm border border-[#d4af37]/30 rounded-2xl p-4 md:p-5">
                <p className="text-xs text-gray-400 mb-1">가격 원칙</p>
                <p className="text-lg md:text-2xl font-black text-[#d4af37]">100% 정찰제</p>
                <p className="text-xs text-gray-300 mt-1">법인카드 · 세금계산서 가능</p>
              </div>
            </div>
          </div>
        </section>
      </header>

      {/* GEO / AI Overview Atomic Summary Box */}
      <section
        id="quick-summary"
        className="relative py-14 px-4 bg-gradient-to-b from-black via-gray-950 to-black border-y border-[#d4af37]/20"
        aria-label="강남 달토 달리는토끼 핵심 정보 요약"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-bold tracking-widest uppercase text-[#d4af37] mb-1.5">
                QUICK FACT SHEET · 2026.12 VERIFIED
              </p>
              <h2 className="text-2xl md:text-3xl font-bold" style={{ color: '#d4af37' }}>
                강남 달토(달리는토끼) 핵심 정보 한눈에 보기
              </h2>
            </div>
            <p className="text-xs md:text-sm text-gray-400">
              방문 전 꼭 확인해야 할 위치·가격 구조·영업시간 핵심 요약입니다.
            </p>
          </div>

          <dl className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {SUMMARY_FACTS.map((fact) => (
              <div
                key={fact.label}
                className="bg-gray-900/60 border border-[#d4af37]/20 rounded-xl p-4 hover:border-[#d4af37]/50 transition-colors"
              >
                <dt className="text-xs font-bold text-[#d4af37] mb-1.5">{fact.label}</dt>
                <dd className="text-sm text-gray-200 leading-relaxed font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* About & Hyper-Public Comparison Section */}
      <section
        id="about"
        className="relative py-20 md:py-28 px-4 overflow-hidden"
        aria-label="강남 달토 달리는토끼 소개 및 업종 비교"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-purple-950/15 via-black to-black" />
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-sm font-bold tracking-widest uppercase text-[#d4af37] mb-3">
              ABOUT RUNNING RABBIT · 2015~2026
            </p>
            <h2
              className="text-4xl md:text-5xl font-bold mb-5"
              style={{ color: '#d4af37', textShadow: '0 0 36px rgba(212, 175, 55, 0.5)' }}
            >
              강남 달토 · 달리는토끼가 11년간 1위를 지키는 이유
            </h2>
            <p className="text-base md:text-lg text-gray-300 leading-relaxed">
              정식 명칭 <strong className="text-white">더 런닝래빗(The Running Rabbit)</strong>,
              일명 <strong className="text-white">강남 달토 · 달리는토끼</strong>는 2015년 역삼동
              삼정호텔 별관에 문을 연 이후 강남 하이퍼블릭의 기준을 만들어온 대형 업장입니다.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
            <div className="lg:col-span-5 space-y-4">
              <div
                className="relative overflow-hidden rounded-2xl border-2 border-[#d4af37]/30 bg-gray-950"
                style={{ aspectRatio: '4/3' }}
              >
                <img
                  src="/images/logo2-removebg-preview.png"
                  alt="강남 달토 달리는토끼 런닝래빗 공식 엠블럼"
                  className="w-full h-full object-contain p-8"
                  width={512}
                  height={512}
                  loading="lazy"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div
                  className="relative overflow-hidden rounded-xl border border-[#d4af37]/25"
                  style={{ aspectRatio: '4/3' }}
                >
                  <img
                    src="/images/img-01.webp"
                    alt="강남 달토 프리미엄 라운지 분위기"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <span className="absolute bottom-2.5 left-3 text-xs font-bold text-white">
                    호텔급 대리석 공간
                  </span>
                </div>
                <div
                  className="relative overflow-hidden rounded-xl border border-[#d4af37]/25"
                  style={{ aspectRatio: '4/3' }}
                >
                  <img
                    src="/images/img-02.webp"
                    alt="강남 달토 하이엔드 음향과 조명"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <span className="absolute bottom-2.5 left-3 text-xs font-bold text-white">
                    신대표 24시 직통 케어
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <h3 className="text-2xl md:text-3xl font-bold" style={{ color: '#d4af37' }}>
                압도적 규모와 출근율, 그리고 신대표 직접 관리의 차이
              </h3>
              <p className="text-base md:text-lg text-gray-300 leading-relaxed">
                강남권에는 수많은 하이퍼블릭과 가라오케가 생겼다 사라지지만,{' '}
                <strong className="text-white">강남 달토(달리는토끼)</strong>는 약 500평대 대형
                규모와 풍부한 룸 개수, 매일 높은 매니저 출근율을 유지하며 주말·연말 피크 타임에도
                대기 부담을 최소화합니다.
              </p>
              <p className="text-base text-gray-400 leading-relaxed">
                대형 업장일수록 &ldquo;어떤 담당자를 통해 방문하느냐&rdquo;가 만족도를 결정합니다.
                11년 현장 노하우를 보유한 <strong className="text-white">신대표</strong>가 첫 전화
                견적 상담부터 룸 배정, 선호 스타일에 맞춘 초이스 코디, 퇴실 정산과 픽업까지
                중간 대리인 없이 직접 책임지고 관리합니다.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="bg-gray-900/60 border border-[#d4af37]/25 rounded-xl p-4">
                  <ShieldCheck className="w-6 h-6 text-[#d4af37] mb-2" />
                  <h4 className="text-base font-bold text-white mb-1">정식 1종 허가</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    합법·건전 운영 원칙 준수 및 법인카드·세금계산서 완벽 지원
                  </p>
                </div>
                <div className="bg-gray-900/60 border border-[#d4af37]/25 rounded-xl p-4">
                  <Building2 className="w-6 h-6 text-[#d4af37] mb-2" />
                  <h4 className="text-base font-bold text-white mb-1">삼정호텔 별관</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    언주역 3분 · 호텔 주차장·발렛 파킹으로 접근성과 품격 확보
                  </p>
                </div>
                <div className="bg-gray-900/60 border border-[#d4af37]/25 rounded-xl p-4">
                  <CreditCard className="w-6 h-6 text-[#d4af37] mb-2" />
                  <h4 className="text-base font-bold text-white mb-1">사전 고지 정찰제</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    주대·TC·RT 투명 고지, 현장에서 추가 강요 없는 정직한 정산
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* High-Value Comparison Table (Information Gain) */}
          <div className="bg-gray-950/90 border border-[#d4af37]/30 rounded-3xl p-6 md:p-8">
            <div className="mb-6">
              <h3 className="text-2xl md:text-3xl font-bold mb-2" style={{ color: '#d4af37' }}>
                강남 달토 하이퍼블릭 vs 타 업종 한눈에 비교
              </h3>
              <p className="text-sm md:text-base text-gray-400">
                처음 강남 유흥·가라오케를 찾으시는 분들을 위해 업종별 분위기, 가격 투명성, 추천
                목적을 객관적으로 비교했습니다.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="border-b border-[#d4af37]/30 text-xs uppercase tracking-wider text-[#d4af37]">
                    <th className="py-3.5 px-4">구분</th>
                    <th className="py-3.5 px-4">분위기 · 진입 장벽</th>
                    <th className="py-3.5 px-4">가격 · 투명성</th>
                    <th className="py-3.5 px-4">초이스 · 수급</th>
                    <th className="py-3.5 px-4">추천 방문 목적</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-sm">
                  {COMPARISON_ROWS.map((row) => (
                    <tr
                      key={row.category}
                      className={
                        row.highlight
                          ? 'bg-[#d4af37]/10 text-white font-medium'
                          : 'text-gray-300 hover:bg-white/5'
                      }
                    >
                      <td className="py-4 px-4 font-bold whitespace-nowrap">
                        <span className={row.highlight ? 'text-[#d4af37]' : 'text-white'}>
                          {row.category}
                        </span>
                      </td>
                      <td className="py-4 px-4 leading-relaxed">{row.atmosphere}</td>
                      <td className="py-4 px-4 leading-relaxed">{row.pricing}</td>
                      <td className="py-4 px-4 leading-relaxed">{row.choice}</td>
                      <td className="py-4 px-4 leading-relaxed">{row.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Price & Interactive Estimator Section */}
      <section
        id="price"
        className="relative py-20 md:py-28 px-4 overflow-hidden"
        aria-label="강남 달토 2026 정찰제 가격표 및 견적 가이드"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-black via-purple-950/20 to-black" />
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-sm font-bold tracking-widest uppercase text-[#d4af37] mb-3">
              2026.12 TRANSPARENT PRICING · 100% 정찰제
            </p>
            <h2
              className="text-4xl md:text-5xl font-bold mb-5"
              style={{ color: '#d4af37', textShadow: '0 0 36px rgba(212, 175, 55, 0.5)' }}
            >
              강남 달토 2026 정찰제 가격 구조 안내
            </h2>
            <p className="text-base md:text-lg text-gray-300 leading-relaxed">
              &ldquo;현장에 가니 금액이 달라졌다&rdquo;는 불안이 없도록{' '}
              <strong className="text-white">주대 + TC + RT(룸티)</strong> 3가지 정찰 항목을
              명확히 공개합니다. 1부·2부 시간대와 인원별 최신 할인 적용 총액은 신대표가 방문 전
              그대로 안내해드립니다.
            </p>
          </div>

          {/* 3-Pillar Transparent Price Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <article className="bg-gradient-to-br from-gray-900/80 to-black border border-[#d4af37]/30 rounded-2xl p-7">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#d4af37]/15 text-[#d4af37]">
                  항목 01
                </span>
                <span className="text-xs text-gray-400">기본 양주 + 과일·안주</span>
              </div>
              <h3 className="text-2xl font-bold mb-2" style={{ color: '#d4af37' }}>
                주대 (기본 주류 세트)
              </h3>
              <p className="text-xl font-black text-white mb-3">
                1부·2부 정찰 기준 <span className="text-sm font-normal text-gray-400">(10만 원대~)</span>
              </p>
              <p className="text-sm text-gray-300 leading-relaxed mb-4">
                선택하시는 주류(12년·17년산 양주, 맥주·음료 세팅)와 방문 시간대(1부 피크 vs 2부
                심야)에 따라 정찰 기준이 적용됩니다.
              </p>
              <ul className="space-y-2 text-xs md:text-sm text-gray-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0" />
                  <span>기본 과일 플레이트 · 마른안주 · 음료 포함</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0" />
                  <span>2부 심야 및 평일 얼리 타임 특별 우대 적용</span>
                </li>
              </ul>
            </article>

            <article className="bg-gradient-to-br from-gray-900/80 to-black border-2 border-[#d4af37] rounded-2xl p-7 shadow-[0_0_30px_rgba(212,175,55,0.18)]">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#d4af37] text-black">
                  항목 02 · 정찰 기준
                </span>
                <span className="text-xs text-gray-400">시간당 투명 책정</span>
              </div>
              <h3 className="text-2xl font-bold mb-2" style={{ color: '#d4af37' }}>
                TC (매니저 봉사료)
              </h3>
              <p className="text-xl font-black text-white mb-3">
                강남 표준 정찰제 <span className="text-sm font-normal text-gray-400">(시간 단위 정산)</span>
              </p>
              <p className="text-sm text-gray-300 leading-relaxed mb-4">
                강남 대형 하이퍼블릭 표준 정찰 기준에 따라 시간 단위로 투명하게 책정되며, 사전 동의
                없는 자동 연장이나 임의 추가는 절대 없습니다.
              </p>
              <ul className="space-y-2 text-xs md:text-sm text-gray-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0" />
                  <span>재초이스 추가 비용 0원 (마음에 들 때까지)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0" />
                  <span>연장 시 고객 확인 후에만 시간 추가 진행</span>
                </li>
              </ul>
            </article>

            <article className="bg-gradient-to-br from-gray-900/80 to-black border border-[#d4af37]/30 rounded-2xl p-7">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#d4af37]/15 text-[#d4af37]">
                  항목 03
                </span>
                <span className="text-xs text-gray-400">룸 크기·세팅 포함</span>
              </div>
              <h3 className="text-2xl font-bold mb-2" style={{ color: '#d4af37' }}>
                RT (룸티 · 룸차지)
              </h3>
              <p className="text-xl font-black text-white mb-3">
                인원·룸 등급별 정액 <span className="text-sm font-normal text-gray-400">(1회 정산)</span>
              </p>
              <p className="text-sm text-gray-300 leading-relaxed mb-4">
                1~2인 소형 프라이빗 룸부터 20인 이상 대형 파티룸까지 룸 크기와 세팅에 따라 1회
                정액으로 안내되며, 숨은 봉사료가 추가되지 않습니다.
              </p>
              <ul className="space-y-2 text-xs md:text-sm text-gray-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0" />
                  <span>최신 음향 · 대형 모니터 · 독립 공조 완비</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0" />
                  <span>단체 예약 및 단골 고객 우대 혜택 지원</span>
                </li>
              </ul>
            </article>
          </div>

          {/* Interactive Visit Estimator */}
          <VisitEstimator />
        </div>
      </section>

      {/* Choice System & 1부/2부 Operational Guide */}
      <section
        id="system"
        className="relative py-20 md:py-28 px-4 overflow-hidden"
        aria-label="강남 달토 초이스 시스템 및 1부 2부 운영 가이드"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-purple-950/15 via-black to-black" />
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-sm font-bold tracking-widest uppercase text-[#d4af37] mb-3">
              CHOICE SYSTEM &amp; TIMELINE · 실전 가이드
            </p>
            <h2
              className="text-4xl md:text-5xl font-bold mb-5"
              style={{ color: '#d4af37', textShadow: '0 0 36px rgba(212, 175, 55, 0.5)' }}
            >
              강남 달토 초이스 시스템 &amp; 1부·2부 운영 안내
            </h2>
            <p className="text-base md:text-lg text-gray-300 leading-relaxed">
              처음 방문하시는 분도 어색함 없이 즐길 수 있는 4단계 진행 절차와, 현장 경험을 바탕으로
              정리한 시간대별 출근율·혼잡도 가이드입니다.
            </p>
          </div>

          {/* 4-Step HowTo Process */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
            {[
              {
                step: 'STEP 01',
                title: '실시간 예약 · 정찰 견적',
                desc: '출발 전 전화·카톡·텔레그램으로 인원과 시간대를 알려주시면 실시간 룸 현황과 총 정찰 견적을 투명하게 안내받습니다.',
              },
              {
                step: 'STEP 02',
                title: '삼정호텔 도착 · 룸 입장',
                desc: '언주역 도보 3분 또는 입구 발렛 파킹 이용 후, 신대표의 안내로 대기 없이 배정된 프라이빗 룸에 바로 입장합니다.',
              },
              {
                step: 'STEP 03',
                title: '맞춤 순차 초이스',
                desc: '선호 스타일(대화형·활발함·차분함)에 맞춰 매니저들이 조별로 입장합니다. 마음에 드실 때까지 추가 비용 없이 재초이스 가능합니다.',
              },
              {
                step: 'STEP 04',
                title: '이용 · 투명 정찰 정산',
                desc: '주류·안주와 최신 음향을 즐기신 뒤, 사전 안내받은 정찰 기준 그대로 카드·법인카드·현금으로 깔끔하게 정산합니다.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-gradient-to-br from-gray-900/70 to-black border border-[#d4af37]/25 rounded-2xl p-6 hover:border-[#d4af37]/60 transition-colors"
              >
                <span className="inline-block text-xs font-black tracking-wider px-3 py-1 rounded-full bg-[#d4af37] text-black mb-4">
                  {item.step}
                </span>
                <h3 className="text-xl font-bold mb-2.5" style={{ color: '#d4af37' }}>
                  {item.title}
                </h3>
                <p className="text-sm text-gray-300 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* 1부 · 2부 Operational Time Slot Table (First-hand E-E-A-T Experience) */}
          <div className="bg-gray-950/90 border border-[#d4af37]/30 rounded-3xl p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-6">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold mb-1.5" style={{ color: '#d4af37' }}>
                  1부 · 2부 시간대별 출근율 &amp; 추천 입장 타이밍
                </h3>
                <p className="text-sm text-gray-400">
                  11년 현장 운영 데이터를 바탕으로 정리한 시간대별 특징입니다. 목적에 맞는 타임을
                  선택하시면 만족도가 배가됩니다.
                </p>
              </div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#d4af37] bg-[#d4af37]/10 border border-[#d4af37]/30 px-3.5 py-2 rounded-xl shrink-0">
                <Clock className="w-4 h-4" />
                <span>365일 연중무휴 · 24시 실시간 상담</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {TIME_SLOT_GUIDE.map((item) => (
                <div
                  key={item.slot}
                  className="bg-black/70 border border-[#d4af37]/25 rounded-2xl p-6 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-[#d4af37]/15 text-[#d4af37]">
                        {item.badge}
                      </span>
                      <span className="text-xs text-gray-400 font-semibold">{item.crowdLevel}</span>
                    </div>
                    <h4 className="text-xl font-bold text-white mb-1">{item.slot}</h4>
                    <p className="text-sm font-bold text-[#d4af37] mb-3">{item.hours}</p>
                    <p className="text-sm text-gray-300 leading-relaxed mb-3">{item.pros}</p>
                  </div>
                  <div className="pt-3 border-t border-white/10">
                    <p className="text-xs text-gray-400 leading-relaxed">
                      <strong className="text-white">추천 고객:</strong> {item.recommendedFor}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Room Gallery */}
      <RoomGallerySection />

      {/* Visit Scenarios, VIP Benefits & 2026 Year-End Season News */}
      <section
        id="guide"
        className="relative py-20 md:py-28 px-4 overflow-hidden"
        aria-label="상황별 맞춤 이용 가이드 및 2026 연말 혜택"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-black via-purple-950/20 to-black" />
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-sm font-bold tracking-widest uppercase text-[#d4af37] mb-3">
              TAILORED GUIDE &amp; 2026 WINTER SEASON
            </p>
            <h2
              className="text-4xl md:text-5xl font-bold mb-5"
              style={{ color: '#d4af37', textShadow: '0 0 36px rgba(212, 175, 55, 0.5)' }}
            >
              상황별 맞춤 가이드 &amp; 2026 연말 송년회 혜택
            </h2>
            <p className="text-base md:text-lg text-gray-300 leading-relaxed">
              혼자 방문하는 힐링 자리부터 중요한 거래처 VIP 접대, 20인 이상 연말 송년회·신년회
              단체 회식까지 목적에 딱 맞는 공간과 서비스를 코디해드립니다.
            </p>
          </div>

          {/* 4 Visual Scenario Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              {
                img: '/images/고객접대.webp',
                alt: '강남 달토 비즈니스 접대 및 VIP 거래처 미팅',
                title: '비즈니스 VIP 접대',
                desc: '독립 방음 VIP 룸, 프리미엄 주류, 법인카드·세금계산서 및 전용 차량 픽업 완벽 지원.',
              },
              {
                img: '/images/친구들과함께.webp',
                alt: '강남 달토 연말 송년회 친구 모임 동창회',
                title: '연말 회식 · 친구 모임',
                desc: '10~30인 대형 파티룸 및 연결 룸 배치, 단체 예약 할인과 웰컴 서비스 제공.',
              },
              {
                img: '/images/혼자방문하는손님.webp',
                alt: '강남 달토 혼자 방문 1인 프라이빗 룸 힐링',
                title: '1인 방문 · 솔로 힐링',
                desc: '1인 전용 아늑한 프라이빗 룸과 합리적 정찰 구성, 신대표의 세심한 첫 방문 케어.',
              },
              {
                img: '/images/해외게스트.webp',
                alt: '강남 달토 외국인 바이어 및 해외 VIP 게스트 접대',
                title: '외국인 VIP 게스트',
                desc: '삼정호텔 바로 아래 최적 동선, 영어 가능 매니저 우선 매칭 및 호텔 픽업 지원.',
              },
            ].map((card) => (
              <article
                key={card.title}
                className="group relative overflow-hidden rounded-2xl border border-[#d4af37]/30 hover:border-[#d4af37]/70 transition-all"
              >
                <div className="relative" style={{ aspectRatio: '4/3' }}>
                  <img
                    src={card.img}
                    alt={card.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="text-xl font-bold mb-1.5" style={{ color: '#d4af37' }}>
                      {card.title}
                    </h3>
                    <p className="text-xs md:text-sm text-gray-200 leading-relaxed">{card.desc}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* 2026 Year-End & New Year Updates + Checklist */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <CalendarCheck className="w-5 h-5 text-[#d4af37]" />
                <h3 className="text-2xl font-bold" style={{ color: '#d4af37' }}>
                  2026년 12월 연말·신년회 최신 소식 &amp; 혜택
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {LATEST_NEWS.map((news) => (
                  <article
                    key={news.title}
                    className="bg-gray-900/65 border border-[#d4af37]/25 rounded-2xl p-5 hover:border-[#d4af37]/55 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#d4af37] text-black">
                        {news.badge}
                      </span>
                      <time dateTime={news.dateIso} className="text-xs text-gray-400">
                        {news.dateLabel}
                      </time>
                    </div>
                    <h4 className="text-base font-bold text-white mb-2 leading-snug">
                      {news.title}
                    </h4>
                    <p className="text-xs md:text-sm text-gray-300 leading-relaxed">
                      {news.summary}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-gradient-to-br from-gray-900/75 to-black border border-[#d4af37]/30 rounded-2xl p-6 md:p-7 flex flex-col justify-between gap-6">
              <div>
                <h3 className="text-2xl font-bold mb-4" style={{ color: '#d4af37' }}>
                  첫 방문 전 필수 체크리스트
                </h3>
                <ul className="space-y-3.5 text-sm text-gray-300">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0 mt-1" />
                    <span>
                      <strong className="text-white">권장 복장:</strong> 비즈니스 정장 또는 단정한
                      스마트 캐주얼 권장 (슬리퍼·트레이닝복 제한)
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0 mt-1" />
                    <span>
                      <strong className="text-white">예산 절약 팁:</strong> 평일 18~20시 얼리 타임
                      또는 2부 심야 방문, 사전 예약 단체 할인 활용
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0 mt-1" />
                    <span>
                      <strong className="text-white">생일·기념일 혜택:</strong> 신분증 지참 및 사전
                      예약 시 생일 케이크·샴페인 등 맞춤 이벤트 협의 가능
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0 mt-1" />
                    <span>
                      <strong className="text-white">결제 안내:</strong> 현금·신용카드·법인카드
                      모두 가능, 세금계산서 및 영수증 즉시 발행
                    </span>
                  </li>
                </ul>
              </div>

              <a
                href={SITE_INFO.phoneHref}
                className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-base transition-transform hover:scale-[1.02]"
                style={{
                  background: 'linear-gradient(135deg, #d4af37 0%, #f4d03f 100%)',
                  color: '#000000',
                }}
              >
                <Users className="w-5 h-5" />
                <span>연말 단체·VIP 맞춤 상담 ({SITE_INFO.phoneDisplay})</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Directions & Exact Samjeong Hotel Location Section */}
      <section
        id="directions"
        className="relative py-20 md:py-28 px-4 overflow-hidden"
        aria-label="강남 달토 삼정호텔 별관 위치 및 오시는 길"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-purple-950/15 via-black to-black" />
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-sm font-bold tracking-widest uppercase text-[#d4af37] mb-3">
              EXACT LOCATION · 삼정호텔 별관 (봉은사로 150)
            </p>
            <h2
              className="text-4xl md:text-5xl font-bold mb-5"
              style={{ color: '#d4af37', textShadow: '0 0 36px rgba(212, 175, 55, 0.5)' }}
            >
              강남 달토 · 달리는토끼 오시는 길 &amp; 주차 안내
            </h2>
            <p className="text-base md:text-lg text-gray-300 leading-relaxed">
              <strong className="text-white">{SITE_INFO.roadAddress}</strong> ({SITE_INFO.jibunAddress})
              <br />
              9호선 <strong className="text-[#d4af37]">언주역 8번 출구에서 도보 3분</strong>, 삼정호텔
              주차장 및 입구 발렛 파킹을 편리하게 이용하실 수 있습니다.
            </p>
          </div>

          {/* Exterior & Entrance Photos */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <div className="group relative overflow-hidden rounded-2xl border border-[#d4af37]/30">
              <div className="relative" style={{ aspectRatio: '16/10' }}>
                <img
                  src="/images/간판1.webp"
                  alt="강남 달토 달리는토끼 삼정호텔 별관 외관 야경 간판"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="text-xl font-bold mb-1" style={{ color: '#d4af37' }}>
                    삼정호텔 별관 외관 간판
                  </h3>
                  <p className="text-sm text-gray-200">
                    봉은사로 대로변 삼정호텔 바로 옆에 위치해 초행길도 쉽게 찾으실 수 있습니다.
                  </p>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl border border-[#d4af37]/30">
              <div className="relative" style={{ aspectRatio: '16/10' }}>
                <img
                  src="/images/입구.webp"
                  alt="강남 달토 달리는토끼 런닝래빗 프리미엄 입구"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="text-xl font-bold mb-1" style={{ color: '#d4af37' }}>
                    발렛 파킹 연결 전용 입구
                  </h3>
                  <p className="text-sm text-gray-200">
                    입구 앞 발렛 파킹과 예약자 전용 빠른 동선으로 편안하게 입장하세요.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Transit & Parking Details */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
            <div className="bg-gray-900/65 border border-[#d4af37]/25 rounded-2xl p-6">
              <div className="flex items-center gap-2.5 mb-4">
                <Train className="w-5 h-5 text-[#d4af37]" />
                <h3 className="text-xl font-bold" style={{ color: '#d4af37' }}>
                  지하철 오시는 길
                </h3>
              </div>
              <ul className="space-y-2.5 text-sm text-gray-300 leading-relaxed">
                <li>
                  <strong className="text-white">• 9호선 언주역 8번 출구:</strong> 직진 약 200m (도보 3분 · 최단 경로)
                </li>
                <li>
                  <strong className="text-white">• 신분당선·9호선 신논현역 4번 출구:</strong> 도보 약 10분
                </li>
                <li>
                  <strong className="text-white">• 2호선 역삼역 6번 출구:</strong> 도보 약 10분
                </li>
                <li>
                  <strong className="text-white">• 2호선 강남역:</strong> 차량 이동 약 5분 (사전 요청 시 픽업 가능)
                </li>
              </ul>
            </div>

            <div className="bg-gray-900/65 border border-[#d4af37]/25 rounded-2xl p-6">
              <div className="flex items-center gap-2.5 mb-4">
                <MapPin className="w-5 h-5 text-[#d4af37]" />
                <h3 className="text-xl font-bold" style={{ color: '#d4af37' }}>
                  주소 · 내비게이션 검색
                </h3>
              </div>
              <div className="space-y-3 text-sm text-gray-300 leading-relaxed">
                <p>
                  <strong className="text-white block">도로명 주소</strong>
                  {SITE_INFO.roadAddress}
                </p>
                <p>
                  <strong className="text-white block">지번 주소</strong>
                  {SITE_INFO.jibunAddress} (우편번호 {SITE_INFO.postalCode})
                </p>
                <p className="text-xs text-[#d4af37]">
                  * 내비게이션에 &ldquo;삼정호텔&rdquo; 또는 &ldquo;봉은사로 150&rdquo; 검색
                </p>
              </div>
            </div>

            <div className="bg-gray-900/65 border border-[#d4af37]/25 rounded-2xl p-6">
              <div className="flex items-center gap-2.5 mb-4">
                <Car className="w-5 h-5 text-[#d4af37]" />
                <h3 className="text-xl font-bold" style={{ color: '#d4af37' }}>
                  발렛 파킹 &amp; VIP 픽업
                </h3>
              </div>
              <ul className="space-y-2.5 text-sm text-gray-300 leading-relaxed">
                <li>• 삼정호텔 주차장 및 입구 상시 발렛 파킹 운영</li>
                <li>• 강남구·서초구 전역 VIP 무료 차량 픽업 지원</li>
                <li>• 인근 호텔 숙박 외국인 바이어 픽업 우선 배정</li>
                <li>• 예약 시 출발 위치만 알려주시면 즉시 배차 안내</li>
              </ul>
            </div>
          </div>

          {/* Map Deep Links */}
          <div className="flex flex-wrap gap-3.5 justify-center">
            <a
              href={SITE_INFO.naverMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 py-3.5 px-7 font-bold text-sm md:text-base rounded-xl transition-transform hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, #d4af37 0%, #f4d03f 100%)',
                color: '#000000',
              }}
            >
              <Navigation className="w-4 h-4" />
              <span>네이버 지도 길찾기</span>
            </a>
            <a
              href={SITE_INFO.kakaoMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 py-3.5 px-7 font-bold text-sm md:text-base rounded-xl bg-gray-900 text-white border border-[#d4af37]/50 hover:border-[#d4af37] transition-colors"
            >
              <MapPin className="w-4 h-4 text-[#d4af37]" />
              <span>카카오맵 열기</span>
            </a>
            <a
              href={SITE_INFO.tmapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 py-3.5 px-7 font-bold text-sm md:text-base rounded-xl bg-gray-900 text-white border border-[#d4af37]/50 hover:border-[#d4af37] transition-colors"
            >
              <Car className="w-4 h-4 text-[#d4af37]" />
              <span>TMAP 바로 안내</span>
            </a>
          </div>
        </div>
      </section>

      {/* Searchable & Categorized FAQ Section */}
      <FaqSection />

      {/* Direct Contact Section */}
      <section
        id="contact"
        className="relative py-20 px-4 bg-gradient-to-t from-black via-purple-950/15 to-black"
        aria-label="강남 달토 신대표 24시 직통 예약 문의"
      >
        <div className="max-w-6xl mx-auto">
          <div className="w-full h-px bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mb-12" />

          <div className="text-center mb-12">
            <p className="text-sm font-bold tracking-widest uppercase text-[#d4af37] mb-2">
              24H DIRECT RESERVATION
            </p>
            <h2
              className="text-4xl md:text-5xl font-bold mb-4"
              style={{ color: '#d4af37', textShadow: '0 0 30px rgba(212, 175, 55, 0.5)' }}
            >
              신대표 24시간 직통 예약 · 문의
            </h2>
            <p className="text-base md:text-lg text-gray-300">
              실시간 룸 현황, 오늘 출근 인원, 인원별 100% 정찰 견적을 가장 빠르게 안내해드립니다.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-10">
            <address className="lg:col-span-7 bg-gray-950/85 p-7 md:p-9 rounded-3xl border-2 border-[#d4af37]/35 not-italic flex flex-col justify-between gap-6">
              <div className="space-y-6">
                <div>
                  <span className="text-xs font-bold text-[#d4af37] tracking-wider uppercase">
                    OFFICIAL DIRECT LINE
                  </span>
                  <h3 className="text-2xl md:text-3xl font-bold mt-1" style={{ color: '#d4af37' }}>
                    강남 달토 · 달리는토끼 신대표
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <a
                    href={SITE_INFO.phoneHref}
                    className="p-4 rounded-2xl bg-black/70 border border-[#d4af37]/30 hover:border-[#d4af37] transition-colors block"
                  >
                    <Phone className="w-5 h-5 text-[#d4af37] mb-2" />
                    <div className="text-xs text-gray-400">24시 직통 전화</div>
                    <div className="text-base font-bold text-white mt-0.5">
                      {SITE_INFO.phoneDisplay}
                    </div>
                  </a>

                  <a
                    href={SITE_INFO.kakaoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-2xl bg-black/70 border border-[#d4af37]/30 hover:border-[#d4af37] transition-colors block"
                  >
                    <MessageCircle className="w-5 h-5 text-[#d4af37] mb-2" />
                    <div className="text-xs text-gray-400">카카오톡 오픈채팅</div>
                    <div className="text-base font-bold text-white mt-0.5">{SITE_INFO.kakaoId}</div>
                  </a>

                  <a
                    href={SITE_INFO.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-2xl bg-black/70 border border-[#d4af37]/30 hover:border-[#d4af37] transition-colors block"
                  >
                    <Send className="w-5 h-5 text-[#d4af37] mb-2" />
                    <div className="text-xs text-gray-400">텔레그램 실시간</div>
                    <div className="text-base font-bold text-white mt-0.5">
                      {SITE_INFO.telegramHandle}
                    </div>
                  </a>
                </div>
              </div>

              <div className="pt-5 border-t border-[#d4af37]/20 space-y-2 text-sm text-gray-300">
                <p>
                  <strong className="text-white">위치:</strong> {SITE_INFO.roadAddress} (
                  {SITE_INFO.jibunAddress})
                </p>
                <p>
                  <strong className="text-white">운영:</strong> 1부(18:00~) · 2부(00:00~05:00+)
                  365일 연중무휴 / 예약 상담 24시간
                </p>
              </div>
            </address>

            <div className="lg:col-span-5 group relative overflow-hidden rounded-3xl border-2 border-[#d4af37]/35">
              <img
                src="/images/agassi.webp"
                alt="강남 달토 달리는토끼 프리미엄 매니저 초이스 서비스"
                className="w-full h-full object-cover min-h-[300px] transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-xl font-bold text-white mb-1">11년 전통 강남 달토</p>
                <p className="text-sm text-gray-200">
                  전화 한 통으로 오늘 실시간 룸·출근 현황과 정찰 견적을 확인하세요.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Fixed Dual CTA Bar */}
      <div
        className="md:hidden fixed bottom-0 left-0 right-0 z-[1000] bg-black/95 border-t border-[#d4af37]/30 px-4 pt-2.5 pb-3"
        style={{ paddingBottom: 'max(12px, env(safe-area-inset-bottom))' }}
      >
        <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
          <a
            href={SITE_INFO.phoneHref}
            className="mobile-gold-button flex items-center justify-center gap-2 h-12 rounded-xl font-bold text-sm text-black"
          >
            <Phone className="w-4 h-4 text-black" />
            <span className="text-black">전화 예약하기</span>
          </a>
          <a
            href={SITE_INFO.kakaoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 h-12 rounded-xl font-bold text-sm bg-gray-900 text-white border border-[#d4af37]/60"
          >
            <MessageCircle className="w-4 h-4 text-[#d4af37]" />
            <span>카톡 실시간 문의</span>
          </a>
        </div>
      </div>

      {/* SEO Hub-and-Spoke Footer */}
      <footer className="relative py-14 px-4 bg-black border-t border-[#d4af37]/25">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10 text-sm">
            <div className="md:col-span-2">
              <h3 className="text-lg font-bold mb-3" style={{ color: '#d4af37' }}>
                {SITE_INFO.brandName}
              </h3>
              <address className="not-italic text-gray-400 space-y-1.5 leading-relaxed">
                <p>{SITE_INFO.roadAddress}</p>
                <p>지번: {SITE_INFO.jibunAddress} (9호선 언주역 8번 출구 도보 3분)</p>
                <p>영업시간: 1부(18:00~) · 2부(00:00~05:00+) 연중무휴 / 예약 상담 24시</p>
              </address>
            </div>

            <div>
              <h3 className="text-base font-bold mb-3" style={{ color: '#d4af37' }}>
                주요 안내 바로가기
              </h3>
              <ul className="space-y-2 text-gray-400">
                {TOPIC_ROUTES.map((route) => (
                  <li key={route.path}>
                    <a
                      href={route.path === '/' ? '/' : route.path + '/'}
                      onClick={(e) => navigateToRoute(route, e)}
                      className="hover:text-[#d4af37] transition-colors"
                    >
                      강남 달토 {route.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-base font-bold mb-3" style={{ color: '#d4af37' }}>
                신대표 직통 연락처
              </h3>
              <div className="text-gray-400 space-y-2">
                <p>
                  전화:{' '}
                  <a href={SITE_INFO.phoneHref} className="text-white hover:text-[#d4af37]">
                    {SITE_INFO.phoneDisplay}
                  </a>
                </p>
                <p>
                  카카오톡:{' '}
                  <a
                    href={SITE_INFO.kakaoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-[#d4af37]"
                  >
                    {SITE_INFO.kakaoId}
                  </a>
                </p>
                <p>
                  텔레그램:{' '}
                  <a
                    href={SITE_INFO.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-[#d4af37]"
                  >
                    {SITE_INFO.telegramHandle}
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-gray-500 text-xs">
            <p>&copy; 2015-2026 강남 달토 · 달리는토끼 (런닝래빗). All rights reserved.</p>
            <p>최종 콘텐츠 업데이트: {SITE_INFO.updatedKorean} · 정식 1종 허가 업장</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
