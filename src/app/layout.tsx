import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import JsonLd from "./components/JsonLd";

const notoSansKR = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://daltorunningrabbit.com"),
  title: "강남 달토 · 달리는토끼(런닝래빗) 2026 가격·시스템·위치 총정리",
  description:
    "강남 달토(달리는토끼·런닝래빗) 2026년 12월 최신 정찰제 가격표, 1부·2부 초이스 시스템, 삼정호텔 별관(언주역 3분) 위치·주차, VIP룸 실사진 총정리. 신대표 24시 직통 010-2303-3778.",
  authors: [{ name: "강남 달토 달리는토끼 런닝래빗" }],
  creator: "강남 달토 달리는토끼 런닝래빗",
  publisher: "강남 달토 달리는토끼 런닝래빗",
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "futYyetSiT3naVJ0VSWXD2MtpcdK3btS5Ath4Beod7Y",
    other: {
      "naver-site-verification": "a00a837ad78a285ff7e775ce1645e25550c44007",
    },
  },
  alternates: {
    canonical: "https://daltorunningrabbit.com/",
    languages: {
      "ko-KR": "https://daltorunningrabbit.com/",
    },
  },
  category: "entertainment",
  openGraph: {
    title: "강남 달토 · 달리는토끼(런닝래빗) 2026 가격·시스템·위치 총정리",
    description:
      "삼정호텔 별관(언주역 3분) 11년 전통 강남 대표 하이퍼블릭. 2026년 12월 최신 정찰제 주대·TC·1부2부 시스템·VIP룸 실사진·예약 안내.",
    type: "website",
    url: "https://daltorunningrabbit.com/",
    siteName: "강남 달토 달리는토끼 런닝래빗",
    locale: "ko_KR",
    images: [
      {
        url: "/images/간판1.webp",
        width: 1200,
        height: 630,
        alt: "강남 달토 달리는토끼 삼정호텔 별관 외관",
        type: "image/webp",
      },
      {
        url: "/images/룸1.webp",
        width: 800,
        height: 600,
        alt: "강남 달토 프리미엄 VIP 룸 내부",
        type: "image/webp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "강남 달토 · 달리는토끼(런닝래빗) 2026 가격·시스템·위치 총정리",
    description:
      "삼정호텔 별관(언주역 3분) 강남 달토 2026년 12월 최신 정찰제 주대·TC·초이스·VIP룸 실사진 총정리.",
    images: ["/images/간판1.webp"],
  },
  other: {
    "theme-color": "#d4af37",
    "mobile-web-app-capable": "yes",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
    "format-detection": "telephone=yes",
    "geo.region": "KR-11",
    "geo.placename": "서울특별시 강남구 봉은사로 150 (역삼동 604-11) 삼정호텔 별관",
    "geo.position": "37.5065;127.0343",
    ICBM: "37.5065, 127.0343",
    "article:modified_time": "2026-12-22T09:00:00+09:00",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" dir="ltr">
      <head>
        <link rel="preload" as="image" href="/images/title.webp" />
        <meta name="google" content="notranslate" />
      </head>
      <body className={`body ${notoSansKR.className}`}>
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
