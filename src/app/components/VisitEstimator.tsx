'use client';

import { useState } from 'react';
import { Check, Copy, MessageCircle, Phone, Send, Sparkles } from 'lucide-react';
import { SITE_INFO } from '../../data/seoContent';

type PartySize = '1' | '2-3' | '4-6' | '7-10' | '10+';
type SessionPart = 'part1-early' | 'part1-peak' | 'part2-late';
type VisitPurpose = 'business' | 'friends' | 'solo' | 'yearend' | 'foreign';

const PARTY_OPTIONS: { value: PartySize; label: string }[] = [
  { value: '1', label: '1인 방문' },
  { value: '2-3', label: '2~3인' },
  { value: '4-6', label: '4~6인' },
  { value: '7-10', label: '7~10인' },
  { value: '10+', label: '10인+ 단체' },
];

const SESSION_OPTIONS: { value: SessionPart; label: string; sub: string }[] = [
  { value: 'part1-early', label: '1부 얼리', sub: '18:00~20:30' },
  { value: 'part1-peak', label: '1부 피크', sub: '20:30~23:30' },
  { value: 'part2-late', label: '2부 심야', sub: '00:00~05:00+' },
];

const PURPOSE_OPTIONS: { value: VisitPurpose; label: string }[] = [
  { value: 'business', label: '비즈니스 접대' },
  { value: 'friends', label: '친구·모임' },
  { value: 'solo', label: '1인 힐링' },
  { value: 'yearend', label: '연말 송년회·회식' },
  { value: 'foreign', label: '외국인 VIP 게스트' },
];

export default function VisitEstimator() {
  const [partySize, setPartySize] = useState<PartySize>('2-3');
  const [sessionPart, setSessionPart] = useState<SessionPart>('part1-peak');
  const [purpose, setPurpose] = useState<VisitPurpose>('business');
  const [copied, setCopied] = useState(false);

  const recommendedRoom =
    partySize === '1'
      ? '모던 프라이빗 룸 3 (1인 전용 아늑한 동선)'
      : partySize === '2-3'
        ? purpose === 'business' || purpose === 'foreign'
          ? 'VIP 프라이빗 룸 6 (독립 방음 · 접대 특화)'
          : '모던 룸 3 / 트렌디 룸 7 (편안한 프라이빗 공간)'
        : partySize === '4-6'
          ? 'VIP 룸 1 / 럭셔리 룸 5 (대형 소파 · 하이엔드 음향)'
          : '파티 룸 4 또는 인접 룸 연결 확장 (최대 30인 수용)';

  const liquorSet =
    sessionPart === 'part2-late'
      ? '2부 심야 정찰 기본 세트 (1부 대비 합리적 주대 적용 + 기본 과일·안주)'
      : partySize === '10+' || partySize === '7-10'
        ? '단체 양주 패키지 세트 (사전 예약 시 단체 할인 및 주류 서비스 협의)'
        : purpose === 'business' || purpose === 'foreign'
          ? '12년·17년산 프리미엄 양주 세트 + 디럭스 과일·마른안주 플레이트'
          : '1부 정찰 기본 양주 세트 + 과일·안주 플레이트 + 음료 무제한 세팅';

  const partNote =
    sessionPart === 'part1-early'
      ? '출근 직후 최상의 컨디션과 여유로운 룸 선택이 가능하며, 대기 없이 빠른 초이스가 장점입니다.'
      : sessionPart === 'part1-peak'
        ? '하루 중 매니저 출근 인원이 최대치인 골든 타임입니다. 연말 시즌에는 출발 1~2시간 전 사전 예약을 권장합니다.'
        : '2차·3차 또는 늦은 퇴근 후 합리적 예산으로 여유롭게 즐기기 좋은 심야 타임입니다.';

  const extraBenefits: string[] = [];
  if (purpose === 'business' || purpose === 'yearend') {
    extraBenefits.push('법인카드 결제 및 세금계산서 발행 가능');
  }
  if (purpose === 'foreign') {
    extraBenefits.push('영어 소통 가능 매니저 우선 매칭 · 인근 호텔 픽업 지원');
  }
  if (partySize === '7-10' || partySize === '10+') {
    extraBenefits.push('연말 단체 예약 전용 할인 및 룸 연결 배치 지원');
  }
  if (partySize === '1' || purpose === 'solo') {
    extraBenefits.push('1인 방문 맞춤 정찰 구성 · 신대표 입장~초이스 직접 케어');
  }
  extraBenefits.push('삼정호텔 발렛 파킹 및 강남권 VIP 픽업 사전 신청 가능');

  const partyLabel = PARTY_OPTIONS.find((p) => p.value === partySize)?.label ?? '';
  const sessionLabel = SESSION_OPTIONS.find((s) => s.value === sessionPart)?.label ?? '';
  const purposeLabel = PURPOSE_OPTIONS.find((p) => p.value === purpose)?.label ?? '';

  const inquiryText = `[강남 달토 정찰 견적 문의] 인원: ${partyLabel} / 시간대: ${sessionLabel} / 목적: ${purposeLabel} — 실시간 룸 현황 및 총 정찰 견적 안내 부탁드립니다.`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(inquiryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-gray-900/80 via-black to-purple-950/20 border-2 border-[#d4af37]/40 rounded-3xl p-6 md:p-10 shadow-[0_0_50px_rgba(212,175,55,0.12)]">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8 pb-6 border-b border-[#d4af37]/20">
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#d4af37]/15 text-[#d4af37] border border-[#d4af37]/30 mb-3">
            <Sparkles className="w-3.5 h-3.5" /> 2026 실시간 맞춤 구성 시뮬레이터
          </span>
          <h3 className="text-2xl md:text-3xl font-bold" style={{ color: '#d4af37' }}>
            방문 조건별 정찰제 구성 미리보기
          </h3>
        </div>
        <p className="text-sm text-gray-400 max-w-md">
          인원·시간대·방문 목적을 선택하시면 추천 룸, 주대·TC·RT 구성과 예약 팁을 바로 확인하실 수 있습니다.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Controls */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-sm font-bold text-white mb-3">1. 예상 방문 인원</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {PARTY_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setPartySize(opt.value)}
                  className={`px-3 py-2.5 rounded-xl text-sm font-semibold border transition-all cursor-pointer ${
                    partySize === opt.value
                      ? 'bg-[#d4af37] text-black border-[#d4af37] shadow-[0_0_20px_rgba(212,175,55,0.4)]'
                      : 'bg-black/60 text-gray-300 border-[#d4af37]/25 hover:border-[#d4af37]/60'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-bold text-white mb-3">2. 방문 시간대 (1부 · 2부)</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {SESSION_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setSessionPart(opt.value)}
                  className={`px-3 py-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                    sessionPart === opt.value
                      ? 'bg-[#d4af37] text-black border-[#d4af37] shadow-[0_0_20px_rgba(212,175,55,0.4)]'
                      : 'bg-black/60 text-gray-300 border-[#d4af37]/25 hover:border-[#d4af37]/60'
                  }`}
                >
                  <div className="text-sm font-bold">{opt.label}</div>
                  <div
                    className={`text-xs ${
                      sessionPart === opt.value ? 'text-black/80' : 'text-gray-400'
                    }`}
                  >
                    {opt.sub}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-bold text-white mb-3">3. 방문 목적</p>
            <div className="flex flex-wrap gap-2">
              {PURPOSE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setPurpose(opt.value)}
                  className={`px-3.5 py-2 rounded-xl text-sm font-semibold border transition-all cursor-pointer ${
                    purpose === opt.value
                      ? 'bg-[#d4af37] text-black border-[#d4af37] shadow-[0_0_20px_rgba(212,175,55,0.4)]'
                      : 'bg-black/60 text-gray-300 border-[#d4af37]/25 hover:border-[#d4af37]/60'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Result Card */}
        <div className="lg:col-span-7 bg-black/70 border border-[#d4af37]/30 rounded-2xl p-6 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-md bg-[#d4af37]/15 text-[#d4af37] font-bold">
                {partyLabel}
              </span>
              <span className="px-2.5 py-1 rounded-md bg-[#d4af37]/15 text-[#d4af37] font-bold">
                {sessionLabel}
              </span>
              <span className="px-2.5 py-1 rounded-md bg-white/10 text-gray-200 font-semibold">
                {purposeLabel}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-gray-900/70 rounded-xl p-4 border border-white/10">
                <p className="text-xs text-[#d4af37] font-bold mb-1">추천 배정 룸</p>
                <p className="text-sm md:text-base font-bold text-white leading-snug">
                  {recommendedRoom}
                </p>
              </div>
              <div className="bg-gray-900/70 rounded-xl p-4 border border-white/10">
                <p className="text-xs text-[#d4af37] font-bold mb-1">정찰제 3대 구성</p>
                <p className="text-sm text-gray-200 leading-snug">
                  <strong className="text-white">주대</strong>(기본 세트) +{' '}
                  <strong className="text-white">TC</strong>(시간당) +{' '}
                  <strong className="text-white">RT</strong>(룸티) 100% 사전 고지
                </p>
              </div>
            </div>

            <div className="bg-gray-900/50 rounded-xl p-4 border border-white/10 space-y-2">
              <p className="text-xs text-[#d4af37] font-bold">추천 주류 · 세팅 구성</p>
              <p className="text-sm text-gray-200 leading-relaxed">{liquorSet}</p>
              <p className="text-xs text-gray-400 leading-relaxed pt-1">{partNote}</p>
            </div>

            <ul className="space-y-1.5 text-sm text-gray-300">
              {extraBenefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-[#d4af37]/20 space-y-3">
            <div className="flex items-center justify-between gap-2 bg-gray-950/90 border border-white/10 rounded-xl px-3.5 py-2.5">
              <p className="text-xs text-gray-300 truncate">{inquiryText}</p>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg bg-white/10 hover:bg-[#d4af37] hover:text-black text-white transition-colors shrink-0 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? '복사됨' : '문의 복사'}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <a
                href={SITE_INFO.phoneHref}
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-sm transition-transform hover:scale-[1.02]"
                style={{
                  background: 'linear-gradient(135deg, #d4af37 0%, #f4d03f 100%)',
                  color: '#000000',
                }}
              >
                <Phone className="w-4 h-4" />
                <span>전화 즉시 견적</span>
              </a>
              <a
                href={SITE_INFO.kakaoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-sm bg-gray-900 text-white border border-[#d4af37]/40 hover:border-[#d4af37] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#d4af37]" />
                <span>카카오톡 문의</span>
              </a>
              <a
                href={SITE_INFO.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-sm bg-gray-900 text-white border border-[#d4af37]/40 hover:border-[#d4af37] transition-colors"
              >
                <Send className="w-4 h-4 text-[#d4af37]" />
                <span>텔레그램 문의</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
