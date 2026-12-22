import type { Metadata } from "next";
import HomePageClient from "../components/HomePageClient";
import { TOPIC_ROUTES } from "../../data/seoContent";

const route = TOPIC_ROUTES.find((r) => r.path === "/faq")!;

export const metadata: Metadata = {
  title: route.title,
  description: route.description,
  alternates: { canonical: "https://daltorunningrabbit.com/faq/" },
  openGraph: {
    title: route.title,
    description: route.description,
    url: "https://daltorunningrabbit.com/faq/",
  },
};

export default function FaqPage() {
  return <HomePageClient initialPath="/faq" />;
}
