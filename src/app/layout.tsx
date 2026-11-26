import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import JsonLd from "./components/JsonLd";

const notoSansKR = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://daltorunningrabbit.com"),
  title: "강남 달토 가격·후기·시스템 총정리",
  description:
    "강남 달토 런닝래빗 가격표, 초이스 시스템, VIP룸 사진과 이용 안내까지 한눈에. 강남역 도보 5분, 2015년부터 운영 중인 프리미엄 가라오케. 100% 정찰제로 추가요금 걱정 없이 방문 가능합니다.",
  authors: [{ name: "강남 달토 런닝래빗" }],
  creator: "강남 달토 런닝래빗",
  publisher: "강남 달토 런닝래빗",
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
    canonical: "https://daltorunningrabbit.com",
    languages: {
      "ko-KR": "https://daltorunningrabbit.com",
    },
  },
  category: "entertainment",
  openGraph: {
    title: "강남 달토 가격·후기·시스템 총정리",
    description:
      "가격표·초이스 시스템·VIP룸 사진 한눈에 정리. 강남역 도보 5분, 2015년부터 운영, 100% 정찰제로 추가요금 걱정 없음.",
    type: "website",
    url: "https://daltorunningrabbit.com",
    siteName: "강남 달토 런닝래빗",
    locale: "ko_KR",
    images: [
      {
        url: "/images/간판1.webp",
        width: 1200,
        height: 630,
        alt: "강남 달토 런닝래빗 - 강남 하이퍼블릭 프리미엄 가라오케 외관",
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
    title: "강남 달토 가격·후기·시스템 총정리",
    description:
      "강남 달토 가격표·초이스 시스템·VIP룸 한눈 정리. 강남역 도보 5분, 2015년부터 운영, 100% 정찰제.",
    images: ["/images/간판1.webp"],
  },
  other: {
    "theme-color": "#d4af37",
    "mobile-web-app-capable": "yes",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
    "format-detection": "telephone=yes",
    "geo.region": "KR-11",
    "geo.placename": "강남구 역삼동",
    "geo.position": "37.4979;127.0276",
    "ICBM": "37.4979, 127.0276",
    "revisit-after": "7 days",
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preload" as="image" href="/images/title.webp" />
        <link rel="preconnect" href="https://fonts.googleapis.com" crossOrigin="anonymous" />
        <meta name="google" content="notranslate" />
      </head>
      <body className={`body ${notoSansKR.className}`}>
        <script src="/shatamilo.js" async />
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
