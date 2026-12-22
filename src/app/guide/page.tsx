import type { Metadata } from "next";
import HomePageClient from "../components/HomePageClient";
import { TOPIC_ROUTES } from "../../data/seoContent";

const route = TOPIC_ROUTES.find((r) => r.path === "/guide")!;

export const metadata: Metadata = {
  title: route.title,
  description: route.description,
  alternates: { canonical: "https://daltorunningrabbit.com/guide/" },
  openGraph: {
    title: route.title,
    description: route.description,
    url: "https://daltorunningrabbit.com/guide/",
  },
};

export default function GuidePage() {
  return <HomePageClient initialPath="/guide" />;
}
