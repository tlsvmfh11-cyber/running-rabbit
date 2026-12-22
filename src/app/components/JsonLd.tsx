import { FAQ_ITEMS, ROOM_GALLERY, SITE_INFO, TOPIC_ROUTES } from '../../data/seoContent';

export default function JsonLd() {
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_INFO.url}/#website`,
        url: SITE_INFO.url,
        name: SITE_INFO.brandName,
        alternateName: ['강남 달토', '달토', '달리는토끼', '강남 달리는토끼', '런닝래빗'],
        inLanguage: 'ko-KR',
        publisher: { '@id': `${SITE_INFO.url}/#business` },
      },
      {
        '@type': 'WebPage',
        '@id': `${SITE_INFO.url}/#webpage`,
        url: SITE_INFO.url,
        name: TOPIC_ROUTES[0].title,
        description: TOPIC_ROUTES[0].description,
        isPartOf: { '@id': `${SITE_INFO.url}/#website` },
        about: { '@id': `${SITE_INFO.url}/#business` },
        datePublished: '2015-05-01T09:00:00+09:00',
        dateModified: `${SITE_INFO.updatedIso}T09:00:00+09:00`,
        inLanguage: 'ko-KR',
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: `${SITE_INFO.url}/images/title.webp`,
          width: 1920,
          height: 1080,
        },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['h1', '#quick-summary', '#price h2', '#directions h2'],
        },
      },
      {
        '@type': ['LocalBusiness', 'NightClub', 'EntertainmentBusiness'],
        '@id': `${SITE_INFO.url}/#business`,
        name: '강남 달토 달리는토끼 (런닝래빗)',
        alternateName: [
          '강남 달토',
          '달토',
          '달리는토끼',
          '강남 달리는토끼',
          '런닝래빗',
          '강남 런닝래빗',
          '삼정호텔 달토',
          'The Running Rabbit',
        ],
        description:
          '서울 강남구 봉은사로 150(역삼동 604-11) 삼정호텔 별관 지하에 위치한 11년 전통 대형 하이퍼블릭 가라오케. 9호선 언주역 8번 출구 도보 3분, 1부·2부 연중무휴 운영, 100% 정찰제.',
        url: SITE_INFO.url,
        telephone: '+82-10-2303-3778',
        priceRange: '₩₩₩',
        foundingDate: '2015',
        image: [
          `${SITE_INFO.url}/images/title.webp`,
          `${SITE_INFO.url}/images/간판1.webp`,
          `${SITE_INFO.url}/images/입구.webp`,
          `${SITE_INFO.url}/images/룸1.webp`,
          `${SITE_INFO.url}/images/룸4.webp`,
        ],
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_INFO.url}/images/logo2-removebg-preview.png`,
          width: 512,
          height: 512,
        },
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'KR',
          addressRegion: '서울특별시',
          addressLocality: '강남구',
          streetAddress: '봉은사로 150, 삼정호텔 별관 지하 (역삼동 604-11)',
          postalCode: SITE_INFO.postalCode,
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: SITE_INFO.lat,
          longitude: SITE_INFO.lng,
        },
        hasMap: SITE_INFO.naverMapUrl,
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
              'Sunday',
            ],
            opens: '18:00',
            closes: '05:00',
          },
        ],
        sameAs: [
          SITE_INFO.telegramUrl,
          SITE_INFO.kakaoUrl,
          SITE_INFO.naverMapUrl,
          SITE_INFO.kakaoMapUrl,
        ],
        paymentAccepted: ['Cash', 'Credit Card', 'Debit Card', 'Corporate Card'],
        currenciesAccepted: 'KRW',
        acceptsReservations: true,
        areaServed: [
          { '@type': 'City', name: '서울특별시 강남구' },
          { '@type': 'Place', name: '언주역' },
          { '@type': 'Place', name: '신논현역' },
          { '@type': 'Place', name: '강남역' },
          { '@type': 'Place', name: '역삼동' },
        ],
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+82-10-2303-3778',
          contactType: 'reservations',
          areaServed: 'KR',
          availableLanguage: ['Korean', 'English'],
          hoursAvailable: {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
              'Sunday',
            ],
            opens: '00:00',
            closes: '23:59',
          },
        },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: '강남 달토 2026 정찰제 이용 안내',
          itemListElement: [
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: '1부 하이퍼블릭 기본 정찰 세트 (저녁 18:00~)',
                description: '주대(기본 양주·안주 세트) + TC + RT 100% 정찰제 사전 고지',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: '2부 심야 하이퍼블릭 세트 (00:00~05:00+)',
                description: '2차·3차 및 1인 방문에 최적화된 합리적 심야 정찰 세트',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'VIP 비즈니스 접대 · 연말 단체 파티룸 패키지',
                description: '대형 VIP 룸 및 연결 룸 배정, 법인카드·세금계산서, 강남권 VIP 픽업 지원',
              },
            },
          ],
        },
      },
      {
        '@type': 'HowTo',
        '@id': `${SITE_INFO.url}/#howto`,
        name: '강남 달토(달리는토끼) 처음 방문 및 초이스 이용 방법',
        description:
          '예약 문의부터 삼정호텔 별관 입장, 순차 초이스, 정찰제 정산까지 강남 달토 이용 4단계 가이드입니다.',
        step: [
          {
            '@type': 'HowToStep',
            position: 1,
            name: '신대표 24시 실시간 예약 및 정찰 견적 확인',
            text: '전화(010-2303-3778), 카카오톡, 텔레그램으로 방문 인원·시간대(1부/2부)를 알려주시면 룸 현황과 정찰 견적을 투명하게 안내받습니다.',
          },
          {
            '@type': 'HowToStep',
            position: 2,
            name: '삼정호텔 별관 도착 및 프라이빗 룸 즉시 입장',
            text: '언주역 8번 출구 도보 3분 또는 입구 발렛 파킹 이용 후, 신대표 안내로 대기 없이 배정된 룸에 입장합니다.',
          },
          {
            '@type': 'HowToStep',
            position: 3,
            name: '맞춤 초이스 진행',
            text: '선호 스타일에 맞춰 매니저가 순차 입장하여 인사드리며, 마음에 드는 파트너가 나올 때까지 추가 비용 없이 선택합니다.',
          },
          {
            '@type': 'HowToStep',
            position: 4,
            name: '프라이빗 이용 및 투명한 정찰제 정산',
            text: '최신 음향과 주류·안주를 즐기신 뒤, 사전 안내받은 정찰제 기준 그대로 카드·법인카드·현금 정산합니다.',
          },
        ],
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_INFO.url}/#rooms`,
        name: '강남 달토 달리는토끼 VIP 룸 및 시설 안내',
        itemListElement: ROOM_GALLERY.map((room, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: room.name,
          description: `${room.capacity} · ${room.recommendedFor} - ${room.description}`,
          image: `${SITE_INFO.url}${room.image}`,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_INFO.url}/#faq`,
        mainEntity: FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: `${item.shortAnswer} ${item.details.join(' ')}`,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${SITE_INFO.url}/#breadcrumb`,
        itemListElement: TOPIC_ROUTES.map((route, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: route.label,
          item: `${SITE_INFO.url}${route.path === '/' ? '/' : route.path + '/'}`,
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
