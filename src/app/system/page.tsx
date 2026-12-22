import type { Metadata } from "next";
import HomePageClient from "../components/HomePageClient";
import { TOPIC_ROUTES } from "../../data/seoContent";

const route = TOPIC_ROUTES.find((r) => r.path === "/system")!;

export const metadata: Metadata = {
  title: route.title,
  description: route.description,
  alternates: { canonical: "https://daltorunningrabbit.com/system/" },
  openGraph: {
    title: route.title,
    description: route.description,
    url: "https://daltorunningrabbit.com/system/",
  },
};

export default function SystemPage() {
  return <HomePageClient initialPath="/system" />;
}
