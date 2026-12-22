import type { Metadata } from "next";
import HomePageClient from "../components/HomePageClient";
import { TOPIC_ROUTES } from "../../data/seoContent";

const route = TOPIC_ROUTES.find((r) => r.path === "/rooms")!;

export const metadata: Metadata = {
  title: route.title,
  description: route.description,
  alternates: { canonical: "https://daltorunningrabbit.com/rooms/" },
  openGraph: {
    title: route.title,
    description: route.description,
    url: "https://daltorunningrabbit.com/rooms/",
  },
};

export default function RoomsPage() {
  return <HomePageClient initialPath="/rooms" />;
}
