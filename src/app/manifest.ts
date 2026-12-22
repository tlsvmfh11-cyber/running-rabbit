import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "강남 달토 · 달리는토끼(런닝래빗) 공식 안내",
    short_name: "강남 달토",
    description:
      "강남 달토(달리는토끼·런닝래빗) 2026년 12월 최신 정찰제 가격표, 1부·2부 초이스 시스템, 삼정호텔 별관(언주역 3분) 위치·주차, VIP룸 실사진 총정리.",
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#d4af37",
    lang: "ko",
    categories: ["entertainment", "lifestyle"],
    icons: [
      {
        src: "/images/logo2-removebg-preview.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/images/logo2-removebg-preview.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
