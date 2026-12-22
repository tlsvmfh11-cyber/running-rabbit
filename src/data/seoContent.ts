export interface RouteMeta {
  path: string;
  sectionId: string;
  label: string;
  title: string;
  description: string;
}

export interface RoomItem {
  id: string;
  name: string;
  category: 'vip' | 'private' | 'facility';
  categoryLabel: string;
  image: string;
  alt: string;
  capacity: string;
  recommendedFor: string;
  highlights: string[];
  description: string;
}

export interface FaqItem {
  id: string;
  category: 'price' | 'system' | 'location' | 'booking';
  categoryLabel: string;
  question: string;
  shortAnswer: string;
  details: string[];
  tip?: string;
}

export const SITE_INFO = {
  brandName: '강남 달토 · 달리는토끼 (런닝래빗)',
  shortBrand: '강남 달토',
  englishName: 'The Running Rabbit',
  url: 'https://daltorunningrabbit.com',
  phoneDisplay: '010-2303-3778',
  phoneHref: 'tel:+82-10-2303-3778',
  telegramUrl: 'https://t.me/hscompanyshs',
  telegramHandle: '@hscompanyshs',
  kakaoUrl: 'https://open.kakao.com/o/tlsgustlra',
  kakaoId: 'tlsgustlra',
  roadAddress: '서울특별시 강남구 봉은사로 150, 삼정호텔 별관 지하',
  jibunAddress: '서울특별시 강남구 역삼동 604-11',
  postalCode: '06123',
  lat: 37.5065,
  lng: 127.0343,
  kakaoMapUrl: 'https://kko.kakao.com/r8Uj-nDBPH',
  naverMapUrl: 'https://naver.me/G9pF7F0c',
  tmapUrl: 'https://tmap.life/8a48eb55',
  updatedIso: '2026-12-22',
  updatedKorean: '2026.12.22',
  seasonLabel: '2026년 12월 연말·신년회 최신 업데이트',
};

export const TOPIC_ROUTES: RouteMeta[] = [
  {
    path: '/',
    sectionId: 'top',
    label: '홈',
    title: '강남 달토 · 달리는토끼(런닝래빗) 2026 가격·시스템·위치 총정리',
    description:
      '강남 달토(달리는토끼·런닝래빗) 2026년 12월 최신 정찰제 가격표, 1부·2부 초이스 시스템, 삼정호텔 별관(언주역 3분) 위치·주차, VIP룸 실사진 총정리. 신대표 24시 직통 010-2303-3778.',
  },
  {
    path: '/price',
    sectionId: 'price',
    label: '가격표',
    title: '강남 달토 가격표 · 주대·TC·룸티 2026 정찰제 안내 | 달리는토끼',
    description:
      '강남 달토(달리는토끼) 2026년 12월 최신 정찰제 주대·TC·RT(룸티) 구조와 1부·2부 시간대별 비용 비교, 인원별 실시간 견적 가이드를 투명하게 확인하세요.',
  },
  {
    path: '/system',
    sectionId: 'system',
    label: '초이스·시스템',
    title: '강남 달토 초이스 시스템 · 1부 2부 운영 완벽 가이드 | 달리는토끼',
    description:
      '강남 달토 런닝래빗 하이퍼블릭 초이스 진행 순서, 1부(저녁 피크) vs 2부(심야) 시간대별 출근율·대기시간, 첫 방문 실전 팁을 정리했습니다.',
  },
  {
    path: '/rooms',
    sectionId: 'rooms',
    label: '룸 갤러리',
    title: '강남 달토 VIP 룸 · 파티룸 · 시설 실사진 갤러리 | 달리는토끼',
    description:
      '삼정호텔 별관 강남 달토(달리는토끼) 입구·대리석 계단·라운지 카운터부터 1~2인 프라이빗 룸, 20인 이상 대형 VIP 파티룸까지 실사진으로 확인하세요.',
  },
  {
    path: '/guide',
    sectionId: 'guide',
    label: '이용안내·혜택',
    title: '강남 달토 1인 방문·비즈니스 접대·연말 단체 회식 가이드 | 달리는토끼',
    description:
      '강남 달토 혼자 방문, VIP 거래처 접대, 연말 송년회·신년회 단체 회식, 외국인 게스트 맞춤 안내와 2026년 12월 특별 혜택을 확인하세요.',
  },
  {
    path: '/directions',
    sectionId: 'directions',
    label: '오시는 길',
    title: '강남 달토 위치 · 삼정호텔 별관(봉은사로 150) 언주역 오시는 길 | 달리는토끼',
    description:
      '강남 달토(달리는토끼) 정확한 주소 서울 강남구 봉은사로 150(역삼동 604-11) 삼정호텔 별관. 9호선 언주역 8번 출구 도보 3분, 발렛 주차 및 VIP 픽업 안내.',
  },
  {
    path: '/faq',
    sectionId: 'faq',
    label: '자주 묻는 질문',
    title: '강남 달토 · 달리는토끼 자주 묻는 질문(FAQ) 총정리',
    description:
      '강남 달토 주대·TC 정찰제, 혼자 방문, 1부·2부 차이, 삼정호텔 주차·발렛, 법인카드·세금계산서 등 방문 전 가장 많이 묻는 12가지 핵심 Q&A.',
  },
];

export const SUMMARY_FACTS = [
  { label: '정식 명칭 · 별칭', value: '달리는토끼 (약칭: 강남 달토 · 달토 · 런닝래빗)' },
  { label: '업종 · 운영 형태', value: '정식 1종 허가 대형 하이퍼블릭 가라오케 (2015년~ · 11년 전통)' },
  { label: '정확한 위치', value: '서울 강남구 봉은사로 150 (역삼동 604-11), 삼정호텔 별관 지하' },
  { label: '인근 지하철역', value: '9호선 언주역 8번 출구 도보 3분 / 신논현역·역삼역 도보 10분 / 강남역 차량 5분' },
  { label: '영업 · 상담 시간', value: '1부(저녁 18:00~) · 2부(심야~새벽 05:00+) 연중무휴 / 예약 상담 24시간' },
  { label: '가격 정책', value: '100% 정찰제 (주대 + TC + 룸티 3가지 항목 사전 투명 고지, 추가 강요 없음)' },
  { label: '편의 · 결제', value: '삼정호텔 주차·발렛 파킹, 강남권 VIP 픽업, 신용·법인카드 및 세금계산서 가능' },
  { label: '신대표 직통 예약', value: '010-2303-3778 · 카톡 tlsgustlra · 텔레그램 @hscompanyshs' },
];

export const COMPARISON_ROWS = [
  {
    category: '강남 달토 (하이퍼블릭)',
    highlight: true,
    atmosphere: '세련되고 활기찬 프라이빗 라운지 (초보자·비즈니스 모두 적합)',
    pricing: '주대·TC·RT 100% 정찰제 사전 안내 (가성비 최상)',
    choice: '대형 업장 기준 높은 출근율, 빠른 로테이션·재초이스 부담 없음',
    bestFor: '비즈니스 접대, 연말 회식, 친구 모임, 1인 방문, 첫 방문객',
  },
  {
    category: '일반 노래방·가라오케',
    highlight: false,
    atmosphere: '캐주얼한 노래·음주 위주 (프라이빗 케어 제한적)',
    pricing: '룸비+주류 별도 (외부 호출 시 편차 발생)',
    choice: '상주 인원 부족으로 대기 시간이 길어질 수 있음',
    bestFor: '단순 노래 모임',
  },
  {
    category: '셔츠룸·레깅스룸',
    highlight: false,
    atmosphere: '특정 콘셉트 중심의 자극적 진행',
    pricing: '콘셉트 프리미엄으로 기본 견적 상승',
    choice: '콘셉트 선호도에 따라 호불호 뚜렷',
    bestFor: '특정 테마 선호 고객',
  },
  {
    category: '정통 룸살롱·쩜오',
    highlight: false,
    atmosphere: '격식 있는 하이엔드 접대 중심 (진입 장벽 높음)',
    pricing: '고가 주대 및 높은 봉사료 부담',
    choice: '소수 정예·고단가 구조',
    bestFor: '초고가 의전 접대',
  },
];

export const TIME_SLOT_GUIDE = [
  {
    slot: '1부 얼리 타임',
    hours: '18:00 ~ 20:30',
    badge: '초이스 최적 · 여유 입장',
    crowdLevel: '여유 ~ 보통',
    pros: '출근 직후 최상의 컨디션, 룸 선택 폭이 가장 넓고 대기 시간 거의 없음',
    recommendedFor: '거래처 1차 식사 후 접대, 1인 첫 방문, 조용히 원하는 스타일을 꼼꼼히 고르고 싶은 분',
  },
  {
    slot: '1부 피크 타임',
    hours: '20:30 ~ 23:30',
    badge: '출근 인원 최대 · 사전 예약 필수',
    crowdLevel: '혼잡 (예약 권장)',
    pros: '하루 중 출근 매니저 수가 가장 많고 업장 텐션이 최고조인 골든 타임',
    recommendedFor: '단체 회식, 친구·동창 모임, 활기찬 분위기와 최대 규모의 초이스를 원하는 분',
  },
  {
    slot: '2부 심야 · 새벽 타임',
    hours: '00:00 ~ 05:00+',
    badge: '가성비 · 2차·3차 추천',
    crowdLevel: '보통 ~ 여유',
    pros: '1부 대비 합리적인 주대 조건 및 연장 혜택, 2차·3차 방문에 최적화된 흐름',
    recommendedFor: '늦은 퇴근 후 1인 힐링, 2차 모임, 합리적 예산으로 여유롭게 즐기고 싶은 분',
  },
];

export const ROOM_GALLERY: RoomItem[] = [
  {
    id: 'room-1',
    name: 'VIP 룸 1 (프리미엄 메인)',
    category: 'vip',
    categoryLabel: 'VIP·대형 룸',
    image: '/images/룸1.webp',
    alt: '강남 달토 달리는토끼 VIP 룸 1 프리미엄 인테리어와 대형 소파',
    capacity: '4~8인 추천',
    recommendedFor: '비즈니스 접대 · 중요 거래처 미팅',
    highlights: ['대형 가죽 소파', '하이엔드 음향', '독립 공조'],
    description:
      '강남 달토를 대표하는 프리미엄 VIP 룸으로 넉넉한 좌석 간격과 은은한 간접 조명, 고출력 음향 시스템을 갖춰 비즈니스 접대 시 높은 만족도를 제공합니다.',
  },
  {
    id: 'room-4',
    name: '파티 룸 4 (대형 단체 전용)',
    category: 'vip',
    categoryLabel: 'VIP·대형 룸',
    image: '/images/룸4.webp',
    alt: '강남 달토 달리는토끼 룸 4 대규모 단체 회식 파티룸',
    capacity: '10~20인+ (룸 연결 가능)',
    recommendedFor: '연말 송년회 · 신년회 · 회사 단체 회식',
    highlights: ['초대형 공간', '대형 스크린', '룸 연결 확장'],
    description:
      '10인 이상 중·대규모 모임에 최적화된 파티룸입니다. 인원이 많을 경우 인접 룸 연결 배치가 가능해 연말 송년회나 동창회 행사도 쾌적하게 진행됩니다.',
  },
  {
    id: 'room-5',
    name: '럭셔리 룸 5 (비즈니스 라운지)',
    category: 'vip',
    categoryLabel: 'VIP·대형 룸',
    image: '/images/룸5.webp',
    alt: '강남 달토 룸 5 비즈니스 접대용 럭셔리 인테리어',
    capacity: '4~10인 추천',
    recommendedFor: '임원 접대 · 해외 바이어 미팅',
    highlights: ['차분한 골드 무드', '방음 특화', '전담 케어'],
    description:
      '대화 집중도가 높은 방음 설계와 차분한 호텔식 조명을 적용해 중요한 계약 성사 자리나 해외 VIP 게스트 접대에 자주 배정되는 공간입니다.',
  },
  {
    id: 'room-6',
    name: 'VIP 프라이빗 룸 6',
    category: 'vip',
    categoryLabel: 'VIP·대형 룸',
    image: '/images/룸6.webp',
    alt: '강남 달토 룸 6 완벽한 프라이버시 VIP 전용 룸',
    capacity: '3~6인 추천',
    recommendedFor: '프라이빗 모임 · 기념일 파티',
    highlights: ['독립 동선', '고급 테이블', '무드 디밍'],
    description:
      '외부 시선과 소음을 완벽하게 차단한 프라이빗 VIP 룸입니다. 단골 VIP 고객과 특별한 기념일 방문객에게 가장 인기가 높습니다.',
  },
  {
    id: 'room-3',
    name: '모던 룸 3 (1~3인 최적화)',
    category: 'private',
    categoryLabel: '소형·프라이빗 룸',
    image: '/images/룸3.webp',
    alt: '강남 달토 룸 3 소규모 및 1인 방문객용 모던 인테리어',
    capacity: '1~3인 추천',
    recommendedFor: '혼자 방문 · 절친 2~3인 모임',
    highlights: ['아늑한 동선', '빠른 세팅', '1인 환영'],
    description:
      '혼자 방문하시거나 2~3인이 부담 없이 즐기기 좋은 모던 프라이빗 룸입니다. 어색함 없이 대화와 노래에 집중할 수 있는 아늑한 비율로 설계되었습니다.',
  },
  {
    id: 'room-7',
    name: '트렌디 룸 7 (캐주얼 프라이빗)',
    category: 'private',
    categoryLabel: '소형·프라이빗 룸',
    image: '/images/룸7.webp',
    alt: '강남 달토 룸 7 친구 모임용 트렌디 모던 룸',
    capacity: '2~5인 추천',
    recommendedFor: '친구 모임 · 2차 가벼운 자리',
    highlights: ['트렌디 조명', '최신 반주기', '편안한 좌석'],
    description:
      '세련된 조명과 편안한 소파가 어우러진 공간으로, 직장 동료나 친구들과 스트레스 없이 유쾌한 시간을 보내기에 안성맞춤입니다.',
  },
  {
    id: 'facility-stairs',
    name: '입구 대리석 계단',
    category: 'facility',
    categoryLabel: '외관·입구·라운지',
    image: '/images/계단1.webp',
    alt: '강남 달토 달리는토끼 입구 골드 대리석 계단 인테리어',
    capacity: '삼정호텔 별관 지하 연결',
    recommendedFor: '브랜드 시그니처 포토존',
    highlights: ['골드 대리석', '시그니처 문구', '호텔급 진입로'],
    description:
      '삼정호텔 별관 입구를 지나 내려오는 순간 만나는 골드 대리석 계단과 시그니처 문구("I can\'t help falling in love with a running rabbit.")가 달토만의 품격을 보여줍니다.',
  },
  {
    id: 'facility-counter',
    name: '안내 데스크 · 라운지 카운터',
    category: 'facility',
    categoryLabel: '외관·입구·라운지',
    image: '/images/카운터.webp',
    alt: '강남 달토 런닝래빗 호텔식 대리석 안내 데스크 카운터',
    capacity: '24시간 상주 안내',
    recommendedFor: '사전 예약 빠른 체크인',
    highlights: ['화이트 마블', '신속한 룸 안내', '예약자 우선'],
    description:
      '사전 예약 고객님께서 대기 없이 바로 배정된 룸으로 안내받으실 수 있도록 호텔 컨시어지 수준으로 정돈된 리셉션 공간입니다.',
  },
  {
    id: 'facility-hallway',
    name: '메인 대리석 복도',
    category: 'facility',
    categoryLabel: '외관·입구·라운지',
    image: '/images/복도1.webp',
    alt: '강남 달토 대형 업장 내부 대리석 복도 동선',
    capacity: '약 500평대 대형 규모',
    recommendedFor: '쾌적한 프라이빗 룸 동선',
    highlights: ['넓은 복도 폭', '쾌적한 환기', '프라이버시 동선'],
    description:
      '대형 하이퍼블릭 규모에 걸맞은 넓고 정돈된 대리석 복도로, 피크 시간대에도 다른 손님과 부딪힘 없이 여유롭게 이동할 수 있습니다.',
  },
  {
    id: 'facility-entrance',
    name: 'THE RUNNING RABBIT 메인 입구',
    category: 'facility',
    categoryLabel: '외관·입구·라운지',
    image: '/images/룸2.webp',
    alt: '강남 달토 더 런닝래빗 메인 입구와 야간 조명',
    capacity: '발렛 파킹 바로 앞',
    recommendedFor: '언주역 8번 출구 도보 3분 도착',
    highlights: ['THE RUNNING RABBIT 로고', '입구 발렛', '직관적 위치'],
    description:
      '봉은사로 150 삼정호텔 별관에 자리해 처음 방문하시는 분도 야간 조명과 시그니처 간판 덕분에 헤매지 않고 바로 찾으실 수 있습니다.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-price-structure',
    category: 'price',
    categoryLabel: '가격·정찰제',
    question: '강남 달토(달리는토끼) 이용 가격은 어떻게 구성되나요?',
    shortAnswer:
      '강남 달토는 주대(기본 양주·주류 및 안주 세트) + TC(매니저 시간당 봉사료) + RT(룸티) 3가지 항목으로 구성된 100% 정찰제로 운영됩니다.',
    details: [
      '1부(저녁 피크)와 2부(심야·새벽) 시간대, 선택하시는 주류(12년·17년산 양주, 맥주 세트 등)와 인원수에 따라 맞춤 정찰 견적이 책정됩니다.',
      '현장에서 사전 안내에 없던 숨은 비용이나 추가 결제를 강요하지 않으며, 방문 전 신대표(010-2303-3778)에게 인원·시간만 알려주시면 총액을 먼저 투명하게 고지해드립니다.',
    ],
    tip: '평일 얼리 타임(18~20시)이나 2부 심야 시간, 사전 예약 시 더욱 합리적인 조건으로 안내받으실 수 있습니다.',
  },
  {
    id: 'faq-diff-names',
    category: 'system',
    categoryLabel: '초이스·시스템',
    question: '강남 달토, 달리는토끼, 런닝래빗은 모두 같은 곳인가요?',
    shortAnswer:
      '네, 모두 같은 매장입니다. 정식 영문명이 "The Running Rabbit(런닝래빗)"이며, 한글 명칭 "달리는토끼"를 줄여서 "강남 달토" 또는 "달토"로 부릅니다.',
    details: [
      '2015년부터 서울 강남구 봉은사로 150(역삼동 604-11) 삼정호텔 별관 지하 한자리에서 11년째 운영 중인 강남 대표 대형 하이퍼블릭입니다.',
      '유사 상호나 사칭 홍보에 주의하시고, 정확한 삼정호텔 별관 위치와 신대표 직통 번호(010-2303-3778)를 확인 후 방문하시는 것이 안전합니다.',
    ],
  },
  {
    id: 'faq-part1-part2',
    category: 'system',
    categoryLabel: '초이스·시스템',
    question: '달토 1부와 2부 운영 시간 및 차이는 무엇인가요?',
    shortAnswer:
      '1부는 저녁 피크 타임(18:00~자정 전후), 2부는 심야·새벽 타임(00:00~05:00+)으로 나뉘며 연중무휴로 운영됩니다.',
    details: [
      '1부는 하루 중 출근 인원이 가장 많고 활기찬 골든 타임으로, 비즈니스 접대와 단체 회식에 가장 적합합니다.',
      '2부는 1부 대비 주대 부담이 낮고 분위기가 여유로워 2차·3차 방문이나 늦은 퇴근 후 혼자 방문하시는 분들께 인기가 높습니다.',
    ],
  },
  {
    id: 'faq-choice-process',
    category: 'system',
    categoryLabel: '초이스·시스템',
    question: '초이스 시스템은 어떻게 진행되며, 마음에 드는 분이 없으면 어떻게 하나요?',
    shortAnswer:
      '룸 입장 후 원하시는 스타일을 말씀해주시면 매니저분들이 순차 입장해 인사드리며, 마음에 드시는 파트너가 나올 때까지 추가 비용 없이 재초이스가 가능합니다.',
    details: [
      '대형 업장 특성상 매일 출근 인원이 많아 회전율이 빠르며, 10~20분 내외로 자연스럽게 매칭이 완료됩니다.',
      '예약 시 선호 분위기(대화형·활발한 텐션·차분한 접대형 등)를 신대표에게 미리 알려주시면 첫 조부터 만족도를 크게 높일 수 있습니다.',
    ],
  },
  {
    id: 'faq-solo',
    category: 'booking',
    categoryLabel: '예약·단체·1인',
    question: '혼자 방문(1인 방문)해도 부담 없나요?',
    shortAnswer:
      '네, 1인 전용 소형 프라이빗 룸이 별도로 준비되어 있어 혼자 방문하시는 단골 고객님 비중이 매우 높습니다.',
    details: [
      '1인 방문에 맞춘 합리적인 주류 구성으로 안내해드리며, 처음 오신 분도 어색하지 않도록 신대표가 직접 입장부터 초이스까지 편안하게 케어합니다.',
      '특히 평일 저녁 18~20시 얼리 타임이나 2부 심야 시간대는 대기 없이 쾌적하게 이용하실 수 있습니다.',
    ],
  },
  {
    id: 'faq-location-subway',
    category: 'location',
    categoryLabel: '위치·주차',
    question: '강남 달토 정확한 위치와 가장 가까운 지하철역은 어디인가요?',
    shortAnswer:
      '서울시 강남구 봉은사로 150(지번: 역삼동 604-11) 삼정호텔 별관 지하이며, 9호선 언주역 8번 출구에서 도보 약 3분 거리입니다.',
    details: [
      '9호선 언주역 8번 출구 직진 약 200m(도보 3분)로 가장 가깝습니다.',
      '신분당선·9호선 신논현역 4번 출구 및 2호선 역삼역 6번 출구에서는 도보 약 10분, 강남역에서는 차량 5분 거리입니다.',
    ],
  },
  {
    id: 'faq-parking-pickup',
    category: 'location',
    categoryLabel: '위치·주차',
    question: '삼정호텔 주차, 발렛 파킹 및 VIP 픽업 서비스가 가능한가요?',
    shortAnswer:
      '네, 삼정호텔 주차장 및 입구 발렛 파킹을 상시 운영하며 강남권 내 VIP 무료 픽업 서비스도 사전 예약 시 지원합니다.',
    details: [
      '자가용 방문 시 내비게이션에 "삼정호텔" 또는 "역삼동 604-11(봉은사로 150)"을 입력하시면 입구에서 바로 발렛 이용이 가능합니다.',
      '강남구·서초구 인근 호텔이나 1차 식사 장소에서 이동하실 경우 예약 시 미리 말씀해주시면 전용 차량 픽업을 배정해드립니다.',
    ],
  },
  {
    id: 'faq-payment-corporate',
    category: 'price',
    categoryLabel: '가격·정찰제',
    question: '신용카드·법인카드 결제와 세금계산서 발행이 가능한가요?',
    shortAnswer:
      '네, 현금·체크카드·신용카드·법인카드 모두 가능하며 영수증 및 세금계산서 발행도 깔끔하게 지원합니다.',
    details: [
      '정식 1종 허가 업장으로 기업 회식 및 거래처 접대 비용 처리가 투명하게 가능합니다.',
      '결제 수단에 따른 안내 사항은 예약 단계에서 미리 정확히 안내해드립니다.',
    ],
  },
  {
    id: 'faq-group-yearend',
    category: 'booking',
    categoryLabel: '예약·단체·1인',
    question: '연말 송년회·단체 회식은 몇 명까지 수용 가능한가요?',
    shortAnswer:
      '2~4인 소규모부터 20인~30인 이상 대규모 단체까지 가능하며, 인원에 맞춰 대형 파티룸 배정 및 인접 룸 연결이 지원됩니다.',
    details: [
      '2026년 12월 연말 송년회·크리스마스·신년회 시즌에는 금·토요일 및 저녁 20~23시 대형 룸이 빠르게 마감되므로 최소 1~3일 전 사전 예약을 권장합니다.',
      '단체 예약 고객님께는 인원별 주류 서비스 및 맞춤 할인 혜택을 제공해드립니다.',
    ],
  },
  {
    id: 'faq-walkin',
    category: 'booking',
    categoryLabel: '예약·단체·1인',
    question: '사전 예약 없이 당일 방문도 가능한가요?',
    shortAnswer:
      '당일 방문도 가능하지만, 주말·연말 피크 시간대 대기 방지와 정찰제 혜택 적용을 위해 출발 30분~1시간 전 연락을 권장합니다.',
    details: [
      '출발 전 전화(010-2303-3778)나 카톡·텔레그램으로 현재 룸 상황과 출근 인원을 실시간 확인하시면 헛걸음 없이 즉시 입장하실 수 있습니다.',
    ],
  },
  {
    id: 'faq-foreign-guest',
    category: 'booking',
    categoryLabel: '예약·단체·1인',
    question: '외국인 바이어나 해외 게스트 접대도 가능한가요?',
    shortAnswer:
      '네, 영어 소통이 가능한 매니저 우선 매칭, 영문 안내, 인근 호텔 픽업 서비스까지 글로벌 비즈니스 접대 시스템을 갖추고 있습니다.',
    details: [
      '삼정호텔 바로 아래 위치해 숙박 연계 동선이 뛰어나며, 해외 출장객·바이어 의전 경험이 풍부한 신대표가 사전 조율을 도와드립니다.',
    ],
  },
  {
    id: 'faq-legal-manners',
    category: 'system',
    categoryLabel: '초이스·시스템',
    question: '복장 규정과 매너·운영 원칙은 어떻게 되나요?',
    shortAnswer:
      '정식 허가된 하이퍼블릭 가라오케로 건전하고 품격 있는 엔터테인먼트 원칙을 준수하며, 깔끔한 스마트 캐주얼 복장을 권장합니다.',
    details: [
      '관계 법령을 준수하여 합법적이고 매너 있는 술자리·노래·대화 서비스를 제공하며, 과도한 만취나 비매너 행위는 제한될 수 있습니다.',
      '비즈니스 정장이나 단정한 캐주얼 복장이 가장 무난하며, 슬리퍼·트레이닝복 등은 입장이 제한될 수 있습니다.',
    ],
  },
];

export const LATEST_NEWS = [
  {
    badge: 'NEW',
    dateIso: '2026-12-22',
    dateLabel: '2026.12.22',
    title: '2026 연말 송년회·크리스마스·신년회 단체 룸 사전 예약 오픈',
    summary:
      '연말 회식과 신년 모임 시즌을 맞아 10~30인 대형 파티룸 및 연결 룸 우선 배정 예약을 오픈했습니다. 사전 예약 시 단체 맞춤 견적과 웰컴 서비스를 지원합니다.',
  },
  {
    badge: 'SYSTEM',
    dateIso: '2026-12-15',
    dateLabel: '2026.12.15',
    title: '1부·2부 겨울 피크 시즌 출근 인원 확대 및 빠른 초이스 운영',
    summary:
      '연말 성수기 대기 시간을 최소화하기 위해 1부 피크 타임과 2부 심야 타임 매니저 수급을 확대하고, 신대표 직통 실시간 룸 현황 안내 시스템을 강화했습니다.',
  },
  {
    badge: 'PRICE',
    dateIso: '2026-12-01',
    dateLabel: '2026.12.01',
    title: '2026년 12월 기준 100% 정찰제 주대·TC·룸티 사전 고지제 유지',
    summary:
      '연말 성수기에도 바가지 요금이나 추가 강요 없이 주대·TC·RT 3대 항목을 예약 시 투명하게 사전 안내하는 100% 정찰제 원칙을 그대로 유지합니다.',
  },
  {
    badge: 'VIP',
    dateIso: '2026-11-20',
    dateLabel: '2026.11.20',
    title: '강남권 VIP 전용 픽업 및 외국인 바이어 접대 패키지 업그레이드',
    summary:
      '추운 겨울철 편안한 이동을 위해 강남·서초권 픽업 차량 지원과 삼정호텔 발렛 파킹, 영어 가능 매니저 우선 배정 서비스를 한층 강화했습니다.',
  },
];
